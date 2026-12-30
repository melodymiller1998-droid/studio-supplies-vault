// Shared arithmetic for the studio calculators. No screen code here, so it can be tested alone.
const IN3 = 16.387, LB = 453.592;
const n = (v, d = 0) => { const x = parseFloat(v); return Number.isFinite(x) ? x : d; };
const TAX = 0.0881, MILE = 0.30;

// ---- volume in mL. Dimensions in inches.
function solid(shape, a, b, h) {
  if (a <= 0 || h <= 0) return 0;
  switch (shape) {
    case "Box": return b <= 0 ? 0 : a * b * h * IN3;
    case "Cylinder": return Math.PI * a * a / 4 * h * IN3;
    case "Cone": return Math.PI * a * a / 12 * h * IN3;
    case "Dome": return b <= 0 ? 0 : 2 / 3 * Math.PI * (a / 2) * (b / 2) * h * IN3;
    case "Ball or egg": return b <= 0 ? 0 : 4 / 3 * Math.PI * (a / 2) * (b / 2) * (h / 2) * IN3;
  }
  return 0;
}
// wall: 0 = solid. The hollow is open at the bottom, except for a ball or egg.
function volume(shape, a, b, h, wall = 0, fill = 100) {
  const out = solid(shape, a, b, h);
  if (!wall) return out * fill / 100;
  const closed = shape === "Ball or egg" ? 2 : 1;
  const inn = solid(shape, a - 2 * wall, b - 2 * wall, h - closed * wall);
  return Math.max(0, out - inn) * fill / 100;
}

// ---- plaster
const PLASTERS = {
  "Denscal WH (yours)": { water: 34.5, lo: 34, hi: 35, rho: 2.76, set: "25-30 min", exp: 0.33, psi: "7,000-8,000", src: "GP" },
  "Denscal ST": { water: 30, lo: 30, hi: 30, rho: 2.76, psi: "11,000", src: "GP" },
  "Densite K-13": { water: 37, lo: 36, hi: 38, rho: 2.76, psi: "6,000-8,000", src: "GP" },
  "Densite K-40": { water: 38, lo: 36, hi: 40, rho: 2.76, exp: 0.04, psi: "6,000-8,000", src: "GP" },
  "K-59 pottery plaster": { water: 69, lo: 68, hi: 70, rho: 2.63, psi: "2,000-2,600", src: "GP" },
  "Plaster of Paris": { water: 65, lo: 60, hi: 70, rho: 2.63 },
  "Another plaster": { water: 40, lo: 25, hi: 80, rho: 2.7 },
};
function plaster(vol, p, water, o = {}) {
  const g = vol * (1 + n(o.extra) / 100) / (1 / p.rho + water / 100);
  const liquid = o.acrylic ? g * o.acrylic / n(o.strength, 45) : 0;
  const acrylicWater = liquid * (1 - n(o.strength, 45) / 100);
  const w = g * water / 100;
  const left = Math.max(0, water - 18.6);
  return {
    plaster: g, water: w - acrylicWater, totalWater: w, liquid,
    pigment: g * n(o.pigment) / 100, citric: g * n(o.citric) / 100,
    fiber: o.fiber ? (g + w) * o.fiber / (100 - o.fiber) : 0,
    wet: g + w, dry: g * 1.186 + liquid * n(o.strength, 45) / 100, evaporates: g * left / 100,
    air: left / (water + 100 / p.rho) * 100,
    weaker: (1 - Math.exp(-0.034 * (water - p.water))) * 100, // rough: slope between Denscal WH and K-59
    mixVol: g * (1 / p.rho + water / 100),
  };
}

// ---- cement
function gfrc(o) {
  const L = (t) => n(o.area) * t * 144 * IN3 / 1000 * 2.0 * (1 + n(o.extra) / 100) * 1000; // grams at 2.0 kg/L
  const parts = 1 + n(o.sand, 1) + n(o.wc) + n(o.acrylic) / 100;
  const coat = (g, fiber) => {
    const mix = fiber ? g * (100 - fiber) / 100 : g, b = mix / parts, liq = b * n(o.acrylic) / n(o.strength, 45);
    return { total: g, binder: b, cement: b * (1 - n(o.mk) / 100), mk: b * n(o.mk) / 100, sand: b * n(o.sand, 1), liquid: liq, water: b * n(o.wc) - liq * (1 - n(o.strength, 45) / 100), pce: b * n(o.pce) / 100, pigment: b * n(o.pigment) / 100, fiber: g - mix };
  };
  const face = coat(L(n(o.face)), 0), back = coat(L(n(o.back)), n(o.fiber)), sum = {};
  Object.keys(face).forEach(k => sum[k] = face[k] + back[k]);
  return { face, back, sum, perSqFt: n(o.area) ? sum.total / (1 + n(o.extra) / 100) / n(o.area) / LB : 0 };
}

// ---- cheapest set of kits that covers a weight
function kits(need, offers) {
  const os = offers.filter(k => k.qty > 0 && k.total > 0);
  if (!os.length || need <= 0) return null;
  let best = null;
  const go = (i, lb, cost, pick) => {
    if (best && cost >= best.cost) return;
    if (lb >= need) { best = { lb, cost, pick }; return; }
    if (i >= os.length) return;
    const max = Math.min(12, Math.ceil((need - lb) / os[i].qty));
    for (let c = max; c >= 0; c--) go(i + 1, lb + c * os[i].qty, cost + c * os[i].total, c ? [...pick, [c, os[i]]] : pick);
  };
  go(0, 0, 0, []);
  return best;
}

// ---- landed cost
function landed(o, tax = TAX * 100, mile = MILE, hour = 0) {
  const t = n(o.price) * (1 + tax / 100) + n(o.ship) + n(o.miles) * mile + n(o.miles) / 30 * hour;
  return { total: t, each: n(o.qty) > 0 ? t / n(o.qty) : null };
}

// ---- armature rod held at one end, load at the free end or offset sideways
const STEELS = { "Mild steel": { y: 36000, e: 29e6 }, "Stainless 304": { y: 30000, e: 28e6 } };
const RODS = [["1/8", .125], ["3/16", .1875], ["1/4", .25], ["5/16", .3125], ["3/8", .375], ["1/2", .5], ["5/8", .625], ["3/4", .75], ["1", 1], ["1-1/4", 1.25], ["1-1/2", 1.5]];
function rod(lb, reach, d, metal, count = 1) {
  const w = lb / count, m = STEELS[metal], I = Math.PI * d ** 4 / 64;
  const stress = 32 * w * reach / (Math.PI * d ** 3);
  return { stress, safety: stress ? m.y / stress : Infinity, sag: w * reach ** 3 / (3 * m.e * I) };
}
function tip(o) {
  const W = n(o.piece) + n(o.base);
  const cg = W ? (n(o.piece) * (n(o.cg) + n(o.thick)) + n(o.base) * n(o.thick) / 2) / W : 0;
  const edge = n(o.width) / 2 - Math.abs(n(o.offset)) * (W ? n(o.piece) / W : 0);
  return { W, cg, angle: cg > 0 ? Math.atan(edge / cg) * 180 / Math.PI : 0, push: n(o.pushAt) > 0 ? W * edge / n(o.pushAt) : 0 };
}

// ---- drying: compare the last two weighings
function drying(ws) {
  const s = ws.filter(x => x.g > 0).sort((a, b) => a.t - b.t);
  if (s.length < 2) return { s };
  const a = s[s.length - 2], b = s[s.length - 1], days = (b.t - a.t) / 864e5;
  const rate = days > 0 ? (a.g - b.g) / a.g * 100 / days : null;
  return { s, days, rate, lost: s[0].g - b.g, dry: rate !== null && days >= 0.8 && Math.abs(rate) < 0.1 };
}

const steps = (lo, hi, k) => Array.from({ length: k }, (_, i) => k < 2 ? lo : lo * Math.pow(hi / lo, i / (k - 1)));
const g = (x) => { x = n(x); const a = Math.abs(x); return a >= 1000 ? Math.round(x).toLocaleString("en-US") + " g" : (a >= 100 ? x.toFixed(0) : a >= 1 ? x.toFixed(1) : x.toFixed(2)) + " g"; };
const lb = (x) => { x = n(x) / LB; return x >= 1 ? x.toFixed(x >= 10 ? 0 : 1) + " lb" : (x * 16).toFixed(x * 16 >= 1 ? 1 : 2) + " oz"; };
const usd = (x) => "$" + n(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
return { IN3, LB, TAX, MILE, n, solid, volume, PLASTERS, plaster, gfrc, kits, landed, STEELS, RODS, rod, tip, drying, steps, g, lb, usd };
