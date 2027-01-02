// Project cost. The note keeps the amounts; prices are read live from Shopping/Catalog.
const K = await dc.require("Scripts/kit.jsx"), R = await dc.require("Scripts/recipes.js"), L = await dc.require("Scripts/local.js");
const { Size, sizeVol, SIZE } = await dc.require("Scripts/mixes.jsx");
const { M, A, say, Num, Pick, Text, Panel, Big, Table, Notes, Btn, Go, useCatalog, copy } = K, { g, lb, usd, n } = M;

// grams in one package. Liquids sold by volume are taken as about 1.05 kg per litre.
const G = { lb: M.LB, oz: 28.35, g: 1, kg: 1000, gal: 3785 * 1.05, qt: 946 * 1.05, pint: 473 * 1.05 };
const size = p => p.qty && G[p.unit] ? p.qty * G[p.unit] : 0;
const own = () => A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Recipes/")).map(f => [f.basename, A.metadataCache.getFileCache(f)?.frontmatter]).filter(([, d]) => Array.isArray(d?.mix)).reduce((o, [k, d]) => ({ ...o, [k]: { family: d.family ?? "other", rho: n(d.wet_density, 1.8), parts: Object.fromEntries(d.mix.map(x => [x.n, n(x.parts)])), as: Object.fromEntries(d.mix.filter(x => x.as).map(x => [x.n, x.as])), note: "Your mix." } }), {});
function price(c, it, need) {
  if (R.FREE.test(it.n)) return { free: true };
  let list = it.as ? c.filter(p => p.item === it.as) : []; const m = R.PRICE[it.n];
  if (!list.length) list = c.filter(p => m ? p.category === m[0] && m[1].test(p.item) : p.item === it.n);
  const sized = list.filter(size); if (!sized.length) return list[0] ? { p: list[0], used: null, packs: 1, buy: list[0].total } : {};
  // cheapest way to cover the need with one package size
  const o = sized.map(p => ({ p, packs: Math.ceil(need / size(p) - 1e-6) || 1 })).map(x => ({ ...x, buy: x.packs * x.p.price * (1 + M.TAX) + x.packs * x.p.shipping })).sort((a, b) => a.buy - b.buy)[0];
  return { ...o, used: it.g * o.buy / (o.packs * size(o.p)) };
}

// Idea 7, read-only: compare project amounts with Inventory notes.
// kindOf and count come from makes.jsx (passed in so these modules never form a require cycle).
const shelfFor = (name, shelf, kindOf) => {
  const k = kindOf(name), q = String(name).trim().toLowerCase();
  const exact = shelf.filter(x => !x.out && String(x.name).trim().toLowerCase() === q);
  if (exact.length) return { kind: k, items: exact };
  const byKind = k ? shelf.filter(x => !x.out && x.kind === k) : [];
  if (byKind.length) return { kind: k, items: byKind };
  return { kind: k, items: shelf.filter(x => !x.out && String(x.name).toLowerCase().includes(q)) };
};
function shelfRows(mixes, shelf = [], kindOf = () => "", count = () => null) {
  const need = {}; mixes.forEach(m => m.items.forEach(i => { const k = i.n + "|" + (i.as ?? ""); need[k] = (need[k] ?? 0) + n(i.g) * n(m.copies, 1); }));
  const rows = Object.keys(need).map(key => {
    const name = key.slice(0, key.indexOf("|")), g = need[key];
    if (R.FREE.test(name)) return { n: name, need: g, state: "free", have: 0, short: 0, items: [], unknown: [] };
    const m = shelfFor(name, shelf, kindOf);
    if (!m.items.length) return { n: name, need: g, state: m.kind ? "none" : "unmatched", have: 0, short: g, items: [], unknown: [] };
    const parsed = m.items.map(x => ({ x, c: count(x.amount) })), known = parsed.filter(p => p.c), unknown = parsed.filter(p => !p.c).map(p => p.x.name);
    if (!known.length) return { n: name, need: g, state: "unknown", have: 0, short: 0, items: [], unknown };
    const stock = known.reduce((t, p) => t + p.c.v * p.c.g, 0);
    return { n: name, need: g, state: stock + 1e-9 >= g ? "have" : "partial", have: Math.min(g, stock), short: Math.max(0, g - stock), items: known.map(p => p.x.name), unknown };
  });
  return { rows, haveG: rows.reduce((t, r) => t + r.have, 0), toBuyG: rows.reduce((t, r) => t + r.short, 0), totalG: rows.reduce((t, r) => t + r.need, 0), unknown: rows.filter(r => r.state === "unknown"), unmatched: rows.filter(r => r.state === "unmatched") };
}
// Read-only shelf view; it never changes Inventory notes or any project cost.
function ShelfView({ mixes, W }) {
  const shelf = W.useShelf(), s = shelfRows(mixes, shelf, W.kindOf, W.count);
  const status = r => ({
    have: ["On shelf", r.items.join(", ")], partial: ["Short by " + g(r.short), r.items.join(", ")],
    none: ["Not on shelf", ""], unmatched: ["No shelf match", "Check the name"],
    unknown: ["Fill in", "Amount not counted: " + r.unknown.join(", ")], free: ["Free", ""],
  }[r.state]);
  return <Panel title="Already on your shelf"><div className="sc-big">{[["Already on shelf", lb(s.haveG), "from Inventory amounts"], ["Still to buy", lb(s.toBuyG), "amounts left over"]].map(([l, v, sub]) => <div key={l}><small>{l}</small><b>{v}</b>{sub && <i>{sub}</i>}</div>)}</div>
    <Table head={["Ingredient", "Needed", "Already on shelf", "Status"]} rows={s.rows.map(r => {
      const [st, sub] = status(r), have = r.state === "unknown" ? "Fill in" : r.state === "free" ? "Free" : r.have > 0 ? g(r.have) : "0";
      return [r.n, g(r.need), have, <>{st}{sub && <small> {sub}</small>}</>];
    })} />
    <Notes items={[s.unknown.length > 0 && ["warn", "Shelf amount is \"Fill in\" or can't be counted, so not guessed: " + s.unknown.map(r => r.n + " (" + r.unknown.join(", ") + ")").join("; ") + ". Put an amount like 5 lb on your shelf."], s.unmatched.length > 0 && ["warn", "No shelf match for: " + s.unmatched.map(r => r.n).join(", ") + ". Counted as still to buy; check the name."], ["tip", "Read-only: shelf amounts are shown, not deducted. Costs and \"To buy it all new\" stay unchanged."]]} /></Panel>;
}
function Shelf({ mixes }) {
  const [W, setW] = dc.useState(null);
  dc.useEffect(() => { let live = true; dc.require("Scripts/makes.jsx").then(m => { if (live) setW(m); }); return () => { live = false; }; }, []);
  return W ? <ShelfView mixes={mixes} W={W} /> : null;
}

function useNote() {
  const path = dc.useCurrentPath(), f = A.vault.getFileByPath(path), read = () => A.metadataCache.getFileCache(A.vault.getFileByPath(path) ?? f)?.frontmatter ?? {};
  const [d, setD] = dc.useState(read);
  dc.useEffect(() => { const r = A.metadataCache.on("changed", x => { if (x.path === path) setD({ ...read() }); }); return () => A.metadataCache.offref(r); }, [path]);
  return [d, fn => A.fileManager.processFrontMatter(A.vault.getFileByPath(path), fn), f];
}

function AddMix({ edit }) {
  const all = { ...R.MIXES, ...own() }, [s, setS] = dc.useState({ ...SIZE, mix: "Plain Denscal cast", by: "Size of the piece", weight_lb: 5, extra: 10, adds: [], add: "Red iron oxide", pct: 1 }), set = (k, v) => setS(o => ({ ...o, ...(typeof k === "object" ? k : { [k]: v }) }));
  // The local model only fills in this form. Sizes it didn't get from the words typed are dropped.
  const [words, setWords] = dc.useState(""), [busy, setBusy] = dc.useState(""), [guess, setGuess] = dc.useState("");
  const describe = async () => {
    if (!words.trim() || busy) return; setBusy("Reading"); setGuess("");
    const num = { type: ["number", "null"] }, names = Object.keys(all), adds = R.ADDS;
    const S = { type: "object", properties: { recipe: { type: "string", enum: names }, shape: { type: "string", enum: ["Box", "Cylinder", "Cone", "Dome", "Ball or egg"] }, length_in: num, width_in: num, height_in: num, wall_in: num, weight_lb: num, organic_figure: { type: "boolean" }, additions: { type: "array", items: { type: "object", properties: { name: { type: "string", enum: adds }, percent: num }, required: ["name", "percent"] } } }, required: ["recipe", "shape", "length_in", "width_in", "height_in", "wall_in", "weight_lb", "organic_figure", "additions"] };
    try {
      const r = await L.json("Fill in the form from the description of a cast sculpture. Copy numbers exactly as written, in inches or pounds. Use null for any size not stated. For round things, length is the diameter. Recipe: plaster recipes are for indoors only; for outdoors choose a cement, GFRC or terrazzo recipe. Use GFRC only for thin shells. Choose a silicone only if they describe making a mold. organic_figure is true for people, animals and irregular shapes. additions only if they ask for color, stone, sand or fiber.", words, S);
      // plain rules beat the model on shape: a named solid is that solid, anything else is a figure in a box
      const solid = [["Ball or egg", /sphere|\bball\b|\borb\b|\begg|globe/i], ["Dome", /dome|bowl|hemisphere/i], ["Cylinder", /cylind|column|tube|disc|\bround\b|pillar/i], ["Cone", /\bcone/i], ["Box", /box|slab|tile|panel|block|cube|brick|plaque|relief/i]].find(x => x[1].test(words));
      r.shape = solid ? solid[0] : "Box"; r.organic_figure = !solid;
      if (r.shape === "Ball or egg" && [r.length_in, r.width_in, r.height_in].filter(Boolean).length === 1) r.length_in = r.width_in = r.height_in = r.length_in || r.width_in || r.height_in;
      if (/^GFRC/.test(r.recipe)) r.recipe = "GFRC backing coat"; if (r.recipe === "Plaster of Paris" && !/paris/i.test(words)) r.recipe = "Plain Denscal cast";
      const pct = [...words.matchAll(/(\d*\.?\d+)\s*(?:%|percent)/g)].map(x => +x[1]); if (pct.length === 1 && r.additions.length === 1) r.additions[0].percent = pct[0];
      const ok = v => v > 0 && L.said(v, words), d = { mix: r.recipe, by: ok(r.weight_lb) && !ok(r.height_in) && !ok(r.length_in) ? "Weight" : "Size of the piece", how: "Shape", shape: r.shape, wall_in: ok(r.wall_in) ? r.wall_in : 0, fill: r.organic_figure ? 40 : 100 }, miss = [];
      if (d.by === "Weight") d.weight_lb = r.weight_lb; else [["length_in", r.length_in, /Cyl|Cone/.test(r.shape) ? "diameter" : "length"], ["width_in", r.width_in, "width"], ["depth_in", r.height_in, "height"]].forEach(([k, v, l]) => { if (ok(v)) d[k] = v; else if (!(k === "width_in" && /Cyl|Cone/.test(r.shape))) miss.push(l); });
      d.adds = r.additions.filter(x => adds.includes(x.name)).map(x => [x.name, ok(x.percent) ? x.percent : /oxide|dioxide|umber|red/i.test(x.name) ? 1 : 0]).filter(x => x[1] > 0);
      setS(o => ({ ...o, ...d })); setGuess(`Filled in: ${d.mix}. ` + (miss.length ? `You didn't give the ${miss.join(" or ")}, so set it below. ` : "") + (/^GFRC/.test(d.mix) ? "This is the fiber coat only. The GFRC calculator works out both coats. " : "") + (r.organic_figure ? "I assumed a figure fills 40% of its box. " : "") + (d.adds.length ? "Check the percentages. " : "") + "Check it all before adding.");
      if (/outdoor|outside|garden|weather|yard/i.test(words) && /plaster|Denscal|Scagliola/i.test(d.mix)) setGuess("Plaster won't last outdoors. Pick a cement or GFRC recipe below.");
    } catch (e) { setGuess("The local model isn't reachable. Fill in the form by hand."); } setBusy("");
  };
  const mx = all[s.mix] ?? R.MIXES["Plain Denscal cast"], total = (s.by === "Weight" ? n(s.weight_lb) * M.LB : sizeVol(s) * mx.rho) * (1 + n(s.extra) / 100), sum = Object.values(mx.parts).reduce((a, b) => a + b, 0);
  const liquid = /^(Water|Acrylic liquid)/, dry = Object.entries(mx.parts).filter(([k]) => !liquid.test(k)).reduce((a, [, v]) => a + v, 0);
  // add-ins are a percent of the dry weight, on top of the recipe
  const parts = { ...mx.parts }; s.adds.forEach(([k, p]) => parts[k] = (parts[k] ?? 0) + dry * p / 100);
  const whole = Object.values(parts).reduce((a, b) => a + b, 0) || sum, items = Object.entries(parts).map(([k, v]) => ({ n: k, g: Math.round(total * v / whole * 100) / 100, ...(mx.as?.[k] ? { as: mx.as[k] } : {}) }));
  return <Panel title="Add a mix"><textarea rows="2" style={{ width: "100%" }} aria-label="Describe the piece" placeholder="Describe it, or skip to the form: a hollow garden sphere, 14 inches across, 3/8 inch wall, light gray" value={words} onInput={e => setWords(e.target.value)} /><div className="sc-actions"><button className="sc-btn" disabled={!!busy} onClick={describe}>{busy || "Fill in the form"}</button></div>{guess && <Notes items={[["tip", guess]]} />}<div className="sc-cols"><div><Pick s={s} set={set} k="mix" label="Recipe" hint={mx.note} options={Object.keys(all)} /><Pick s={s} set={set} k="by" label="Work out the amount from" options={["Size of the piece", "Weight"]} />
    {s.by === "Weight" ? <Num s={s} set={set} k="weight_lb" label="Total weight" unit="lb" /> : <Size s={s} set={set} />}<Num s={s} set={set} k="extra" label="Extra for spills" unit="%" slide max={30} step={5} /></div>
    <div><Pick s={s} set={set} k="add" label="Pigment, aggregate or fiber" options={[...new Set([...R.ADDS, ...s.adds.map(x => x[0])])]} /><Num s={s} set={set} k="pct" label="How much" unit="% of dry" /><div className="sc-actions"><Btn on={() => n(s.pct) > 0 && set("adds", [...s.adds.filter(x => x[0] !== s.add), [s.add, n(s.pct)]])}>Add to this mix</Btn>{s.adds.map(x => <button className="sc-btn" title="Remove" onClick={() => set("adds", s.adds.filter(y => y !== x))}>{x[0]} {x[1]}% ✕</button>)}</div>
      <Table rows={items.map(i => [i.n, g(i.g)])} />
      <Notes items={[s.adds.some(([k, p]) => /oxide|Titanium|red|umber/i.test(k) && p > 5) && ["warn", "Over 5% pigment weakens most mixes."], s.adds.some(([k]) => /^Loose fiber/.test(k)) && /gfrc|terrazzo|exposed|rapid/.test(mx.family) && ["stop", "Only AR glass or PVA fiber in cement. Ordinary fiberglass breaks down."]]} />
      <Btn on={() => { edit(d => { d.mixes = [...(d.mixes ?? []), { title: s.mix, family: mx.family, copies: 1, items }]; }); set({ adds: [] }); say("Added " + s.mix); }}>Add to the project</Btn></div></div></Panel>;
}

function Custom({ c }) {
  const [name, setName] = dc.useState(""), [fam, setFam] = dc.useState("other"), [rho, setRho] = dc.useState(1.8), [rows, setRows] = dc.useState([{ n: "", parts: 100, as: "" }, { n: "Water", parts: 35, as: "" }]), up = (i, k, v) => setRows(r => r.map((x, j) => j === i ? { ...x, [k]: v } : x));
  const save = async () => { const mix = rows.filter(r => r.n.trim() && n(r.parts) > 0).map(r => ({ n: r.n.trim(), parts: n(r.parts), ...(r.as ? { as: r.as } : {}) })); if (!name.trim() || !mix.length) return say("Give it a name and at least one ingredient");
    const ok = await K.make(`Recipes/${K.safe(name)}.md`, `---\ntype: recipe\nstatus: Your mix\ntried: false\nfamily: ${fam}\nwet_density: ${n(rho, 1.8)}\nmix: ${JSON.stringify(mix)}\nupdated: ${K.today()}\ntags:\n  - recipe\n---\n| Ingredient | Parts by weight |\n|---|---|\n${mix.map(r => `| ${r.n} | ${r.parts} |`).join("\n")}\n\n## Notes\n`); say(ok ? "Saved. Pick it under Recipe" : "A recipe with that name exists"); };
  return <Panel title="Make a custom mix"><div className="sc-row"><input type="text" placeholder="Name of the mix" aria-label="Name" value={name} onInput={e => setName(e.target.value)} /><select aria-label="Kind" value={fam} onChange={e => setFam(e.target.value)}>{R.FAMILY.map(x => <option>{x}</option>)}</select><label>Wet weight, g/mL <input type="number" step="0.05" value={rho} onInput={e => setRho(e.target.value)} style={{ width: "5em" }} /></label></div>
    <datalist id="sc-products">{c.map(p => <option value={p.item} />)}</datalist><datalist id="sc-names">{Object.keys(R.PRICE).map(x => <option value={x} />)}</datalist>
    <Table head={["Ingredient", "Parts by weight", "Priced as", ""]} rows={rows.map((r, i) => [<input type="text" list="sc-names" aria-label="Ingredient" value={r.n} onInput={e => up(i, "n", e.target.value)} />, <input type="number" aria-label="Parts" value={r.parts} onInput={e => up(i, "parts", e.target.value)} />, <input type="text" list="sc-products" placeholder="Optional product" aria-label="Priced as" value={r.as} onInput={e => up(i, "as", e.target.value)} />, <button aria-label="Remove" onClick={() => setRows(rows.filter((_, j) => j !== i))}>✕</button>])} />
    <div className="sc-actions"><Btn on={() => setRows([...rows, { n: "", parts: 1, as: "" }])}>Another ingredient</Btn><Btn on={save}>Save as a recipe</Btn></div></Panel>;
}

function Costs({ edit }) {
  const [o, setO] = dc.useState({ what: "", amount: 1, each: "" }), set = (k, v) => setO(x => ({ ...x, [k]: v }));
  return <Panel title="Add any other cost"><p>Labor hours, foundry, hardware, crating, driving: anything.</p><Text s={o} set={set} k="what" label="What" /><Num s={o} set={set} k="amount" label="How many" /><Num s={o} set={set} k="each" label="Cost of each" hint="Include tax; 0 allowed" unit="$" /><Btn on={() => { const amount = parseFloat(o.amount), each = parseFloat(o.each); if (!o.what.trim() || !(amount > 0) || !Number.isFinite(each) || each < 0) return say("Fill in what it is, a positive amount, and a cost of 0 or more"); edit(d => { d.costs = [...(d.costs ?? []), { what: o.what.trim(), amount, each }]; }); setO({ what: "", amount: 1, each: "" }); }}>Add cost</Btn></Panel>;
}

// reading list: vault notes as [[links]], or web addresses
function Reading({ list, edit }) {
  const [v, setV] = dc.useState(""), name = x => x.replace(/^\[\[|\]\]$/g, "").split("|")[0], add = () => { let x = v.trim(); if (!x) return; if (!/^https?:/.test(x)) { const f = A.metadataCache.getFirstLinkpathDest(name(x), ""); if (!f) return say("No note by that name"); x = `[[${f.basename}]]`; } edit(d => { if (!(d.reading ?? []).includes(x)) d.reading = [...(d.reading ?? []), x]; }); setV(""); };
  return <Panel title="Reading">{list.length > 0 && <Table rows={list.map((x, i) => [/^https?:/.test(x) ? <a className="external-link" href={x}>{x.replace(/^https?:\/\/(www\.)?/, "").slice(0, 60)}</a> : <Go to={name(x)}>{name(x)}</Go>, <button aria-label={"Remove " + name(x)} onClick={() => edit(d => { d.reading = d.reading.filter((_, j) => j !== i); })}>✕</button>])} />}
    <datalist id="sc-notes">{A.vault.getMarkdownFiles().filter(f => /^(Materials|Chemistry|Recipes|Knowledge|Tools and safety|Calculators)\//.test(f.path)).map(f => <option value={f.basename} />)}</datalist><div className="sc-actions"><input type="text" list="sc-notes" placeholder="A note's name or a web link" aria-label="Add reading" value={v} onInput={e => setV(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} /><Btn on={add}>Add</Btn></div></Panel>;
}
function Project() {
  const [d, edit, file] = useNote(), c = useCatalog(), [tab, setTab] = dc.useState("Costs"), mixes = d.mixes ?? [], costs = d.costs ?? [];
  // whole-project need for each ingredient decides which package is cheapest
  const need = {}; mixes.forEach(m => m.items.forEach(i => { const k = i.n + "|" + (i.as ?? ""); need[k] = (need[k] ?? 0) + n(i.g) * n(m.copies, 1); }));
  const P = {}; mixes.forEach(m => m.items.forEach(i => { const k = i.n + "|" + (i.as ?? ""); P[k] = P[k] ?? { n: i.n, need: need[k], ...price(c, { ...i, g: need[k] }, need[k]) }; }));
  const cost = (i, m) => { const x = P[i.n + "|" + (i.as ?? "")]; return x.free ? 0 : x.used == null ? null : x.used * n(i.g) * n(m.copies, 1) / (x.need || 1); };
  const mixCost = m => m.items.reduce((t, i) => t + (cost(i, m) ?? 0), 0), used = mixes.reduce((t, m) => t + mixCost(m), 0), other = costs.reduce((t, x) => t + n(x.amount, 1) * n(x.each), 0);
  // the same package bought for two ingredients is counted once
  const buy = {}; Object.values(P).filter(x => x.p).forEach(x => { const k = x.p.file.path, b = buy[k] ?? { p: x.p, need: 0, sized: size(x.p) }; b.need += x.need; b.packs = b.sized ? Math.ceil(b.need / b.sized - 1e-6) || 1 : 1; buy[k] = b; });
  const shop = Object.values(buy), buyTotal = shop.reduce((t, b) => t + b.packs * b.p.total, 0), missing = Object.values(P).filter(x => !x.free && !x.p), whole = Object.values(P).filter(x => x.p && x.used == null);
  const steps = mixes.map(m => { const copies = Math.max(1, Math.round(n(m.copies, 1))), title = m.title + (copies > 1 ? " × " + copies : ""); const has = k => m.items.some(i => k === "fiber" ? /fiber/i.test(i.n) : i.n === k) ? "yes" : ""; return { title, copies, instructions: (R.STEPS[m.family] ?? R.STEPS.other)(has).filter(Boolean), items: m.items.map(i => ({ ...i, g: n(i.g) * copies })) }; });
  const priceDates = [...new Set(Object.values(P).filter(x => x.p).map(x => x.p.checked || "unchecked"))].sort();
  // A saved/copied sheet is a dated snapshot of the note and the catalog, not a live price feed.
  const dayOf = v => {
    if (v == null || v === "") return "unknown";
    const d = typeof v === "number" || v instanceof Date ? new Date(v) : new Date(String(v).slice(0, 10) + "T00:00:00");
    return Number.isNaN(d.getTime()) ? "unknown" : new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  };
  const noteUpdated = dayOf(d.updated ?? file.stat?.mtime ?? d.started);
  const unpriced = Object.values(P).filter(x => !x.free && x.used == null).map(x => x.n);
  const sheet = () => [`# ${file.basename}`, `Source: project note updated ${noteUpdated} / generated ${K.today()} — snapshot, not live${unpriced.length ? `\n⚠ INCOMPLETE total — missing price: ${unpriced.join(", ")}` : ""}`, `**Materials used:** ${usd(used)}. **Other costs:** ${usd(other)}. **Project cost:** ${usd(used + other)}. **To buy everything new:** ${usd(buyTotal + other)}. Calculated on ${K.today()}. Source checked: ${priceDates.join(", ") || "none"}.${priceDates.includes("unchecked") ? " Flag unchecked prices before ordering." : ""}`, "## Costs", "| Part | Ingredient | Amount | Cost |\n|---|---|---|---|\n" + [...mixes.flatMap(m => m.items.map((i, j) => `| ${j ? "" : m.title + (n(m.copies, 1) > 1 ? " × " + m.copies : "")} | ${i.n} | ${g(n(i.g) * n(m.copies, 1))} | ${cost(i, m) == null ? "No price" : usd(cost(i, m))} |`)), ...costs.map(x => `| Other | ${x.what} | ${x.amount} | ${usd(x.amount * x.each)} |`)].join("\n"), "## Buy", ...shop.map(b => `- [ ] ${b.packs} × ${b.p.item}, ${b.p.supplier}: ${usd(b.packs * b.p.total)}${b.p.checked ? ` (checked ${b.p.checked})` : " (unchecked price)"}`), ...((d.reading ?? []).length ? ["## Reading", d.reading.map(x => `- ${x}`).join("\n")] : []), "## Steps", ...steps.map(s => `### ${s.title}\n${s.items.map(i => `- ${i.n}: ${g(i.g)}`).join("\n")}\n\n${s.instructions.map((x, i) => `${i + 1}. ${x}`).join("\n")}`)].join("\n\n").replace(/(- \[ \].*)\n\n(?=- \[ \])/g, "$1\n");
  const make = async () => { const p = `Projects/Sheets/${file.basename} sheet ${K.today()}.md`, t = "---\ntype: project-sheet\nproject: " + JSON.stringify(`[[${file.basename}]]`) + "\ntags:\n  - project\n---\n" + sheet().replace(/^# .*\n+/, "") + "\n\n## Notes\n"; if (!await K.make(p, t)) return say("Today's sheet exists already. Rename it to make another"); say("Sheet made"); A.workspace.openLinkText(p, "", true); };
  const drop = (k, i) => edit(x => { x[k] = (x[k] ?? []).filter((_, j) => j !== i); });
  return <div className="sc"><Big items={[["Project cost", usd(used + other), "what you'd use up, plus other costs"], ["To buy it all new", usd(buyTotal + other), "whole packages, tax and shipping"], ["Weight", lb(Object.values(need).reduce((a, b) => a + b, 0)), "wet"]]} />
    <div className="sc-tabs" role="tablist">{["Costs", "Add a mix", "Custom mix", "Other cost", "Steps"].map(t => <button role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>
    {tab === "Costs" && (mixes.length + costs.length ? <>
      {mixes.map((m, i) => <Panel title={m.title}><div className="sc-actions"><label>Copies <input type="number" min="1" step="1" style={{ width: "4.5em" }} defaultValue={n(m.copies, 1)} onChange={e => { const v = Math.max(1, Math.round(n(e.target.value, 1))); edit(x => { x.mixes[i].copies = v; }); }} /></label><Btn on={() => drop("mixes", i)}>Remove</Btn><b>{usd(mixCost(m))}</b></div>
        <Table head={["Ingredient", "Amount", "Cost", "Priced from"]} rows={m.items.map(it => { const x = P[it.n + "|" + (it.as ?? "")], v = cost(it, m); return [it.n, g(n(it.g) * n(m.copies, 1)), x.free ? "Free" : v == null ? (x.p ? "Whole package" : "No price") : usd(v), x.p ? <Go to={x.p.file.path}>{x.p.item}</Go> : "-"]; })} /></Panel>)}
      {costs.length > 0 && <Panel title="Other costs"><Table rows={costs.map((x, i) => [x.what, `${x.amount} × ${usd(x.each)}`, usd(x.amount * x.each), <button aria-label={"Remove " + x.what} onClick={() => drop("costs", i)}>✕</button>])} /></Panel>}
      <Shelf mixes={mixes} />
      {shop.length > 0 && <Panel title="If you own none of it, buy"><Table head={["Package", "How many", "Total", "From"]} rows={shop.map(b => [<Go to={b.p.file.path}>{b.p.item}</Go>, b.packs, usd(b.packs * b.p.total), b.p.supplier])} /></Panel>}
    </> : <p>Nothing here yet. Start with <b>Add a mix</b>, or use <b>Save to project</b> in the plaster, GFRC or silicone calculator.</p>)}
    {tab === "Add a mix" && <AddMix edit={edit} />}{tab === "Custom mix" && <Custom c={c} />}{tab === "Other cost" && <Costs edit={edit} />}
    {tab === "Steps" && steps.map(s => <Panel title={s.title}><Table rows={s.items.map(i => [i.n, g(i.g)])} /><ol>{s.instructions.map(x => <li>{x}</li>)}</ol></Panel>)}
    <Notes items={[missing.length > 0 && ["warn", "No price yet, so not counted: " + missing.map(x => x.n).join(", ") + ". Add one on the master sheet."], whole.length > 0 && ["tip", "Package size unknown, so only counted under buying: " + whole.map(x => x.n).join(", ") + "."], mixes.some(m => m.items.some(i => i.n === "Denscal WH")) && ["tip", "Denscal WH has no price, so a similar hard plaster stands in for it."]]} />
    <Reading list={d.reading ?? []} edit={edit} />
    <div className="sc-actions"><Btn on={make}>Make a project sheet</Btn><Btn on={() => copy(sheet())}>Copy as text</Btn></div></div>;
}
function Projects() {
  const [name, setName] = dc.useState(""); const go = async () => { const f = await K.newProject(name); A.workspace.openLinkText(f.path, "", false); };
  return <div className="sc"><div className="sc-actions"><input type="text" placeholder="Name of the project" aria-label="Name" value={name} onInput={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && name.trim() && go()} /><button className="sc-btn" disabled={!name.trim()} onClick={go}>Start a project</button></div></div>;
}
return { Project, Projects, price, size, shelfRows };
