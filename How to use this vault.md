---
type: guide
updated: 2026-12-31
cssclasses:
  - dashboard
tags:
  - home
---
Part 1 shows how the tools fit together. Part 2 explains the studio ideas people find hardest. Read what you need.

# Part 1: The tools

## Try it once: a red plaster tile
This takes about ten minutes and touches everything.
1. **Say what you own.** Open [[My shelf]], type it in your own words, press **Read it**, check the rows, save. For many at once, such as paint tubes, use **Pick from the master list** and tick them.
2. **See what's possible.** [[What I can make now]] sorts everything into make now, one or two purchases away, and further.
3. **Work out the mix.** In the [[Plaster batch calculator]], set a box 6 × 6 × 1 in and 1% pigment. It gives about 917 g plaster, 317 g water and 9 g red.
4. **Price it.** Pick a project beside **Save to project** and press it. The project page shows each ingredient's cost.
5. **Make a sheet.** On the project page, **Make a project sheet** saves the amounts, shopping list and steps.
6. **Write down what happened.** **Save as a test note** in the calculator makes a page for the result. Your own results beat anything printed here.

## How the prices connect
```mermaid
flowchart LR
  P[Product note<br>one per material] --> M[Master sheet]
  P --> C[Calculators]
  P --> J[Projects]
  P --> W[What I can make]
  S[My shelf] --> W
  U[Upkeep] --> P
  Y[You] --> P
```
Each material has **one** note holding its price. Everything else reads that note, so you change a price once.

- **Change it:** click a price or shipping cost on the [[Master sheet]].
- **"yours":** you typed that cost, so automatic updates leave it alone. **Unlock** gives it back to them.
- **"est.":** the shipping is an estimate.
- **"Unconfirmed":** the price was only seen in search results. Check before you buy.

## Four costs that look alike

| Name | Means | Use it to |
|---|---|---|
| **Total** | Price + 8.81% tax + shipping. No driving | Compare shops |
| **Project cost** | Only what you use up, plus your extra costs | Price a piece |
| **To buy it all new** | Whole packages of everything | Know the worst case |
| **Cost to start** | One package of each thing you *don't* own | Choose what to try next |

A $30 bag can add $1 to a project and still cost $30 to start.

## My shelf and "Counts as"
**Counts as** tells recipes what an item is. Denscal counts as **Hard plaster**, so it unlocks every plaster recipe. Fix it if it guessed wrong. It checks *what* you own, not whether you have enough.

## Asking questions
[[Ask the vault]] uses a small model on your computer.
- **Trust** the price tables: ordinary code works them out.
- **Check** the sentences: the model can misread. Open the notes it names.
- **Never rely on it** for safety or exact amounts.

## Keeping it current
- [[Upkeep]] rereads store pages. Surprises wait there: **Use it** accepts the new price, **Dismiss** keeps yours.
- [[Research requests]] asks for new pages. To queue a full page for a database item, run `hermes-page-request wood "Acacia"` or `hermes-page-request metal "Copper"` in a terminal; see [[Requesting a full page]].
- **Getting around:** the buttons at the top of every note go to the main pages. Ctrl+O finds any note by name. **Canvases:** [[Start here canvas.canvas|Start here canvas]] is a visual home; [[Project canvas template.canvas|Project canvas template]] is a copyable project workflow; [[Test project.canvas|Test project canvas]] is a filled example; [[Vault overview.canvas|Vault overview]] maps the vault.
- [[Quick tools]] sits in the right sidebar and works on whatever note is open. Send a note to a project as reading, add a material as a cost, use the shelf, or run a calculator. On a phone, use the **Quick tools** button.
- After a pour, open [[My shelf]] and use **Take off what I used**. It marks an item low when under a fifth is left. Add a **Bought** date to be warned about old plaster, cement, acrylic or silicone.
- To add a whole category, open [[Add many]]. Give it a store page, a pasted list or an idea, check the rows, then add them all.
- For new features, write a note in the `Additions` folder. From the desktop: **Meta+Shift+N** (`hermes-idea`) adds a vault idea (`type: "suggestion"`, `status: "New"`) in `Additions/Suggestions`; review it in [[Ideas.base]] (see [[About suggestions]]). This is separate from the desktop panel's **All suggestions** list, which shows quiet health suggestions from `hermes-desk suggest`. **Meta+Shift+L** (`hermes-project-link`) adds a link to a project page (a `[[note]]` to its `reading:` list, or a URL under `## Notes`, creating that section if needed).
- **Rules for contributors:** [[Style guide]] holds the page schemas, safety wording, linking rules and policy boundary between staged review and studio-auto direct writes.

## Your free agent
A free online model you can give small jobs. It runs boxed in: it can't touch your files, and anything it writes for the vault waits in `Additions/Drafts`, marked unchecked. Open a terminal:

| Type | It can see | It can use |
|---|---|---|
| `~/Projects/claude-price-source/tools/studio agent` | Materials, Recipes, Chemistry, Knowledge, Tools and safety, prices | The web |
| `~/Projects/claude-price-source/tools/studio agent --private` | All of that, plus Inventory, Projects, Studio log and your own "Notes" sections | No web at all |

- **Research chat:** don't type anything private. The free providers may keep it.
- **Private chat:** goes only to Cloudflare, which [says it doesn't train on or keep it](https://developers.cloudflare.com/workers-ai/platform/data-usage/). Keep that account on the free plan, so it can never bill you.
- **To save something,** ask it to "write a draft". Quit OpenCode to finish; drafts arrive then.
- **Check what it says.** In testing it once claimed a web search it never made, and it turned feet into metres.
- **Where drafts fit:** free-agent drafts are unchecked leads, never a finished-page destination. Lead-reviewed work is staged outside the vault and applied after review; the unattended `studio-auto` exception for small/medium Queued requests is documented in [[Style guide]] §3 ("Policy boundary: who writes where").

# Part 2: The hard ideas

## Parts by weight
Recipes use 100 parts of the main powder. Everything else is measured against it. "Water 34.5" means 34.5 g of water for every 100 g of plaster, so 1,000 g needs 345 g. **Weigh everything**, water too. More: [[Mixing math]].

## Why less water is stronger
Plaster and cement use only some of the water. The rest dries out and leaves holes.

| Denscal WH, per 100 g | Water |
|---|---|
| Used up by setting | About 19 g |
| Needed to pour | 34.5 g |
| Leaves as holes | About 16 g |

So don't thin a stiff mix with water. Use a [[Plasticizers|plasticizer]], or change to a thinner-pouring plaster. More: [[Water and strength]].

## Acrylic: liquid or solids?
Full page: [[Acrylic solids]]. The bottle is part plastic, part water. Recipes often count only the plastic, called **solids**.

**Example:** 10% solids in 1,000 g plaster, from a 45% liquid:
- Liquid: 100 ÷ 0.45 = **222 g**
- Water already in it: 222 − 100 = **122 g**
- Water to add: 345 − 122 = **223 g**

Forgetting that hidden water is the usual reason acrylic mixes turn out weak. The [[Acrylic calculator]] does this.

## GFRC in one minute
It's two layers. A thin **face coat** without fiber gives a clean surface. A thicker **backing coat** with glass fiber gives strength.
- **Alkali-resistant fiber only.** Cement eats ordinary glass. [[Why ordinary glass fails in cement|Why]]
- **Metakaolin** makes it denser and whiter, and reduces white bloom.
- **Keep it wet for days.** Cement hardens *with* water. Drying early stops it.

More: [[Outdoor GFRC]] · [[GFRC batch calculator]]

## Setting isn't drying

| Material | Hardens by | So |
|---|---|---|
| Plaster | Locking up water, in minutes | Then dry it fully, with moving air |
| Cement | Reacting with water, for weeks | Keep it damp first |
| Joint compound, acrylic | Losing water | Thin layers, patience |
| Silicone, resin | Two parts reacting | Exact ratio, full time |

To check drying, weigh it a day apart. When the weight stops falling, it's dry: [[Drying tracker]].

## Which silicone?
- **Platinum:** lasts, barely shrinks, but sulfur, tin and some resin prints stop it curing.
- **Tin:** cheaper and forgiving, but shrinks more and ages.
- **Not sure?** Test a dab on a hidden spot first.

The [[Silicone calculator]] warns about bad pairings. More: [[Silicone]].

## Will the mold open?
Shine a light from the way the mold will pull off. Shadows are **undercuts**. Rigid molds lock on them, so add a mold piece or use rubber. More: [[Molds and releases]].

## Glass: why cooling takes days
Glass cools from the outside in, which traps stress. Holding it hot, then cooling slowly, lets the stress out. Doubling the thickness roughly triples the time. For a sculpture, use the chart row for **twice** the thickest part. More: [[Glass]].

## Indoors or outdoors?
Plaster slowly dissolves in rain, even when sealed. Outdoors, use cement, stone, bronze, or a polymer plaster whose maker allows it.

## The safety rules that matter most
- **Powders:** P100 respirator, clean up wet. Silica harms lungs permanently.
- **Wet cement and lime:** waterproof gloves and goggles. Burns start painlessly.
- **Never** cast plaster around hands or limbs.
- **Never** mix acids with bleach or liver of sulfur.
- **Molten metal** needs a class and a partner.

Read [[Safety]] before any new material.

## Diagram — Research loop: from question to piece

![[vault-research-apply-loop.excalidraw|700]]

*Search, test, then write the result back. Blue = vault steps. Green = use in a piece. Amber = source needs another look.*

## Notes
