const K = await dc.require("Scripts/kit.jsx");
const { M, A, useSaved, Num, Pick, Check, Tabs, Text, Panel, App, Big, Table, Notes, Bars, Go, Btn, useCatalog, best, setStatus, saveTest, today, copy, say } = K;
const { g, lb, usd, n } = M;
const { Size, sizeVol, SIZE, SaveMix } = await dc.require("Scripts/mixes.jsx");
const { WOOD_PRICES } = await dc.require("Scripts/wood-prices.js");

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
  const offers = c.filter(p => p.category === "Silicone" && r.re.test(p.item)).map(p => { const lbs = M.massLbs(p.qty, p.unit); return { ...p, qty: lbs > 0 ? lbs : 2, guess: !(lbs > 0) }; }), k = M.kits(need, offers);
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
// Presets set starting numbers only. "My own" asserts no resin identity.
const RES = { "Urethane, 1:1 by volume": { a: 1, b: 1, by: "Volume", da: 1.05, db: 1.05, rho: 1.05, k: "u", name: "Smooth-Cast 300" }, "Epoxy, 2:1 by volume": { a: 2, b: 1, by: "Volume", da: 1.15, db: 1.0, rho: 1.1, k: "e", name: "Epoxy" }, "Epoxy, 3:1 by volume": { a: 3, b: 1, by: "Volume", da: 1.15, db: 1.0, rho: 1.1, k: "e", name: "Epoxy" }, "Polyester + catalyst": { a: 100, b: 1.5, by: "Weight", da: 1.1, db: 1.1, rho: 1.1, k: "p", name: "Polyester resin" }, "My own": { a: 100, b: 50, by: "Weight", da: 1.1, db: 1.1, rho: 1.1, k: "", name: "" } };
function Resin() {
  const [s, set, reset] = useSaved({ ...SIZE, resin: "Urethane, 1:1 by volume", resin_name: "Smooth-Cast 300", filler_name: "", part_a: 1, part_b: 1, ratio_by: "Volume", density_a: 1.05, density_b: 1.05, filler_percent: 0, filler_density: 2.7, extra_percent: 10, room_humidity: 40 });
  const r0 = RES[s.resin] ?? RES["My own"], v = sizeVol(s) * (1 + n(s.extra_percent) / 100), f = n(s.filler_percent) / 100;
  const r = M.resin({ volume: v, part_a: s.part_a, part_b: s.part_b, ratio_by: s.ratio_by,
    density_a: s.density_a, density_b: s.density_b, filler_percent: s.filler_percent, filler_density: s.filler_density });
  const resinName = String(s.resin_name ?? "").trim(), fillerName = String(s.filler_name ?? "").trim();
  const named = !!resinName && (f <= 0 || !!fillerName);
  const items = [{ n: resinName || "Resin (name needed)", g: r.resin }, ...(f > 0 ? [{ n: fillerName || "Filler (name needed)", g: r.filler }] : [])];
  return <App reset={reset}><div className="sc-cols"><Panel title="Mold"><Size s={s} set={set} /><Num s={s} set={set} k="extra_percent" label="Extra" unit="%" slide max={30} step={5} /></Panel><Panel title="Resin">
    <Pick s={s} set={set} k="resin" label="Start from" options={Object.keys(RES)} on={x => { const q = RES[x]; set({ part_a: q.a, part_b: q.b, ratio_by: q.by, density_a: q.da, density_b: q.db, resin_name: q.name, filler_name: "" }); }} /><Num s={s} set={set} k="part_a" label="Part A" /><Num s={s} set={set} k="part_b" label="Part B" /><Pick s={s} set={set} k="ratio_by" label="Label ratio is by" options={["Volume", "Weight"]} /><Num s={s} set={set} k="density_a" label="A weighs" unit="g/mL" /><Num s={s} set={set} k="density_b" label="B weighs" unit="g/mL" /><Num s={s} set={set} k="filler_percent" label="Filler" hint="Percent of total weight" unit="%" slide max={80} step={5} />{n(s.filler_percent) > 0 && <><Num s={s} set={set} k="filler_density" label="Filler weighs" hint="Marble 2.7, bronze 8.8, glass bubbles 0.15" unit="g/mL" /><Text s={s} set={set} k="filler_name" label="Filler name for your notes" /></>}<Text s={s} set={set} k="resin_name" label="Resin name for your notes" hint="Type the name on your container; a preset does not identify it" /></Panel></div>
    {r.valid ? <Big items={[["Part A", g(r.partA), r.partAMl.toFixed(0) + " mL"], ["Part B", g(r.partB), r.partBMl.toFixed(r0.k === "p" ? 1 : 0) + " mL"], f > 0 && ["Filler", g(r.filler)], ["Whole mix", g(r.total), lb(r.total)]]} />
      : <Notes items={r.errors.map(e => ["stop", e.message])} />}
    <Notes items={[["warn", "The ratio and densities here are typical. Copy yours from the label or datasheet."], r0.k === "u" && n(s.room_humidity) > 50 && ["warn", "Over 50% humidity: expect bubbles and foaming."], r0.k === "u" && ["stop", "Isocyanates. Ventilate, wear gloves and an organic-vapor respirator."], r0.k === "p" && ["stop", "Peroxide catalyst can blind you: goggles. Never let it touch the accelerator directly. Follow the maker's chart for the amount."], r0.k === "e" && r.valid && r.resin > 500 && ["warn", "Over 500 g of epoxy in one cup or pour can overheat and smoke. Pour in thin layers."], r0.k === "e" && ["tip", "Skin contact builds up an allergy. Gloves every time."], f > 0.6 && ["tip", "Very thick mix. Use it for the face coat, then back it with plain resin."], !named && ["stop", "Enter the resin name (and filler name, if used) before saving to a project. Presets don't identify your material."]]} />
    {r.valid && named && <div className="sc-actions"><K.SaveTo mix={{ title: resinName + " cast", family: "resin", items }} /></div>}</App>;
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
  const ws = (Array.isArray(s.weights) ? s.weights : []).map(x => { const [d, v] = String(x).split("="); const t = new Date(d + "T12:00").getTime(); return { d, t: Number.isFinite(t) ? t : NaN, g: n(v) }; }), r = M.drying(ws), S = r.s;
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
  const pickup = x => x.v.some(p => p.delivery === "Pick up");
  const den = G.some(x => x.r.reach === "Denver pickup" && pickup(x)), far = G.some(x => x.r.reach === "Day trip" && pickup(x)), drive = ((den ? n(s.miles_denver) : 0) + (far ? n(s.miles_far) : 0)) * n(s.cost_per_mile);
  const goods = G.reduce((t, x) => t + x.goods, 0), hi = G.reduce((t, x) => t + x.ship, 0), lo = G.reduce((t, x) => t + x.one, 0);
  const q = find.toLowerCase().split(/\s+/).filter(Boolean), hits = q.length ? c.filter(p => p.status !== "Buy" && q.every(w => (p.item + p.supplier + p.category).toLowerCase().includes(w))).sort((a, b) => a.total - b.total).slice(0, 12) : [];
  const list = G.map(x => `${x.k}${x.r.phone ? " (" + x.r.phone + ")" : ""}\n` + x.v.map(p => `- ${p.item}: ${usd(p.price)}`).join("\n")).join("\n\n");
  return <App><Panel title="Add something"><input type="text" placeholder={`Search ${c.length} products: try 'sand' or 'silicone'`} style={{ width: "100%" }} value={find} onInput={e => setFind(e.target.value)} aria-label="Search products" />{hits.length > 0 && <Table head={["Item", "From", "Total", ""]} rows={hits.map(p => [<Go to={p.file.path}>{p.item}</Go>, p.supplier, usd(p.total), <Btn on={() => setStatus(p, "Buy")}>Add</Btn>])} />}{q.length > 0 && !hits.length && <p>Nothing matches.</p>}</Panel>
    {want.length ? <><Big items={[["To pay", usd(goods + lo + drive) + (hi > lo ? "-" + usd(goods + hi + drive) : ""), "tax, shipping and driving"], ["Items", want.length], ["Suppliers", G.length], ["Driving", usd(drive)]]} />
      {G.map(x => <Panel title={x.k}><p>{[x.r.reach, x.r.where, x.r.phone].filter(Boolean).join(" · ")} <Go to={x.k}>Details</Go></p><Table rows={x.v.map(p => [<Go to={p.file.path}>{p.item}</Go>, usd(p.price), p.shipping ? `+ ${usd(p.shipping)} shipping` : p.delivery, <><Btn on={() => setStatus(p, "Bought")}>Bought</Btn> <button className="sc-link" onClick={() => setStatus(p, "Maybe")}>remove</button></>])} />
        <Notes items={[pickup(x) && ["tip", `Pickup loop (${x.r.reach === "Day trip" ? n(s.miles_far) : n(s.miles_denver)} miles) is included in Driving above.`], x.k === "Douglas and Sturgess" && x.v.reduce((t, p) => t + p.price, 0) < 20 && ["warn", "Under their $20 minimum."], x.v.length > 1 && x.ship > x.one && ["tip", `Shipping together should cost between ${usd(x.one)} and ${usd(x.ship)}.`], x.v.length === 1 && x.ship > x.goods && ["warn", "Shipping costs more than the item. Add something else from here, or find it locally."], ...x.v.filter(p => p.warning).map(p => ["warn", `${p.item}: ${p.warning}.`])]} /></Panel>)}
      <div className="sc-actions"><Btn on={() => copy(list)}>Copy the list</Btn></div></> : <p>Your list is empty. Search above, or set a product's Status to Buy.</p>}
    <Panel title="Driving"><Num s={s} set={set} k="miles_denver" label="Denver loop" unit="miles" /><Num s={s} set={set} k="miles_far" label="Loveland or other day trip" unit="miles" /><Num s={s} set={set} k="cost_per_mile" label="Per mile" unit="$" /></Panel>
    <Notes items={[["tip", "Most shipping is estimated. This never orders anything. Call before driving."]]} /></App>;
}

// ===== Mold block designer (visual: top-view cross-section + division options)
function MoldBlock() {
  const [s, set, reset] = useSaved({ unit: "in", mode: "Box (fill %)", l: 4, w: 3, h: 3, fill: 45, piece_vol: 36, wall: 0.5, divisions: 1, max_divisions: 6, material: "Silicone rubber, mixed (est)", chunks_percent: 0, waste_percent: 12, max_l: "", max_w: "", max_h: "" });
  const u = s.unit === "cm" ? "cm" : "in", volU = u === "cm" ? "cm³" : "cu in", areaU = u === "cm" ? "cm²" : "sq in";
  const rho = M.MOLD_DENS[s.material] ?? M.MOLD_DENS["Silicone rubber, mixed (est)"];
  const r = M.moldBlock({ ...s, unit: u, mode: s.mode === "Measured volume" ? "volume" : "box", rho });
  const unitSwitch = (to) => {
    if (to === u) return;
    const f = to === "cm" ? M.CM_IN : 1 / M.CM_IN;
    set({ unit: to, l: n(s.l) * f, w: n(s.w) * f, h: n(s.h) * f, wall: n(s.wall) * f, piece_vol: n(s.piece_vol) * f ** 3,
      max_l: M.has(s.max_l) ? n(s.max_l) * f : "", max_w: M.has(s.max_w) ? n(s.max_w) * f : "", max_h: M.has(s.max_h) ? n(s.max_h) * f : "" });
  };
  const W = 540, Hh = 165, sc = Math.min((W - 40) / Math.max(r.outer[0], 0.01), (Hh - 46) / Math.max(r.outer[1], 0.01));
  const bx = (W - r.outer[0] * sc) / 2, by = 18, wp = r.wall * sc, cw = n(s.l) * sc, ch = n(s.w) * sc;
  const fitsAny = r.options.some(o => o.fits);
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Piece">
        <Tabs s={s} set={(k, v) => unitSwitch(v)} k="unit" options={["in", "cm"]} />
        <Pick s={s} set={set} k="mode" label="How to size it" options={["Box (fill %)", "Measured volume"]} />
        <Num s={s} set={set} k="l" label="Length" unit={u} />
        <Num s={s} set={set} k="w" label="Width" unit={u} />
        <Num s={s} set={set} k="h" label="Height" unit={u} />
        {s.mode === "Measured volume"
          ? <Num s={s} set={set} k="piece_vol" label="Piece volume" hint="Water displacement" unit={volU} />
          : <Num s={s} set={set} k="fill" label="How full is that box?" hint="30-50 for a rounded form, 100 for a brick" unit="%" slide min={10} max={100} step={5} />}
      </Panel>
      <Panel title="Block and mix">
        <Num s={s} set={set} k="wall" label="Wall around every side" hint="Also between cavities" unit={u} slide min={0.125} max={2} step={0.125} />
        <Num s={s} set={set} k="divisions" label="Pieces in one block" hint="One row, wall between" slide min={1} max={6} step={1} />
        <Pick s={s} set={set} k="material" label="Mold material" hint="Density is an estimate (g/mL)" options={Object.keys(M.MOLD_DENS)} />
        <Num s={s} set={set} k="chunks_percent" label="Old chunks inside" hint="Displace mix for free" unit="%" slide max={40} step={5} />
        <Num s={s} set={set} k="waste_percent" label="Left in the cup" unit="%" slide max={30} step={1} />
      </Panel>
      <Panel title="Box / printer limit (optional)">
        <p>Set the inside size of your box or printer to see which division options fit.</p>
        <Num s={s} set={set} k="max_l" label="Maximum length" unit={u} />
        <Num s={s} set={set} k="max_w" label="Maximum width" unit={u} />
        <Num s={s} set={set} k="max_h" label="Maximum height" unit={u} />
        <Btn on={() => set({ max_l: "", max_w: "", max_h: "" })}>Clear limit</Btn>
      </Panel>
    </div>
    <Panel title="Top view of the mold block">
      <svg viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Mold block top view with wall and cavities" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
        <rect x={bx} y={by} width={Math.max(1, r.outer[0] * sc)} height={Math.max(1, r.outer[1] * sc)} rx="4" fill="var(--interactive-accent)" fillOpacity="0.18" stroke="var(--interactive-accent)" strokeWidth="2" />
        {Array.from({ length: r.divisions }, (_, i) => cw > 0 && ch > 0 && <rect key={i} x={bx + wp + i * (cw + wp)} y={by + wp} width={cw} height={ch} rx="2" fill="var(--background-primary)" stroke="var(--color-orange)" strokeWidth="1.5" />)}
        <text x={W / 2} y={11} textAnchor="middle" fontSize="12" fill="var(--text-normal)">{`Outer block: ${r.outer.map(x => x.toFixed(1)).join(" × ")} ${u}`}</text>
        <text x={W / 2} y={Hh - 6} textAnchor="middle" fontSize="12" fill="var(--text-muted)">{`Wall ${r.wall.toFixed(2)} ${u} · ${r.divisions} ${r.divisions === 1 ? "cavity" : "cavities"} in a row`}</text>
      </svg>
    </Panel>
    <Big items={[
      ["Mold mix", `${r.mixVol.toFixed(r.mixVol < 10 ? 1 : 0)} ${volU}`, `${r.volumeIn3.toFixed(0)} cu in · ${r.volumeCm3.toFixed(0)} cm³`],
      ["Weigh out", lb(r.grams), g(r.grams)],
      ["Per cavity", lb(r.perPieceLb), `${r.perPieceVol.toFixed(0)} ${volU} of mold`],
      ["In cm", r.outerCm.map(x => x.toFixed(1)).join(" × ") + " cm", `about ${r.outerIn.map(x => x.toFixed(1)).join(" × ")} in`],
    ]} />
    <Table head={[`Pieces (${u === "cm" ? "cm" : "in"})`, "Outer block", `Mix (${volU})`, "cu in / cm³", "Weight"]}
      rows={r.options.map(o => [`${o.divisions}×`, o.outer.map(x => x.toFixed(1)).join(" × ") + (o.fits ? "" : " (too big)"), o.mixVol.toFixed(o.mixVol < 10 ? 1 : 0), `${(o.mixMl / M.IN3).toFixed(0)} / ${o.mixMl.toFixed(0)}`, lb(o.grams)])} />
    <Notes items={[
      r.overloaded && ["stop", "The pieces take up more room than the block. Check the dimensions or the measured volume."],
      u === "in" && r.wall < 0.375 && ["warn", "Under 3/8 in of rubber tears easily."],
      u === "cm" && r.wall < 0.95 && ["warn", "Under 0.95 cm (3/8 in) of rubber tears easily."],
      r.grams / M.LB > 40 && ["warn", "Over 40 lb of mix: split the block, or pour in batches before it gels."],
      M.has(s.max_l) || M.has(s.max_w) || M.has(s.max_h) ? (fitsAny ? ["tip", "Options marked (too big) exceed the box or printer limit you set."] : ["stop", "No division fits inside the box limit you set."]) : null,
      r.divisions > 1 && ["tip", "Wall between cavities stops thin spots. Leave a gap for pour sprues if you need them."],
      ["tip", "Density is an estimate for " + s.material + ". Weigh your own kit for exact amounts."],
      ["tip", "Need surface area instead? See Block vs brush-on calculator."],
    ]} />
  </App>;
}

// ===== Linear shrinkage (visual: wet vs fired outline)
function Shrinkage() {
  const [s, set, reset] = useSaved({ unit: "in", direction: "Wet → fired", percent: 8, dry_percent: 0, fire_percent: 0, dimension: 20, mark_wet: 100, mark_fired: 92 });
  const u = s.unit === "cm" ? "cm" : "in";
  const r = M.shrink(s), staged = r.staged;
  const scale = r.effectiveScale, pct = r.effectivePercent, before = r.effectiveBefore;
  const wet = s.direction === "Finished → wet" ? before : n(s.dimension), after = wet * scale;
  const unitSwitch = (to) => { if (to !== u) set({ unit: to, dimension: n(s.dimension) * (to === "cm" ? M.CM_IN : 1 / M.CM_IN) }); };
  const W = 460, Hh = 175, ow = 280, oh = 112, x0 = (W - ow) / 2, y0 = 30, iw = ow * scale, ih = oh * scale;
  const useMark = () => r.measuredPercent > 0 && r.measuredPercent < 60 ? set({ percent: Math.round(r.measuredPercent * 10) / 10, dry_percent: 0, fire_percent: 0 }) : say("Check the two marks");
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Shrinkage">
        <Tabs s={s} set={(k, v) => unitSwitch(v)} k="unit" options={["in", "cm"]} />
        <Pick s={s} set={set} k="direction" label="What you know" options={["Wet → fired", "Finished → wet"]} />
        <Num s={s} set={set} k="dimension" label={s.direction === "Finished → wet" ? "Finished size wanted" : "Wet size now"} unit={u} />
        <Num s={s} set={set} k="percent" label="Total linear shrinkage" hint="Wet to fired, or wet to dry" unit="%" slide max={20} step={0.5} />
      </Panel>
      <Panel title="Two stages, and your own tile">
        <Num s={s} set={set} k="dry_percent" label="Drying shrinkage" hint="0 if you only know the total" unit="%" slide max={20} step={0.5} />
        <Num s={s} set={set} k="fire_percent" label="Firing shrinkage" hint="0 if you only know the total" unit="%" slide max={20} step={0.5} />
        <p>Scratch a line on a wet tile, then measure it after firing.</p>
        <Num s={s} set={set} k="mark_wet" label="Wet line" unit="mm" />
        <Num s={s} set={set} k="mark_fired" label="Fired line" unit="mm" />
        <p><b>{r.measuredPercent.toFixed(1)}% measured</b></p>
        <Btn on={useMark}>Use this %</Btn>
      </Panel>
    </div>
    <Panel title="Before and after">
      <svg viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Wet and fired outline comparison" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
        <rect x={x0} y={y0} width={ow} height={oh} rx="4" fill="none" stroke="var(--text-faint)" strokeWidth="1.5" strokeDasharray="6 4" />
        <rect x={x0 + (ow - iw) / 2} y={y0 + (oh - ih) / 2} width={iw} height={ih} rx="4" fill="var(--interactive-accent)" fillOpacity="0.2" stroke="var(--interactive-accent)" strokeWidth="2" />
        <text x={W / 2} y={16} textAnchor="middle" fontSize="12" fill="var(--text-normal)">{`Wet ${wet.toFixed(1)} ${u} → after ${after.toFixed(1)} ${u}`}</text>
        <text x={W / 2} y={Hh - 8} textAnchor="middle" fontSize="12" fill="var(--text-muted)">{`Scale ${scale.toFixed(4)}× · ${pct.toFixed(1)}% linear`}</text>
      </svg>
    </Panel>
    <Big items={[
      ["Scale factor", scale.toFixed(4) + "×", "multiply wet by this"],
      ["Wet → fired", (n(s.dimension) * scale).toFixed(2) + " " + u, "for a " + n(s.dimension).toFixed(1) + " " + u + " wet piece"],
      ["Finished → wet", before.toFixed(2) + " " + u, "make it this big"],
      ["Volume lost", r.effectiveVolumeLost.toFixed(1) + "%", "from " + pct.toFixed(1) + "% linear"],
    ]} />
    <Table
      head={staged ? ["Finished", "Make it (wet)", "After drying", "After firing"] : ["Finished", "Make it (wet)"]}
      rows={[1, 2, 4, 6, 12, 24].map(x => {
        const d = x / scale; // wet size needed for this finished size
        return staged
          ? [x + " " + u, d.toFixed(2) + " " + u, (d * r.dryScale).toFixed(2) + " " + u, (d * r.dryScale * r.fireScale).toFixed(2) + " " + u]
          : [x + " " + u, d.toFixed(2) + " " + u];
      })} />
    <Notes items={[
      staged && ["tip", `Drying ${r.dryPercent.toFixed(1)}% then firing ${r.firePercent.toFixed(1)}% compound to ${r.stagePercent.toFixed(1)}% total (scale ${r.stageScale.toFixed(4)}×). Table sizes follow that wet basis.`],
      pct > 12 && ["warn", "High shrinkage: dry slowly under plastic, on newspaper so it can slide."],
      pct >= 60 && ["stop", "That much shrinkage is not realistic. Check the percent."],
      ["tip", "Percent is linear, not volume: 10% linear loses about 27% of the volume."],
      ["tip", "Clay and kiln fit: see Clay shrinkage calculator."],
    ]} />
  </App>;
}

// ===== Block vs brush-on (visual: volume and weight bars + layer build-up)
function BlockVsBrush() {
  const [s, set, reset] = useSaved({ unit: "in", l: 8, w: 6, h: 6, fill: 45, wall: 0.5, area: "", layers: 4, coat_thickness: 0.1, waste_percent: 12, material: "Silicone rubber, mixed (est)", cost_per_lb: 14.25 });
  const u = s.unit === "cm" ? "cm" : "in", volU = u === "cm" ? "cm³" : "cu in", areaU = u === "cm" ? "cm²" : "sq in";
  const rho = M.MOLD_DENS[s.material] ?? M.MOLD_DENS["Silicone rubber, mixed (est)"];
  const r = M.blockVsBrush({ ...s, area: M.has(s.area) ? n(s.area) : undefined, rho });
  const unitSwitch = (to) => {
    if (to === u) return;
    const f = to === "cm" ? M.CM_IN : 1 / M.CM_IN;
    set({ unit: to, l: n(s.l) * f, w: n(s.w) * f, h: n(s.h) * f, wall: n(s.wall) * f,
      area: M.has(s.area) ? n(s.area) * f ** 2 : "", coat_thickness: n(s.coat_thickness) * f });
  };
  const mx = Math.max(r.block.vol, r.brush.vol, 1e-6), bars = [["Poured block", r.block], ["Brush-on coats", r.brush]];
  const thick = Math.max(r.brush.thickness, r.block.wall, 0.01), bandH = Math.min(60, r.brush.thickness / thick * 60), wallH = Math.min(60, r.block.wall / thick * 60);
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Same piece">
        <Tabs s={s} set={(k, v) => unitSwitch(v)} k="unit" options={["in", "cm"]} />
        <Num s={s} set={set} k="l" label="Length" unit={u} />
        <Num s={s} set={set} k="w" label="Width" unit={u} />
        <Num s={s} set={set} k="h" label="Height" unit={u} />
        <Num s={s} set={set} k="fill" label="How full is that box?" unit="%" slide min={10} max={100} step={5} />
        <Num s={s} set={set} k="wall" label="Block wall" unit={u} slide min={0.125} max={2} step={0.125} />
      </Panel>
      <Panel title="Brush-on and cost">
        <Num s={s} set={set} k="area" label="Surface area" hint={`Blank = ${M.approxArea(s).toFixed(0)} ${areaU} (est)`} unit={areaU} />
        <Btn on={() => set("area", Math.round(M.approxArea(s) * 10) / 10)}>Use that estimate</Btn>
        <Num s={s} set={set} k="layers" label="Coats" slide min={1} max={8} step={1} />
        <Num s={s} set={set} k="coat_thickness" label="Thickness per coat" unit={u} />
        <Num s={s} set={set} k="waste_percent" label="Left in the cup" unit="%" slide max={30} step={1} />
        <Pick s={s} set={set} k="material" label="Material" hint="Density is an estimate" options={Object.keys(M.MOLD_DENS)} />
        <Num s={s} set={set} k="cost_per_lb" label="Your price" hint="Enter $/lb to compare; 0 hides cost" unit="$/lb" />
      </Panel>
    </div>
    <Panel title="How much rubber?">
      <svg viewBox="0 0 640 150" role="img" aria-label="Block versus brush-on volume and weight" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
        {bars.map(([label, v], i) => {
          const y = 24 + i * 58, bw = Math.max(2, v.vol / mx * 270);
          return <g key={label}>
            <text x="8" y={y + 19} fontSize="12" fill="var(--text-normal)">{label}</text>
            <rect x="110" y={y} width={bw} height="26" rx="5" fill="var(--interactive-accent)" fillOpacity={i ? 0.45 : 0.85} />
            <text x="395" y={y + 18} fontSize="12" fill="var(--text-normal)">{`${v.vol.toFixed(0)} ${volU} · ${lb(v.lb)}`}</text>
          </g>;
        })}
        <text x="8" y="144" fontSize="11" fill="var(--text-muted)">{`Area ${r.area.toFixed(0)} ${areaU} · ${r.layers} × ${r.coat.toFixed(2)} ${u} = ${r.totalThick.toFixed(2)} ${u} of coats`}</text>
      </svg>
    </Panel>
    <Panel title="Cross-section of the build-up">
      <svg viewBox="0 0 560 110" role="img" aria-label="Block wall versus brush-on coat thickness" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
        <text x="8" y="18" fontSize="12" fill="var(--text-normal)">Block wall</text>
        <rect x="120" y="6" width="180" height={wallH} rx="3" fill="var(--interactive-accent)" fillOpacity="0.6" stroke="var(--interactive-accent)" />
        <text x="310" y={6 + wallH / 2 + 4} fontSize="11" fill="var(--text-muted)">{`${r.block.wall.toFixed(2)} ${u}`}</text>
        <text x="8" y="70" fontSize="12" fill="var(--text-normal)">Brush coats</text>
        {Array.from({ length: Math.round(r.layers) }, (_, i) => <rect key={i} x="120" y={64 + i * bandH / Math.max(1, Math.round(r.layers))} width="180" height={Math.max(2, bandH / Math.max(1, Math.round(r.layers)) - 1)} fill="var(--color-orange)" fillOpacity={0.35 + i * 0.12} />)}
        <text x="310" y={64 + bandH / 2 + 4} fontSize="11" fill="var(--text-muted)">{`${r.totalThick.toFixed(2)} ${u} total`}</text>
      </svg>
    </Panel>
    <Big items={[
      ["Poured block", lb(r.block.lb), `${r.block.vol.toFixed(0)} ${volU}` + (n(s.cost_per_lb) > 0 ? ` · ${usd(r.block.cost)}` : "")],
      ["Brush-on", lb(r.brush.lb), `${r.brush.vol.toFixed(0)} ${volU}` + (n(s.cost_per_lb) > 0 ? ` · ${usd(r.brush.cost)}` : "")],
      ["Less material", r.cheaper, Math.abs(r.diffLb).toFixed(1) + " lb difference"],
      ["Per lb price", n(s.cost_per_lb) > 0 ? usd(n(s.cost_per_lb)) : "Not set", "Your figure, not a quoted price"],
    ]} />
    <Notes items={[
      u === "in" && r.block.wall < 0.375 && ["warn", "Under 3/8 in of block wall tears easily."],
      ["tip", "Surface area is an estimate from the bounding box unless you type a measured value. Foil wrap gives a better number."],
      ["tip", "Brush-on saves rubber on big pieces, but usually needs a rigid plaster mother mold behind it."],
      ["tip", "Both columns include the same cup waste. Block volume subtracts the piece's displacement."],
      ["tip", "Density is an estimate for " + s.material + ". Cost uses the $/lb you type, with no tax or shipping."],
    ]} />
  </App>;
}
// ===== Wood cost (board feet, volume, waste, pack rounding, landed cost)
const WOOD_PACKING = {
  "Whole boards / packs (up)": { round: "up", unit: "" },
  "Nearest board / pack": { round: "nearest", unit: "" },
  "Exact (fractional)": { round: "up", unit: "exact" },
};
const WOOD_PRICE_UNIT = { piece: "per piece", bf: "per bd ft", linft: "per linear ft", pack: "per pack" };
function WoodCost() {
  const ds = Object.keys(WOOD_PRICES);
  const [s, set, reset] = useSaved({ dataset: ds[0], item: WOOD_PRICES[ds[0]].items[0].name,
    thickness_in: 2, width_in: 4, length_ft: 8, qty: 6, waste_percent: 15,
    packing: "Whole boards / packs (up)", price_override: 0, shipping_override: "",
    tax_percent: 8.81, include_tax: true });
  const D = WOOD_PRICES[s.dataset] ?? WOOD_PRICES[ds[0]], items = D.items;
  const it = items.find(x => x.name === s.item) ?? items[0];
  const item = n(s.price_override) > 0 ? { ...it, price: n(s.price_override) } : it;
  const pk = WOOD_PACKING[s.packing] ?? WOOD_PACKING["Whole boards / packs (up)"];
  const r = M.woodCost({ ...s, round: pk.round, unit: pk.unit, tax_percent: s.include_tax ? s.tax_percent : 0 }, item);
  const buyUnit = r.purchaseUnit;
  const buyQty = r.unit === "exact" ? r.billable : r.packs;
  const fit = r.extra > 0 ? `${r.extra.toFixed(2)} left over` : r.short > 0 ? `${r.short.toFixed(2)} short` : "exact fit";
  const onDataset = v => set({ dataset: v, item: WOOD_PRICES[v].items[0].name, price_override: 0, shipping_override: "" });
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Piece and quantity">
        <Pick s={s} set={set} k="dataset" label="Price dataset" options={ds} on={onDataset} hint={D.label + " " + D.date} />
        <Pick s={s} set={set} k="item" label="Stock" options={items.map(x => x.name)} on={() => set({ price_override: 0, shipping_override: "" })}
          hint={`${it.mode === "piece" ? `${it.t_in} × ${it.w_in} in × ${it.l_ft} ft piece` : WOOD_PRICE_UNIT[it.mode]} · ${usd(it.price)}`} />
        <Num s={s} set={set} k="thickness_in" label="Thickness" hint="Nominal rough inches" unit="in" />
        <Num s={s} set={set} k="width_in" label="Width" unit="in" />
        <Num s={s} set={set} k="length_ft" label="Length" unit="ft" />
        <Num s={s} set={set} k="qty" label="Pieces needed" />
        <Num s={s} set={set} k="waste_percent" label="Waste allowance" hint="Share of what you buy, not of the net" unit="%" slide max={40} step={1} />
      </Panel>
      <Panel title="Buying and tax">
        <Pick s={s} set={set} k="packing" label="Pack rounding" options={Object.keys(WOOD_PACKING)} hint="Whole boards or packs, nearest, or exact" />
        <Num s={s} set={set} k="price_override" label="Your price" hint={`0 = listed ${WOOD_PRICE_UNIT[it.mode]}`} unit="$" />
        <Num s={s} set={set} k="shipping_override" label="Shipping quote" hint="Blank = dataset default (usually $0)" unit="$" />
        <Check s={s} set={set} k="include_tax" label="Include Denver sales tax" />
        {s.include_tax && <Num s={s} set={set} k="tax_percent" label="Sales tax" unit="%" />}
      </Panel>
    </div>
    <p><b>{it.name}</b> — {usd(item.price)} {WOOD_PRICE_UNIT[it.mode]}{n(s.price_override) > 0 ? " (your price)" : ""} · {n(s.price_override) > 0 ? `Listed ${usd(it.price)}: ` : ""}{it.label} {it.date} · {it.source}. {it.note || D.shippingNote}</p>
    {it.url && <p><a href={it.url} target="_blank" rel="noopener noreferrer">Open the source listing</a></p>}
    <Big items={[
      ["Board feet", `${r.netBf.toFixed(2)} net`, `${r.grossBf.toFixed(2)} with ${r.wastePercent.toFixed(0)}% waste`],
      ["Volume", `${r.cuIn.toFixed(0)} cu in`, `${r.cuFt.toFixed(2)} cu ft · ${r.liters.toFixed(1)} L`],
      ["Buy", `${buyQty.toFixed(buyQty < 10 && r.unit === "exact" ? 2 : 0)} ${buyUnit}`, `${r.boards.toFixed(r.boards < 10 ? 1 : 0)} board-equivalent · ${fit}`],
      ["Landed", usd(r.landed), `${usd(r.material)} stock + ${usd(r.shipping)} shipping${s.include_tax ? " + " + usd(r.tax) + " tax" : ", no tax"}`],
    ]} />
    <Table head={["Line", "Amount"]} rows={[
      ["Net need", `${r.netBf.toFixed(2)} bd ft · ${r.netLf.toFixed(1)} linear ft · ${n(s.qty)} pieces`],
      ["After waste", `${r.grossBf.toFixed(2)} bd ft · ${r.grossLf.toFixed(1)} linear ft`],
      ["Gross volume", `${r.cuIn.toFixed(0)} cu in · ${r.cuFt.toFixed(2)} cu ft · ${r.liters.toFixed(1)} L`],
      ["Material", usd(r.material)],
      ["Shipping", usd(r.shipping) + (M.has(s.shipping_override) ? " (your quote)" : " (dataset default)")],
      ["Tax", s.include_tax ? `${r.taxPercent.toFixed(2)}% on material = ${usd(r.tax)}` : "Off"],
      ["Landed total", usd(r.landed)],
      ["Effective price", `${usd(r.pricePerBf)}/bd ft · ${usd(r.pricePerLinFt)}/linear ft`],
    ]} />
    <Notes items={[
      ["tip", "Board feet use nominal rough dimensions: T(in) × W(in) × L(ft) ÷ 12. Actual surfaced stock is thinner and narrower."],
      ["tip", `Waste ${r.wastePercent.toFixed(0)}% is a share of what you buy: gross = net ÷ (1 − ${(r.wastePercent / 100).toFixed(2)}).`],
      n(s.price_override) > 0 && ["warn", "Your price replaces the listed quote; the evidence label and date above still belong to the original listing."],
      [it.label === "(est)" ? "warn" : "tip", `Price evidence ${it.label}, checked ${it.date}: ${it.source}. Store prices change; confirm before driving or ordering.`],
      it.mode === "bf" && !M.has(s.shipping_override) && ["warn", "Per-board-foot listings do not include shipping. Enter a shipping quote above, or assume pickup."],
      s.include_tax && ["tip", `Denver tax ${n(s.tax_percent)}% is on material only, not shipping. Uncheck to compare pre-tax prices.`],
      r.short > 0 && ["warn", `Nearest rounding leaves ${r.short.toFixed(2)} short; switch to "Whole boards / packs (up)" to cover the cut list.`],
      ["tip", "Denver pickup and free offcuts: see [[Wood#Buying]]. Free local logs are still cheaper than any dataset here."],
    ]} />
  </App>;
}

// ===== 3D model designer: parametric mm geometry -> editable OpenSCAD source + export request
const MODEL_DEFAULTS = {
  model_name: "sample-model", preset: "Mold box blank", unit: "mm",
  length: 100, width: 80, height: 40, wall: 3, bottom: 3,
  diameter: 60, top_diameter: 30, density_g_cm3: 0, price_per_kg: 0,
  purpose: "Mold box", material: "", parting_line: "", undercuts: "",
  printer_limit_mm: "", project_path: "",
};
const MODEL_PRESETS = ["Mold box blank", "Plaque / tile", "Cylinder", "Tapered base"];
const MODEL_DIM_FIELDS = {
  "Mold box blank": [["length", "Length"], ["width", "Width"], ["height", "Height"], ["wall", "Side wall"], ["bottom", "Bottom"]],
  "Plaque / tile": [["length", "Length"], ["width", "Width"], ["height", "Thickness"]],
  "Cylinder": [["diameter", "Diameter"], ["height", "Height"]],
  "Tapered base": [["diameter", "Bottom diameter"], ["top_diameter", "Top diameter"], ["height", "Height"]],
};
const MODEL_DIM_KEYS = ["length", "width", "height", "wall", "bottom", "diameter", "top_diameter"];
const MODEL_DIM_LABELS = { length: "Length", width: "Width", height: "Height", wall: "Side wall", bottom: "Bottom", diameter: "Diameter", top_diameter: "Top diameter" };
const MODEL_R6 = (x) => { const v = M.n(x); return Math.round(v * 1e6) / 1e6; };
const MODEL_FMT = (x, d = 2) => MODEL_R6(x).toFixed(d);

function Model3D() {
  const [s, set, reset] = useSaved({ ...MODEL_DEFAULTS });
  const [savedSig, setSavedSig] = dc.useState("");
  const u = s.unit === "in" ? "in" : "mm";
  const r = M.model3D(s), src = M.openScad(s, r), req = M.modelRequest(s, r);
  const sig = r.slug + "\n" + src, saved = savedSig === sig;
  const scadPath = "Assets/Models/" + K.safe(r.slug) + ".scad";
  const projects = K.projects() || [];
  const projectValue = projects.some(f => f.path === s.project_path) ? s.project_path : "";

  // Preset changes update only preset; dimensions stay untouched.
  // Unit changes convert every dimension field so the physical model is preserved.
  const unitSwitch = (to) => {
    if (to === u) return;
    const f = to === "in" ? 1 / M.MM_IN : M.MM_IN, patch = { unit: to };
    for (const k of MODEL_DIM_KEYS) patch[k] = M.has(s[k]) ? MODEL_R6(M.n(s[k]) * f) : "";
    set(patch);
  };

  const svgPreview = () => {
    const W = 460, Hh = 200;
    const d = r.valid ? r.dimensionsMm : { length: M.n(s.length, 100), width: M.n(s.width, 80), height: M.n(s.height, 40), wall: M.n(s.wall, 3), diameter: M.n(s.diameter, 60), top_diameter: M.n(s.top_diameter, 30) };
    if (r.preset === "Cylinder" || r.preset === "Tapered base") {
      const D1 = Math.max(0.01, M.n(d.diameter, 60)), D2 = Math.max(0.01, M.n(d.top_diameter, 0)), H = Math.max(0.01, M.n(s.height, 40));
      const big = Math.max(D1, D2), sc = Math.min(280 / big, 120 / H), base = 152, top = base - H * sc, cx = W / 2;
      const b1 = D1 * sc, b2 = D2 * sc;
      const shape = r.preset === "Cylinder" || Math.abs(b1 - b2) < 0.5
        ? <rect x={cx - b1 / 2} y={top} width={b1} height={H * sc} rx="3" fill="var(--interactive-accent)" fillOpacity="0.2" stroke="var(--interactive-accent)" strokeWidth="2" />
        : <polygon points={`${cx - b1 / 2},${base} ${cx + b1 / 2},${base} ${cx + b2 / 2},${top} ${cx - b2 / 2},${top}`} fill="var(--interactive-accent)" fillOpacity="0.2" stroke="var(--interactive-accent)" strokeWidth="2" />;
      return <svg viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Schematic diameter and height silhouette" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
        <line x1={cx - 150} y1={base} x2={cx + 150} y2={base} stroke="var(--text-faint)" strokeWidth="1" />
        {shape}
        <text x={W / 2} y="16" textAnchor="middle" fontSize="12" fill="var(--text-normal)">{`${r.preset}: ${MODEL_FMT(D1, 2)} bottom × ${MODEL_FMT(D2, 2)} top × ${MODEL_FMT(H, 2)} high ${u}`}</text>
        <text x={W / 2} y={Hh - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">Schematic silhouette, not the exported mesh</text>
      </svg>;
    }
    const L = Math.max(0.01, M.n(s.length, 100)), Wid = Math.max(0.01, M.n(s.width, 80));
    const sc = Math.min(340 / L, 120 / Wid), bw = L * sc, bh = Wid * sc;
    const bx = (W - bw) / 2, by = 26, t = r.preset === "Mold box blank" ? Math.min(bw / 2 - 1, Math.max(0, M.n(d.wall, 0)) * sc) : 0;
    return <svg viewBox={`0 0 ${W} ${Hh}`} role="img" aria-label="Schematic top view of model" style={{ width: "100%", maxWidth: "620px", display: "block", margin: "0 auto" }}>
      <rect x={bx} y={by} width={bw} height={bh} rx="4" fill="var(--interactive-accent)" fillOpacity="0.18" stroke="var(--interactive-accent)" strokeWidth="2" />
      {r.preset === "Mold box blank" && bw - 2 * t > 0 && bh - 2 * t > 0 && <rect x={bx + t} y={by + t} width={bw - 2 * t} height={bh - 2 * t} rx="2" fill="var(--background-primary)" stroke="var(--color-orange)" strokeWidth="1.5" />}
      <text x={W / 2} y="16" textAnchor="middle" fontSize="12" fill="var(--text-normal)">{`Top view: ${MODEL_FMT(L, 2)} × ${MODEL_FMT(Wid, 2)} × ${MODEL_FMT(Math.max(0.01, M.n(s.height, 40)), 2)} ${u}`}</text>
      <text x={W / 2} y={Hh - 8} textAnchor="middle" fontSize="11" fill="var(--text-muted)">{r.preset === "Mold box blank" ? `Wall ${MODEL_FMT(M.n(d.wall), 2)} mm · schematic, not the exported mesh` : "Schematic, not the exported mesh"}</text>
    </svg>;
  };

  const download = () => {
    if (!r.valid) return;
    if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL || typeof document === "undefined") {
      K.say("Download unavailable here; use Copy .scad instead"); return;
    }
    const url = URL.createObjectURL(new Blob([src], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = r.slug + ".scad";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    K.say("Downloaded " + r.slug + ".scad — source only, no STL");
  };
  const saveNew = async () => {
    if (!r.valid) return;
    const ok = await K.make(scadPath, src);
    if (!ok) { K.say("Name exists; change the model name"); return; }
    setSavedSig(sig);
    K.say("Source saved — STL not exported yet");
  };
  const copyRequest = () => {
    if (!r.valid) return;
    const head = saved
      ? `Saved source: ${scadPath} (source only; STL not exported yet).`
      : `Source NOT saved in the vault yet. Save new .scad first (or place the source at ${scadPath}), then run:`;
    K.copy(head + "\n\n" + req);
  };

  const dims = MODEL_DIM_FIELDS[r.preset] || MODEL_DIM_FIELDS["Mold box blank"];
  const dimRows = Object.entries(r.expected.dimensions_mm).map(([k, v]) => [MODEL_DIM_LABELS[k] || k, MODEL_FMT(v, 4) + " mm"]);
  dimRows.push(["Bounding size", r.bboxMm.size.map(x => MODEL_FMT(x, 2)).join(" × ") + " mm"]);

  return <App reset={reset}>
    <Panel title="Model">
      <Text s={s} set={set} k="model_name" label="Model name" />
      <p>Saved source path: <code>{scadPath}</code> (slug normalized to lowercase letters, numbers and hyphens).</p>
      <Pick s={s} set={set} k="preset" label="Shape" hint="Changing shape keeps your dimensions" options={MODEL_PRESETS} />
      <Tabs s={s} set={(k, v) => unitSwitch(v)} k="unit" options={["mm", "in"]} />
      {dims.map(([k, label]) => <Num key={k} s={s} set={set} k={k} label={label} unit={u} />)}
    </Panel>

    <Panel title="Material estimate">
      <Num s={s} set={set} k="density_g_cm3" label="Your density" hint="0 = not set; no material constant is assumed" unit="g/cm³" />
      <Num s={s} set={set} k="price_per_kg" label="Your material price" hint="0 = not set; no catalog price is assumed" unit="$/kg" />
      <Text s={s} set={set} k="material" label="Material / process note" />
    </Panel>

    <Panel title="Size and volume">
      <Notes items={r.errors.map(e => ["stop", e])} />
      <Big items={[
        ["Bounding size", r.bboxMm.size.map(x => MODEL_FMT(x, 2)).join(" × ") + " mm", "X × Y × Z, centered in X/Y, base at Z=0"],
        ["Material volume", MODEL_FMT(r.materialVolumeMm3, 1) + " mm³", MODEL_FMT(r.volumeCm3, 2) + " cm³"],
        r.preset === "Mold box blank" && ["Cavity capacity", MODEL_FMT(r.cavityVolumeMm3, 1) + " mm³", "Open-top mold cavity"],
        r.hasWeight && ["Weight estimate", MODEL_FMT(r.weightG, 2) + " g", "From your density, not measured"],
        r.hasCost && ["Material estimate", usd(r.cost), "Your price/kg only; excludes tax, shipping, print time, supports, failures, and labor"],
      ]} />
      <Table head={["Canonical input", "Value (mm)"]} rows={dimRows} />
      {svgPreview()}
      <Notes items={r.warnings.map(w => [/exceeded|could not be parsed/.test(w) ? "warn" : "tip", w])} />
    </Panel>

    <Panel title="Fabrication brief">
      <Text s={s} set={set} k="purpose" label="Purpose" />
      <Text s={s} set={set} k="parting_line" label="Parting line" />
      <Text s={s} set={set} k="undercuts" label="Undercuts" />
      <Text s={s} set={set} k="printer_limit_mm" label="Printer limit" hint="Optional XxYxZ mm; checked in the stated orientation" />
      <div className="sc-row"><span className="sc-label">Project mentioned in export request<small>Optional; selected from your projects, never linked or edited here</small></span>
        <span className="sc-in"><select aria-label="Project" style={{ maxWidth: "100%" }} value={projectValue} onChange={e => set("project_path", e.target.value)}>
          <option value="">New/none</option>{projects.map(f => <option value={f.path}>{f.basename}</option>)}
        </select></span></div>
      <Notes items={[["warn", "Purpose, parting line, undercuts, printer limit and project path do not change the geometry; they travel in the export request. Saving a .scad does not link or embed it in that project."], ["tip", "Blank optional fields stay blank. No parting line, draft or undercut removal is derived by this calculator."]]} />
    </Panel>

    <Panel title="OpenSCAD source">
      <Notes items={[saved ? ["ok", "Source saved — STL not exported yet. Run the export request to check the mesh and renders."] : ["ok", "Source only: this calculator creates editable .scad text, not an STL, renders, or a project embed."]]} />
      {r.valid ? <pre style={{ overflowX: "auto", maxWidth: "100%", whiteSpace: "pre" }}>{src}</pre>
        : <p>Fix the errors above before copying, downloading, saving or requesting an export.</p>}
      {r.valid && <div className="sc-actions">
        <Btn on={() => K.copy(src)}>Copy .scad</Btn>
        <Btn on={download}>Download .scad</Btn>
        <Btn on={saveNew}>Save new .scad</Btn>
        <Btn on={copyRequest}>Copy export request</Btn>
      </div>}
      <Notes items={[["tip", "Save new .scad never overwrites an existing file; change the model name if that slug exists. STL export runs separately from the copied request."]]} />
    </Panel>
  </App>;
}

return { Silicone, Clay, Landed, Resin, Pigment, Drying, Enlarge, Stand, Timer, Units, Trip, MoldBlock, Shrinkage, BlockVsBrush, WoodCost, Model3D };
