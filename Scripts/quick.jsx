// Quick tools: act on whatever note is open. Lives in the right sidebar on a computer, and opens as a page on a phone.
const K = await dc.require("Scripts/kit.jsx"), R = await dc.require("Scripts/recipes.js"), S = await dc.require("Scripts/makes.jsx");
const X = await dc.require("Scripts/mixes.jsx"), T = await dc.require("Scripts/tools.jsx");
const { M, A, say, Panel, Btn, Go, Tabs, useCatalog, setStatus } = K, { usd } = M;
const CALC = { "Plaster batch": [X.Plaster, "Plaster batch calculator"], "GFRC batch": [X.Gfrc, "GFRC batch calculator"], "Silicone": [T.Silicone, "Silicone calculator"], "Resin": [T.Resin, "Resin calculator"], "Acrylic": [X.Acrylic, "Acrylic calculator"], "Plasticizer": [X.Plasticizer, "Plasticizer calculator"], "Pigment tests": [T.Pigment, "Pigment test calculator"], "Drying": [T.Drying, "Drying tracker"], "Will it stand?": [T.Stand, "Will it stand"], "Clay size + kiln fit": [T.Clay, "Clay shrinkage calculator"], "Enlarging": [T.Enlarge, "Enlarging calculator"], "Landed cost": [T.Landed, "Landed cost calculator"], "Mold block": [T.MoldBlock, "Mold block designer"], "Two-stage shrinkage": [T.Shrinkage, "Linear shrinkage calculator"], "Block vs brush-on": [T.BlockVsBrush, "Block vs brush-on calculator"], "Wood cost": [T.WoodCost, "Wood calculator"], "Units": [T.Units, "Unit converter"], "Timer": [T.Timer, "Studio timer"], "3D model": [T.Model3D, "3D model designer"], "Metakaolin roasting": [X.Roast, "Metakaolin roasting calculator"], "Shopping trip": [T.Trip, "Shopping trip"] };
const SELF = /(^|\/)Quick tools\.md$/, fmOf = f => (f && A.metadataCache.getFileCache(f)?.frontmatter) || {};
const recent = () => [A.workspace.getActiveFile()?.path, ...A.workspace.getLastOpenFiles()].filter((p, i, a) => p && /\.md$/.test(p) && !SELF.test(p) && a.indexOf(p) === i && A.vault.getFileByPath(p)).slice(0, 12);
// the note being worked on: follows the open tab until you pick another
function useNote() {
  const [list, setList] = dc.useState(recent), [, tick] = dc.useState(0);
  dc.useEffect(() => { const up = () => setList(recent()), a = A.workspace.on("file-open", up), b = A.metadataCache.on("changed", () => tick(x => x + 1)); return () => { A.workspace.offref(a); A.metadataCache.offref(b); }; }, []);
  return list;
}
const edit = (path, fn) => A.fileManager.processFrontMatter(A.vault.getFileByPath(path), fn);
function ThisNote({ c, proj, setProj }) {
  const list = useNote(), [chosen, setChosen] = dc.useState(""), path = chosen && list.includes(chosen) ? chosen : list[0], f = path && A.vault.getFileByPath(path), d = fmOf(f), p = c.find(x => x.file.path === path), mix = f && R.MIXES[f.basename];
  const [many, setMany] = dc.useState(1), [lbs, setLbs] = dc.useState(5), [web, setWeb] = dc.useState(""), projects = K.projects();
  dc.useEffect(() => { setMany(1); setChosen(""); }, [list[0]]);
  dc.useEffect(() => { if (d.type === "project" && proj !== path) setProj(path); }, [path, d.type]);
  if (!f) return <p>Open any note first, then come back here.</p>;
  const target = async () => { if (proj && A.vault.getFileByPath(proj)) return proj; const n = await K.newProject("New project"); setProj(n.path); await new Promise(r => setTimeout(r, 400)); return n.path; };
  const read = async x => { const t = await target(); let had = false; await edit(t, m => { had = (m.reading ?? []).includes(x); if (!had) m.reading = [...(m.reading ?? []), x]; }); say(had ? "Already on that reading list" : "Added to the reading list"); };
  const isProject = d.type === "project", n = parseFloat(many), lbVal = parseFloat(lbs);
  return <><Panel title="Working on"><select aria-label="Note" style={{ maxWidth: "100%" }} value={path} onChange={e => setChosen(e.target.value)}>{list.map(x => <option value={x}>{x.split("/").pop().replace(/\.md$/, "")}</option>)}</select>{p && <p>{p.priced ? `${usd(p.total)} with tax and shipping` : "No price yet"} · {p.supplier}</p>}</Panel>
    <Panel title="Send it to a project"><select aria-label="Project" style={{ maxWidth: "100%" }} value={proj} onChange={e => setProj(e.target.value)}><option value="">A new project</option>{projects.map(x => <option value={x.path} selected={x.path === proj}>{x.basename}</option>)}</select>
      <div className="sc-actions">{!isProject && <Btn on={() => read(`[[${f.basename}]]`)}>Add as reading</Btn>}{proj && <Btn on={() => A.workspace.openLinkText(proj, "", false)}>Open project</Btn>}</div>
      {p && p.priced && <div className="sc-actions"><input type="number" min="0" step="any" aria-label="How many" value={many} onInput={e => setMany(e.target.value)} /><Btn on={async () => { if (!(n > 0)) return say("Enter a quantity above 0"); const t = await target(); await edit(t, m => { m.costs = [...(m.costs ?? []), { what: p.item, amount: n, each: Math.round(p.total * 100) / 100, from: `[[${f.basename}]]` }]; }); say(`Added ${p.item}`); }}>Add as a cost</Btn></div>}
      {mix && <div className="sc-actions"><input type="number" min="0" step="any" aria-label="Pounds of wet mix" value={lbs} onInput={e => setLbs(e.target.value)} /><span>lb wet</span><Btn on={async () => { if (!(lbVal > 0)) return say("Give it a weight above 0"); const g = lbVal * M.LB, sum = Object.values(mix.parts).reduce((a, b) => a + b, 0); if (!(sum > 0)) return say("That recipe has no parts"); const t = await target(); await edit(t, m => { m.mixes = [...(m.mixes ?? []), { title: f.basename, family: mix.family, copies: 1, items: Object.entries(mix.parts).map(([k, v]) => ({ n: k, g: Math.round(g * v / sum * 100) / 100 })) }]; }); say("Mix added"); }}>Add this mix</Btn></div>}
      <div className="sc-actions"><input type="text" placeholder="Or paste a web link" aria-label="Web link" value={web} onInput={e => setWeb(e.target.value)} /><Btn on={async () => { if (!/^https?:\/\/\S+$/.test(web.trim())) return say("Paste a full link, starting with https"); await read(web.trim()); setWeb(""); }}>Add link</Btn></div></Panel>
    {p && <Panel title="This material"><div className="sc-actions"><Btn on={async () => { await S.put({ name: p.item, amount: p.qty ? `${p.qty} ${p.unit}` : "1" }); say("On your shelf"); }}>Put on my shelf</Btn>{["Maybe", "Buy", "Bought"].map(x => <button className={"sc-btn" + (p.status === x ? " on" : "")} aria-pressed={p.status === x} onClick={() => setStatus(p, x)}>{x}</button>)}</div></Panel>}</>;
}
function ShelfTab({ shelf }) {
  const [n, setN] = dc.useState(""), [a, setA] = dc.useState("");
  return <><S.UseUp shelf={shelf} /><Panel title="Add one thing"><div className="sc-actions"><input type="text" placeholder="What" aria-label="What" value={n} onInput={e => setN(e.target.value)} /><input type="text" placeholder="Amount, such as 5 lb" aria-label="Amount" value={a} onInput={e => setA(e.target.value)} /><Btn on={async () => { if (!n.trim()) return say("Say what it is"); await S.put({ name: n.trim(), amount: a.trim() }); setN(""); setA(""); say("On your shelf"); }}>Add</Btn></div><p><Go to="My shelf">Open the full shelf</Go> · <Go to="What I can make now">What can I make?</Go></p></Panel></>;
}
function CalcTab() {
  const [k, setK] = dc.useState("Plaster batch"), [C, note] = CALC[k];
  return <><div className="sc-actions"><select aria-label="Calculator" value={k} onChange={e => setK(e.target.value)}>{Object.keys(CALC).map(x => <option>{x}</option>)}</select><Go to={note}>Full page</Go></div><K.Scope.Provider value={"Calculators/" + note + ".md"}><C key={k} /></K.Scope.Provider></>;
}
function ProjectTab({ setProj, setTab }) {
  const [name, setName] = dc.useState(""), l = K.projects();
  return <Panel title="Projects">{l.length ? <ul>{l.map(f => <li key={f.path}><Go to={f.path}>{f.basename}</Go> <small>{fmOf(f).stage ?? ""}</small></li>)}</ul> : <p>None yet.</p>}<div className="sc-actions"><input type="text" placeholder="Name" aria-label="Name of a new project" value={name} onInput={e => setName(e.target.value)} /><Btn on={async () => { if (!name.trim()) return say("Give it a name"); const f = await K.newProject(name); setProj(f.path); setName(""); say("Project made"); setTab("This note"); }}>Start a project</Btn></div></Panel>;
}
function Quick() {
  const c = useCatalog(), shelf = S.useShelf(), [tab, setTab] = dc.useState("This note"), [proj, setP] = dc.useState(() => { const l = K.projects().sort((a, b) => b.stat.mtime - a.stat.mtime).map(f => f.path), was = A.loadLocalStorage("quick-project"); return l.includes(was) ? was : l[0] ?? ""; }), setProj = v => { A.saveLocalStorage("quick-project", v); setP(v); };
  return <div className="sc sc-quick"><Tabs s={{ tab }} set={(k, v) => setTab(v)} k="tab" options={["This note", "Shelf", "Calculators", "Projects"]} />
    {tab === "This note" && <ThisNote c={c} proj={proj} setProj={setProj} />}{tab === "Shelf" && <ShelfTab shelf={shelf} />}{tab === "Calculators" && <CalcTab />}{tab === "Projects" && <ProjectTab setProj={setProj} setTab={setTab} />}</div>;
}
return { Quick };
