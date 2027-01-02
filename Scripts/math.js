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

// ---- drying: compare the last two weighings. Fewer than two valid readings has no verdict yet.
function drying(ws) {
  const s = (Array.isArray(ws) ? ws : [])
    .filter(x => x && Number.isFinite(x.t) && Number.isFinite(x.g) && x.g > 0)
    .sort((a, b) => a.t - b.t);
  if (s.length < 2) return { s, days: null, rate: null, lost: 0, dry: false };
  const a = s[s.length - 2], b = s[s.length - 1], days = (b.t - a.t) / 864e5;
  const rate = days > 0 ? (a.g - b.g) / a.g * 100 / days : null;
  return { s, days, rate, lost: Math.max(0, s[0].g - b.g), dry: rate !== null && days >= 0.8 && Math.abs(rate) < 0.1 };
}

const steps = (lo, hi, k) => Array.from({ length: k }, (_, i) => k < 2 ? lo : lo * Math.pow(hi / lo, i / (k - 1)));
const g = (x) => { x = n(x); const a = Math.abs(x); return a >= 1000 ? Math.round(x).toLocaleString("en-US") + " g" : (a >= 100 ? x.toFixed(0) : a >= 1 ? x.toFixed(1) : x.toFixed(2)) + " g"; };
const lb = (x) => { x = n(x) / LB; return x >= 1 ? x.toFixed(x >= 10 ? 0 : 1) + " lb" : (x * 16).toFixed(x * 16 >= 1 ? 1 : 2) + " oz"; };
const usd = (x) => "$" + n(x).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---- visual tools: mold block division, linear shrinkage, block vs brush-on
const CM_IN = 2.54, MM_IN = 25.4;
const inToCm = x => n(x) * CM_IN;
const cmToIn = x => n(x) / CM_IN;
const clamp = (v, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, n(v)));
const has = v => v !== undefined && v !== null && v !== "";
// g/mL estimates, labelled as such in the calculators. 1 cu in = IN3 mL, 1 cm3 = 1 mL.
const MOLD_DENS = {
  "Silicone rubber, mixed (est)": 1.12,
  "Set plaster / dental stone (est)": 1.68,
  "Wet plaster mix (est)": 1.9,
  "Epoxy or urethane resin (est)": 1.1,
  "Wax (est)": 0.93,
};
const volMl = (v, unit) => Math.max(0, n(v)) * (unit === "cm" ? 1 : IN3);
const massLb = (v, unit, rho) => volMl(v, unit) * Math.max(0, n(rho)) / LB;
const MASS_G = { g: 1, kg: 1000, oz: 28.3495, lb: LB };
// Catalog package mass in lb for g/kg/oz/lb; returns 0 for unknown or volume-only units.
const massLbs = (qty, unit) => { const f = MASS_G[unit], q = Math.max(0, n(qty)); return f > 0 ? q * f / LB : 0; };

// Pieces sit in one row inside a shared box; wall surrounds all six faces and separates cavities.
function moldBlock(o = {}) {
  const unit = o.unit === "cm" ? "cm" : "in";
  const l = Math.max(0, n(o.l)), w = Math.max(0, n(o.w)), h = Math.max(0, n(o.h));
  const wall = clamp(o.wall, 0, Math.max(l, w, h, 1));
  const fill = clamp(o.fill, 0, 100) / 100;
  const pieceVol = o.mode === "volume" ? Math.max(0, n(o.piece_vol)) : l * w * h * fill;
  const chunks = clamp(o.chunks_percent) / 100, waste = clamp(o.waste_percent) / 100;
  const rho = Math.max(0, n(o.rho, MOLD_DENS["Silicone rubber, mixed (est)"]));
  const maxDiv = Math.min(12, Math.max(1, Math.round(n(o.max_divisions, 6))));
  const div = Math.min(maxDiv, Math.max(1, Math.round(n(o.divisions, 1))));
  const options = Array.from({ length: maxDiv }, (_, i) => {
    const d = i + 1;
    const innerL = d * l + (d - 1) * wall;
    const outer = [innerL + 2 * wall, w + 2 * wall, h + 2 * wall];
    const blockVol = outer[0] * outer[1] * outer[2];
    const displaced = d * pieceVol;
    const moldVol = Math.max(0, blockVol - displaced);
    const mixVol = moldVol * (1 - chunks) * (1 + waste);
    const mixMl = volMl(mixVol, unit), grams = mixMl * rho;
    return {
      divisions: d, outer, inner: [innerL, w, h], blockVol, displaced, moldVol, mixVol, mixMl, grams,
      lb: grams / LB, perPieceVol: moldVol / d, perPieceLb: grams / LB / d,
      fits: (!has(o.max_l) || outer[0] <= n(o.max_l)) && (!has(o.max_w) || outer[1] <= n(o.max_w)) && (!has(o.max_h) || outer[2] <= n(o.max_h)),
      overloaded: displaced > blockVol,
    };
  });
  const pick = options[div - 1];
  return {
    unit, wall, divisions: div, pieceVol, rho, ...pick, options,
    outerCm: pick.outer.map(x => unit === "cm" ? x : inToCm(x)),
    outerIn: pick.outer.map(x => unit === "cm" ? cmToIn(x) : x),
    volumeIn3: pick.mixMl / IN3, volumeCm3: pick.mixMl,
  };
}

// Linear shrinkage p% means fired = wet * (1 - p/100); inverse gives wet needed for a target fired size.
// When dry_percent or fire_percent is supplied, those two stages compound into one effective basis
// and every result in this object uses that basis (never mixing the two).
function shrink(o = {}) {
  const percent = clamp(o.percent, 0, 60);
  const scale = 1 - percent / 100;
  const inverse = scale > 0 ? 1 / scale : 0;
  const dimension = Math.max(0, n(o.dimension));
  const dry = clamp(o.dry_percent, 0, 60), fire = clamp(o.fire_percent, 0, 60);
  const dryScale = 1 - dry / 100, fireScale = 1 - fire / 100;
  const stageScale = dryScale * fireScale;
  const staged = dry > 0 || fire > 0;
  const effectiveScale = staged ? stageScale : scale;
  const effectivePercent = (1 - effectiveScale) * 100;
  const effectiveVolumeLost = (1 - effectiveScale ** 3) * 100;
  const markWet = Math.max(0, n(o.mark_wet)), markFired = Math.max(0, n(o.mark_fired));
  return {
    percent, scale, inverse, dimension,
    afterShrink: dimension * scale, beforeShrink: dimension * inverse,
    areaFactor: scale * scale, volumeLost: (1 - scale ** 3) * 100,
    dryPercent: dry, firePercent: fire, staged, dryScale, fireScale, stageScale, stagePercent: (1 - stageScale) * 100,
    stageAfter: dimension * stageScale, stageBefore: stageScale > 0 ? dimension / stageScale : 0,
    effectiveScale, effectivePercent, effectiveVolumeLost,
    effectiveAfter: dimension * effectiveScale, effectiveBefore: effectiveScale > 0 ? dimension / effectiveScale : 0,
    measuredPercent: markWet > 0 ? clamp((1 - markFired / markWet) * 100, 0, 100) : 0,
  };
}

// Rough surface area of a rounded/imperfect piece from its bounding box: (est)
function approxArea(o = {}) {
  const l = Math.max(0, n(o.l)), w = Math.max(0, n(o.w)), h = Math.max(0, n(o.h));
  return 2 * (l * w + l * h + w * h) * Math.sqrt(clamp(o.fill, 0, 100) / 100);
}

// Same piece, same wall and density: one solid block vs layers brushed over a surface area.
function blockVsBrush(o = {}) {
  const b = moldBlock({ ...o, divisions: 1, max_divisions: 1 });
  const unit = b.unit;
  const area = Math.max(0, has(o.area) ? n(o.area) : approxArea(o));
  const layers = clamp(o.layers, 1, 12);
  const coat = clamp(o.coat_thickness, 0, 5);
  const waste = clamp(o.waste_percent) / 100;
  const costPerLb = Math.max(0, n(o.cost_per_lb));
  const totalThick = layers * coat;
  const brushVol = area * totalThick * (1 + waste);
  const brushLb = massLb(brushVol, unit, b.rho), blockLb = b.lb;
  const blockCost = blockLb * costPerLb, brushCost = brushLb * costPerLb;
  return {
    unit, area, layers, coat, totalThick, rho: b.rho,
    block: { vol: b.mixVol, volIn3: b.volumeIn3, volCm3: b.volumeCm3, lb: blockLb, cost: blockCost, outer: b.outer, wall: b.wall },
    brush: { vol: brushVol, volIn3: volMl(brushVol, unit) / IN3, volCm3: volMl(brushVol, unit), lb: brushLb, cost: brushCost, thickness: totalThick },
    diffLb: blockLb - brushLb, diffCost: blockCost - brushCost,
    cheaper: Math.abs(blockLb - brushLb) < 0.01 ? "About the same" : blockLb > brushLb ? "Brush-on" : "Block",
    ratio: brushLb > 0 ? blockLb / brushLb : 0,
  };
}

// ---- wood: board feet, volume, waste, packs and landed cost
// 1 board foot = 144 cu in = 1/12 cu ft, using nominal rough dimensions.
const BD_FT_ML = 144 * IN3;
const WOOD_VOL = { "bd ft": BD_FT_ML, "cu in": IN3, "cu ft": 12 * BD_FT_ML, mL: 1, L: 1000, "cm³": 1, gal: 3785.41 };
const boardFeet = (tIn, wIn, lFt) => Math.max(0, n(tIn)) * Math.max(0, n(wIn)) * Math.max(0, n(lFt)) / 12;
const boardFeetIn = (tIn, wIn, lIn) => Math.max(0, n(tIn)) * Math.max(0, n(wIn)) * Math.max(0, n(lIn)) / 144;
const linearFeet = (lFt, qty = 1) => Math.max(0, n(lFt)) * Math.max(0, n(qty));
const linearCost = (lFt, pricePerLinFt, qty = 1) => linearFeet(lFt, qty) * Math.max(0, n(pricePerLinFt));
const volumeConvert = (amount, from, to) => {
  const a = Math.max(0, n(amount)), f = WOOD_VOL[from], t = WOOD_VOL[to];
  return f > 0 && t > 0 ? a * f / t : 0;
};
// Waste is a fraction of what you buy: gross * (1 - waste%) = net. Capped at 90%.
const wasteGross = (need, wastePercent) => {
  const w = clamp(wastePercent, 0, 90) / 100, net = Math.max(0, n(need));
  return net / (1 - w);
};
// Round a requirement up or to the nearest whole board/pack (size = one board's or pack's measure).
function packRound(need, size, mode = "up") {
  const net = Math.max(0, n(need)), unit = Math.max(0, n(size));
  if (net <= 0 || unit <= 0) return { packs: 0, size: unit, total: 0, short: 0, extra: 0 };
  const raw = net / unit;
  const packs = mode === "nearest" ? Math.round(raw) : mode === "down" ? Math.floor(raw) : Math.ceil(raw);
  const total = packs * unit;
  return { packs, size: unit, total, short: Math.max(0, net - total), extra: Math.max(0, total - net) };
}
// Additive landed cost: price + shipping + sales tax on price (optionally on shipping too).
function landedCost(o = {}, taxPercent = TAX * 100) {
  const price = Math.max(0, n(o.price)), shipping = Math.max(0, n(o.shipping)),
    rate = clamp(has(taxPercent) ? taxPercent : TAX * 100, 0, 100) / 100,
    tax = (price + (o.taxShipping ? shipping : 0)) * rate, qty = Math.max(0, n(o.qty, 1));
  return { price, shipping, taxRate: rate * 100, tax, total: price + shipping + tax, each: qty > 0 ? (price + shipping + tax) / qty : 0 };
}
// Composite for the Wood calculator: geometry -> board feet -> waste -> packs -> landed cost.
// item: { mode: "piece"|"bf"|"linft"|"pack", price, t_in, w_in, l_ft, boards, shipping, name, source, date, label, url }
function woodCost(o = {}, item = null) {
  const it = item || {};
  const mode = ["piece", "bf", "linft", "pack"].includes(it.mode) ? it.mode : "bf";
  const t = Math.max(0, n(o.thickness_in)), w = Math.max(0, n(o.width_in)), l = Math.max(0, n(o.length_ft));
  const qty = Math.max(0, n(o.qty, 1)), waste = clamp(o.waste_percent, 0, 90);
  const round = o.round === "nearest" ? "nearest" : o.round === "down" ? "down" : "up";
  // An omitted unit means "whole boards / packs" for every price mode (piece, bf, linft, pack),
  // so per-bd-ft and per-linear-ft listings never silently fall back to exact fractional billing.
  const defUnit = mode === "pack" ? "pack" : "board";
  const unit = ["exact", "board", "pack"].includes(o.unit) ? o.unit : defUnit;
  const price = Math.max(0, n(it.price));
  const pieceBf = boardFeet(it.t_in, it.w_in, it.l_ft) || boardFeet(t, w, l);
  const boardsPerPack = Math.max(1, Math.round(n(it.boards, 1)));
  const packBf = Math.max(0, n(it.packBf)) || pieceBf * boardsPerPack;
  const userBf = boardFeet(t, w, l);
  const netBf = userBf * qty, netLf = linearFeet(l, qty);
  const grossBf = wasteGross(netBf, waste), grossLf = wasteGross(netLf, waste);
  const measure = mode === "linft" ? grossLf : grossBf;
  const boardUnit = mode === "linft" ? (Math.max(0, n(it.l_ft)) || Math.max(0, n(l))) : (userBf || pieceBf);
  const packUnit = mode === "linft" ? (Math.max(0, n(it.l_ft)) || Math.max(0, n(l))) * boardsPerPack : packBf;
  const size = unit === "exact" ? 0 : unit === "pack" ? (packUnit || boardUnit)
    : (mode === "piece" || mode === "pack" ? pieceBf : boardUnit);
  const pr = size > 0 ? packRound(measure, size, round) : null;
  const billable = pr ? pr.total : measure;
  const packs = pr ? pr.packs : 0;
  const purchaseUnit = unit === "exact" ? (mode === "linft" ? "lin ft" : "bd ft") : unit === "pack" ? "packs" : "boards";
  const material = mode === "piece" ? (pieceBf > 0 ? billable / pieceBf : 0) * price
    : mode === "pack" ? (packBf > 0 ? billable / packBf : 0) * price
    : billable * price;
  const shipping = has(o.shipping_override) ? Math.max(0, n(o.shipping_override)) : Math.max(0, n(it.shipping));
  const taxPercent = has(o.tax_percent) ? o.tax_percent : TAX * 100;
  const cost = landedCost({ price: material, shipping, qty }, taxPercent);
  return {
    mode, unit, purchaseUnit, round, wastePercent: waste, taxPercent: cost.taxRate, netBf, netLf, grossBf, grossLf,
    billable, packs, size, short: pr ? pr.short : 0, extra: pr ? pr.extra : 0,
    boards: mode === "piece" || mode === "pack" ? (pieceBf > 0 ? billable / pieceBf : 0) : qty,
    material, shipping: cost.shipping, tax: cost.tax, landed: cost.total,
    perBoard: qty > 0 ? cost.total / qty : 0,
    pricePerBf: grossBf > 0 ? material / grossBf : 0, pricePerLinFt: grossLf > 0 ? material / grossLf : 0,
    cuIn: volumeConvert(grossBf, "bd ft", "cu in"), cuFt: volumeConvert(grossBf, "bd ft", "cu ft"),
    liters: volumeConvert(grossBf, "bd ft", "L"),
    itemName: it.name || "", source: it.source || "", date: it.date || "", label: it.label || "", url: it.url || "",
  };
}

// ---- resin: volume/ratio/density/filler -> weighed parts. Validates every divisor first.
// Returns field-specific errors instead of NaN, Infinity or negative batch amounts.
function resin(o = {}) {
  const ratio_by = o.ratio_by === "Weight" ? "Weight" : "Volume";
  const num = v => { const x = parseFloat(v); return Number.isFinite(x) ? x : NaN; };
  const empty = (errors) => ({
    valid: false, errors, ratio_by, volume: 0, percentFiller: 0, rho: 0,
    total: 0, resin: 0, partA: 0, partB: 0, partAMl: 0, partBMl: 0, filler: 0, fillerMl: 0,
  });
  const errors = [];
  const volume = num(o.volume), a = num(o.part_a), b = num(o.part_b);
  const da = num(o.density_a), db = num(o.density_b);
  const f = num(o.filler_percent) / 100, fd = num(o.filler_density);
  if (!(volume > 0) || volume > 1e9) errors.push({ field: "volume", message: "Enter a mold volume above 0 mL." });
  if (!(a > 0) || a > 1e9) errors.push({ field: "part_a", message: "Part A of the ratio must be greater than 0." });
  if (!(b > 0) || b > 1e9) errors.push({ field: "part_b", message: "Part B of the ratio must be greater than 0." });
  if (!(da > 0) || da > 100) errors.push({ field: "density_a", message: "Density A must be between 0 and 100 g/mL." });
  if (!(db > 0) || db > 100) errors.push({ field: "density_b", message: "Density B must be between 0 and 100 g/mL." });
  if (!Number.isFinite(f) || f < 0 || f >= 0.85) errors.push({ field: "filler_percent", message: "Filler must be 0 to under 85% of total weight." });
  if (f > 0 && (!(fd > 0) || fd > 100)) errors.push({ field: "filler_density", message: "Enter the filler's density above 0 g/mL." });
  if (errors.length) return empty(errors);
  const wa = ratio_by === "Volume" ? a * da : a, wb = ratio_by === "Volume" ? b * db : b;
  const va = ratio_by === "Volume" ? a : a / da, vb = ratio_by === "Volume" ? b : b / db;
  const sumW = wa + wb, sumV = va + vb, rho = sumW / sumV;
  const effFd = f > 0 ? fd : 1;
  const denom = (1 - f) / rho + f / effFd;
  if (![wa, wb, va, vb, sumW, sumV, rho, denom].every(x => Number.isFinite(x) && x > 0)) {
    return empty([{ field: "ratio", message: "The ratio and densities don't give a usable density. Check them." }]);
  }
  const total = volume / denom, res = total * (1 - f);
  const partA = res * wa / sumW, partB = res * wb / sumW, filler = total * f;
  const partAMl = partA / da, partBMl = partB / db, fillerMl = filler / effFd;
  const out = {
    valid: true, errors: [], ratio_by, volume, percentFiller: f * 100, rho,
    total, resin: res, partA, partB, partAMl, partBMl, filler, fillerMl,
  };
  const nums = Object.entries(out).filter(([, v]) => typeof v === "number");
  if (!nums.every(([, v]) => Number.isFinite(v) && v >= 0)) {
    return empty([{ field: "ratio", message: "These inputs give an out-of-range batch. Check the numbers." }]);
  }
  return out;
}

// ---- 3D model designer: canonical-mm geometry, estimates, OpenSCAD source, export brief
const MODEL_PRESETS = ["Mold box blank", "Plaque / tile", "Cylinder", "Tapered base"];
const MODEL_FN = 96;
const MODEL_EPS = 0.1;
const MODEL_MAX_DIM = 1e7;

// Lowercase [a-z0-9][a-z0-9-]{0,63}: trim, lowercase, runs of other chars -> '-',
// strip edge hyphens, truncate, and return "model" when empty.
function modelSlug(name) {
  let raw = "";
  try { raw = name === undefined || name === null ? "" : String(name); } catch (_) { raw = ""; }
  const s = raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 64).replace(/-+$/g, "");
  return /^[a-z0-9][a-z0-9-]{0,63}$/.test(s) ? s : "model";
}

const r6 = (x) => {
  if (!Number.isFinite(x)) return 0;
  const v = Math.abs(x) < 1e300 ? Math.round(x * 1e6) / 1e6 : x;
  return Object.is(v, -0) ? 0 : v;
};
const modelNum = (v) => has(v) ? n(v, NaN) : NaN;
const modelFmt = (x) => String(r6(x));
const modelText = (v, fallback = "not supplied") => {
  let s = "";
  try { s = v === undefined || v === null ? "" : String(v); } catch (_) { s = ""; }
  const clean = s.replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ").trim().slice(0, 240).trim();
  return clean || fallback;
};

function model3D(options = {}) {
  const o = options && typeof options === "object" ? options : {};
  const slug = modelSlug(o.model_name);
  const preset = typeof o.preset === "string" ? o.preset : "";
  const unit = o.unit === "in" ? "in" : "mm";
  const u = unit === "in" ? MM_IN : 1;
  const errors = [], warnings = [];

  const fail = (errs) => ({
    valid: false, errors: errs.length ? errs : ["Invalid model input."], warnings: [],
    slug, preset,
    dimensionsMm: {}, bboxMm: { min: [0, 0, 0], max: [0, 0, 0], size: [0, 0, 0] },
    materialVolumeMm3: 0, cavityVolumeMm3: 0, volumeCm3: 0,
    hasWeight: false, weightG: 0, hasCost: false, cost: 0,
    expected: {
      schema: 1, preset, units: "mm", dimensions_mm: {},
      bbox_mm: { min: [0, 0, 0], max: [0, 0, 0], size: [0, 0, 0] },
      material_volume_mm3: 0, cavity_volume_mm3: 0, curve_segments: MODEL_FN,
    },
  });

  if (!MODEL_PRESETS.includes(preset)) {
    return fail([`Unknown preset "${modelText(preset, "")}"; choose one of ${MODEL_PRESETS.join(", ")}.`]);
  }

  const keys = preset === "Mold box blank" ? ["length", "width", "height", "wall", "bottom"]
    : preset === "Plaque / tile" ? ["length", "width", "height"]
    : preset === "Cylinder" ? ["diameter", "height"]
    : ["diameter", "top_diameter", "height"];
  const dims = {};
  for (const k of keys) {
    const v = modelNum(o[k]);
    if (!Number.isFinite(v)) { errors.push(`${k} must be a finite number in ${unit}.`); continue; }
    const mm = v * u;
    if (!Number.isFinite(mm) || Math.abs(mm) > MODEL_MAX_DIM) {
      errors.push(`${k} is too large for reliable geometry calculation.`); continue;
    }
    const nonNegative = (preset === "Mold box blank" && (k === "wall" || k === "bottom"))
      || (preset === "Tapered base" && (k === "diameter" || k === "top_diameter"));
    if (nonNegative) {
      if (mm < 0) { errors.push(`${k} must be 0 or greater in mm.`); continue; }
    } else if (mm <= 0) {
      errors.push(`${k} must be greater than 0 in ${unit}.`); continue;
    }
    dims[k] = r6(mm);
  }
  if (errors.length) return fail(errors);

  if (preset === "Mold box blank") {
    if (dims.length <= 2 * dims.wall) errors.push("Mold wall consumes X dimension: length must exceed 2 × wall.");
    if (dims.width <= 2 * dims.wall) errors.push("Mold wall consumes Y dimension: width must exceed 2 × wall.");
    if (dims.height <= dims.bottom) errors.push("Mold bottom consumes Z dimension: height must exceed bottom.");
  } else if (preset === "Tapered base") {
    if (dims.diameter <= 0 && dims.top_diameter <= 0) {
      errors.push("Tapered base requires at least one positive diameter.");
    }
  }
  if (errors.length) return fail(errors);

  let bbox, materialVolumeMm3, cavityVolumeMm3 = 0;
  if (preset === "Mold box blank") {
    const { length: L, width: W, height: H, wall: t, bottom: b } = dims;
    bbox = { min: [-L / 2, -W / 2, 0], max: [L / 2, W / 2, H], size: [L, W, H] };
    cavityVolumeMm3 = (L - 2 * t) * (W - 2 * t) * (H - b);
    materialVolumeMm3 = L * W * H - cavityVolumeMm3;
  } else if (preset === "Plaque / tile") {
    const { length: L, width: W, height: H } = dims;
    bbox = { min: [-L / 2, -W / 2, 0], max: [L / 2, W / 2, H], size: [L, W, H] };
    materialVolumeMm3 = L * W * H;
  } else if (preset === "Cylinder") {
    const { diameter: D, height: H } = dims;
    bbox = { min: [-D / 2, -D / 2, 0], max: [D / 2, D / 2, H], size: [D, D, H] };
    materialVolumeMm3 = Math.PI * (D / 2) ** 2 * H;
  } else {
    const { diameter: D1, top_diameter: D2, height: H } = dims;
    const r1 = D1 / 2, r2 = D2 / 2, D = Math.max(D1, D2);
    bbox = { min: [-D / 2, -D / 2, 0], max: [D / 2, D / 2, H], size: [D, D, H] };
    materialVolumeMm3 = Math.PI * H * (r1 * r1 + r1 * r2 + r2 * r2) / 3;
  }
  const raws = [...bbox.min, ...bbox.max, ...bbox.size, materialVolumeMm3, cavityVolumeMm3];
  if (!raws.every(Number.isFinite)) return fail(["Calculated geometry is not finite."]);
  bbox = { min: bbox.min.map(r6), max: bbox.max.map(r6), size: bbox.size.map(r6) };
  materialVolumeMm3 = r6(materialVolumeMm3);
  cavityVolumeMm3 = r6(cavityVolumeMm3);
  const volumeCm3 = r6(materialVolumeMm3 / 1000);

  let density = modelNum(o.density_g_cm3);
  let price = modelNum(o.price_per_kg);
  density = Number.isFinite(density) && density > 0 ? density : 0;
  price = Number.isFinite(price) && price > 0 ? price : 0;
  let weightRaw = volumeCm3 * density;
  if (!Number.isFinite(weightRaw)) {
    warnings.push("Density is too large for a finite weight estimate; estimate omitted.");
    density = 0; weightRaw = 0;
  }
  const hasWeight = density > 0;
  const weightG = hasWeight ? r6(weightRaw) : 0;
  let costRaw = hasWeight && price > 0 ? weightG / 1000 * price : 0;
  if (!Number.isFinite(costRaw)) {
    warnings.push("Price is too large for a finite material estimate; estimate omitted.");
    price = 0; costRaw = 0;
  }
  const hasCost = hasWeight && price > 0;
  const cost = hasCost ? r6(costRaw) : 0;

  warnings.push("Geometry only: no draft, parting line, undercut removal or print orientation is derived here.");
  if (hasWeight) warnings.push(`Weight is a user-entered estimate from density ${modelFmt(density)} g/cm³, not a measured mass.`);
  if (hasCost) warnings.push("Material estimate uses user-entered price per kg; excludes tax, shipping, print time, supports, failures, and labor.");

  const limitRaw = modelText(o.printer_limit_mm, "");
  if (limitRaw) {
    const m = /^(\d+(?:\.\d+)?)\s*[xX×]\s*(\d+(?:\.\d+)?)\s*[xX×]\s*(\d+(?:\.\d+)?)$/.exec(limitRaw);
    const lim = m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
    if (!lim || !lim.every(x => x > 0 && Number.isFinite(x))) {
      warnings.push(`Printer limit "${limitRaw}" could not be parsed as positive XxYxZ mm; kept in the brief with no fit claim.`);
    } else {
      const sz = bbox.size;
      const over = sz.some((v, i) => v > lim[i]);
      warnings.push(over
        ? `Printer limit ${lim.join("x")} mm exceeded by bounding size ${sz.join("x")} mm in the stated orientation; no auto-rotation.`
        : `Printer limit ${lim.join("x")} mm: bounding size ${sz.join("x")} mm fits in the stated orientation.`);
    }
  }

  return {
    valid: true, errors: [], warnings, slug, preset,
    dimensionsMm: dims, bboxMm: bbox,
    materialVolumeMm3, cavityVolumeMm3, volumeCm3,
    hasWeight, weightG, hasCost, cost,
    expected: {
      schema: 1, preset, units: "mm", dimensions_mm: { ...dims },
      bbox_mm: { min: [...bbox.min], max: [...bbox.max], size: [...bbox.size] },
      material_volume_mm3: materialVolumeMm3,
      cavity_volume_mm3: cavityVolumeMm3,
      curve_segments: MODEL_FN,
    },
  };
}

function openScad(options = {}, result = null) {
  const r = result && typeof result === "object" ? result : model3D(options);
  if (!r || !r.valid || !r.expected) return "";
  const e = r.expected, d = e.dimensions_mm;
  const lines = [
    `// STUDIO_MODEL: ${JSON.stringify(e)}`,
    `// Model: ${r.slug}`,
    `// Units: mm (canonical); preset: ${e.preset}.`,
    `// Editable OpenSCAD source generated by Studio Supplies 3D model designer; this is not an STL.`,
    `// Fabrication caveats: no draft, parting line, undercut removal or print orientation is derived here.`,
    ``,
  ];
  let body;
  if (e.preset === "Mold box blank") {
    body = [
      `L = ${modelFmt(d.length)};`,
      `W = ${modelFmt(d.width)};`,
      `H = ${modelFmt(d.height)};`,
      `wall = ${modelFmt(d.wall)};`,
      `bottom = ${modelFmt(d.bottom)};`,
      `cavity_L = L - 2 * wall;`,
      `cavity_W = W - 2 * wall;`,
      `cavity_H = H - bottom + ${MODEL_EPS}; // 0.1 mm Boolean epsilon, top face only`,
      ``,
      `difference() {`,
      `  translate([0, 0, H / 2]) cube([L, W, H], center = true);`,
      `  translate([0, 0, bottom + cavity_H / 2]) cube([cavity_L, cavity_W, cavity_H], center = true);`,
      `}`,
    ];
  } else if (e.preset === "Plaque / tile") {
    body = [
      `L = ${modelFmt(d.length)};`,
      `W = ${modelFmt(d.width)};`,
      `H = ${modelFmt(d.height)};`,
      ``,
      `translate([0, 0, H / 2]) cube([L, W, H], center = true);`,
    ];
  } else if (e.preset === "Cylinder") {
    body = [
      `$fn=${MODEL_FN};`,
      `D = ${modelFmt(d.diameter)};`,
      `H = ${modelFmt(d.height)};`,
      ``,
      `cylinder(h = H, d = D, center = false);`,
    ];
  } else if (e.preset === "Tapered base") {
    body = [
      `$fn=${MODEL_FN};`,
      `D1 = ${modelFmt(d.diameter)};`,
      `D2 = ${modelFmt(d.top_diameter)};`,
      `H = ${modelFmt(d.height)};`,
      ``,
      `cylinder(h = H, d1 = D1, d2 = D2, center = false);`,
    ];
  } else return "";
  return lines.concat(body).join("\n") + "\n";
}

function modelRequest(options = {}, result = null) {
  const o = options && typeof options === "object" ? options : {};
  const r = result && typeof result === "object" ? result : model3D(o);
  if (!r || !r.valid || !r.expected) return "";
  const e = r.expected, d = e.dimensions_mm, sz = e.bbox_mm.size;
  const unit = o.unit === "in" ? "in" : "mm";
  const purpose = modelText(o.purpose, "not supplied");
  const material = modelText(o.material, "not supplied");
  const parting = modelText(o.parting_line, "not supplied");
  const undercuts = modelText(o.undercuts, "not supplied");
  const limit = modelText(o.printer_limit_mm, "not supplied");
  const project = modelText(o.project_path, "not selected");
  const dimLine = Object.entries(d).map(([k, v]) => `${k}=${modelFmt(v)} mm`).join(", ");
  const lines = [
    `# 3D model export request — ${r.slug}`,
    ``,
    `Status: source-only brief; no STL, renders, or project embed have been created yet.`,
    `Purpose: ${purpose}`,
    `Source path: Assets/Models/${r.slug}.scad`,
    `Project path: ${project}`,
    `Preset: ${e.preset} | Input unit: ${unit} | Canonical geometry unit: mm`,
    `Dimensions (canonical mm): ${dimLine}`,
    `Bounding size (mm): ${sz.map(modelFmt).join(" x ")}`,
  ];
  if (e.preset === "Mold box blank") {
    lines.push(`Mold wall / bottom: wall=${modelFmt(d.wall)} mm; bottom=${modelFmt(d.bottom)} mm`);
  }
  lines.push(
    `Material / process: ${material}`,
    `Parting line: ${parting}`,
    `Undercuts: ${undercuts}`,
    `Expected analytic material volume: ${modelFmt(e.material_volume_mm3)} mm³ (${modelFmt(r.volumeCm3)} cm³)`,
  );
  if (e.preset === "Mold box blank") {
    lines.push(`Expected analytic cavity capacity: ${modelFmt(e.cavity_volume_mm3)} mm³`);
  }
  const density = modelNum(o.density_g_cm3);
  const price = modelNum(o.price_per_kg);
  if (r.hasWeight) {
    lines.push(`Density (user estimate): ${modelFmt(density)} g/cm³; estimated weight: ${modelFmt(r.weightG)} g`);
  }
  if (r.hasCost) {
    lines.push(`Price (user estimate): ${modelFmt(price)} per kg; Material estimate: ${modelFmt(r.cost)} (excludes tax, shipping, print time, supports, failures, and labor)`);
  }
  lines.push(`Printer limit: ${limit}`);
  for (const w of r.warnings) if (w.startsWith("Printer limit")) lines.push(`Printer limit status: ${w}`);
  lines.push(
    ``,
    `Ask before any custom modeling; do not infer missing dimensions or invent material specifications.`,
    `Required outputs: editable source, checked binary STL, three renders (isometric, front, top), measured mesh size and volume, watertight result, and all output paths.`,
    `Shell quoting of arbitrary user-supplied paths is left to the caller; this brief does not pre-quote them.`,
    ``,
    `Export CLI shape (from working directory /home/jackson/Projects/claude-price-source):`,
    "```text",
    'python3 tools/model_export.py \\',
    '  --vault "/home/jackson/Documents/Art/Studio Supplies" \\',
    `  --scad "Assets/Models/${r.slug}.scad" \\`,
    `  --slug ${r.slug} \\`,
    '  --project "Projects/' + "<" + 'Project>.md" \\',
    '  [--openscad /path/to/openscad] \\',
    '  [--build-limit XxYxZ] \\',
    '  [--replace] [--keep-build]',
    "```",
    ``,
  );
  return lines.join("\n");
}

return { IN3, LB, TAX, MILE, n, solid, volume, PLASTERS, plaster, gfrc, kits, landed, STEELS, RODS, rod, tip, drying, steps, g, lb, usd, CM_IN, MM_IN, inToCm, cmToIn, clamp, has, MOLD_DENS, volMl, massLb, MASS_G, massLbs, moldBlock, shrink, approxArea, blockVsBrush, BD_FT_ML, WOOD_VOL, boardFeet, boardFeetIn, linearFeet, linearCost, volumeConvert, wasteGross, packRound, landedCost, woodCost, resin, modelSlug, model3D, openScad, modelRequest };
