const K = await dc.require("Scripts/kit.jsx");
const { M, useSaved, Num, Pick, Check, Tabs, Panel, App, Big, Table, Notes, Go, Btn, useCatalog, best, saveTest, copy, say } = K;
const { g, lb, usd, n } = M;
const SaveMix = (title, family, items) => <div className="sc-actions"><K.SaveTo mix={{ title, family, items }} /></div>;

function Size({ s, set, wall = true }) {
  return <>
    <Tabs s={s} set={set} k="how" options={["Shape", "Thin skin", "Measured"]} />
    {s.how === "Shape" && <>
      <Pick s={s} set={set} k="shape" label="Shape" options={["Box", "Cylinder", "Cone", "Dome", "Ball or egg"]} />
      <Num s={s} set={set} k="length_in" label={/Cyl|Cone/.test(s.shape) ? "Diameter" : "Length"} unit="in" />
      {!/Cyl|Cone/.test(s.shape) && <Num s={s} set={set} k="width_in" label="Width" unit="in" />}
      <Num s={s} set={set} k="depth_in" label="Height" unit="in" />
      <Num s={s} set={set} k="fill" label="How full is that shape?" hint="A figure fills about 30-50% of its box" unit="%" slide min={5} max={100} step={5} />
      {wall && <Num s={s} set={set} k="wall_in" label="Wall thickness" hint="0 = solid" unit="in" />}
    </>}
    {s.how === "Thin skin" && <><Num s={s} set={set} k="area_sq_in" label="Surface area" unit="sq in" /><Num s={s} set={set} k="skin_in" label="Thickness" unit="in" /></>}
    {s.how === "Measured" && <Num s={s} set={set} k="ml" label="Mold volume" hint="Fill with rice, then measure the rice" unit="mL" />}
  </>;
}
const sizeVol = s => s.how === "Shape" ? M.volume(s.shape, n(s.length_in), n(s.width_in), n(s.depth_in), n(s.wall_in), n(s.fill, 100)) : s.how === "Thin skin" ? n(s.area_sq_in) * n(s.skin_in) * M.IN3 : n(s.ml);
const SIZE = { how: "Shape", shape: "Box", length_in: 8, width_in: 6, depth_in: 1, fill: 100, wall_in: 0, area_sq_in: 200, skin_in: 0.25, ml: 500 };

function Plaster() {
  const [s, set, reset] = useSaved({ ...SIZE, plaster: "Denscal WH (yours)", water_per_100: 34.5, extra_percent: 10, pigment_percent: 0, citric_percent: 0, fiber_percent: 0, acrylic_percent: 0, acrylic_liquid_strength: 45, bucket_gal: 1 });
  const c = useCatalog(), p = M.PLASTERS[s.plaster] ?? M.PLASTERS["Another plaster"], w = n(s.water_per_100), v = sizeVol(s);
  const r = M.plaster(v, p, w, { extra: s.extra_percent, pigment: s.pigment_percent, citric: s.citric_percent, fiber: n(s.fiber_percent), acrylic: n(s.acrylic_percent), strength: s.acrylic_liquid_strength });
  const lots = Math.max(1, Math.ceil(r.mixVol / (n(s.bucket_gal, 1) * 3785 * 0.6)));
  const thick = s.how === "Shape" && !n(s.wall_in) && n(s.fill) > 60 ? Math.min(n(s.length_in), n(s.depth_in), /Cyl|Cone/.test(s.shape) ? 1e9 : n(s.width_in)) : 0;
  const longest = s.how === "Shape" ? Math.max(n(s.length_in), n(s.depth_in), /Cyl|Cone/.test(s.shape) ? 0 : n(s.width_in)) : 0;
  const buy = best(c, "Gypsum", /plaster|Hydrocal|Densite/i);
  const rows = [["Water", r.water], r.liquid && ["Acrylic liquid", r.liquid], ["Plaster", r.plaster], r.pigment && ["Pigment", r.pigment], r.citric && ["Citric acid", r.citric], r.fiber && ["Loose fiber", r.fiber]].filter(Boolean);
  const text = rows.map(([a, b]) => `${a}: ${g(b)}`).join("\n");
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Mold"><Size s={s} set={set} /><Num s={s} set={set} k="extra_percent" label="Extra for spills" unit="%" slide max={30} step={5} /></Panel>
      <Panel title="Mix">
        <Pick s={s} set={set} k="plaster" label="Plaster" options={Object.keys(M.PLASTERS)} on={x => set("water_per_100", M.PLASTERS[x].water)} />
        <Num s={s} set={set} k="water_per_100" label="Water per 100 plaster" hint={`Usual ${p.lo === p.hi ? p.lo : p.lo + "-" + p.hi}`} slide min={22} max={90} step={0.5} />
        <Num s={s} set={set} k="acrylic_percent" label="Acrylic solids" hint="Test 5-12" unit="%" slide max={15} step={0.5} />
        {n(s.acrylic_percent) > 0 && <Num s={s} set={set} k="acrylic_liquid_strength" label="Acrylic liquid strength" hint="Percent plastic" unit="%" />}
        <Num s={s} set={set} k="pigment_percent" label="Pigment" unit="%" slide max={5} step={0.25} />
        <Num s={s} set={set} k="citric_percent" label="Citric acid, slows the set" unit="%" slide max={0.3} step={0.01} />
        <Num s={s} set={set} k="fiber_percent" label="Loose fiber" unit="% of mix" slide max={4} step={0.25} />
        <Num s={s} set={set} k="bucket_gal" label="Bucket size" unit="gal" />
      </Panel>
    </div>
    <Big items={[["Plaster", g(r.plaster), lb(r.plaster)], ["Water to add", g(Math.max(0, r.water)), lb(Math.max(0, r.water))], ["Dry weight", lb(r.dry)], ["Mold holds", Math.round(v).toLocaleString() + " mL"]]} />
    <Table head={["In this order", "All of it", lots > 1 && `Each of ${lots} batches`].filter(Boolean)} rows={rows.map(([a, b]) => [a, g(b), lots > 1 && g(b / lots)].filter(x => x !== false))} />
    <Table rows={[["Set time", p.set ? `${p.set} (maker)` : "Time your own bag"], ["Strength at the usual water", p.psi ? `${p.psi} psi (maker)` : "Not published here"], ["Air holes when dry", `About ${r.air.toFixed(0)}%`], ["Water that must dry out", lb(r.evaporates)], p.exp && longest > 0 && ["Grows while setting", `${(longest * p.exp / 100).toFixed(3)} in along its longest side`], buy && ["Plaster cost, if bought", `${usd(r.plaster / M.LB * buy.perLb)} at the cheapest listed price`]]} />
    <Notes items={[
      r.water < 0 && ["stop", "The acrylic already brings more water than the mix allows. Use a stronger acrylic or a lower dose."],
      w < p.lo - 0.01 && ["warn", `Below the usual water. It may be too stiff to pour. A plasticizer can help.`],
      w > p.hi * 1.05 && r.weaker > 2 && ["warn", `Roughly ${r.weaker.toFixed(0)}% weaker than at the usual water. This is my rough estimate.`],
      thick > 2 && ["warn", `${thick} in solid is thick: it gets hot, heavy and slow to dry. Try a wall of 3/4-1 in with mesh.`],
      n(s.wall_in) > 0 && n(s.wall_in) < 0.375 && ["warn", "Under 3/8 in needs mesh or fiber in it."],
      n(s.pigment_percent) > 2 && ["warn", "Above 2% pigment, make a test tile first."],
      n(s.citric_percent) > 0.1 && ["warn", "That much citric acid can weaken it badly. Start at 0.05%."],
      n(s.acrylic_percent) > 0 && ["tip", "Acrylic mixes are untested with this plaster. Make a 200 g tile first."],
      lots > 1 && ["tip", `Mix ${lots} separate batches. Pour the next one before the last has set, or score and wet the surface.`]]} />
    <div className="sc-actions"><Btn on={() => copy(text)}>Copy recipe</Btn>
      <Btn on={async () => say("Saved: " + await saveTest(`${s.plaster.replace(" (yours)", "")}, ${w} water, ${K.today()}`, { recipe: "[[Gypsum]]", date: K.today(), plaster_g: r.plaster, water_g: r.totalWater, added: rows.filter(x => !/Water|^Plaster/.test(x[0])).map(([a, b]) => `${a} ${g(b)}`).join(", ") || "Nothing" }, text))}>Save as a test note</Btn><K.SaveTo mix={{ title: s.plaster.replace(" (yours)", "") + " cast", family: "plaster", items: rows.map(([a, b]) => ({ n: a === "Plaster" ? s.plaster.replace(" (yours)", "") : a, g: b })) }} /></div>
  </App>;
}

const CEM = { "White Portland": /White Portland/, "Gray Portland": /Gray Portland/, "Rapid Set Cement All": /Cement All/ };
function Gfrc() {
  const [s, set, reset] = useSaved({ area_sq_ft: 4, face_in: 0.125, back_in: 0.375, cement: "White Portland", metakaolin_percent: 15, sand_ratio: 1, water_ratio: 0.32, acrylic_solids_percent: 6, acrylic_liquid_strength: 45, plasticizer_percent: 0.4, pigment_percent: 0, fiber_percent: 3, extra_percent: 10, room_f: 68 });
  const c = useCatalog(), rapid = /Rapid/.test(s.cement);
  const r = M.gfrc({ area: s.area_sq_ft, face: s.face_in, back: s.back_in, mk: rapid ? 0 : s.metakaolin_percent, sand: rapid ? 0 : s.sand_ratio, wc: s.water_ratio, acrylic: s.acrylic_solids_percent, strength: s.acrylic_liquid_strength, pce: s.plasticizer_percent, pigment: s.pigment_percent, fiber: n(s.fiber_percent), extra: s.extra_percent });
  const src = { cement: best(c, "Cement and GFRC", CEM[s.cement]), mk: best(c, "Kaolin and metakaolin", /Optipozz/), sand: best(c, "Sand and aggregates", /60 mesh/), fiber: best(c, "Cement and GFRC", /AR glass/) };
  const keys = [["cement", s.cement], ["mk", "Metakaolin"], ["sand", "Fine sand"], ["water", "Water to add"], ["liquid", "Acrylic liquid"], ["pce", "Plasticizer"], ["pigment", "Pigment"], ["fiber", "AR glass fiber"]].filter(([k]) => Math.abs(r.sum[k]) > 0.001);
  const cost = Object.keys(src).reduce((t, k) => t + (src[k] ? r.sum[k] / M.LB * src[k].perLb : 0), 0);
  const total = n(s.face_in) + n(s.back_in), wt = r.perSqFt * n(s.area_sq_ft);
  return <App reset={reset}>
    <div className="sc-cols">
      <Panel title="Shell"><Num s={s} set={set} k="area_sq_ft" label="Surface area" unit="sq ft" /><Num s={s} set={set} k="face_in" label="Face coat, no fiber" unit="in" slide max={0.25} step={0.0625} /><Num s={s} set={set} k="back_in" label="Backing, with fiber" unit="in" slide max={1} step={0.0625} /><Num s={s} set={set} k="extra_percent" label="Extra" unit="%" slide max={30} step={5} /><Num s={s} set={set} k="room_f" label="Studio temperature" unit="°F" /></Panel>
      <Panel title="Mix">
        <Pick s={s} set={set} k="cement" label="Cement" options={Object.keys(CEM)} />
        {!rapid && <><Num s={s} set={set} k="metakaolin_percent" label="Metakaolin" hint="Of cement + metakaolin" unit="%" slide max={30} step={1} /><Num s={s} set={set} k="sand_ratio" label="Sand per 1 binder" slide min={0} max={2} step={0.1} /></>}
        <Num s={s} set={set} k="water_ratio" label="Total water ratio" slide min={0.2} max={0.55} step={0.01} />
        <Num s={s} set={set} k="acrylic_solids_percent" label="Acrylic solids" unit="%" slide max={10} step={0.5} /><Num s={s} set={set} k="acrylic_liquid_strength" label="Acrylic liquid strength" unit="%" />
        <Num s={s} set={set} k="plasticizer_percent" label="Plasticizer powder" hint="Follow the maker" unit="%" slide max={1.5} step={0.05} /><Num s={s} set={set} k="pigment_percent" label="Pigment" unit="%" slide max={10} step={0.5} /><Num s={s} set={set} k="fiber_percent" label="AR fiber in backing" unit="%" slide max={5} step={0.25} />
      </Panel>
    </div>
    <Big items={[["Finished weight", wt.toFixed(0) + " lb", r.perSqFt.toFixed(1) + " lb per sq ft"], ["Mix needed", lb(r.sum.total)], ["Thickness", total.toFixed(2) + " in"], ["Main materials", usd(cost), "cement, metakaolin, sand, fiber"]]} />
    <Table head={["Weigh out", "Face", "Backing", "Total"]} rows={keys.map(([k, l]) => [l, g(r.face[k]), g(r.back[k]), <b>{g(r.sum[k])}</b>])} />
    <Notes items={[
      r.sum.water < 0 && ["stop", "The acrylic is too weak for this dose: it brings more water than the mix allows."],
      rapid && ["warn", "Cement All already contains its sand and sets in about 15 minutes. Follow the bag's own water limits; this mix is only a starting test."],
      n(s.water_ratio) > 0.4 && ["warn", "Above 0.40 the shell gets weak and shrinks. Use plasticizer instead of water."],
      n(s.water_ratio) < 0.28 && ["warn", "Below 0.28 is very stiff. Expect to need plasticizer."],
      !rapid && n(s.metakaolin_percent) > 25 && ["warn", "Beyond 25% there's little lime left for metakaolin to use."],
      !rapid && n(s.metakaolin_percent) < 5 && ["warn", "With little metakaolin, white bloom is more likely."],
      total < 0.5 && ["warn", "Under 1/2 in is thin for a shell. Add ribs or thickness."],
      n(s.fiber_percent) > 3.5 && ["warn", "Over about 3.5% fiber, the mix clumps."],
      n(s.room_f) < 50 && ["stop", "Under 50°F cement barely cures. Warm the room first."],
      n(s.room_f) >= 50 && n(s.room_f) < 62 && ["warn", "Cool room: leave it wrapped longer than 24 hours."],
      wt > 100 && ["warn", "Over 100 lb. Cast lifting points into it and get help."],
      ["tip", "Only alkali-resistant glass. Your sticky mesh isn't known to be."]]} />
    <p>Test first. Assumes the mix weighs 2.0 kg per liter. Prices come from <Go to="Prices.base">your price database</Go>.</p>
  <div className="sc-actions"><K.SaveTo mix={{ title: "GFRC shell", family: "gfrc", items: keys.map(([k, l]) => ({ n: l, g: r.sum[k] })) }} /></div>
  </App>;
}

function Acrylic() {
  const [s, set, reset] = useSaved({ into: "Plaster", plaster_g: 1000, solids_wanted_percent: 6, acrylic_liquid_strength: 45, total_water_percent: 32, wet_sample_g: 10, dry_sample_g: 4.5, show_measure: false });
  const st = n(s.acrylic_liquid_strength, 1), b = n(s.plaster_g), liq = b * n(s.solids_wanted_percent) / st, w = b * n(s.total_water_percent) / 100 - liq * (1 - st / 100);
  const max = st < 100 ? n(s.total_water_percent) / (100 / st - 1) : 99, m = n(s.wet_sample_g) ? n(s.dry_sample_g) / n(s.wet_sample_g) * 100 : 0;
  return <App reset={reset}><div className="sc-cols"><Panel title="Mix">
    <Pick s={s} set={set} k="into" label="Mixing into" options={["Plaster", "Cement"]} on={x => set(x === "Cement" ? { solids_wanted_percent: 6, total_water_percent: 32 } : { solids_wanted_percent: 6, total_water_percent: 32 })} />
    <Num s={s} set={set} k="plaster_g" label={s.into === "Cement" ? "Cement + metakaolin" : "Plaster"} unit="g" /><Num s={s} set={set} k="solids_wanted_percent" label="Acrylic solids wanted" unit="%" slide max={15} step={0.5} /><Num s={s} set={set} k="total_water_percent" label="Total water" unit="%" slide min={20} max={50} step={0.5} /><Num s={s} set={set} k="acrylic_liquid_strength" label="Liquid strength" hint="Percent that is plastic" unit="%" slide min={10} max={65} step={1} /></Panel>
    <Panel title="Measure your acrylic's strength"><p>Weigh a little into a foil dish, dry it fully, weigh again. Subtract the dish both times.</p><Num s={s} set={set} k="wet_sample_g" label="Wet" unit="g" /><Num s={s} set={set} k="dry_sample_g" label="Dry" unit="g" /><p><b>{m.toFixed(1)}% plastic</b></p><Btn on={() => m > 0 && m < 100 ? set("acrylic_liquid_strength", Math.round(m * 10) / 10) : say("Check the two weights")}>Use this strength</Btn></Panel></div>
    <Big items={[["Acrylic liquid", g(liq)], ["Water to add", g(Math.max(0, w))], ["Most you could dose", max.toFixed(1) + "%", "with this liquid and water"]]} />
    <Notes items={[w < 0 && ["stop", `Too dilute. This liquid can only reach ${max.toFixed(1)}% solids at that water.`], s.into === "Plaster" && n(s.solids_wanted_percent) > 10 && ["warn", "High dose: slower set and softer when damp. Tile first."], s.into === "Cement" && n(s.solids_wanted_percent) > 7 && ["warn", "GFRC usually uses 5-6%. More costs strength and money."], w >= 0 && w < liq * 0.2 && ["tip", "Little free water: thin the acrylic with all of it before adding powder."]]} />
    {SaveMix("Acrylic in " + s.into.toLowerCase(), "other", [{ n: "Acrylic liquid", g: liq }, { n: "Water", g: Math.max(0, w) }])}</App>;
}

const PL = { "Melment (melamine)": { d: .25, lo: .2, hi: 2, cut: 10, re: /Melment/, use: "Plaster and cement" }, "PCE powder": { d: .1, lo: .05, hi: .5, cut: 15, re: /Supercizer|Water Reducer/, use: "Cement; test in plaster" }, "Another one": { d: .3, lo: 0, hi: 3, cut: 8, re: /$^/, use: "Read its label" } };
function Plasticizer() {
  const [s, set, reset] = useSaved({ product: "Melment (melamine)", binder: "Plaster", binder_g: 1000, dose_percent: 0.25, normal_water_percent: 34.5, water_cut_percent: 10, tiles: 4, tile_g: 200 });
  const c = useCatalog(), p = PL[s.product] ?? PL["Another one"], pr = best(c, "Plasticizers", p.re), dose = n(s.binder_g) * n(s.dose_percent) / 100, w0 = n(s.binder_g) * n(s.normal_water_percent) / 100, w = w0 * (1 - n(s.water_cut_percent) / 100);
  const nw = n(s.normal_water_percent) * (1 - n(s.water_cut_percent) / 100), gain = (Math.exp(0.034 * (n(s.normal_water_percent) - nw)) - 1) * 100;
  const lad = Array.from({ length: Math.min(8, Math.max(2, n(s.tiles, 4))) }, (_, i, k = Math.min(8, Math.max(2, n(s.tiles, 4)))) => n(s.dose_percent) * 2 * i / (k - 1));
  return <App reset={reset}><div className="sc-cols"><Panel title="Batch">
    <Pick s={s} set={set} k="product" label="Plasticizer" options={Object.keys(PL)} on={x => set({ dose_percent: PL[x].d, water_cut_percent: PL[x].cut })} /><Pick s={s} set={set} k="binder" label="Going into" options={["Plaster", "Portland cement", "Rapid Set"]} on={x => set("normal_water_percent", x === "Plaster" ? 34.5 : 36)} />
    <Num s={s} set={set} k="binder_g" label={s.binder} unit="g" /><Num s={s} set={set} k="dose_percent" label="Dose" hint={`Usual range ${p.lo}-${p.hi}`} unit="%" slide max={2} step={0.05} /><Num s={s} set={set} k="normal_water_percent" label="Normal water" unit="%" /><Num s={s} set={set} k="water_cut_percent" label="Water you remove" unit="%" slide max={30} step={1} /></Panel>
    <Panel title="Dose test tiles"><p>One tile at zero, then rising steps. Same water in each.</p><Num s={s} set={set} k="tiles" label="Tiles" slide min={3} max={6} step={1} /><Num s={s} set={set} k="tile_g" label="Binder per tile" unit="g" /><Table head={["Tile", "Dose", "Weigh"]} rows={lad.map((d, i) => [i + 1, d.toFixed(2) + "%", (n(s.tile_g) * d / 100).toFixed(2) + " g"])} /></Panel></div>
    <Big items={[["Plasticizer", dose.toFixed(2) + " g"], ["Water", g(w), `instead of ${g(w0)}`], pr && ["Cost of this dose", usd(dose / M.LB * pr.perLb)], pr && n(s.dose_percent) > 0 && ["One pack treats", Math.round(pr.qty / (n(s.dose_percent) / 100)).toLocaleString() + " lb", pr.item]]} />
    <Notes items={[s.binder === "Plaster" && /PCE/.test(s.product) && ["warn", "PCE can delay or upset plaster's set. Test a tile, or use Melment."], s.binder === "Rapid Set" && ["warn", "Use the maker's own Flow Control packets with Rapid Set. Its page and datasheet disagree on the limit (2 or 4 per bag), so start with 1-2."], n(s.dose_percent) > p.hi && ["stop", "Above the usual range: expect bleeding, slow set or weakness."], s.binder === "Plaster" && gain > 3 && ["tip", `Less water could make it very roughly ${gain.toFixed(0)}% stronger. My estimate; snap a tile to check.`], dose < 0.5 && ["tip", "Too small to weigh well. Dissolve 1 g in 99 g water, use 100 g of that per 1 g needed, and count it as mix water."]]} />
    {SaveMix(s.product + " dose", "other", [{ n: "Plasticizer", g: dose }, { n: "Water", g: w }])}</App>;
}

function Roast() {
  const [s, set, reset] = useSaved({ needed_metakaolin_g: 500, bowl_g: 0, raw_dry_g: 1000, after_roasting_g: 865, purity_percent: 95, temp_c: 700, hold_hours: 2, bowl_holds_g: 800 });
  const c = useCatalog(), full = 0.1396 * n(s.purity_percent) / 100, a = n(s.raw_dry_g) - n(s.bowl_g), b = n(s.after_roasting_g) - n(s.bowl_g), loss = a > 0 ? (a - b) / a : 0, done = full ? loss / full * 100 : 0, raw = n(s.needed_metakaolin_g) / (1 - full), T = n(s.temp_c), k = best(c, "Kaolin and metakaolin", /Opticast|Grolleg/), o = best(c, "Kaolin and metakaolin", /Optipozz/);
  return <App reset={reset}><div className="sc-cols"><Panel title="Plan"><Num s={s} set={set} k="needed_metakaolin_g" label="Metakaolin you need" unit="g" /><Num s={s} set={set} k="bowl_holds_g" label="Your bowl holds" hint="No deeper than 1 in" unit="g" /><Num s={s} set={set} k="purity_percent" label="Kaolin purity" hint="Guess 90-98 for white kaolin" unit="%" slide min={60} max={100} step={1} /><Num s={s} set={set} k="temp_c" label="Hold temperature" hint={`${Math.round(T * 1.8 + 32).toLocaleString()}°F`} unit="°C" slide min={450} max={1100} step={10} /><Num s={s} set={set} k="hold_hours" label="Hold time" unit="hours" /></Panel>
    <Panel title="Check a finished roast"><Num s={s} set={set} k="bowl_g" label="Empty bowl" hint="0 if you subtracted it" unit="g" /><Num s={s} set={set} k="raw_dry_g" label="Before, bone dry" unit="g" /><Num s={s} set={set} k="after_roasting_g" label="After" unit="g" /></Panel></div>
    <Big items={[["Raw kaolin to roast", g(raw), `${Math.max(1, Math.ceil(raw / n(s.bowl_holds_g, 800)))} bowl load(s)`], ["Weight lost", (loss * 100).toFixed(1) + "%", `full roast: ${(full * 100).toFixed(1)}%`], ["Roasted", Math.round(done) + "%"], k && o && ["Clay cost", usd(raw / M.LB * k.perLb), `ready-made: ${usd(n(s.needed_metakaolin_g) / M.LB * o.perLb)}`]]} />
    <Notes items={[T < 600 && ["warn", "Probably too cool: much of it stays raw."], T >= 650 && T <= 780 && n(s.hold_hours) >= 1.5 && ["ok", "In the target range."], T > 800 && T < 950 && ["warn", "Getting hot. Reactivity starts to fall."], T >= 950 && ["stop", "Too hot. New crystals form and it won't react."], n(s.hold_hours) < 1.5 && ["warn", "Short hold. Thick bowls need 2 hours or more."], done > 108 && ["warn", "Lost more than possible: it was damp, or the bowl weight is off."], done >= 92 && done <= 108 && ["ok", "The water is gone. Weight can't show overheating, so do the lime test."], done < 92 && loss > 0 && ["warn", "Not finished. Roast it again."]]} />
    <p>Lime test and sources: <Go to="Kaolin and metakaolin" /></p></App>;
}
return { Plaster, Gfrc, Acrylic, Plasticizer, Roast, Size, sizeVol, SIZE, SaveMix };
