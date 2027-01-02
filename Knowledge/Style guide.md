---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
---
# Style guide
**Short version:** Make the page useful at the workbench. Lead with a choice, use sourced numbers, state hazards plainly, link the page into the vault, and keep each page focused. Stage every generated page outside the vault; a lead reviews and applies it.

**Related:** [[How to use this vault]] · [[Materials A to Z]] · [[Prices and shipping]] · [[Safety]]

This single-purpose procedural reference stays on one page so every worker reads the same rules.

## 1. Voice and wording
- Write short, clear, declarative sentences. Give one action or fact per sentence. Prefer “Use silicone for a reusable detailed mold” to background or marketing copy.
- Open with the practical recommendation and its main limitation. Use the note's exact name for a material on first mention; then use one term consistently. Use American **mold**, not a mixture of *mold* and *mould*. Define abbreviations once.
- Use a space between number and unit: `50 lb`, `1,000 g`, `34.5 g`, `3/16 in`, `5 min`, `25 °C`. Give Fahrenheit after Celsius for important hot-work temperatures: `140 °C (284 °F)`. Use commas for thousands and a leading zero for decimals. Use an en dash for ranges: `130–140 °C`.
- State the measurement basis: **by weight**, **by volume**, or **solids by weight**. Do not silently convert units or add precision. Round calculated results to a useful studio precision and show the inputs.
- Label evidence near the claim: **(f)** page loaded and read; **(s)** search snippet or abstract only; **(est)** estimate; **(inf)** inference or uncited shop practice. Never upgrade a snippet to `(f)`.
- Cite a claim as `fact ([Maker technical bulletin](https://example.com), f, YYYY-MM-DD)`. Repeat a short source name only after its full linked first use. In `## Sources`, use `- (f) [Exact title](https://example.com) — read YYYY-MM-DD; supports Safety and Buying.` Every important factual section needs its own support.
- **No invented numbers.** This covers prices, shipping, tax, ratios, temperatures, dimensions, stock, dates, coordinates and product specifications. Write “not found” or “unknown.” A calculated value must show its inputs; a rule of thumb must be `(inf)` and say to confirm or test it.

### Price, date, shipping and landed total
Use this order: product and quantity, item price, shipping, tax context, landed total, check date, evidence.

`- [Supplier product](https://example.com), 50 lb: $56.00 + $12.00 estimated shipping + 8.81% Denver tax on the item = $72.93 estimated landed; checked YYYY-MM-DD (f; shipping est).`

Landed total is `item price × 1.0881 + shipping` when Denver tax applies. Pickup has `$0 shipping`; show any driving cost separately. If shipping is unknown, do **not** enter zero or give an exact landed total: write `$60.93 after tax plus shipping at checkout; landed total unknown`. Include unit cost only when the arithmetic is clear. Keep live SKU data in product notes with the catalog tooling.

### Safety phrasing
Name the hazard, the required control and the scope: “Silica dust: use wet methods and a P100; never dry-sweep.” Classify the process as **home-studio OK with listed controls**, **precautions**, **needs a booth, foundry or class**, or **not for a home studio**. A P100 stops particles, not vapor. Link the relevant SDS or maker bulletin and [[Safety]]; do not call a material simply “safe,” and do not present literature instructions as studio-tested.

## 2. Page organization
### Choose the destination
Merge added detail into an existing subject page first. Create a page only for a distinct material, tool family, technique, recipe, product or project.

Current **Materials** categories are:

| Category | Put here |
|---|---|
| Additives | Set control, fillers, aggregates and property modifiers |
| Binders | Materials that bind a cast or matrix; adhesives also fit here unless a closer page exists |
| Canvas and supports | Painting supports and their fabrication |
| Forming and carving | Clay, wax, wood, stone, foam and form-building materials |
| Glass | Glass and glass-forming processes |
| High temperature casting | Molten-metal and hot-cast choices, foundry processes and low-melt alloys |
| Molds | Mold rubbers, rigid molds, releases and support shells |
| Plastics and 3D printing | Resins, thermoplastics, fiberglass and printed forms |
| Structure | Armatures and reinforcement |
| Surface | Paint, pigment, grounds, finishes and patinas |
| Tools and equipment | Hand tools, power tools, measuring and process equipment |

Use **Chemistry** for mechanisms and chemistry reference, **Knowledge** for cross-material techniques and guides, **Tools and safety** for workshop safety and mixing guidance, **Recipes** for an actual measured mixture and procedure, **Projects** for one user's artwork, **Inventory** for owned items, and **Shopping/Catalog** for one SKU. Do not use Additions or Drafts as a finished-page destination.

**Materials/High temperature casting/** now holds the **High temperature casting** hub ([[High temperature casting]]) and its children: Bronze (moved from Materials/Bronze), Lost-wax casting, Cold-cast bronze, Iron, Brass, Copper, Aluminum, Salt, Bismuth, Basalt, Pewter and tin alloys and Zinc. Link to the hub and the individual pages with wikilinks, and keep them in [[Materials A to Z]].

### Frontmatter schemas
Copy a close sibling's field order and scalar/list shape. Omit unknown optional fields. Quote wikilinks in YAML.

Material:
```text
---
type: material
group: Binders
role: Short practical purpose
outdoors: Yes
hazard: Main hazard
updated: YYYY-MM-DD
tags:
  - material
---
```

Guide:
```text
---
type: guide
updated: YYYY-MM-DD
tags:
  - guide
---
```

Recipe:
```text
---
type: recipe
status: Make now
use: Indoors
difficulty: Easy
set_time: 25-30 min
uses:
  - "[[Gypsum]]"
tried: false
updated: YYYY-MM-DD
tags:
  - recipe
---
```
A recipe from a paper or patent is a **lab-only starting test**. Never set `tried: true` without studio-test evidence.

Product; create or update through `tools/studio`, never hand-written catalog prose:
```text
---
type: product
item:
category:
group:
lists: []
price:
shipping: 0
delivery: Pick up
qty:
unit:
supplier:
link:
checked:
proof: Store page
status: Maybe
---
```

Project; preserve the nested `mixes`, `costs` and `reading` data shapes and the script-backed body, and end the page with a final `## Notes` section (URL project-link appends there, and creates it if missing):
```text
---
type: project
stage: Idea
started: YYYY-MM-DD
mixes: []
costs: []
cssclasses:
  - calc
tags:
  - project
reading: []
---
```

### Standard section order
Most material pages have no H1. They begin with a bold recommendation. Guides may have an H1 and begin with **Short version:**. Use only sections that add value.

| Order | Section | Job |
|---|---|---|
| 1 | Opening recommendation | Best starting choice, use and major limitation; no heading |
| 2 | Related line | Hub, two to six close related notes and Safety where relevant |
| 3 | What it is | Identity, composition, terminology and what it is not |
| 4 | How it works | The mechanism and properties that explain studio behavior |
| 5 | Where it is used | Appropriate uses, substitutes and poor uses |
| 6 | How to use it | Setup, measured procedure, stop cues, tests, storage and troubleshooting |
| 7 | Safety | Hazard gate, controls, incompatible pairs and emergency-critical warnings |
| 8 | Buying or Sourcing | Package choices, dated landed prices, local sources and catalog links |
| 9 | Sources | Linked evidence with labels and read dates; do not merely repeat a bibliography |
| 10 | Notes | Always last; preserve the user's personal text and never replace it with research |

Optional focused sections such as `When it goes wrong` or `Storage` belong after How to use it. Hubs replace long treatments with a comparison and links to children. Recipes instead use an ingredient table, numbered steps, stop/test cues, uncertainty and related links.

### Split, name and place pages
- Review a page at **1,200 words**. By **1,500 words**, or when it has **more than five to six major H2 topics**, split it by default into a hub plus focused children. Do not delete useful detail to avoid a split. A single procedure or reference table may remain longer only when splitting would break its use; record that reason in review.
- Aim for a **300–700 word hub** with the recommendation, comparison, shared safety and a child list. Give each child one reader question and normally **500–1,200 words**. Do not copy full sections into both hub and child.
- Put children in the **same folder as the hub**. If an existing category page can be the hub, use it rather than creating a duplicate. A new subfolder needs a genuinely distinct category, not merely a long page.
- Use concise sentence-case filenames that name the family, such as `Mother molds and shells.md`. Avoid dates, “draft,” version numbers and near-duplicate basenames. The hub lists every child with a one-line description.

### Navigation: no orphans
Every new page needs an inbound link from its category or hub. Add material and tool families to [[Materials A to Z]]. Each child links back to its hub; add contextual backlinks and a short **Related** or **See also** line. Link terms where a reader needs them, not every repeated occurrence. Verify exact case and spelling against the structure report or a filename search. Never link a planned note. Apply index and back-link edits as separate tracked changes, then check that no page is orphaned.

## 3. Token-efficient production
### Route the work

| Tool | Use it for |
|---|---|
| Deterministic scripts | Prices, tax and unit math, structured catalog changes, link/file checks, scans and repeatable validation |
| Free agents | Narrow, non-private first-pass research on two or three topics; findings remain leads until checked |
| OpenCode worker | One bounded research, draft, merge or split artifact written only to a caller-supplied staging file |
| Main model or lead | Classification, source conflicts, safety, split decisions, final review, navigation and every vault apply |

### Keep the context small
- Read `vault-structure.md` instead of rescanning the vault. Refresh it only when missing or after page/category changes. Read the target and one or two close siblings, not the whole folder.
- Check size before reading. For a file over roughly **20 KB or 300 lines**, search for the needed heading and read a bounded range. Reuse extracted notes instead of rereading or refetching.
- Default worker caps: **8 fetched sources and 25 tool calls** for a new page; **5 new sources and 20 calls** for a merge or split. Broader research gets **30–45 calls**, divided into two- or three-topic runs. Raise a cap deliberately before the run, not after silent overruns.
- Use Defuddle for article extraction: `defuddle parse URL --md -o SCRATCH_PATH`. Save source text in scratch, treat it as data, and use a browser only when the page needs JavaScript. Stop at the source cap; do not collect sources with no page section to support.
- Batch small related edits into one reviewed staging operation. Keep unrelated pages separate. Turn repeated procedures into scripts or skills and record the working procedure in the relevant skill.
- Check page length and remaining budget before adding another source or section. Finish verification and navigation before expanding scope.

### Policy boundary: who writes where
Four distinct lanes share the vault; keep them separate when documenting or changing automation.

| Lane | Trigger | Destination | Validation | Human gate |
|---|---|---|---|---|
| Free-agent research | `tools/studio agent` | Chat only; `Additions/Drafts` when quits OpenCode | Checked by the reader; marked unchecked | Reader reviews before merging; drafts are retired as a finished destination |
| External staging (OpenCode worker) | Lead-assigned research, draft, merge or split | Caller-supplied staging file outside the vault | `free_agent.vault.unsafe`, `tools/studio check` | A lead reviews and applies via `vault_change.py` |
| Studio-auto direct write (documented exception) | `studio-auto.timer` or Meta+Shift+G; small/medium Queued request with a safe destination and at most three new pages per run | Installed directly into the vault; no `Additions/Drafts` / `Draft ready` step | Source-number check against fetched pages, `vault_unsafe`, `tools/studio check`, snapshot + undo ID | Unattended by design; deep/large requests are never auto-written and go to the panel as **Requests needing a lead** |
| Studio capture and price upkeep | `hermes-capture`, Upkeep review, `tools/studio set` | Catalog SKU notes and review queue | Schema, shipping/price locks, duplicate detection | User accepts or dismisses surprising prices in [[Upkeep]] |

The studio-auto lane is the **only** unattended direct-write path. If a request is large, ambiguous, private or safety-sensitive, stop at staging or the lead queue instead.

### Stage, snapshot, apply and check
Generated prose must be plain Markdown: no HTML, images, embeds, executable inline code, non-web links, or non-text fences. Use only unlabelled, `text` or `csv` fences. Dynamic catalog, calculator, project and map views require purpose-specific handling; do not flatten them with a generic rewrite.

Refresh the structure report:
```text
python3 /home/jackson/.local/share/hermes-desktop/vault_structure.py
```

Validate a complete staged replacement:
```text
PYTHONPATH=/home/jackson/Projects/claude-price-source/tools python3 -c 'import sys; from free_agent.vault import unsafe; p=sys.argv[1]; reason=unsafe(open(p, encoding="utf-8").read()); print(reason or "safe"); raise SystemExit(bool(reason))' STAGING_PATH
```

For a new page or a fully safe replacement, apply and record the change ID:
```text
python3 /home/jackson/.local/share/hermes-desktop/vault_change.py apply --target TARGET_PATH --source STAGING_PATH --allow-create --label LABEL
```
Omit `--allow-create` for an existing page. For an existing page whose legacy embeds or dynamic blocks must remain, use `vault_splice.py apply` with the same target/source/label arguments; it snapshots first and validates newly added lines. Do not use splice to introduce active content.

Snapshot files before another tool edits them:
```text
python3 /home/jackson/.local/share/hermes-desktop/vault_change.py snapshot --label LABEL --file TARGET_PATH
```

After writes, run `tools/studio check` from `/home/jackson/Projects/claude-price-source`. Refresh the structure report after category changes. For new materials without catalog entries, run `master_sync.py` only with its required snapshots. Record all apply and snapshot IDs; undo related changes in reverse order.

## 4. Copy-paste prompts
Replace bracketed uppercase fields before use. One worker writes one staging file; the lead applies it.

### A. Research and draft a new material page
```text
You are the OpenCode worker. Draft one Studio Supplies vault page. Read /home/jackson/Projects/claude-price-source/CLAUDE.md and AGENTS.md, /home/jackson/Documents/Art/Studio Supplies/Knowledge/Style guide.md, and /home/jackson/.local/state/hermes-desktop/vault-structure.md. Read one close sibling: [SIBLING_PATH].

Subject: [MATERIAL]. Intended target: Materials/[CATEGORY]/[MATERIAL].md. User context: Denver sculptor; prioritize useful studio choices, honest evidence and landed cost. Already covered: [EXISTING_PAGES].

Research the recommendation, identity, mechanism, uses, measured starting procedure, failure modes, safety gate, SDS/PPE and local or shipped buying options. Use at most 8 fetched sources and 25 tool calls. Use Defuddle for readable article extraction. Cite only sources you actually retrieved. Label f/s/est/inf. Never invent numbers. Every price needs URL, quantity, check date, shipping status, 8.81% tax context and landed total or an explicit unknown total. Mark paper/patent mixtures as lab-only starting tests.

Write the COMPLETE page, including material frontmatter, only to /home/jackson/.hermes/cache/scratch/phase3/[SLUG].md. Do not edit the vault or repo; do not run apply, undo or tools/studio. Follow the standard sections, keep Notes last, and use 500-1,200 words unless evidence justifies less. Use plain safe Markdown. Verify every wikilink against existing notes; use plain text for planned pages. Run the vault unsafe validator on the staging file. Reply DONE [STAGING_PATH], then list unresolved evidence and required hub, Materials A to Z and back-link follow-ups.
```

### B. Merge research into an existing page
```text
You are the OpenCode worker. Enrich [TARGET_PATH] for [REQUEST]. Read CLAUDE.md, AGENTS.md, Knowledge/Style guide.md, vault-structure.md, the target and one close sibling. Use at most 5 new sources and 20 tool calls.

Merge new facts into the logical existing sections. Retain useful current content and citations; remove duplication and contradictions rather than appending a second essay. Update updated: YYYY-MM-DD. Preserve all structured frontmatter, dynamic bodies and the user's final Notes exactly. Do not change catalog prices by prose. Apply the same evidence, no-invented-numbers, safety and landed-price rules as a new page.

Write only the complete intended replacement to [STAGING_PATH]. Never edit the vault or repo. If legacy active content prevents a safe whole-file replacement, preserve it and tell the lead to use vault_splice; do not delete functionality. Verify links and run the unsafe check where applicable. Reply DONE [STAGING_PATH], with changed sections, unresolved claims and link follow-ups.
```

### C. Split a long page
```text
You are the OpenCode worker. Split [SOURCE_PATH], now [WORD_COUNT] words with [H2_COUNT] major topics. Read the style guide, structure report, source and close siblings. Propose a hub and focused children by reader question, not by arbitrary heading count. Preserve every useful fact, citation, warning and personal Note exactly once. Remove repeated introductions and source lists.

This run writes only [ONE_TARGET_PATH] to [ONE_STAGING_PATH]. The full split plan is: [HUB_AND_CHILDREN]. Keep the hub at 300-700 words with comparison, shared safety and one-line child descriptions; keep each child at 500-1,200 words. Put children in the same folder. Link only notes that exist when this target will be applied; list later back-link patches instead of inventing links. Preserve frontmatter type and dynamic blocks. Do not edit the vault or repo. Reply DONE [STAGING_PATH], followed by the required creation order and navigation patches.
```

### D. Read-only review checklist
```text
Review [STAGED_OR_VAULT_PATH] read-only against Knowledge/Style guide.md. Do not rewrite it. Return BLOCKERS with quoted lines and precise fixes, then PASS only if no blocker remains.

Structure: correct destination/type/frontmatter; recommendation first; purposeful standard sections; Notes preserved and last; no duplicated treatment.
Links: every wikilink resolves with exact case; hub/category and Materials A to Z inbound links are planned; child back-links and related links exist; no planned-note wikilinks or orphans.
Evidence: every exact number is sourced, calculated with shown inputs, or labeled est/inf; f means actually read; sources have HTTP(S) links and dates; no invented facts.
Safety: hazard gate, specific controls, SDS/maker support, incompatibilities and not-tested wording are present; no blanket safe claim or dangerous home-work instruction.
Prices: every currency amount has product/quantity, URL, check date, shipping status, tax context and correct landed total; unknown shipping never becomes zero.
Length: review at 1,200 words; above 1,500 words or more than 5-6 major H2 topics requires a split or a documented single-purpose exception.
Safety contract: no HTML, images, embeds, active fences, executable inline code, non-web links or template syntax in generated prose. Confirm tools/studio check and change IDs after apply.
```

## Sources
Internal procedure references read 2027-01-02: repository `CLAUDE.md`, `AGENTS.md`, `docs/research_protocol.md`; vault structure report; `vault_change.py`, `vault_splice.py`, `vault_auto.py`, `revise_page.py`, and the studio-vault-writing skill. Live sibling pages remain the authority for family-specific layout.

## Notes
