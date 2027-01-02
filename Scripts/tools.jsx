const K = await dc.require("Scripts/kit.jsx");
const { M, A, useSaved, Num, Pick, Check, Tabs, Text, Panel, App, Big, Table, Notes, Bars, Go, Btn, useCatalog, best, setStatus, saveTest, today, copy, say } = K;
const { g, lb, usd, n } = M;
const { Size, sizeVol, SIZE, SaveMix } = await dc.require("Scripts/mixes.jsx");

// ===== Silicone
const RUB = {
  "Mold Star 30": { ci: 24.7, re: /^Mold Star 30/, type: "Platinum", pour: true, brush: false, work: "45 min", demold: "6 h" },
  "Rebound 25": { ci: 23.5, re: /^Rebound 25/, type: "Platinum", pour: false, brush: true, work: "20 min", demold: "6 h" },
  "Dragon Skin (soft)": { ci: 25.6, re: /^Dragon Skin/, type: "Platinum", pour: true, brush: true, thick: true, work: "Check the label", demold: "Check the label" },
  "Mold Max 30": { ci: 24, re: /^Mold Max 30/, type: "Tin", pour: true, brush: true, thick: true, work: "45 min", demold: "24 h" },
  "OOMOO 30": { ci: 20.6, re: /^OOMOO/, type: "Tin", pour: true, brush: false, work: "30 min", demold: "6 h" },
  "BBDINO 30A (off-brand)": { ci: 24, re: /^BBDINO/, type: "Platinum", pour: true, brush: false, work: "Check the label", demold: "Check the label" },
};
function Silicone() {
  const [s, set, reset] = useSaved({ mold: "Poured block", rubber: "Mold Star 30", obj_l: 4, obj_w: 3, obj_h: 3, margin_in: 0.5, object_fill: 45, brush_area_sq_in: 200, brush_thickness_in: 0.3, layers: 4, chunk_percent: 0, waste_percent: 12, surface: "Sulfur-free oil clay", cast: "Plaster", casts_wanted: 10 });
  const c = useCatalog(), r = RUB[s.rubber] ?? RUB["Mold Star 30"], pour = s.mold !== "Brushed skin", m = n(s.margin_in);
  const box = (n(s.obj_l) + 2 * m) * (n(s.obj_w) + 2 * m) * (n(s.obj_h) + (s.mold === "Two-part block" ? 2 : 1) * m + (s.mold === "Two-part block" ? 0 : m)), obj = n(s.obj_l) * n(s.obj_w) * n(s.obj_h) * n(s.object_fill) / 100;
  const ci = Math.max(0, pour ? box - obj : n(s.brush_area_sq_in) * n(s.brush_thickness_in)) * (1 - (pour ? n(s.chunk_percent) / 100 : 0)), need = ci / r.ci * (1 + n(s.waste_percent) / 100);
  const offers = c.filter(p => p.category === "Silicone" && r.re.test(p.item)).map(p => ({ ...p, qty: p.unit === "lb" && p.qty ? p.qty : 2, guess: !(p.unit === "lb" && p.qty) })), k = M.kits(need, offers);
  const shell = n(s.brush_area_sq_in) * 0.5 * 16.387 * 1.414;
  return <App reset={reset}><div className="sc-cols"><Panel title="Mold">
    <Pick s={s} set={set} k="mold" label="Kind of mold" options={["Poured block", "Two-part block", "Brushed skin"]} />
    {pour ? <><Num s={s} set={set} k="obj_l" label="Original: length" unit="in" /><Num s={s} set={set} k="obj_w" label="Width" unit="in" /><Num s={s} set={set} k="obj_h" label="Height" unit="in" /><Num s={s} set={set} k="object_fill" label="How full is that box?" hint="Figure 30-50, head about 50, brick 100" unit="%" slide min={10} max={100} step={5} /><Num s={s} set={set} k="margin_in" label="Rubber around it" unit="in" slide min={0.25} max={1.5} step={0.125} /><Num s={s} set={set} k="chunk_percent" label="Old silicone chunks" hint="Fills space for free" unit="%" slide max={40} step={5} /></>
      : <><Num s={s} set={set} k="brush_area_sq_in" label="Surface area" hint="Life-size head: about 350" unit="sq in" /><Num s={s} set={set} k="brush_thickness_in" label="Total thickness" unit="in" slide min={0.15} max={0.6} step={0.05} /><Num s={s} set={set} k="layers" label="Coats" slide min={2} max={6} step={1} /></>}
    <Num s={s} set={set} k="waste_percent" label="Left in the cup" unit="%" slide max={30} step={1} /></Panel>
    <Panel title="Rubber"><Pick s={s} set={set} k="rubber" label="Silicone" hint={`${r.type}. Working time: ${r.work}`} options={Object.keys(RUB)} /><Pick s={s} set={set} k="surface" label="Original is made of" options={["Sulfur-free oil clay", "Oil clay with sulfur", "Water clay", "Plaster", "Wood", "Resin 3D print", "PLA 3D print", "Skin"]} /><Pick s={s} set={set} k="cast" label="You'll cast" options={["Plaster", "Cement", "Wax", "Resin", "Silicone"]} /><Num s={s} set={set} k="casts_wanted" label="How many casts?" /></Panel></div>
    <Big items={[["Silicone", need.toFixed(1) + " lb", g(need * M.LB)], k && ["Cheapest to buy", usd(k.cost), k.pick.map(([q, p]) => `${q} × ${p.item}`).join(" + ")], k && ["Per cast", usd(k.cost / Math.max(1, n(s.casts_wanted)))], pour ? ["Box, inside", `${n(s.obj_l) + 2 * m} × ${n(s.obj_w) + 2 * m} × ${n(s.obj_h) + 2 * m} in`] : ["Each coat", g(need * M.LB / Math.max(1, n(s.layers))), `then a 1/2 in plaster shell: about ${lb(shell)}`]]} />
    {!k && <p>No price for this rubber in your database yet.</p>}
    <Notes items={[
      pour && !r.pour && ["stop", `${s.rubber} is a brush-on rubber. Too thick to pour well.`],
      !pour && !r.brush && ["stop", `${s.rubber} is for pouring, not brushing. Use Rebound 25.`],
      !pour && r.thick && ["tip", "Needs a thickener such as Thi-Vex to hold on walls."],
      r.type === "Platinum" && /with sulfur/.test(s.surface) && ["stop", "Platinum silicone won't cure on sulfur clay, even sealed. Use tin silicone or change clay."],
      r.type === "Platinum" && /Resin 3D/.test(s.surface) && ["warn", "Resin prints often stop the cure. Wash, fully cure, seal, and test a hidden spot."],
      r.type === "Platinum" && s.surface === "Wood" && ["warn", "Some woods stop the cure. Seal, then test."],
      s.surface === "Skin" && ["stop", "None of these. Use alginate made for skin."],
      /Plaster|Water clay|Wood/.test(s.surface) && ["tip", "Porous: seal it first, then use a release made for silicone molds."],
      s.cast === "Silicone" && ["stop", "Silicone bonds to silicone. You need a proper release, or another mold material."],
      r.type === "Tin" && s.cast === "Resin" && ["warn", "Tin molds wear out faster with resin. Platinum lasts longer."],
      pour && m < 0.375 && ["warn", "Under 3/8 in of rubber tears easily."],
      n(s.chunk_percent) > 0 && ["tip", "Only chunks of the same type, clean, and kept away from the surface."],
      /BBDINO/.test(s.rubber) && ["warn", "Off-brand. Test a small kit first."],
      k && k.pick.some(([, p]) => p.guess) && ["tip", "I assumed the trial kit is about 2 lb. Check its label."],
      ["tip", "Mix by the ratio on your own kit. Some go by volume, others by weight."]]} /><div className="sc-actions"><K.SaveTo mix={{ title: s.rubber + " mold", family: "silicone", items: [{ n: s.rubber, g: need * M.LB }] }} /></div></App>;
}

// ===== Clay
function Clay() {
  const [s, set, reset] = useSaved({ finished_size_in: 20, width_in: 10, depth_in: 8, shrinkage_percent: 8, mark_wet_mm: 100, mark_fired_mm: 92, wall_in: 0.5, cover: 100, kiln_in: 18, armature: false });
  const k = 1 - n(s.shrinkage_percent) / 100, up = x => (n(x) / k), H = up(s.finished_size_in), W = up(s.width_in), D = up(s.depth_in), m = n(s.mark_wet_mm) ? (1 - n(s.mark_fired_mm) / n(s.mark_wet_mm)) * 100 : 0;
  const shell = M.volume("Dome", W, D, H, n(s.wall_in)) * 1.9;
  return <App reset={reset}><div className="sc-cols"><Panel title="Finished piece"><Num s={s} set={set} k="finished_size_in" label="Height" unit="in" /><Num s={s} set={set} k="width_in" label="Width" unit="in" /><Num s={s} set={set} k="depth_in" label="Depth" unit="in" /><Num s={s} set={set} k="shrinkage_percent" label="Total shrinkage" hint="Wet to fired" unit="%" slide max={18} step={0.5} /><Num s={s} set={set} k="wall_in" label="Wall thickness" unit="in" slide min={0.25} max={1.5} step={0.125} /><Num s={s} set={set} k="kiln_in" label="Kiln inside height" unit="in" /><Check s={s} set={set} k="armature" label="Metal armature inside?" /></Panel>
    <Panel title="Measure your own clay"><p>Scratch a 100 mm line in a wet tile. Fire it, then measure the line.</p><Num s={s} set={set} k="mark_wet_mm" label="Wet line" unit="mm" /><Num s={s} set={set} k="mark_fired_mm" label="Fired line" unit="mm" /><p><b>{m.toFixed(1)}% shrinkage</b></p><Btn on={() => m > 0 && m < 30 ? set("shrinkage_percent", Math.round(m * 10) / 10) : say("Check the two lines")}>Use this</Btn></Panel></div>
    <Big items={[["Make it", H.toFixed(1) + " in tall", `${W.toFixed(1)} × ${D.toFixed(1)} in`], ["Volume lost", ((1 - k ** 3) * 100).toFixed(0) + "%"], ["Wet clay, hollow", lb(shell), "rough, for a rounded form"]]} />
    <Table head={["Finished", "Make it"]} rows={[1, 2, 4, 6, 12, 24].map(x => [x + " in", up(x).toFixed(2) + " in"])} />
    <Notes items={[s.armature && ["stop", "Clay shrinks and metal doesn't, so it will crack. Remove the armature before drying, or don't fire it."], n(s.finished_size_in) > n(s.kiln_in) - 1 && ["warn", "Too tall for that kiln with room to spare. Cut it leather-hard and join it after firing."], H > n(s.kiln_in) && n(s.finished_size_in) <= n(s.kiln_in) - 1 && ["warn", "Fits only after shrinking. It must fit when it goes in."], n(s.wall_in) > 1 && ["warn", "Thick walls trap steam and can burst. Dry for weeks and fire slowly."], n(s.shrinkage_percent) > 12 && ["tip", "High shrinkage: dry slowly under plastic, on newspaper so it can slide."]]} />
    {SaveMix("Clay piece", "other", [{ n: "Wet clay", g: shell }])}</App>;
}

// ===== Landed cost
function Landed() {
  const blank = i => ({ [`name_${i}`]: ["Online", "Local", "", ""][i - 1], [`price_${i}`]: [35, 60, 0, 0][i - 1], [`ship_${i}`]: [30, 0, 0, 0][i - 1], [`miles_${i}`]: [0, 12, 0, 0][i - 1], [`qty_${i}`]: [25, 25, 0, 0][i - 1] });
  const [s, set, reset] = useSaved({ offers: 2, unit: "lb", tax_percent: 8.81, cost_per_mile: 0.3, hour_value: 0, need: 25, ...blank(1), ...blank(2), ...blank(3), ...blank(4) });
  const N = [1, 2, 3, 4].slice(0, n(s.offers, 2)), c = useCatalog();
  const calc = N.map(i => { const q = n(s["qty_" + i]), packs = q > 0 ? Math.max(1, Math.ceil(n(s.need) / q)) : 1; const r = M.landed({ price: n(s["price_" + i]) * packs, ship: n(s["ship_" + i]) * packs, miles: s["miles_" + i], qty: q * packs }, n(s.tax_percent), n(s.cost_per_mile), n(s.hour_value)); return { name: s["name_" + i] || "Offer " + i, packs, q: q * packs, ...r }; }).filter(r => r.total > 0).sort((a, b) => a.total - b.total);
  const [pick, setPick] = dc.useState("");
  const fill = v => { setPick(v); const p = c.find(x => x.file.basename === v), i = N.find(j => !n(s["price_" + j])) ?? N[N.length - 1]; if (p) set({ ["name_" + i]: p.supplier + ": " + p.item, ["price_" + i]: p.price, ["ship_" + i]: p.shipping, ["miles_" + i]: 0, ["qty_" + i]: p.qty || 1 }); };
  return <App reset={reset}><Panel title="Compare"><Num s={s} set={set} k="offers" label="How many offers?" slide min={2} max={4} step={1} /><Num s={s} set={set} k="need" label="How much do you need?" unit={s.unit} /><Text s={s} set={set} k="unit" label="Unit" />
    <div className="sc-row"><span className="sc-label">Fill from your price list<small>Goes in the first empty offer</small></span><span className="sc-in"><input type="text" list="sc-items" value={pick} onInput={e => c.some(x => x.file.basename === e.target.value) ? fill(e.target.value) : setPick(e.target.value)} placeholder="Type to search" /><datalist id="sc-items">{c.map(p => <option value={p.file.basename} />)}</datalist></span></div></Panel>
    <div className="sc-cols">{N.map(i => <Panel title={"Offer " + i}><Text s={s} set={set} k={"name_" + i} label="Name" /><Num s={s} set={set} k={"price_" + i} label="Price of one pack" unit="$" /><Num s={s} set={set} k={"ship_" + i} label="Shipping per pack" unit="$" /><Num s={s} set={set} k={"miles_" + i} label="Round-trip miles" /><Num s={s} set={set} k={"qty_" + i} label="Pack holds" unit={s.unit} /></Panel>)}</div>
    <Panel title="Your costs"><Num s={s} set={set} k="tax_percent" label="Sales tax" unit="%" /><Num s={s} set={set} k="cost_per_mile" label="Driving, per mile" unit="$" /><Num s={s} set={set} k="hour_value" label="Your time, per hour" hint="0 to ignore. Assumes 30 mph" unit="$" /></Panel>
    {calc.length > 0 && <><Big items={[["Cheapest", calc[0].name, usd(calc[0].total)], calc[1] && ["You save", usd(calc[1].total - calc[0].total), "against the next one"]]} /><Bars rows={calc.map(r => [r.name, r.total])} fmt={usd} /><Table head={["Offer", "Packs", "You get", "Total", "Per " + s.unit]} rows={calc.map(r => [r.name, r.packs, `${r.q} ${s.unit}`, usd(r.total), r.each ? usd(r.each) : "-"])} /></>}
    <Notes items={[calc[0] && n(s.need) > 0 && calc[0].q > n(s.need) * 1.6 && ["tip", "The cheapest leaves plenty over. Worth it only if it keeps and you'll use it."], n(s.offers) > 1 && ["tip", "Several packs in one box usually ship for less than this adds up to. Check the cart."]]} /></App>;
}

// ===== Resin
const RES = { "Urethane, 1:1 by volume": { a: 1, b: 1, by: "Volume", da: 1.05, db: 1.05, rho: 1.05, k: "u" }, "Epoxy, 2:1 by volume": { a: 2, b: 1, by: "Volume", da: 1.15, db: 1.0, rho: 1.1, k: "e" }, "Epoxy, 3:1 by volume": { a: 3, b: 1, by: "Volume", da: 1.15, db: 1.0, rho: 1.1, k: "e" }, "Polyester + catalyst": { a: 100, b: 1.5, by: "Weight", da: 1.1, db: 1.1, rho: 1.1, k: "p" }, "My own": { a: 100, b: 50, by: "Weight", da: 1.1, db: 1.1, rho: 1.1, k: "" } };
const RES_NAME = { u: "Smooth-Cast 300", e: "Epoxy", p: "Polyester resin" };
const FILLER_NAME = fd => fd >= 8 ? "Bronze powder" : fd >= 2.4 ? "Limestone powder" : fd <= 0.3 ? "Pumice" : "Fine sand";
function Resin() {
  const [s, set, reset] = useSaved({ ...SIZE, resin: "Urethane, 1:1 by volume", part_a: 1, part_b: 1, ratio_by: "Volume", density_a: 1.05, density_b: 1.05, filler_percent: 0, filler_density: 2.7, extra_percent: 10, room_humidity: 40 });
  const r0 = RES[s.resin] ?? RES["My own"], v = sizeVol(s) * (1 + n(s.extra_percent) / 100), a = n(s.part_a), b = n(s.part_b), da = n(s.density_a, 1.1), db = n(s.density_b, 1.1);
  const wa = s.ratio_by === "Volume" ? a * da : a, wb = s.ratio_by === "Volume" ? b * db : b, va = s.ratio_by === "Volume" ? a : a / da, vb = s.ratio_by === "Volume" ? b : b / db;
  const f = n(s.filler_percent) / 100, fd = n(s.filler_density, 1), rho = (wa + wb) / (va + vb), tot = v / ((1 - f) / rho + f / fd), res = tot * (1 - f), A_ = res * wa / (wa + wb), B_ = res * wb / (wa + wb);
  return <App reset={reset}><div className="sc-cols"><Panel title="Mold"><Size s={s} set={set} /><Num s={s} set={set} k="extra_percent" label="Extra" unit="%" slide max={30} step={5} /></Panel><Panel title="Resin">
    <Pick s={s} set={set} k="resin" label="Start from" options={Object.keys(RES)} on={x => { const q = RES[x]; set({ part_a: q.a, part_b: q.b, ratio_by: q.by, density_a: q.da, density_b: q.db }); }} /><Num s={s} set={set} k="part_a" label="Part A" /><Num s={s} set={set} k="part_b" label="Part B" /><Pick s={s} set={set} k="ratio_by" label="Label ratio is by" options={["Volume", "Weight"]} /><Num s={s} set={set} k="density_a" label="A weighs" unit="g/mL" /><Num s={s} set={set} k="density_b" label="B weighs" unit="g/mL" /><Num s={s} set={set} k="filler_percent" label="Filler" hint="Percent of total weight" unit="%" slide max={80} step={5} />{n(s.filler_percent) > 0 && <Num s={s} set={set} k="filler_density" label="Filler weighs" hint="Marble 2.7, bronze 8.8, glass bubbles 0.15" unit="g/mL" />}{r0.k === "u" && <Num s={s} set={set} k="room_humidity" label="Room humidity" unit="%" />}</Panel></div>
    <Big items={[["Part A", g(A_), (A_ / da).toFixed(0) + " mL"], ["Part B", g(B_), (B_ / db).toFixed(r0.k === "p" ? 1 : 0) + " mL"], f > 0 && ["Filler", g(tot * f)], ["Whole mix", g(tot), lb(tot)]]} />
    <Notes items={[["warn", "The ratio and densities here are typical. Copy yours from the label or datasheet."], r0.k === "u" && n(s.room_humidity) > 50 && ["warn", "Over 50% humidity: expect bubbles and foaming."], r0.k === "u" && ["stop", "Isocyanates. Ventilate, wear gloves and an organic-vapor respirator."], r0.k === "p" && ["stop", "Peroxide catalyst can blind you: goggles. Never let it touch the accelerator directly. Follow the maker's chart for the amount."], r0.k === "e" && res > 500 && ["warn", "Over 500 g of epoxy in one cup or pour can overheat and smoke. Pour in thin layers."], r0.k === "e" && ["tip", "Skin contact builds up an allergy. Gloves every time."], f > 0.6 && ["tip", "Very thick mix. Use it for the face coat, then back it with plain resin."]]} />
    {SaveMix(s.resin + " cast", "resin", [{ n: RES_NAME[r0.k] ?? "Epoxy", g: res }, ...(f > 0 ? [{ n: FILLER_NAME(fd), g: tot * f }] : [])])}</App>;
}

// ===== Pigment ladder
function Pigment() {
  const [s, set, reset] = useSaved({ base: "Plaster", base_g: 200, water_percent: 34.5, pigment: "Spanish red", low_percent: 0.25, high_percent: 2, tiles: 4, batch_g: 1000, chosen_percent: 1 });
  const c = useCatalog(), k = Math.round(Math.min(8, Math.max(2, n(s.tiles, 4)))), L = M.steps(Math.max(0.01, n(s.low_percent)), Math.max(0.01, n(s.high_percent)), k);
  const names = ["Spanish red", "Titanium dioxide", ...new Set(c.filter(p => p.category === "Pigments").map(p => p.item))], pr = c.find(p => p.item === s.pigment), cement = s.base === "Cement";
  const lim = cement ? 10 : 2, strong = /phthalo|carbon black/i.test(s.pigment);
  const make = async () => { for (const p of L) await saveTest(`${s.pigment.split(",")[0]} in ${s.base.toLowerCase()}, ${p.toFixed(2)}%`, { recipe: "[[Pigments]]", plaster_g: n(s.base_g), water_g: n(s.base_g) * n(s.water_percent) / 100, added: `${(n(s.base_g) * p / 100).toFixed(2)} g ${s.pigment.split(",")[0]}` }, "**Question:** Is this the color I want when dry?"); say(`${L.length} test notes made`); };
  return <App reset={reset}><div className="sc-cols"><Panel title="Test tiles"><Pick s={s} set={set} k="base" label="Going into" options={["Plaster", "Acrylic plaster", "Cement"]} on={x => set(x === "Cement" ? { low_percent: 1, high_percent: 6, water_percent: 35 } : { low_percent: 0.25, high_percent: 2, water_percent: 34.5 })} /><Pick s={s} set={set} k="pigment" label="Pigment" options={names} /><Num s={s} set={set} k="base_g" label={(cement ? "Cement" : "Plaster") + " per tile"} unit="g" /><Num s={s} set={set} k="low_percent" label="Weakest" unit="%" /><Num s={s} set={set} k="high_percent" label="Strongest" unit="%" /><Num s={s} set={set} k="tiles" label="Tiles" slide min={2} max={8} step={1} /></Panel>
    <Panel title="Real batch"><p>Once a dry tile looks right, scale it here.</p><Num s={s} set={set} k="chosen_percent" label="Chosen strength" unit="%" /><Num s={s} set={set} k="batch_g" label={cement ? "Cement" : "Plaster"} unit="g" /><p><b>{g(n(s.batch_g) * n(s.chosen_percent) / 100)} of pigment</b>{pr?.perLb ? `, about ${usd(n(s.batch_g) * n(s.chosen_percent) / 100 / M.LB * pr.perLb)}` : ""}</p></Panel></div>
    <Table head={["Tile", "Strength", "Pigment", "Water"]} rows={L.map((p, i) => [i + 1, p.toFixed(2) + "%", (n(s.base_g) * p / 100).toFixed(2) + " g", g(n(s.base_g) * n(s.water_percent) / 100)])} />
    <Notes items={[cement && /ultramarine/i.test(s.pigment) && ["stop", "Ultramarine can fade in cement. Use cobalt or phthalo blue sold for cement."], cement && /prussian|milori/i.test(s.pigment) && ["stop", "Prussian blue breaks down in alkaline cement."], cement && /bronze|copper powder/i.test(s.pigment) && ["warn", "Metal powders tarnish in wet cement."], strong && ["tip", "Very strong color. Start at a tenth of these amounts."], n(s.high_percent) > lim && ["warn", cement ? "10% is the published limit for cement." : "Above 2% can weaken or slow plaster."], ["tip", "Each step multiplies by the same amount, because eyes notice ratios. Judge color only when fully dry."]]} />
    <Btn on={make}>Make a test note for each tile</Btn></App>;
}

// ===== Drying
function Drying() {
  const [s, set, reset] = useSaved({ piece: "My piece", material: "Plaster", weights: [], new_weight: "", new_date: today(), wet_plaster_g: 1000, water_per_100: 34.5 });
  const ws = (Array.isArray(s.weights) ? s.weights : []).map(x => { const [d, v] = String(x).split("="); return { d, t: new Date(d + "T12:00").getTime(), g: n(v) }; }), r = M.drying(ws), S = r.s;
  const add = () => { if (!(n(s.new_weight) > 0) || !/^\d{4}-\d\d-\d\d$/.test(s.new_date)) return say("Enter a date and a weight"); set({ weights: [...(s.weights || []).filter(x => !String(x).startsWith(s.new_date + "=")), `${s.new_date}=${n(s.new_weight)}`].sort(), new_weight: "" }); };
  const goal = n(s.wet_plaster_g) * 1.186, damp = s.material === "Plaster" && S.length > 0 && S[S.length - 1].g > goal * 1.06, W = 520, Hh = 170, mx = S.length ? Math.max(...S.map(p => p.g)) : 1, mn = S.length ? Math.min(...S.map(p => p.g)) : 0, sp = mx - mn || 1, t0 = S[0]?.t, t1 = S[S.length - 1]?.t, X = t => 50 + (t1 > t0 ? (t - t0) / (t1 - t0) : 0) * (W - 110), Y = v => 20 + (mx - v) / sp * (Hh - 55);
  return <App><div className="sc-cols"><Panel title="Piece"><Text s={s} set={set} k="piece" label="Name" /><Pick s={s} set={set} k="material" label="Material" options={["Plaster", "Cement", "Raw clay", "Wood"]} />{s.material === "Plaster" && <Num s={s} set={set} k="wet_plaster_g" label="Plaster powder used" hint="Predicts the dry weight" unit="g" />}</Panel>
    <Panel title="Add a weighing"><div className="sc-row"><span className="sc-label">Date</span><input type="date" value={s.new_date} onInput={e => set("new_date", e.target.value)} /></div><Num s={s} set={set} k="new_weight" label="Weight" unit="g" /><Btn on={add}>Add</Btn></Panel></div>
    {S.length > 1 && <><svg viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Weight over time" style={{ width: "100%", maxWidth: "620px" }}><polyline fill="none" stroke="var(--color-orange)" strokeWidth="2" points={S.map(p => `${X(p.t).toFixed(1)},${Y(p.g).toFixed(1)}`).join(" ")} />{S.map((p, i) => <g><title>{`${p.d}: ${g(p.g)}`}</title><circle cx={X(p.t)} cy={Y(p.g)} r="4.5" fill="var(--color-orange)" stroke="var(--background-primary)" strokeWidth="2" />{(i === 0 || i === S.length - 1) && <text x={X(p.t)} y={Y(p.g) - 10} textAnchor="middle" fontSize="12" fill="var(--text-normal)">{g(p.g)}</text>}</g>)}<text x={X(t0)} y={Hh - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">{S[0].d.slice(5)}</text>{t1 > t0 && <text x={X(t1)} y={Hh - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">{S[S.length - 1].d.slice(5)}</text>}</svg>
      <Big items={[["Lost so far", g(r.lost)], r.rate !== null && ["Still losing", r.rate.toFixed(2) + "% a day"], ["Verdict", r.dry ? (damp ? "Check it" : "Dry") : "Not yet"]]} /></>}
    {S.length > 0 && <Table head={["Date", "Weight", ""]} rows={S.map(p => [p.d, g(p.g), <button className="sc-link" onClick={() => set("weights", s.weights.filter(x => !String(x).startsWith(p.d + "=")))}>remove</button>])} />}
    <Notes items={[S.length < 2 && ["tip", "Add a weight each day. Two or more give a verdict."], r.dry && damp && ["warn", `Weight has settled, but it is well above the ${g(goal)} expected. It may still be damp inside, or hold mesh, pigment or metal.`], r.dry && !damp && ["ok", "Weight has settled. Safe to seal, if the room hasn't been unusually damp."], r.rate > 0.1 && ["warn", "Still losing water. Sealing now can cause blisters."], r.rate < -0.1 && ["warn", "It got heavier: damp air, or a different scale."], s.material === "Plaster" && S.length > 0 && ["tip", `Fully dry should be near ${g(goal)} for plain plaster.`], s.material === "Cement" && ["stop", "Don't rush cement. Keep it damp for 7 days first, then start weighing."], s.material === "Plaster" && ["tip", "Keep it under about 120°F while drying."]]} />
    <Btn on={() => set({ weights: [], piece: "My piece" })}>Start a new piece</Btn></App>;
}

// ===== Enlarge
const DEN = { "Solid plaster (Denscal, dry)": 1.68, "Cement or GFRC": 2.0, "Water clay, wet": 1.9, "Marble": 2.7, "Alabaster": 2.3, "Bronze": 8.8, "Basswood": 0.42, "EPS foam": 0.024, "Wax": 0.93, "Epoxy or urethane": 1.1 };
function Enlarge() {
  const [s, set, reset] = useSaved({ small_height_in: 10, big_height_in: 60, small_volume_ml: 1500, small_area_sq_in: 150, material: "Cement or GFRC", hollow: true, shell_in: 0.5, measure_in: 1 });
  const k = n(s.small_height_in) ? n(s.big_height_in) / n(s.small_height_in) : 0, V = n(s.small_volume_ml) * k ** 3, Ar = n(s.small_area_sq_in) * k * k, full = V * DEN[s.material] / M.LB, sh = Math.min(full, Ar * n(s.shell_in) * M.IN3 * DEN[s.material] / M.LB), W = s.hollow ? sh : full;
  return <App reset={reset}><div className="sc-cols"><Panel title="Small model"><Num s={s} set={set} k="small_height_in" label="Height" unit="in" /><Num s={s} set={set} k="small_volume_ml" label="Volume" hint="Sink it in water, catch what spills" unit="mL" /><Num s={s} set={set} k="small_area_sq_in" label="Surface area" hint="Wrap it in foil, flatten and measure" unit="sq in" /></Panel><Panel title="Big piece"><Num s={s} set={set} k="big_height_in" label="Height" unit="in" /><Pick s={s} set={set} k="material" label="Material" options={Object.keys(DEN)} /><Check s={s} set={set} k="hollow" label="Hollow shell?" />{s.hollow && <Num s={s} set={set} k="shell_in" label="Shell thickness" unit="in" slide min={0.25} max={3} step={0.125} />}<Num s={s} set={set} k="measure_in" label="Any measurement on the model" unit="in" /></Panel></div>
    <Big items={[["Scale", k.toFixed(2) + "×"], ["That measurement becomes", (n(s.measure_in) * k).toFixed(2) + " in"], ["Weight", W.toFixed(W < 10 ? 1 : 0) + " lb", s.hollow ? `solid would be ${full.toFixed(0)} lb` : ""], ["Surface", (Ar / 144).toFixed(1) + " sq ft"]]} />
    <Notes items={[["tip", `Lengths grow ${k.toFixed(1)}×, surface ${(k * k).toFixed(0)}×, weight ${(k ** 3).toFixed(0)}×. Armatures don't scale evenly, so size them again.`], W > 75 && ["warn", "Heavy: plan how to lift, move and set it down before you build it."], n(s.big_height_in) > 48 && ["warn", "Over 4 ft needs a welded frame. Anything public or climbable needs an engineer."], !s.hollow && full > 100 && ["tip", "Make it hollow, or carve a foam core."]]} />
    <p>Shell mix: <Go to="GFRC batch calculator" />. Will it tip? <Go to="Will it stand" /></p></App>;
}

// ===== Rod and tipping
function Stand() {
  const [s, set, reset] = useSaved({ piece_lb: 25, reach_in: 6, metal: "Mild steel", rods: 1, height_in: 24, cg_percent: 50, offset_in: 0, base_width_in: 10, base_lb: 15, base_thick_in: 2, setting: "Shelf or plinth, indoors" });
  const R = M.RODS.map(([l, d]) => ({ l, d, ...M.rod(n(s.piece_lb), n(s.reach_in), d, s.metal, Math.max(1, n(s.rods, 1))) })), ok = R.find(r => r.safety >= 4 && r.sag <= Math.max(0.03, n(s.reach_in) / 180));
  const t = M.tip({ piece: s.piece_lb, base: s.base_lb, thick: s.base_thick_in, width: s.base_width_in, offset: s.offset_in, cg: n(s.height_in) * n(s.cg_percent) / 100, pushAt: n(s.height_in) + n(s.base_thick_in) }), pub = !/indoors/.test(s.setting), goal = 15;
  const shown = ok ? R.slice(Math.max(0, R.indexOf(ok) - 2), R.indexOf(ok) + 3) : R.slice(-4);
  return <App reset={reset}><div className="sc-cols"><Panel title="Piece"><Num s={s} set={set} k="piece_lb" label="Weight" unit="lb" /><Num s={s} set={set} k="height_in" label="Height" unit="in" /><Num s={s} set={set} k="cg_percent" label="Where the weight sits" hint="50 = halfway up. More if top-heavy" unit="%" slide min={20} max={80} step={5} /><Num s={s} set={set} k="offset_in" label="Leans off center by" unit="in" /><Pick s={s} set={set} k="setting" label="Where it goes" options={["Shelf or plinth, indoors", "Outdoors", "Public, overhead or climbable"]} /></Panel>
    <Panel title="Base"><Num s={s} set={set} k="base_width_in" label="Narrowest width" unit="in" /><Num s={s} set={set} k="base_lb" label="Base weight" unit="lb" /><Num s={s} set={set} k="base_thick_in" label="Thickness" unit="in" /><h4>Support rod</h4><Num s={s} set={set} k="reach_in" label="Weight sits this far sideways" hint="Center of the load to where the rod is fixed" unit="in" /><Num s={s} set={set} k="rods" label="Rods sharing it" slide min={1} max={4} step={1} /><Pick s={s} set={set} k="metal" label="Metal" options={Object.keys(M.STEELS)} /></Panel></div>
    <Big items={[["Tips over at", t.angle.toFixed(0) + "°", `want ${goal}° or more`], ["Push that tips it", t.push.toFixed(1) + " lb", "at the very top"], ["Smallest rod", s.reach_in > 0 && s.piece_lb > 0 ? (ok ? ok.l + " in" : "Over 1-1/2 in") : "-", "4× safety, little sag"]]} />
    <Table head={["Rod", "Safety", "Sag at the end"]} rows={shown.map(r => [r.l + " in" + (r === ok ? " ✓" : ""), r.safety > 99 ? "99+×" : r.safety.toFixed(1) + "×", r.sag.toFixed(3) + " in"])} />
    <Notes items={[/Public/.test(s.setting) && ["stop", "Don't rely on this. Public, overhead or climbable work needs an engineer."], s.setting === "Outdoors" && ["stop", "Wind isn't counted here. Anchor it to the ground or a heavy slab, and ask an engineer for anything tall."], t.angle < goal && ["warn", "Tippy. Widen or weigh down the base, or bolt it down."], t.push < 5 && ["warn", "A light bump would knock it over."], ["tip", "Counts only a steady load on a rod held firmly at one end. Welds, threads, bumps and handling need more. Go up a size if unsure."]]} /></App>;
}

// ===== Timer
function Timer() {
  const KEY = "studio-timer", read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const [t, setT] = dc.useState(read), [, tick] = dc.useState(0), [min, setMin] = dc.useState(5), rung = dc.useRef(false);
  const put = x => { localStorage.setItem(KEY, JSON.stringify(x)); setT(x); };
  dc.useEffect(() => { const i = setInterval(() => tick(x => x + 1), 500); return () => clearInterval(i); }, []);
  const el = t.start ? ((t.stop ?? Date.now()) - t.start) / 1000 : 0, left = t.len ? t.len - el : null, f = x => { const a = Math.max(0, Math.floor(x)), hh = Math.floor(a / 3600); return (hh ? hh + ":" + String(Math.floor(a % 3600 / 60)).padStart(2, "0") : Math.floor(a / 60)) + ":" + String(a % 60).padStart(2, "0"); };
  dc.useEffect(() => { if (left !== null && left <= 0 && t.start && !t.stop && !t.rang && !rung.current) { rung.current = true; put({ ...t, rang: true }); say(`${t.name}: time's up`); try { const c = new AudioContext(); [0, .35, .7].forEach(d => { const o = c.createOscillator(), v = c.createGain(); o.connect(v); v.connect(c.destination); o.frequency.value = 880; v.gain.value = .15; o.start(c.currentTime + d); o.stop(c.currentTime + d + .2); }); } catch (e) {} } });
  const go = (name, m) => { rung.current = false; put({ name, start: Date.now(), len: m ? m * 60 : null, marks: [] }); };
  return <App><div className="sc-cols"><Panel title="Countdown">{[["Soak plaster", 0.5], ["Mix plaster", 1], ["Working time, Cement All", 15], ["Rebound 25 coat", 20], ["Mold Star 30, working", 45], ["Mold Star 30, demold", 360], ["Cement, unwrap", 1440]].map(([a, m]) => <Btn on={() => go(a, m)}>{a}: {m < 60 ? (m < 1 ? "30 sec" : m + " min") : m / 60 + " h"}</Btn>)}<div className="sc-row"><span className="sc-label">Your own</span><span className="sc-in"><input type="number" value={min} min="0" onInput={e => setMin(n(e.target.value))} /><em>min</em><Btn on={() => min > 0 && go("Timer", min)}>Start</Btn></span></div></Panel>
    <Panel title={t.start ? t.name : "Nothing running"}><div className="sc-clock">{left !== null && t.start ? (left > 0 ? f(left) : "Done") : f(el)}</div><div className="sc-actions"><Btn on={() => go("Batch", null)}>Start a batch clock</Btn>{t.start && !t.stop && <Btn on={() => put({ ...t, stop: Date.now() })}>Stop</Btn>}{t.start && <Btn on={() => put({})}>Clear</Btn>}</div>
      {t.start && !t.len && !t.stop && <div className="sc-actions">{["Poured", "Lost its shine", "Fingernail leaves no mark", "Hot", "Demolded"].map(x => <Btn on={() => put({ ...t, marks: [...(t.marks || []), [x, Math.round(el)]] })}>{x}</Btn>)}</div>}
      {t.marks?.length > 0 && <><Table rows={t.marks.map(([a, b]) => [a, f(b)])} /><Btn on={async () => { const st = t.marks.find(x => /mark/.test(x[0])); say("Saved: " + await saveTest(`Timed batch, ${today()}`, { stage: "Done", date: today(), set_min: st ? st[1] / 60 : undefined }, t.marks.map(([a, b]) => `- ${a}: ${f(b)}`).join("\n"))); }}>Save as a test note</Btn></>}</Panel></div>
    <Notes items={[["tip", "Start the batch clock when powder meets water. It keeps counting if you leave this note. The beep needs Obsidian open, so set a phone alarm for long waits."]]} /></App>;
}

// ===== Units
const U = { Weight: { g: 1, kg: 1000, oz: 28.3495, lb: 453.592 }, Volume: { mL: 1, L: 1000, "cu in": 16.387, "cu ft": 28316.8, "fl oz": 29.5735, cup: 236.588, pint: 473.176, quart: 946.353, gallon: 3785.41 }, Length: { mm: 1, cm: 10, in: 25.4, ft: 304.8, yd: 914.4 }, Area: { "sq in": 1, "sq ft": 144, "sq yd": 1296, "sq m": 1550.003 }, Strength: { psi: 1, MPa: 145.038, "kg/cm²": 14.2233 } };
const DENS = { Water: 1, "Denscal, wet mix": 1.9, "Plaster powder, loose": 0.95, "Portland cement, loose": 1.5, "Dry sand": 1.6, "Silicone rubber": 1.12, "Acrylic liquid": 1.06 };
function Units() {
  const [s, set] = useSaved({ kind: "Weight", amount: 1, from: "lb", temp_f: 70, sub_ml: 1000, sub: "Water", part: 1, whole: 200 });
  const u = U[s.kind] ?? U.Weight, b = n(s.amount) * (u[s.from] ?? Object.values(u)[0]), fmt = x => x === 0 ? "0" : x >= 1000 ? Math.round(x).toLocaleString() : +x.toPrecision(4) + "";
  return <App><div className="sc-cols"><Panel title="Convert"><Tabs s={s} set={(k, v) => set({ kind: v, from: Object.keys(U[v])[0] })} k="kind" options={Object.keys(U)} /><Num s={s} set={set} k="amount" label="Amount" /><Pick s={s} set={set} k="from" label="Unit" options={Object.keys(u)} /><Table rows={Object.keys(u).filter(k => k !== s.from).map(k => [fmt(b / u[k]), k])} /></Panel>
    <Panel title="Quick ones"><Num s={s} set={set} k="temp_f" label="Temperature" hint={`${((n(s.temp_f) - 32) / 1.8).toFixed(1)}°C`} unit="°F" /><Num s={s} set={set} k="part" label="Small part" unit="g" /><Num s={s} set={set} k="whole" label="Out of" hint={n(s.whole) ? `= ${(n(s.part) / n(s.whole) * 100).toFixed(2)}%` : ""} unit="g" /><h4>Scoop to weight</h4><Pick s={s} set={set} k="sub" label="Material" options={Object.keys(DENS)} /><Num s={s} set={set} k="sub_ml" label="Volume" unit="mL" /><p><b>About {g(n(s.sub_ml) * DENS[s.sub])}</b>. Powders pack differently, so weigh when it matters.</p></Panel></div>
    <Table head={["US mesh", "Opening", "Feels like"]} rows={[["16", "1.18 mm", "Coarse sand"], ["30", "0.60 mm", "Medium sand"], ["60", "0.25 mm", "Fine sand"], ["100", "0.15 mm", "Very fine sand"], ["200", "0.075 mm", "Flour"], ["325", "0.045 mm", "Pigment, cement"]]} /></App>;
}

// ===== Shopping trip
function Trip() {
  const c = useCatalog(), [s, set] = useSaved({ miles_denver: 15, miles_far: 100, cost_per_mile: 0.3 }), [find, setFind] = dc.useState(""), [hide, setHide] = dc.useState(false);
  const want = c.filter(p => p.status === "Buy"), by = {}; want.forEach(p => (by[p.supplier] ??= []).push(p));
  const reach = x => { const f = A.vault.getFileByPath(`Shopping/Suppliers/${x}.md`); return (f && A.metadataCache.getFileCache(f)?.frontmatter) || {}; };
  const G = Object.entries(by).map(([k, v]) => ({ k, v, r: reach(k), goods: v.reduce((t, p) => t + p.price * (1 + M.TAX), 0), ship: v.reduce((t, p) => t + p.shipping, 0), one: Math.max(...v.map(p => p.shipping)) })).sort((a, b) => a.ship - b.ship || a.k.localeCompare(b.k));
  const den = G.some(x => x.r.reach === "Denver pickup" && x.v.some(p => p.delivery === "Pick up")), far = G.some(x => x.r.reach === "Day trip"), drive = ((den ? n(s.miles_denver) : 0) + (far ? n(s.miles_far) : 0)) * n(s.cost_per_mile);
  const goods = G.reduce((t, x) => t + x.goods, 0), hi = G.reduce((t, x) => t + x.ship, 0), lo = G.reduce((t, x) => t + x.one, 0);
  const q = find.toLowerCase().split(/\s+/).filter(Boolean), hits = q.length ? c.filter(p => p.status !== "Buy" && q.every(w => (p.item + p.supplier + p.category).toLowerCase().includes(w))).sort((a, b) => a.total - b.total).slice(0, 12) : [];
  const list = G.map(x => `${x.k}${x.r.phone ? " (" + x.r.phone + ")" : ""}\n` + x.v.map(p => `- ${p.item}: ${usd(p.price)}`).join("\n")).join("\n\n");
  return <App><Panel title="Add something"><input type="text" placeholder={`Search ${c.length} products: try 'sand' or 'silicone'`} style={{ width: "100%" }} value={find} onInput={e => setFind(e.target.value)} aria-label="Search products" />{hits.length > 0 && <Table head={["Item", "From", "Total", ""]} rows={hits.map(p => [<Go to={p.file.path}>{p.item}</Go>, p.supplier, usd(p.total), <Btn on={() => setStatus(p, "Buy")}>Add</Btn>])} />}{q.length > 0 && !hits.length && <p>Nothing matches.</p>}</Panel>
    {want.length ? <><Big items={[["To pay", usd(goods + lo + drive) + (hi > lo ? "-" + usd(goods + hi + drive) : ""), "tax, shipping and driving"], ["Items", want.length], ["Suppliers", G.length], ["Driving", usd(drive)]]} />
      {G.map(x => <Panel title={x.k}><p>{[x.r.reach, x.r.where, x.r.phone].filter(Boolean).join(" · ")} <Go to={x.k}>Details</Go></p><Table rows={x.v.map(p => [<Go to={p.file.path}>{p.item}</Go>, usd(p.price), p.shipping ? `+ ${usd(p.shipping)} shipping` : p.delivery, <><Btn on={() => setStatus(p, "Bought")}>Bought</Btn> <button className="sc-link" onClick={() => setStatus(p, "Maybe")}>remove</button></>])} />
        <Notes items={[x.k === "Douglas and Sturgess" && x.v.reduce((t, p) => t + p.price, 0) < 20 && ["warn", "Under their $20 minimum."], x.v.length > 1 && x.ship > x.one && ["tip", `Shipping together should cost between ${usd(x.one)} and ${usd(x.ship)}.`], x.v.length === 1 && x.ship > x.goods && ["warn", "Shipping costs more than the item. Add something else from here, or find it locally."], ...x.v.filter(p => p.warning).map(p => ["warn", `${p.item}: ${p.warning}.`])]} /></Panel>)}
      <div className="sc-actions"><Btn on={() => copy(list)}>Copy the list</Btn></div></> : <p>Your list is empty. Search above, or set a product's Status to Buy.</p>}
    <Panel title="Driving"><Num s={s} set={set} k="miles_denver" label="Denver loop" unit="miles" /><Num s={s} set={set} k="miles_far" label="Loveland or other day trip" unit="miles" /><Num s={s} set={set} k="cost_per_mile" label="Per mile" unit="$" /></Panel>
    <Notes items={[["tip", "Most shipping is estimated. This never orders anything. Call before driving."]]} /></App>;
}
return { Silicone, Clay, Landed, Resin, Pigment, Drying, Enlarge, Stand, Timer, Units, Trip };
