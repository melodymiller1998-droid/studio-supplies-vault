// Building blocks shared by every calculator: inputs, results, saving, live prices.
const M = await dc.require("Scripts/math.js");
const A = dc.app ?? window.app;
const { Notice } = (() => { try { return require("obsidian"); } catch (e) { return {}; } })();
const say = (t) => Notice ? new Notice(t) : console.log(t);

// Settings are remembered in the note's own properties.
function useSaved(defaults) {
  const path = dc.useCurrentPath();
  const start = dc.useMemo(() => {
    const f = A.vault.getFileByPath(path), fm = (f && A.metadataCache.getFileCache(f)?.frontmatter) || {};
    const o = { ...defaults };
    Object.keys(defaults).forEach(k => { if (fm[k] !== undefined && fm[k] !== null) o[k] = fm[k]; });
    return o;
  }, [path]);
  const [s, setS] = dc.useState(start);
  const timer = dc.useRef(null), dirty = dc.useRef({});
  const flush = () => {
    const f = A.vault.getFileByPath(path), d = dirty.current; dirty.current = {};
    if (f && Object.keys(d).length) A.fileManager.processFrontMatter(f, fm => Object.assign(fm, d));
  };
  const set = (k, v) => {
    const d = typeof k === "object" ? k : { [k]: v };
    setS(o => ({ ...o, ...d })); Object.assign(dirty.current, d);
    clearTimeout(timer.current); timer.current = setTimeout(flush, 1500);
  };
  dc.useEffect(() => () => { clearTimeout(timer.current); flush(); }, []);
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
const Table = ({ head, rows }) => <div className="sc-scroll"><table>{head && <thead><tr>{head.map(h => <th>{h}</th>)}</tr></thead>}<tbody>{rows.filter(Boolean).map(r => <tr>{r.map(c => <td>{c}</td>)}</tr>)}</tbody></table></div>;
const Notes = ({ items }) => { const l = items.filter(Boolean); return l.length ? <ul className="sc-notes">{l.map(([kind, t]) => <li className={kind}><b>{{ stop: "Stop", warn: "Watch", tip: "Tip", ok: "Good" }[kind]}</b> {t}</li>)}</ul> : null; };
const Bars = ({ rows, fmt }) => { const mx = Math.max(...rows.map(r => r[1]), 1e-9); return <div className="sc-bars">{rows.map(([l, v]) => <div><span>{l}</span><i style={{ width: Math.max(1, v / mx * 100) * .55 + "%" }} /><b>{fmt ? fmt(v) : v}</b></div>)}</div>; };
const Go = ({ to, children }) => <a className="internal-link" onClick={e => { e.preventDefault(); A.workspace.openLinkText(to, "", e.ctrlKey || e.metaKey); }}>{children ?? to}</a>;
const Btn = ({ on, children }) => <button className="sc-btn" onClick={on}>{children}</button>;

// ---- live prices from Shopping/Catalog
function catalog() {
  return A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Shopping/Catalog/")).map(f => {
    const d = A.metadataCache.getFileCache(f)?.frontmatter; if (!d || d.type !== "product") return null;
    const total = M.n(d.price) * (1 + M.TAX) + M.n(d.shipping), kg = { lb: 1 }[d.unit];
    return { file: f, item: d.item ?? f.basename, category: d.category, supplier: String(d.supplier ?? "").replace(/[\[\]]/g, ""), price: M.n(d.price), shipping: M.n(d.shipping), total, qty: M.n(d.qty), unit: d.unit, perLb: kg && M.n(d.qty) ? total / M.n(d.qty) : null, status: d.status, delivery: d.delivery, warning: d.warning, link: d.link, checked: d.checked };
  }).filter(Boolean);
}
function useCatalog() {
  const [c, setC] = dc.useState(catalog);
  dc.useEffect(() => { let t; const r = A.metadataCache.on("changed", f => { if (f.path.startsWith("Shopping/Catalog/")) { clearTimeout(t); t = setTimeout(() => setC(catalog()), 300); } }); return () => { clearTimeout(t); A.metadataCache.offref(r); }; }, []);
  return c;
}
const best = (c, cat, re) => c.filter(p => p.category === cat && re.test(p.item) && p.perLb).sort((a, b) => a.perLb - b.perLb)[0];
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
return { M, A, say, useSaved, Row, Num, Pick, Check, Tabs, Text, Panel, App, Big, Table, Notes, Bars, Go, Btn, useCatalog, best, setStatus, saveTest, today, copy };
