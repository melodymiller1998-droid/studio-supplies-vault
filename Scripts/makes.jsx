// What's on the shelf, what it can make, and what a few purchases would add.
const K = await dc.require("Scripts/kit.jsx"), R = await dc.require("Scripts/recipes.js"), L = await dc.require("Scripts/local.js");
const { price, size } = await dc.require("Scripts/project.jsx");
const { M, A, say, Panel, Table, Notes, Btn, Go, Tabs, useCatalog, setStatus } = K, { usd } = M;

// name: [how a shelf item is recognized, catalog category, products that count]. Order matters: first match wins.
const ING = {
  "P100 respirator": [/p100|respirator/i, "Safety gear", /^P100 respirator/], "Gloves": [/glove/i, "Safety gear", /glove/i],
  "Alkali-resistant glass fiber": [/\bAR\b.*(fiber|strand|glass)|alkali.?resist.*(fiber|strand)/i, "Cement and GFRC", /^AR glass fiber/], "Alkali-resistant mesh": [/\bAR\b.*mesh|alkali.?resist.*mesh|stucco mesh/i, "Cement and GFRC", /^AR-coated mesh/],
  "Glass mesh": [/(fiberglass|glass|drywall|sticky).*(mesh|mat|cloth|roll)/i, "Reinforcement", /^Glass mat|^Wide drywall mesh/], "PVA fiber": [/pva fiber/i, "Cement and GFRC", /^PVA fiber/],
  "Rapid Set Cement All": [/cement all/i, "Cement and GFRC", /Cement All/], "Prompt cement": [/vicat|prompt/i, "Cement and GFRC", /^Vicat/], "White Portland": [/white.*(portland|cement)/i, "Cement and GFRC", /^White Portland/], "Gray Portland": [/portland/i, "Cement and GFRC", /^Gray Portland/],
  "Acrylic fortifier": [/fortifier|acrylic (liquid|polymer|admix)|vf-?774|gfrc acrylic/i, "Cement and GFRC", /^Acrylic fortifier|^GFRC acrylic/], "Metakaolin": [/metakaolin|optipozz/i, "Kaolin and metakaolin", /metakaolin/i],
  "Plasticizer": [/plastici[sz]er|melment|flow control|water reducer/i, "Plasticizers", /./], "Methyl cellulose": [/methyl ?cellulose|hpmc/i, "Other binders", /^Methyl cellulose/], "Type S lime": [/type s|hydrated lime|lime putty/i, "Other binders", /^Type S|^Aged lime/],
  "Joint compound": [/joint compound|drywall mud/i, null, null], "Plaster bandage": [/plaster (bandage|cloth)|plaster gauze/i, "Gypsum", /^Plaster bandage/],
  "Hard plaster": [/denscal|densite|hydrocal|hydro-?stone|ultracal|dynaplast|dental stone|alpha plaster|casting plaster|moulding plaster|plaster of paris/i, "Gypsum", /^Densite|^Dynaplast|^Hard casting|^Hydro|^No\. 1|^Plaster of Paris|^Type III|^Ultracal/],
  "Skin-safe alginate": [/alginate|alja/i, "Molds and releases", /alginate/i], "Hide glue": [/hide glue|rabbit.?skin/i, "Other binders", /hide glue/i], "PVA glue": [/wood glue|pva glue|school glue|titebond|elmer/i, "Polymers and resins", /^PVA glue|^School glue|^Titebond/],
  "Paint": [/\bpaint\b|gouache|watercolou?r|acrylic ink|encaustic|\btempera\b|casein|enamel|, (?:37 ml|6\.75 oz) \(/i, "Paint", /set|any color/i], "Bronze powder": [/bronze powder/i, "Pigments", /^Bronze powder/], "Pigment": [/oxide|pigment|dioxide|umber|sienna|ocher|ochre|spanish red|ultramarine|carbon black|concrete color/i, "Pigments", /oxide|umber|Spanish red|Titanium/],
  "Mold release": [/release|petroleum jelly|vaseline|murphy|oil soap/i, "Molds and releases", /Petroleum jelly|Murphy|Release/i], "Silicone rubber": [/mold star|rebound|dragon skin|mold max|oomoo|smooth-sil|silicone (rubber|kit|mold)|bbdino/i, "Silicone", /^Mold Star|^Rebound|^Dragon|^Mold Max|^OOMOO|^Smooth-Sil|^BBDINO/],
  "Sulfur-free clay": [/monster clay|chavant|nsp|alien clay|klean klay|sulfur.?free/i, "Clay and wax", /sulfur-free/i], "Modeling clay": [/clay|plastilina/i, "Clay and wax", /water clay|clay with grog|Plastilina|sulfur-free/i], "Casting wax": [/wax/i, "Clay and wax", /wax/i],
  "Fine sand": [/(silica|fine|play|60 mesh|100 mesh).*sand|sand.*(fine|60|100)/i, "Sand and aggregates", /^Silica sand 60|^White silica sand 100|^Silica sand 30-70/], "Coarse sand": [/sand/i, "Sand and aggregates", /^Silica sand 30 mesh|^Silica sand 16|^Pool filter/], "Stone chips": [/marble chip|terrazzo|stone chip|gravel|crushed (stone|glass|marble)/i, null, null],
  "Carving foam": [/foam (board|block)|xps|eps|styrofoam|insulation foam|scrap foam/i, "Foam", /^XPS|^Foam-core/], "Burlap": [/burlap|sisal|hemp|coffee sack|scrim/i, "Molds and releases", /^Burlap|^Hemp/], "Casting resin": [/smooth-cast|casting resin|epoxy|polyester resin|urethane resin/i, "Polymers and resins", /^Smooth-Cast|epoxy|^Epoxy|^Polyester resin/],
  "Casting glass": [/billet|frit|glass nugget/i, "Glass", /billet|frit/i], "Glass investment": [/glass-?cast|investment/i, "Glass", /^Glass-Cast/], "Diamond pads": [/diamond.*(pad|disc)/i, "Grinders and abrasives", /diamond.*pad|pad.*diamond/i],
};
const COMMON = { "Joint compound": 15, "Stone chips": 0 }; // typical cost when the catalog has none. 0 = often free
// goal words help match a question. mix = a recipe in recipes.js used to cost 10 lb.
const MAKES = [
  { n: "Plain plaster cast", to: "Plain Denscal cast", needs: ["Hard plaster"], mix: "Plain Denscal cast", place: "Indoors", goal: "cast white indoor simple copy" },
  { n: "Tinted or marbled cast", to: "What I can make now", needs: ["Hard plaster", "Pigment"], mix: "Plain Denscal cast", place: "Indoors", goal: "color colored cast indoor marble" },
  { n: "Painted plaster cast", to: "Paint", needs: ["Hard plaster", "Paint"], place: "Indoors", goal: "painted color cast paint indoor" },
  { n: "Mesh-reinforced plaster shell", to: "Reinforcement", needs: ["Hard plaster", "Glass mesh"], mix: "Plain Denscal cast", place: "Indoors", goal: "thin light large hollow shell indoor" },
  { n: "Burlap and plaster shell", to: "Reinforcement", needs: ["Hard plaster", "Burlap"], mix: "Plain Denscal cast", place: "Indoors", goal: "thin light large hollow indoor" },
  { n: "Joint compound clay", to: "Joint compound clay", needs: ["Joint compound", "PVA glue"], home: "toilet paper, flour", place: "Indoors", goal: "modeling clay air dry sculpt indoor" },
  { n: "Toughened plaster", to: "Toughened plaster", needs: ["Hard plaster", "Acrylic fortifier"], mix: "Toughened plaster", place: "Indoors", goal: "tough strong chip resistant cast indoor" },
  { n: "Jesmonite-style cast", to: "DIY Jesmonite, indoor", needs: ["Hard plaster", "Acrylic fortifier"], place: "Indoors", goal: "jesmonite acrylic plaster tough thin fine detail" },
  { n: "Scagliola", to: "Scagliola", needs: ["Hard plaster", "Pigment", "Hide glue"], mix: "Scagliola", place: "Indoors", goal: "imitation marble polished stone look" },
  { n: "Foam piece with a plaster skin", to: "Foam", needs: ["Hard plaster", "Glass mesh", "Carving foam"], place: "Indoors", goal: "large light big sculpture carve indoor" },
  { n: "Plaster waste mold", to: "Molds and releases", needs: ["Hard plaster", "Modeling clay", "Mold release"], mix: "Plain Denscal cast", mold: true, place: "Indoors", goal: "mold one copy single cast from clay cheapest mold" },
  { n: "Silicone mold", to: "Silicone", needs: ["Silicone rubber", "Sulfur-free clay"], mix: "Mold Star 30", mold: true, place: "-", goal: "mold many copies reusable detail undercuts rubber" },
  { n: "Life cast of a hand", to: "Molds and releases", needs: ["Skin-safe alginate", "Hard plaster", "Plaster bandage"], mix: "Alginate", life: true, place: "Indoors", goal: "hand face body life cast mold skin" },
  { n: "Water-resistant plaster test", to: "Experiments", needs: ["Hard plaster", "White Portland", "Metakaolin"], test: true, place: "Test only", goal: "water resistant plaster damp" },
  { n: "Fast outdoor cement", to: "Fast outdoor cement", needs: ["Rapid Set Cement All", "Mold release"], mix: "Rapid Set Cement All", place: "Outdoors", goal: "outdoor outside weather cement concrete cast quick garden" },
  { n: "Exposed aggregate concrete", to: "Cement and GFRC", needs: ["Gray Portland", "Coarse sand", "Stone chips", "Mold release"], home: "sugar", mix: "Exposed aggregate concrete", place: "Outdoors", goal: "outdoor concrete stone texture garden heavy" },
  { n: "Outdoor GFRC", to: "Outdoor GFRC", needs: ["White Portland", "Metakaolin", "Fine sand", "Acrylic fortifier", "Plasticizer", "Alkali-resistant glass fiber", "Mold release"], mix: "GFRC backing coat", place: "Outdoors", goal: "outdoor thin light large concrete shell strong" },
  { n: "Terrazzo", to: "Cement and GFRC", needs: ["White Portland", "Metakaolin", "Stone chips", "Plasticizer", "Mold release", "Diamond pads"], mix: "Terrazzo, white cement", place: "Outdoors", goal: "terrazzo polished stone chips" },
  { n: "Lime and sand relief", to: "Other binders", needs: ["Type S lime", "Fine sand"], place: "Sheltered", goal: "lime fresco relief stucco traditional" },
  { n: "Prompt cement cast", to: "Experiments", needs: ["Prompt cement", "Fine sand", "Mold release"], test: true, place: "Outdoors", goal: "outdoor stone color quick" },
  { n: "Bendable concrete", to: "Experiments", needs: ["Gray Portland", "Fine sand", "Plasticizer", "PVA fiber", "Methyl cellulose"], test: true, place: "Outdoors", goal: "flexible concrete outdoor crack" },
  { n: "Cold-cast bronze", to: "Bronze", needs: ["Bronze powder", "Casting resin", "Silicone rubber", "Sulfur-free clay"], place: "Mostly indoors", goal: "bronze metal look fake bronze cast" },
  { n: "Wax cast", to: "Clay and wax", needs: ["Casting wax", "Silicone rubber", "Sulfur-free clay"], place: "Indoors", goal: "wax lost wax bronze original" },
  { n: "Kiln-cast glass", to: "Glass", needs: ["Casting glass", "Glass investment", "Modeling clay"], home: "rented kiln time, not included in the cost", place: "Outdoors", goal: "glass cast transparent" },
];
const kindOf = name => Object.keys(ING).find(k => k.toLowerCase() === String(name).trim().toLowerCase()) ?? Object.keys(ING).find(k => ING[k][0].test(name)) ?? "";
const readShelf = () => A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Inventory/")).map(f => { const d = A.metadataCache.getFileCache(f)?.frontmatter ?? {}; return { f, name: f.basename, type: d.type, amount: d.amount, low: d.running_low === true, full: d.full, bought: d.bought ? String(d.bought).slice(0, 10) : "", out: d.used_up === true, kind: d.is && ING[d.is] ? d.is : kindOf(f.basename) }; }).filter(x => x.type === "inventory");
function useShelf() {
  const [s, set] = dc.useState(readShelf);
  dc.useEffect(() => { let t; const up = () => { clearTimeout(t); t = setTimeout(() => set(readShelf()), 300); }, a = A.metadataCache.on("changed", f => f.path.startsWith("Inventory/") && up()), b = A.vault.on("delete", up); return () => { clearTimeout(t); A.metadataCache.offref(a); A.vault.offref(b); }; }, []);
  return s;
}
const own = shelf => new Set(shelf.filter(x => !x.out).map(x => x.kind).filter(Boolean));
// smallest outlay for one package
const buy = (c, k) => { const [, cat, re] = ING[k] ?? []; return cat ? c.filter(p => p.category === cat && re.test(p.item) && p.price > 0).sort((a, b) => a.total - b.total)[0] : null; };
function plan(c, shelf) {
  const have = own(shelf); if (have.has("White Portland")) have.add("Gray Portland"); if (have.has("Sulfur-free clay")) have.add("Modeling clay");
  // your own recipes count too
  const mine = A.vault.getMarkdownFiles().filter(f => f.path.startsWith("Recipes/")).map(f => [f.basename, A.metadataCache.getFileCache(f)?.frontmatter?.mix]).filter(x => Array.isArray(x[1])).map(([n, mix]) => ({ n, to: n, needs: [...new Set(mix.filter(x => !R.FREE.test(x.n)).map(x => kindOf(x.n) || x.n))], place: "Your recipe", goal: "" }));
  return [...MAKES, ...mine].map(m => {
    const miss = m.needs.filter(k => !have.has(k)).map(k => { const p = buy(c, k); return { k, p, cost: p ? p.total : COMMON[k] ?? null }; });
    return { ...m, miss, cost: miss.reduce((t, x) => t + (x.cost ?? 0), 0), unknown: miss.filter(x => x.cost === null).map(x => x.k), ten: m.mix ? ten(c, m.mix) : null };
  }).sort((a, b) => a.miss.length - b.miss.length || a.cost - b.cost);
}
// materials used up in 10 lb of the mix, bought new
function ten(c, name) { const mx = R.MIXES[name], sum = Object.values(mx.parts).reduce((a, b) => a + b, 0); let t = 0; for (const [n, v] of Object.entries(mx.parts)) { const g = v / sum * 10 * M.LB, r = price(c, { n, g }, g); if (r.free) continue; if (r.used == null) return null; t += r.used; } return t; }

const words = m => <>{m.miss.map((x, i) => <div key={x.k}>{x.p ? <Go to={x.p.file.path}>{x.k}</Go> : x.k} {x.cost === null ? "(no price)" : x.cost === 0 ? "(often free)" : `${x.p ? "" : "about "}${usd(x.cost)}`}{x.p && !x.p.checked ? ", unconfirmed" : ""}</div>)}</>;
function Makes() {
  const c = useCatalog(), shelf = useShelf(), [place, setPlace] = dc.useState("Anywhere"), ps = plan(c, shelf).filter(m => place === "Anywhere" || (place === "Outdoors" ? m.place === "Outdoors" : !/^Outdoors/.test(m.place)));
  const now = ps.filter(m => !m.miss.length), near = ps.filter(m => m.miss.length && m.miss.length <= 2), far = ps.filter(m => m.miss.length > 2), have = own(shelf);
  // one purchase that finishes the most recipes
  const next = [...new Set(near.flatMap(m => m.miss.map(x => x.k)))].map(k => ({ k, x: near.find(m => m.miss.some(y => y.k === k)).miss.find(y => y.k === k), done: near.filter(m => m.miss.length === 1 && m.miss[0].k === k) })).filter(b => b.done.length).sort((a, b) => b.done.length - a.done.length || (a.x.cost ?? 1e9) - (b.x.cost ?? 1e9)).slice(0, 4);
  const name = m => <><Go to={m.to}>{m.n}</Go>{m.test && <small> (experiment)</small>}{m.home && <small> also {m.home}</small>}</>;
  const mark = async m => { const l = m.miss.filter(x => x.p); for (const x of l) await setStatus(x.p, "Buy"); say(`${l.length} marked to buy`); };
  const rows = l => l.map(m => [name(m), m.place, words(m), <b>{m.cost ? usd(m.cost) : "$0.00"}{m.unknown.length ? " +" : ""}</b>, m.miss.some(x => x.p) ? <Btn on={() => mark(m)}>Mark to buy</Btn> : ""]);
  const head = ["Make", "Where", "Still needed", "Cost to start", ""];
  return <div className="sc"><div className="sc-actions"><select aria-label="Where" value={place} onChange={e => setPlace(e.target.value)}>{["Anywhere", "Indoors", "Outdoors"].map(x => <option>{x}</option>)}</select><Go to="My shelf">Update my shelf</Go></div>
    <Panel title={`Make now (${now.length})`}>{now.length ? <Table head={["Make", "Where", "Base mix for 10 lb, if bought new"]} rows={now.map(m => [name(m), m.place, m.ten == null ? "-" : usd(m.ten)])} /> : <p>Nothing yet for this choice.</p>}</Panel>
    {next.length > 0 && <Panel title="Best single purchase"><Table head={["Buy", "Cost", "Lets you make"]} rows={next.map(b => [b.x.p ? <Go to={b.x.p.file.path}>{b.k}</Go> : b.k, b.x.cost === null ? "No price" : usd(b.x.cost), b.done.map(m => m.n).join(", ")])} /></Panel>}
    <Panel title={`One or two purchases away (${near.length})`}><Table head={head} rows={rows(near)} /></Panel>
    <details><summary>Further away ({far.length})</summary><Table head={head} rows={rows(far)} /></details>
    <Notes items={[!have.has("P100 respirator") && ["warn", "No P100 respirator on your shelf. Get one before mixing or sanding dry powders."], !have.has("Gloves") && ["warn", "No gloves on your shelf. Wet cement needs waterproof ones."], shelf.some(x => x.kind === "Glass mesh") && !have.has("Alkali-resistant mesh") && ["tip", "Your glass mesh counts for plaster only. Keep it out of cement."], ["tip", "This checks what you have, not how much. Costs are the cheapest single package, with tax and shipping."]]} /></div>;
}

// ---- the shelf
const LIST = { type: "object", properties: { items: { type: "array", items: { type: "object", properties: { name: { type: "string" }, amount: { type: "string" } }, required: ["name", "amount"] } } }, required: ["items"] };
const plainSplit = t => t.split(/\n|,|;|\band\b/i).map(x => x.trim()).filter(Boolean).map(x => { const m = x.match(/^(?:i (?:have|bought|got) )?((?:an?|half an?|\d[\d./ -]*)\s*(?:x\s*)?(?:(?:lb|lbs|pounds?|oz|gal(?:lons?)?|qts?|quarts?|pints?|bags?|boxes|box|rolls?|tubs?|jars?|cans?|kits?|sheets?|ft)\b\.?\s*(?:of\s+)?)*)(.+)$/i); return m ? { name: m[2], amount: m[1].replace(/\s*of\s*$/i, "").trim() } : { name: x.replace(/^i (have|bought|got) /i, ""), amount: "" }; });
async function put(x) {
  const n = K.safe(x.name), name = n.charAt(0).toUpperCase() + n.slice(1), path = `Inventory/${name}.md`, f = A.vault.getFileByPath(path), k = x.kind || kindOf(name), uses = MAKES.filter(m => m.needs.includes(k)).slice(0, 3).map(m => m.n).join(", ") || "Fill in";
  if (f) { await A.fileManager.processFrontMatter(f, fm => { if (x.amount) { fm.amount = x.amount; delete fm.full; } if (x.bought) fm.bought = x.bought; fm.running_low = false; delete fm.used_up; fm.updated = K.today(); if (k) fm.is = k; }); return; }
  await K.make(path, `---\ntype: inventory\namount: ${JSON.stringify(x.amount || "Fill in")}\ngood_for: ${JSON.stringify(uses)}\n${k ? `is: ${JSON.stringify(k)}\n` : ""}running_low: false\n${x.bought ? `bought: ${x.bought}\n` : ""}updated: ${K.today()}\ntags:\n  - inventory\n---\n**Good for:** ${uses}.\n\n## Notes\n`);
}
// tick several materials from the master list and put them on the shelf together
function FromList({ c, shelf }) {
  const [cat, setCat] = dc.useState(""), [grp, setGrp] = dc.useState(""), [q, setQ] = dc.useState(""), [on, setOn] = dc.useState({}), [amt, setAmt] = dc.useState(""), [rowAmt, setRowAmt] = dc.useState({});
  const cats = [...new Set(c.map(p => p.category))].sort(), grps = [...new Set(c.filter(p => p.category === cat).map(p => p.group).filter(Boolean))].sort(), w = q.toLowerCase().split(/\s+/).filter(Boolean), have = new Set(shelf.map(x => x.name));
  const list = cat || q ? c.filter(p => (!cat || p.category === cat) && (!grp || p.group === grp) && w.every(x => p.item.toLowerCase().includes(x))).sort((a, b) => a.item.localeCompare(b.item)) : [], free = list.filter(p => !have.has(K.safe(p.item))), n = Object.values(on).filter(Boolean).length;
  const defAmt = p => p.qty > 0 && p.unit ? `${p.qty} ${p.unit}` : "";
  const go = async () => { const l = c.filter(p => on[p.file.path]); let wrote = 0; const missing = []; for (const p of l) { const a = String(rowAmt[p.file.path] ?? "").trim() || String(amt ?? "").trim() || defAmt(p); if (!a) { missing.push(p.item); continue; } await put({ name: p.item, amount: a }); wrote++; } setOn({}); say(wrote ? `Added ${wrote} to your shelf${missing.length ? "; fill in an amount for " + missing.join(", ") : ""}` : `Nothing added${missing.length ? ": fill in an amount for " + missing.join(", ") : ""}`); };
  return <Panel title="Pick from the master list"><div className="sc-actions"><select aria-label="Category" value={cat} onChange={e => { setCat(e.target.value); setGrp(""); }}><option value="">Choose a category</option>{cats.map(x => <option>{x}</option>)}</select>{grps.length > 1 && <select aria-label="Group" value={grp} onChange={e => setGrp(e.target.value)}><option value="">All groups</option>{grps.map(x => <option>{x}</option>)}</select>}<input type="text" placeholder="Search" aria-label="Search" value={q} onInput={e => setQ(e.target.value)} /></div>
    {list.length > 0 && <><div className="sc-picks">{list.slice(0, 200).map(p => { const got = have.has(K.safe(p.item)); return <label key={p.file.path} className={got ? "got" : ""}><input type="checkbox" disabled={got} checked={got || !!on[p.file.path]} onChange={e => { const v = e.target.checked; setOn(o => ({ ...o, [p.file.path]: v })); }} /> {p.item}{!got && <input type="text" style={{ width: "7em", marginLeft: "0.5em" }} aria-label={"Amount for " + p.item} placeholder={defAmt(p) || "Amount"} value={rowAmt[p.file.path] ?? ""} onClick={e => e.stopPropagation()} onInput={e => setRowAmt(o => ({ ...o, [p.file.path]: e.target.value }))} />}</label>; })}</div>{list.length > 200 && <p>Showing 200 of {list.length}. Narrow the search.</p>}
      <div className="sc-actions"><input type="text" placeholder="Amount for all, such as 1 tube" aria-label="Amount" value={amt} onInput={e => setAmt(e.target.value)} /><button className="sc-btn" disabled={!n} onClick={go}>Add {n || ""} to my shelf</button><Btn on={() => setOn(o => ({ ...o, ...Object.fromEntries(free.slice(0, 200).map(p => [p.file.path, true])) }))}>Tick all shown</Btn><Btn on={() => setOn({})}>Clear</Btn></div></>}</Panel>;
}
// ---- counting down: amounts like "100 lbs" or "1 qt" can be counted; "1 box" can't
const G = { g: 1, gram: 1, kg: 1000, oz: 28.35, ounce: 28.35, lb: M.LB, pound: M.LB }, ML = { ml: 1, l: 1000, liter: 1000, "fl oz": 29.574, pt: 473.2, pint: 473.2, qt: 946.4, quart: 946.4, gal: 3785.4, gallon: 3785.4 }, WET = 1.06; // liquids: about 1.06 g per ml
const count = a => { const m = String(a ?? "").trim().match(/^([\d.]+)\s*(fl oz|[a-z]+?)s?\.?$/i); if (!m) return null; const u = m[2].toLowerCase(), g = G[u] ?? (ML[u] && ML[u] * WET), v = parseFloat(m[1]); return g && Number.isFinite(v) ? { v, u: m[2], g } : null; };
const AGE = { "Hard plaster": 6, "Gray Portland": 6, "White Portland": 6, "Rapid Set Cement All": 6, "Prompt cement": 6, "Acrylic fortifier": 12, "Silicone rubber": 12, "Casting resin": 12, "Skin-safe alginate": 12 }; // months, rule of thumb
const old = x => !!x.bought && !!AGE[x.kind] && (Date.now() - new Date(x.bought)) / 2.63e9 > AGE[x.kind];
const ONE = "Just one item";
function UseUp({ shelf }) {
  const here = shelf.filter(x => !x.out), [mix, setMix] = dc.useState(""), [amt, setAmt] = dc.useState(""), [unit, setUnit] = dc.useState("lb"), [pick, setPick] = dc.useState({}), [last, setLast] = dc.useState(null), [busy, setBusy] = dc.useState(false);
  const parts = mix === ONE ? [["Item", 1]] : Object.entries(R.MIXES[mix]?.parts ?? {}).filter(([n]) => !R.FREE.test(n)), main = parts.reduce((a, b) => b[1] > (a?.[1] ?? 0) ? b : a, null), g = parseFloat(amt) * G[unit];
  const guess = n => { const byName = here.filter(x => x.name.toLowerCase().includes(n.toLowerCase())), k = kindOf(n), same = byName.length ? byName : here.filter(x => k && x.kind === k && !/plaster/i.test(k)); return same.length === 1 ? same[0].f.path : ""; };
  const rows = main && g > 0 ? parts.map(([n, q]) => { const path = pick[n] ?? (mix === ONE ? "" : guess(n)), x = here.find(s => s.f.path === path), need = g * q / main[1], c = x && count(x.amount); return { n, path, x, need, c, left: c ? Math.max(0, c.v - need / c.g) : null, short: c && need / c.g > c.v + 1e-9 }; }) : [], ok = rows.filter(r => r.c && !r.short);
  const twice = new Set(ok.map(r => r.path)).size < ok.length, num = v => Math.round(v * 100) / 100;
  const go = async () => { setBusy(true); const was = [];
    for (const r of ok) await A.fileManager.processFrontMatter(r.x.f, d => { was.push({ f: r.x.f, amount: d.amount, full: d.full, low: d.running_low }); const full = count(d.full), start = full ? full.v * full.g : r.c.v * r.c.g; if (!full) d.full = d.amount; d.amount = `${num(r.left)} ${r.c.u}`; if (r.left * r.c.g < start * 0.2) d.running_low = true; d.updated = K.today(); });
    setLast(was); setAmt(""); setBusy(false); say(`Took ${ok.length} off your shelf`); };
  const undo = async () => { for (const w of last) await A.fileManager.processFrontMatter(w.f, d => { d.amount = w.amount; d.running_low = w.low; if (w.full === undefined) delete d.full; else d.full = w.full; }); setLast(null); say("Put back"); };
  return <Panel title="Take off what I used"><div className="sc-actions"><select aria-label="What I mixed" value={mix} onChange={e => { setMix(e.target.value); setPick({}); }}><option value="">What did you mix?</option><option>{ONE}</option>{Object.keys(R.MIXES).map(x => <option>{x}</option>)}</select>{main && <><input type="number" min="0" step="any" aria-label="Amount used" placeholder="0" value={amt} onInput={e => setAmt(e.target.value)} /><select aria-label="Unit" value={unit} onChange={e => setUnit(e.target.value)}><option>lb</option><option>oz</option><option>g</option><option>kg</option></select><span>{mix === ONE ? "used" : `of ${main[0]}. The rest is worked out.`}</span></>}</div>
    {rows.length > 0 && <><Table head={["Used", "Amount", "From my shelf", "Left"]} rows={rows.map(r => [r.n, M.lb(r.need), <select aria-label={"Shelf item for " + r.n} value={r.path} onChange={e => { const v = e.target.value; setPick(p => ({ ...p, [r.n]: v })); }}><option value="">Don't take off</option>{here.map(x => <option value={x.f.path}>{x.name}</option>)}</select>, !r.x ? "-" : !r.c ? "Can't count this. Give it an amount like 5 lb below" : r.short ? "0: more than you had listed" : `${num(r.left)} ${r.c.u}`])} />
      {twice && <p>Two rows use the same item. Change one first.</p>}{rows.some(r => r.short) && <p>Not enough listed on your shelf for: {rows.filter(r => r.short).map(r => r.n).join(", ")}. Update the shelf amount or reduce what you used.</p>}<div className="sc-actions"><button className="sc-btn" disabled={busy || !ok.length || twice || rows.some(r => r.short)} onClick={go}>Take off {ok.length || ""}</button></div></>}
    {last && <div className="sc-actions"><Btn on={undo}>Undo that</Btn></div>}</Panel>;
}
function Shelf() {
  const c = useCatalog(), shelf = useShelf(), [text, setText] = dc.useState(""), [rows, setRows] = dc.useState([]), [busy, setBusy] = dc.useState(false), up = (i, d) => setRows(r => r.map((x, j) => j === i ? { ...x, ...d } : x));
  const read = async () => { if (!text.trim() || busy) return; setBusy(true); let l;
    try { l = (await L.json("List every studio material or tool the person says they have or bought. Keep their wording, brand and type in name. Put the quantity and package in amount, exactly as they said it, or an empty string. Leave out things they only want or have run out of.", text, LIST)).items; if (!l.length || l.some(x => !x.name.toLowerCase().split(/\W+/).filter(w => w.length > 3).some(w => text.toLowerCase().includes(w.slice(0, 4))))) l = plainSplit(text); } catch (e) { l = plainSplit(text); }
    // anything recognizable the model skipped goes back in, unless it's only wanted or used up
    const wanted = /\b(need|want|out of|don't have|no more|ran out|should buy)\b/i; for (const s of text.split(/[.\n]|\bbut\b/i).filter(x => !wanted.test(x))) for (const x of plainSplit(s)) { const k = kindOf(x.name); if (k && !l.some(y => kindOf(y.name) === k)) l.push({ ...x, name: x.name.replace(/^(i have |have |some |more )+/i, "") }); }
    setRows(l.map(x => ({ name: x.name, amount: (x.amount.match(/\d*\.?\d+/g) ?? []).every(v => text.includes(v)) ? x.amount : "", kind: kindOf(x.name) }))); setBusy(false); };
  const save = async () => { const l = rows.filter(x => x.name.trim()); for (const x of l) await put(x); say(`Added ${l.length}`); setRows([]); setText(""); };
  const bought = c.filter(p => p.status === "Bought" && !shelf.some(s => s.name === K.safe(p.item)));
  const fm = (x, fn) => A.fileManager.processFrontMatter(x.f, d => { fn(d); d.updated = K.today(); });
  return <div className="sc"><Panel title="Add to my shelf"><textarea rows="2" style={{ width: "100%" }} aria-label="What you have" placeholder="Type it your way: 94 lb of white portland, a quart of acrylic fortifier and some petroleum jelly" value={text} onInput={e => setText(e.target.value)} />
      <div className="sc-actions"><button className="sc-btn" disabled={busy} onClick={read}>{busy ? "Reading" : "Read it"}</button><Btn on={() => setRows([...rows, { name: "", amount: "", kind: "" }])}>Add one by hand</Btn></div>
      {rows.length > 0 && <><Table head={["Item", "Amount", "Counts as", ""]} rows={rows.map((r, i) => [<input type="text" aria-label="Item" value={r.name} onInput={e => up(i, { name: e.target.value, kind: kindOf(e.target.value) })} />, <input type="text" aria-label="Amount" value={r.amount} onInput={e => up(i, { amount: e.target.value })} />, <select aria-label="Counts as" value={r.kind} onChange={e => up(i, { kind: e.target.value })}><option value="">Nothing listed</option>{Object.keys(ING).map(k => <option>{k}</option>)}</select>, <button aria-label="Remove" onClick={() => setRows(rows.filter((_, j) => j !== i))}>✕</button>])} /><p>Check these, then save. <b>Counts as</b> decides which recipes it's used for.</p><Btn on={save}>Save to my shelf</Btn></>}</Panel>
    <UseUp shelf={shelf} />
    <FromList c={c} shelf={shelf} />
    {bought.length > 0 && <Panel title="Marked Bought, not on the shelf yet"><Table rows={bought.map(p => [p.item, <Btn on={async () => { await put({ name: p.item, amount: p.qty ? `${p.qty} ${p.unit}` : "", bought: K.today() }); say("Added"); }}>Add to shelf</Btn>])} /></Panel>}
    <Panel title={`On the shelf (${shelf.filter(x => !x.out).length})`}><Table head={["Item", "Amount", "Counts as", "Bought", "Running low", ""]} rows={shelf.sort((a, b) => a.out - b.out || a.name.localeCompare(b.name)).map(x => [<Go to={x.f.path}>{x.name}</Go>, <input type="text" aria-label={"Amount of " + x.name} key={x.f.path + x.amount} defaultValue={x.amount === "Fill in" ? "" : x.amount} placeholder="How much?" onChange={() => {}} onBlur={e => { const v = e.target.value.trim(); if (v && v !== String(x.amount)) fm(x, d => { d.amount = v; delete d.full; }); }} />, x.kind || "-", <span><input type="date" aria-label={"Date bought: " + x.name} value={x.bought} onChange={e => { const v = e.target.value; fm(x, d => { if (v) d.bought = v; else delete d.bought; }); }} />{old(x) && <small> Old: test first</small>}</span>, <input type="checkbox" aria-label={"Running low on " + x.name} checked={x.low} onChange={e => { const v = e.target.checked; fm(x, d => { d.running_low = v; }); }} />, <Btn on={() => fm(x, d => { if (x.out) delete d.used_up; else d.used_up = true; })}>{x.out ? "Have it again" : "Used up"}</Btn>])} /></Panel></div>;
}
// ---- the live strip at the top of Start here
function Home() {
  const c = useCatalog(), shelf = useShelf(), [rev, setRev] = dc.useState(0), ps = plan(c, shelf), now = ps.filter(m => !m.miss.length), next = ps.filter(m => m.miss.length === 1 && m.cost > 0)[0];
  dc.useEffect(() => { A.vault.adapter.read("Scripts/data/price-review.json").then(t => setRev(Object.keys(JSON.parse(t)).length), () => {}); }, []);
  const fm = f => A.metadataCache.getFileCache(f)?.frontmatter ?? {}, files = A.vault.getMarkdownFiles(), low = shelf.filter(x => x.low && !x.out), aged = shelf.filter(x => old(x) && !x.out), noAmount = shelf.filter(x => !x.out && (!x.amount || x.amount === "Fill in")), toBuy = c.filter(p => p.status === "Buy");
  const work = files.filter(f => !f.path.startsWith("Templates/") && /^(piece|project)$/.test(fm(f).type) && !/^(finished|done|sold)$/i.test(fm(f).stage ?? "")).sort((a, b) => b.stat.mtime - a.stat.mtime).slice(0, 4), drafts = files.filter(f => f.path.startsWith("Additions/Drafts/")).length;
  const todo = [rev > 0 && [`${rev} price${rev > 1 ? "s" : ""} to review`, "Upkeep"], drafts > 0 && [`${drafts} draft${drafts > 1 ? "s" : ""} to check`, "Research requests"], low.length > 0 && ["Running low: " + low.map(x => x.name).join(", "), "My shelf"], aged.length > 0 && ["Old, test first: " + aged.map(x => x.name).join(", "), "My shelf"], noAmount.length > 0 && [`${noAmount.length} shelf items have no amount`, "My shelf"]].filter(Boolean);
  return <div className="sc"><K.Big items={[["Make now", <Go to="What I can make now">{now.length} things</Go>, now.slice(0, 3).map(m => m.n).join(", ")], next && ["Next best purchase", <Go to="What I can make now">{next.miss[0].k}</Go>, `${usd(next.cost)}, for ${next.n.toLowerCase()}`], ["Marked to buy", <Go to="Shopping trip">{usd(toBuy.reduce((t, p) => t + p.total, 0))}</Go>, `${toBuy.length} item${toBuy.length === 1 ? "" : "s"}`]]} />
    {work.length > 0 && <p><b>In progress:</b> {work.map((f, i) => <span key={f.path}>{i > 0 && " · "}<Go to={f.path}>{f.basename}</Go></span>)}</p>}
    {todo.length > 0 && <p><b>Needs you:</b> {todo.map(([t, to], i) => <span key={t}>{i > 0 && " · "}<Go to={to}>{t}</Go></span>)}</p>}</div>;
}
return { Home, FromList, Makes, Shelf, UseUp, useShelf, put, MAKES, ING, plan, readShelf, buy, kindOf, count };
