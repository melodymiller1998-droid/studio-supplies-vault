// Project cost. The note keeps the amounts; prices are read live from Shopping/Catalog.
const K = await dc.require("Scripts/kit.jsx"), R = await dc.require("Scripts/recipes.js");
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

function useNote() {
  const path = dc.useCurrentPath(), f = A.vault.getFileByPath(path), read = () => A.metadataCache.getFileCache(A.vault.getFileByPath(path) ?? f)?.frontmatter ?? {};
  const [d, setD] = dc.useState(read);
  dc.useEffect(() => { const r = A.metadataCache.on("changed", x => { if (x.path === path) setD({ ...read() }); }); return () => A.metadataCache.offref(r); }, [path]);
  return [d, fn => A.fileManager.processFrontMatter(A.vault.getFileByPath(path), fn), f];
}

function AddMix({ edit }) {
  const all = { ...R.MIXES, ...own() }, [s, setS] = dc.useState({ ...SIZE, mix: "Plain Denscal cast", by: "Size of the piece", weight_lb: 5, extra: 10, adds: [], add: "Red iron oxide", pct: 1 }), set = (k, v) => setS(o => ({ ...o, ...(typeof k === "object" ? k : { [k]: v }) }));
  const mx = all[s.mix] ?? R.MIXES["Plain Denscal cast"], total = (s.by === "Weight" ? n(s.weight_lb) * M.LB : sizeVol(s) * mx.rho) * (1 + n(s.extra) / 100), sum = Object.values(mx.parts).reduce((a, b) => a + b, 0);
  const liquid = /^(Water|Acrylic liquid)/, dry = Object.entries(mx.parts).filter(([k]) => !liquid.test(k)).reduce((a, [, v]) => a + v, 0);
  // add-ins are a percent of the dry weight, on top of the recipe
  const parts = { ...mx.parts }; s.adds.forEach(([k, p]) => parts[k] = (parts[k] ?? 0) + dry * p / 100);
  const whole = Object.values(parts).reduce((a, b) => a + b, 0) || sum, items = Object.entries(parts).map(([k, v]) => ({ n: k, g: Math.round(total * v / whole * 100) / 100, ...(mx.as?.[k] ? { as: mx.as[k] } : {}) }));
  return <Panel title="Add a mix"><div className="sc-cols"><div><Pick s={s} set={set} k="mix" label="Recipe" hint={mx.note} options={Object.keys(all)} /><Pick s={s} set={set} k="by" label="Work out the amount from" options={["Size of the piece", "Weight"]} />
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
  return <Panel title="Add any other cost"><p>Labor hours, foundry, hardware, crating, driving: anything.</p><Text s={o} set={set} k="what" label="What" /><Num s={o} set={set} k="amount" label="How many" /><Num s={o} set={set} k="each" label="Cost of each" hint="Include tax" unit="$" /><Btn on={() => { if (!o.what.trim() || !n(o.each)) return say("Fill in what it is and its cost"); edit(d => { d.costs = [...(d.costs ?? []), { what: o.what.trim(), amount: n(o.amount, 1), each: n(o.each) }]; }); setO({ what: "", amount: 1, each: "" }); }}>Add cost</Btn></Panel>;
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
  const steps = mixes.map(m => { const has = k => m.items.some(i => k === "fiber" ? /fiber/i.test(i.n) : i.n === k) ? "yes" : ""; return [m.title, (R.STEPS[m.family] ?? R.STEPS.other)(has).filter(Boolean), m.items]; });
  const sheet = () => [`# ${file.basename}`, `**Materials used:** ${usd(used)}. **Other costs:** ${usd(other)}. **Project cost:** ${usd(used + other)}. **To buy everything new:** ${usd(buyTotal + other)}. Prices as of ${K.today()}.`, "## Costs", "| Part | Ingredient | Amount | Cost |\n|---|---|---|---|\n" + [...mixes.flatMap(m => m.items.map((i, j) => `| ${j ? "" : m.title + (n(m.copies, 1) > 1 ? " × " + m.copies : "")} | ${i.n} | ${g(n(i.g) * n(m.copies, 1))} | ${cost(i, m) == null ? "No price" : usd(cost(i, m))} |`)), ...costs.map(x => `| Other | ${x.what} | ${x.amount} | ${usd(x.amount * x.each)} |`)].join("\n"), "## Buy", ...shop.map(b => `- [ ] ${b.packs} × ${b.p.item}, ${b.p.supplier}: ${usd(b.packs * b.p.total)}`), "## Steps", ...steps.map(([t, l, it]) => `### ${t}\n${it.map(i => `- ${i.n}: ${g(i.g)}`).join("\n")}\n\n${l.map((x, i) => `${i + 1}. ${x}`).join("\n")}`)].join("\n\n").replace(/(- \[ \].*)\n\n(?=- \[ \])/g, "$1\n");
  const make = async () => { const p = `Projects/Sheets/${file.basename} sheet ${K.today()}.md`, t = "---\ntype: project-sheet\nproject: " + JSON.stringify(`[[${file.basename}]]`) + "\ntags:\n  - project\n---\n" + sheet().replace(/^# .*\n+/, "") + "\n\n## Notes\n"; if (!await K.make(p, t)) return say("Today's sheet exists already. Rename it to make another"); say("Sheet made"); A.workspace.openLinkText(p, "", true); };
  const drop = (k, i) => edit(x => { x[k] = (x[k] ?? []).filter((_, j) => j !== i); });
  return <div className="sc"><Big items={[["Project cost", usd(used + other), "what you'd use up, plus other costs"], ["To buy it all new", usd(buyTotal + other), "whole packages, tax and shipping"], ["Weight", lb(Object.values(need).reduce((a, b) => a + b, 0)), "wet"]]} />
    <div className="sc-tabs" role="tablist">{["Costs", "Add a mix", "Custom mix", "Other cost", "Steps"].map(t => <button role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}</div>
    {tab === "Costs" && (mixes.length + costs.length ? <>
      {mixes.map((m, i) => <Panel title={m.title}><div className="sc-actions"><label>Copies <input type="number" min="1" step="1" style={{ width: "4.5em" }} defaultValue={n(m.copies, 1)} onChange={e => { const v = Math.max(1, Math.round(n(e.target.value, 1))); edit(x => { x.mixes[i].copies = v; }); }} /></label><Btn on={() => drop("mixes", i)}>Remove</Btn><b>{usd(mixCost(m))}</b></div>
        <Table head={["Ingredient", "Amount", "Cost", "Priced from"]} rows={m.items.map(it => { const x = P[it.n + "|" + (it.as ?? "")], v = cost(it, m); return [it.n, g(n(it.g) * n(m.copies, 1)), x.free ? "Free" : v == null ? (x.p ? "Whole package" : "No price") : usd(v), x.p ? <Go to={x.p.file.path}>{x.p.item}</Go> : "-"]; })} /></Panel>)}
      {costs.length > 0 && <Panel title="Other costs"><Table rows={costs.map((x, i) => [x.what, `${x.amount} × ${usd(x.each)}`, usd(x.amount * x.each), <button aria-label={"Remove " + x.what} onClick={() => drop("costs", i)}>✕</button>])} /></Panel>}
      {shop.length > 0 && <Panel title="If you own none of it, buy"><Table head={["Package", "How many", "Total", "From"]} rows={shop.map(b => [<Go to={b.p.file.path}>{b.p.item}</Go>, b.packs, usd(b.packs * b.p.total), b.p.supplier])} /></Panel>}
    </> : <p>Nothing here yet. Start with <b>Add a mix</b>, or use <b>Save to project</b> in the plaster, GFRC or silicone calculator.</p>)}
    {tab === "Add a mix" && <AddMix edit={edit} />}{tab === "Custom mix" && <Custom c={c} />}{tab === "Other cost" && <Costs edit={edit} />}
    {tab === "Steps" && steps.map(([t, l, it]) => <Panel title={t}><Table rows={it.map(i => [i.n, g(i.g)])} /><ol>{l.map(x => <li>{x}</li>)}</ol></Panel>)}
    <Notes items={[missing.length > 0 && ["warn", "No price yet, so not counted: " + missing.map(x => x.n).join(", ") + ". Add one on the master sheet."], whole.length > 0 && ["tip", "Package size unknown, so only counted under buying: " + whole.map(x => x.n).join(", ") + "."], mixes.some(m => m.items.some(i => i.n === "Denscal WH")) && ["tip", "Denscal WH has no price, so a similar hard plaster stands in for it."]]} />
    <div className="sc-actions"><Btn on={make}>Make a project sheet</Btn><Btn on={() => copy(sheet())}>Copy as text</Btn></div></div>;
}
function Projects() {
  const [name, setName] = dc.useState(""); const go = async () => { const f = await K.newProject(name); A.workspace.openLinkText(f.path, "", false); };
  return <div className="sc"><div className="sc-actions"><input type="text" placeholder="Name of the project" aria-label="Name" value={name} onInput={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && name.trim() && go()} /><button className="sc-btn" disabled={!name.trim()} onClick={go}>Start a project</button></div></div>;
}
return { Project, Projects };
