// Building blocks shared by every calculator: inputs, results, saving, live prices.
const M = await dc.require("Scripts/math.js");
const A = dc.app ?? window.app;
const { Notice } = (() => { try { return require("obsidian"); } catch (e) { return {}; } })();
const say = (t) => Notice ? new Notice(t) : console.log(t);

// Settings are remembered in the note's own properties.
const Scope = dc.createContext(null); // lets Quick tools run a calculator against its own note
function useSaved(defaults) {
  const here = dc.useCurrentPath(), path = dc.useContext(Scope) ?? here;
  const start = dc.useMemo(() => {
    const f = A.vault.getFileByPath(path), fm = (f && A.metadataCache.getFileCache(f)?.frontmatter) || {};
    const o = { ...defaults };
    Object.keys(defaults).forEach(k => { if (fm[k] !== undefined && fm[k] !== null) o[k] = fm[k]; });
    return o;
  }, [path]);
  const [s, setS] = dc.useState(start);
  const timers = dc.useRef({}), dirty = dc.useRef({}), prevPath = dc.useRef(path);
  const flush = (p) => {
    const d = dirty.current[p];
    if (!d || !Object.keys(d).length) return;
    delete dirty.current[p];
    clearTimeout(timers.current[p]); delete timers.current[p];
    const f = A.vault.getFileByPath(p);
    if (!f) return;
    try {
      const task = A.fileManager.processFrontMatter(f, fm => Object.assign(fm, d));
      if (task && typeof task.catch === "function") task.catch(e => say("Could not save settings to " + p + ": " + (e?.message ?? e)));
    } catch (e) { say("Could not save settings to " + p + ": " + (e?.message ?? e)); }
  };
  const set = (k, v) => {
    const d = typeof k === "object" ? k : { [k]: v };
    const p = path; // always the path of the render that triggered the edit
    setS(o => ({ ...o, ...d }));
    Object.assign(dirty.current[p] ??= {}, d);
    clearTimeout(timers.current[p]);
    timers.current[p] = setTimeout(() => flush(p), 1500);
  };
  // Switching notes flushes the old note's pending edits and adopts the new note's frontmatter.
  dc.useEffect(() => {
    if (prevPath.current === path) return;
    flush(prevPath.current);
    prevPath.current = path;
    setS(start);
  }, [path, start]);
  dc.useEffect(() => () => {
    Object.keys(timers.current).forEach(p => clearTimeout(timers.current[p]));
    Object.keys(dirty.current).forEach(flush);
  }, []);
  return [s, set, () => set({ ...defaults })];
}

// ---- inputs
const Row = ({ label, hint, children }) => <label className="sc-row"><span className="sc-label">{label}{hint && <small>{hint}</small>}</span><span className="sc-in">{children}</span></label>;
function Num({ s, set, k, label, unit, hint, min = 0, max, step = "any", slide }) {
  const v = s[k];
  const put = e => set(k, e.target.value === "" ? "" : parseFloat(e.target.value));
  return <Row label={label} hint={hint}>
    {slide && <input type="range" min={min} max={max} step={step} value={M.n(v)} onInput={put} aria-label={label} />}
    <input type="number" inputMode="decimal" min={min} max={max} step="any" value={v} onInput={put} aria-label={label} />{unit && <em>{unit}</em>}
  </Row>;
}
const Pick = ({ s, set, k, label, hint, options, on }) => <Row label={label} hint={hint}>
  <select value={s[k]} onChange={e => { set(k, e.target.value); on && on(e.target.value); }}>{options.map(o => <option value={o}>{o}</option>)}</select></Row>;
const Check = ({ s, set, k, label, hint }) => <Row label={label} hint={hint}><input type="checkbox" checked={!!s[k]} onChange={e => set(k, e.target.checked)} /></Row>;
const Tabs = ({ s, set, k, options }) => <div className="sc-tabs" role="tablist">{options.map(o => <button role="tab" aria-selected={s[k] === o} className={s[k] === o ? "on" : ""} onClick={() => set(k, o)}>{o}</button>)}</div>;
const Text = ({ s, set, k, label }) => <Row label={label}><input type="text" value={s[k]} onInput={e => set(k, e.target.value)} /></Row>;

// ---- layout and results
const Panel = ({ title, children }) => <section className="sc-panel">{title && <h4>{title}</h4>}{children}</section>;
const App = ({ children, reset }) => <div className="sc">{children}{reset && <button className="sc-link" onClick={reset}>Reset to defaults</button>}</div>;
const Big = ({ items }) => <div className="sc-big">{items.filter(Boolean).map(([l, v, sub]) => <div><small>{l}</small><b>{v}</b>{sub && <i>{sub}</i>}</div>)}</div>;
const Table = ({ head, rows }) => <div className="sc-scroll"><table>{head && <thead><tr>{head.map(x => <th>{x}</th>)}</tr></thead>}<tbody>{rows.filter(Boolean).map(r => <tr>{r.map(c => <td>{c}</td>)}</tr>)}</tbody></table></div>;
const Notes = ({ items }) => { const l = items.filter(Boolean); return l.length ? <ul className="sc-notes">{l.map(([kind, t]) => <li className={kind}><b>{{ stop: "Stop", warn: "Watch", tip: "Tip", ok: "Good" }[kind]}</b> {t}</li>)}</ul> : null; };
const Bars = ({ rows, fmt }) => { const mx = Math.max(...rows.map(r => r[1]), 1e-9); return <div className="sc-bars">{rows.map(([l, v]) => <div><span>{l}</span><i style={{ width: Math.max(1, v / mx * 100) * .55 + "%" }} /><b>{fmt ? fmt(v) : v}</b></div>)}</div>; };
const Go = ({ to, children }) => <a className="internal-link" href={to ?? ""} onClick={e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return; e.preventDefault(); A.workspace.openLinkText(to, "", false); }} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); A.workspace.openLinkText(to, "", e.ctrlKey || e.metaKey); } }}>{children ?? to}</a>;
const Btn = ({ on, children }) => <button className="sc-btn" onClick={on}>{children}</button>;

// ---- live prices from Shopping/Catalog
function catalog() {
  return A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Shopping/Catalog/")).map(f => {
    const d = A.metadataCache.getFileCache(f)?.frontmatter; if (!d || d.type !== "product") return null;
    const total = M.n(d.price) * (1 + M.TAX) + M.n(d.shipping), lbs = M.massLbs(d.qty, d.unit);
    return { file: f, item: d.item ?? f.basename, category: d.category, supplier: String(d.supplier ?? "").replace(/[\[\]]/g, ""), price: M.n(d.price), shipping: M.n(d.shipping), total, qty: M.n(d.qty), unit: d.unit, perLb: lbs > 0 ? total / lbs : null, status: d.status, delivery: d.delivery, warning: d.warning, link: d.link, checked: d.checked, group: d.group, priceLocked: !!d.price_locked, shipLocked: !!d.shipping_locked, needsInfo: d.needs_info === true, priced: M.n(d.price) > 0 || (d.price !== undefined && !d.needs_price) };
  }).filter(Boolean);
}
function useCatalog() {
  const [c, setC] = dc.useState(catalog);
  dc.useEffect(() => { let t; const r = A.metadataCache.on("changed", f => { if (f.path.startsWith("Shopping/Catalog/")) { clearTimeout(t); t = setTimeout(() => setC(catalog()), 300); } }); return () => { clearTimeout(t); A.metadataCache.offref(r); }; }, []);
  return c;
}
const best = (c, cat, re) => c.filter(p => p.category === cat && re.test(p.item) && p.perLb).sort((a, b) => a.perLb - b.perLb)[0];
// A cost you type is saved in the product's own note, so every table and calculator sees it.
// The lock tells the price updater to leave it alone.
const setCost = (p, k, v) => A.fileManager.processFrontMatter(p.file, fm => {
  fm[k] = Math.round(v * 100) / 100; fm[k + "_locked"] = true;
  if (k === "price") { delete fm.needs_price; fm.checked = today(); fm.proof = "You typed it"; }
  if (k === "shipping") fm.delivery = v ? "Shipped (your figure)" : fm.delivery === "Pick up" ? "Pick up" : "Ships free"; if (k === "shipping" && fm.warning) { fm.warning = String(fm.warning).replace("Shipping isn't in the total.", "").trim(); if (!fm.warning) delete fm.warning; }
});
const unlock = (p) => A.fileManager.processFrontMatter(p.file, fm => { delete fm.price_locked; delete fm.shipping_locked; });

// ---- new materials, categories and suppliers
const safe = (x) => String(x).replace(/[\\/:#^\[\]|?*"<>]/g, "-").replace(/^[\s.]+|[\s.]+$/g, "");
async function make(path, text) {
  if (A.vault.getAbstractFileByPath(path)) return false;
  const dir = path.split("/").slice(0, -1); for (let i = 1; i <= dir.length; i++) { const d = dir.slice(0, i).join("/"); if (!A.vault.getAbstractFileByPath(d)) await A.vault.createFolder(d); }
  await A.vault.create(path, text); return true;
}
async function addCategory(cat) {
  const c = safe(cat), made = [];
  if (!A.vault.getMarkdownFiles().some(f => f.basename === c && /^(Materials|Tools and safety)\//.test(f.path)) && await make(`Materials/${c}/${c}.md`, `---\ntype: material\ngroup: ${JSON.stringify(c)}\nneeds_info: true\nupdated: ${today()}\ntags:\n  - material\n---\n> [!todo] New category: information needed\n\n## How it works\n\n## How to use it\n\n## Safety\n\n## Buying\n![[Prices.base#${c}]]\n\n## Notes\n`)) made.push("material page");
  const base = A.vault.getFileByPath("Databases/Prices.base"), b = await A.vault.read(base);
  if (!b.includes(`lists.contains(${JSON.stringify(c)})`)) {
    await A.vault.modify(base, b.trimEnd() + `\n  - type: table\n    name: ${JSON.stringify(c)}\n    filters:\n      and:\n        - 'lists.contains(${JSON.stringify(c)})'\n    groupBy:\n      property: group\n      direction: ASC\n    order:\n${["formula.product", "formula.total", "formula.each", "formula.per", "price", "shipping", "delivery", "supplier", "formula.age", "warning", "status"].map(x => "      - " + x).join("\n")}\n    sort:\n      - property: formula.total\n        direction: ASC\n`); made.push("price table");
  }
  if (!A.vault.getMarkdownFiles().some(f => f.path.startsWith("Shopping/Lists/") && f.basename.startsWith(c)) && await make(`Shopping/Lists/${c} list.md`, `---\ntype: shopping-list\ncategory: ${JSON.stringify(c)}\nupdated: ${today()}\ntags:\n  - shopping\n---\nBack to [[${c}]].\n\n![[Prices.base#${c}]]\n\n## Notes\n`)) made.push("shopping list");
  return made;
}
async function addMaterial(o, quiet) {
  const c = safe(o.category), sup = safe(o.supplier || "Unknown"), path = `Shopping/Catalog/${c}/${safe(`${o.item} (${sup})`)}.md`, j = JSON.stringify;
  if (A.vault.getAbstractFileByPath(path)) throw Error("That material from that supplier is already there");
  const made = quiet ? [] : await addCategory(c), blank = o.price === "" || o.price == null || !Number.isFinite(+o.price), ship = M.n(o.shipping), noShip = !o.pickup && (o.shipping === "" || o.shipping == null), warn = [o.page && o.from && !blank ? `This is the lowest price in the line. It runs to $${o.high} by color or size.` : "", noShip && !blank ? "Shipping isn't in the total." : ""].filter(Boolean).join(" ");
  if (sup !== "Unknown" && !A.vault.getMarkdownFiles().some(f => f.basename === sup) && await make(`Shopping/Suppliers/${sup}.md`, `---\ntype: supplier\nsells:\n  - ${j(c)}\nvisited: false\nneeds_info: true\nupdated: ${today()}\ntags:\n  - supplier\n---\n## What I priced\n![[Prices.base#From this supplier]]\n\n## Notes\n`)) made.push("supplier page");
  await make(path, ["---", "type: product", `item: ${j(o.item)}`, `category: ${j(c)}`, `group: ${j(o.group || "Added by you")}`, "lists:", `  - ${j(c)}`, blank ? "needs_price: true" : `price: ${M.n(o.price)}`, `shipping: ${ship}`, `delivery: ${o.pickup ? "Pick up" : ship ? "Shipped (your figure)" : noShip ? "Shipping not known" : "Ships free"}`, `supplier: ${sup === "Unknown" ? sup : j(`[[${sup}]]`)}`, M.n(o.qty) ? `qty: ${M.n(o.qty)}` : "", M.n(o.qty) && o.unit ? `unit: ${j(o.unit)}` : "", o.link ? `link: ${j(o.link)}` : "", ...(blank ? [] : o.page ? (o.from ? ["proof: Store page"] : [`checked: ${today()}`, "proof: Store page"]) : [`checked: ${today()}`, "proof: You typed it", "price_locked: true", noShip ? "" : "shipping_locked: true"]), warn ? `warning: ${j(warn)}` : "", o.variant ? `variant: ${j(o.variant)}` : "", o.variant ? "from_page: true" : "", "status: Maybe", quiet ? "" : "needs_info: true", "---", `For [[${c}]].${/^https?:/.test(o.link) ? ` [Open the listing](${o.link}).` : ""}`, "", ...(quiet ? [] : ["> [!todo] New material: information needed", "", "## What it is", "", "## How to use it", "", "## Safety", ""]), "## Notes", ""].filter((x, i, a) => x !== "" || i > a.indexOf("---", 1)).join("\n"));
  return { path, made };
}

// ---- projects: any calculator can hand its amounts to a project note
const projects = () => A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Projects/") && A.metadataCache.getFileCache(f)?.frontmatter?.type === "project");
async function newProject(name) {
  let base = safe(name) || "Untitled project", p = `Projects/${base}.md`, i = 2; while (A.vault.getAbstractFileByPath(p)) p = `Projects/${base} ${i++}.md`;
  await make(p, `---\ntype: project\nstage: Idea\nstarted: ${today()}\nmixes: []\ncosts: []\ncssclasses:\n  - calc\ntags:\n  - project\n---\n\`\`\`datacorejsx\nconst { Project } = await dc.require("Scripts/project.jsx");\nreturn Project;\n\`\`\`\n\n## Notes\n`);
  return A.vault.getFileByPath(p);
}
function SaveTo({ mix }) {
  const [v, setV] = dc.useState(""); const list = projects();
  const go = async () => {
    const title = String(mix?.title ?? "").trim();
    const items = (Array.isArray(mix?.items) ? mix.items : [])
      .filter(x => x && Number.isFinite(+x.g) && +x.g > 0.01)
      .map(x => ({ ...x, g: Math.round(+x.g * 100) / 100 }));
    if (!title || !items.length) { say("Nothing to save: give it a name and at least one positive amount."); return; }
    const f = v ? A.vault.getFileByPath(v) : await newProject(title + " project");
    if (!f) return;
    try { await A.fileManager.processFrontMatter(f, fm => { fm.mixes = [...(fm.mixes ?? []), { copies: 1, ...mix, title, items }]; }); say("Added to " + f.basename); }
    catch (e) { say("Could not save to " + f.basename + ": " + (e?.message ?? e)); }
  };
  return <><select aria-label="Project" value={v} onChange={e => setV(e.target.value)}><option value="">New project</option>{list.map(f => <option value={f.path}>{f.basename}</option>)}</select><Btn on={go}>Save to project</Btn></>;
}
const setStatus = (p, v) => A.fileManager.processFrontMatter(p.file, fm => { fm.status = v; });

// ---- test notes
async function saveTest(name, props, body) {
  const dir = "Studio log/Tests", clean = name.replace(/[\\/:#^[\]|]/g, "-"); let p = `${dir}/${clean}.md`, i = 2;
  while (A.vault.getAbstractFileByPath(p)) p = `${dir}/${clean} (${i++}).md`;
  const q = v => typeof v === "number" ? Math.round(v * 100) / 100 : JSON.stringify(v);
  const fm = Object.entries({ type: "test", stage: "Planned", ...props }).filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}: ${q(v)}`).join("\n");
  await A.vault.create(p, `---\n${fm}\ntags:\n  - test\n---\n${body}\n\n## Notes\n`);
  return p;
}
const today = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
const copy = (t) => navigator.clipboard.writeText(t).then(() => say("Copied"), () => say("Couldn't copy"));
return { M, A, say, Scope, useSaved, Row, Num, Pick, Check, Tabs, Text, Panel, App, Big, Table, Notes, Bars, Go, Btn, useCatalog, best, setStatus, setCost, unlock, addMaterial, addCategory, newProject, projects, SaveTo, make, safe, saveTest, today, copy };
