# Calculator template

Use this schema before building a general calculator-builder. Every calculator in this vault is five small pieces with one contract: **pure math in `Scripts/math.js`, a thin JSX component in `Scripts/tools.jsx` (or `mixes.jsx`), an embed page in `Calculators/`, a Quick tools entry, and a Node test harness.** The Wood calculator (`WoodCost` + `Scripts/wood-prices.js` + `Calculators/Wood calculator.md`) is the worked example.

## 1. Pure math in `Scripts/math.js`

Add one or more additive functions at the end of `math.js`, before the final `return`, and append their names to that return object. `math.js` has no screen code, no `dc`, and no vault access, so Node can load it with `new Function(source)()`.

Contract:

- Accept a plain options object and return a plain object of numbers and strings. Never mutate the input.
- Coerce with `M.n`, clamp percentages with `M.clamp`, return 0 for empty, negative, or non-numeric inputs, and guard every divisor. No `NaN`, `Infinity`, or negative costs.
- Keep a composite function (for Wood, `woodCost`) that covers the full chain geometry to landed cost. The component should only format results and handle input events.
- Put price tables in their own data file (for Wood, `Scripts/wood-prices.js` exporting `WOOD_PRICES`), not in `math.js`, so quotes can be refreshed separately. Each data row carries `name`, `mode`, dimensions, `price`, `shipping`, `source`, `date`, `label`, and `url`.

## 2. Component in `Scripts/tools.jsx`

Load shared helpers at the top of the file:

```
const K = await dc.require("Scripts/kit.jsx");
const { M, A, useSaved, Num, Pick, Check, Panel, App, Big, Table, Notes, Go } = K;
const { usd, n } = M;
const { WOOD_PRICES } = await dc.require("Scripts/wood-prices.js");
```

Define one exported React component, for example `WoodCost`, following this pattern:

- `useSaved(defaults)` reads and writes the current note's frontmatter, so settings persist and Quick tools can scope the component to its own calculator page. The defaults must match the embed page's frontmatter keys exactly.
- Use only `K` inputs (`Num`, `Pick`, `Check`, `Tabs`, `Text`) and layout helpers (`Panel`, `App`, `Big`, `Table`, `Notes`, `Bars`, `Btn`, `Go`) with `sc-*` CSS classes; do not add new CSS or raw HTML forms.
- Derive every displayed number by calling the `M` function on the saved state. No arithmetic branches inside JSX.
- Show a source line with item name, price, evidence label (`(f)`, `(s)`, `(est)`), date, and a web link. An estimated value must be labelled `(est)` both in the data row and in the visible output.
- Apply Denver sales tax (8.81%) only as an optional toggle; show material, shipping, tax, and landed total separately.

Export the component in the final `return` object of `tools.jsx`.

## 3. Embed page in `Calculators/`

Create a named `Calculators/*.md` page with `type: calculator`, `solves`, one frontmatter key per `useSaved` default, `updated`, `cssclasses: [calc]`, and `tags: [calculator]`. Body: one-line description, then a Datacore JSX block requiring the component by name:

```
const { WoodCost } = await dc.require("Scripts/tools.jsx");
return WoodCost;
```

End with a `**Read:**` line of verified wikilinks to the material page, shopping lists, and related calculators.

## 4. Quick tools entry

Add one entry to `CALC` in `Scripts/quick.jsx` mapping the sidebar label to the component and its `Calculators/` note basename, for example `"Wood cost": [T.WoodCost, "Wood calculator"]`. `CalcTab` handles scoping and the Full page link automatically.

## 5. Tests and apply procedure

Write a Node harness in `~/.hermes/cache/scratch/phase3/` that loads the staged `math.js` and data file with `new Function`, asserts known-value cases for every helper and the composite, checks that every data row has a source, date, label, and HTTP(S) URL, and fuzzes empty, negative, `NaN`, and string inputs to prove no `NaN` or negative outputs.

Apply through `/home/jackson/.local/bin/hermes-undo` so every change has a change ID:

- Plain `.js` and safe `.md` files: `hermes-undo apply --target ... --source ... --label ...` (add `--allow-create` for new files).
- JSX files and Datacore embed pages are refused by `free_agent.vault.unsafe`: take `hermes-undo snapshot --label ... --file ...` first, then stage a complete replacement and write it atomically.
- Finish with `tools/studio check` and confirm 0 problems.

## Checklist for a future calculator-builder

- Math function added to `math.js` and exported, with a passing known-value test.
- Data table (if any) separated into `Scripts/` as a topic-named `-prices.js` file with per-row source, date, label, and URL.
- Component uses `useSaved` + `K` helpers + `sc-*` classes, displays source/date labels, and calls the math function.
- Embed page frontmatter matches every `useSaved` default; wikilinks verified.
- `CALC` entry in `quick.jsx`; material page links added where readers look for it.
- Node harness passes; `tools/studio check` reports 0 problems; change IDs recorded.
