---
type: guide
updated: 2027-01-02
tags:
  - guide
---

# Wood database

A sortable species table built from [The Wood Database](https://www.wood-database.com) (Eric Meier). **455 unique species** with physical properties, descriptions and source links. Grain photos are partial: **313 species have both unfinished and finished photos, 78 have only one, and 64 have no photo on the source site.** Compare photos only where both samples exist; use the description and source link for the rest. Endgrain photos are not included as a standard set — check an individual species note for an endgrain note or photo where the source provides one.

![[Wood database.base#All species]]

## How to sort

Click any column header in the table to sort by it, or switch the view in the table's view menu. Views included: **All species** (A–Z), **Hardest first**, **Softest first**, **Most flexible (MOE)** (lowest MOE first), **Stiffest first** (highest MOE first), **MOE unknown** (species with no MOE value), **Cheapest first**, **Most complex grain**, **By color**, **Densest first**.

## Fields

- **Hardness (Janka)** — pounds-force to embed a 11.28 mm ball half its diameter (12% MC). Higher = harder.
- **MOE (GPa)** — modulus of elasticity: stiffness / resistance to bending. Higher = less flexible (stiffer). For "flexibility" think of the deflection under load: lower MOE bends more easily. 383 of 455 species have an MOE value; the rest appear in **MOE unknown**.
- **MOR (MPa)** — modulus of rupture, bending strength before it snaps.
- **Density** — average dried weight (kg/m³).
- **Shrinkage** — radial, tangential, volumetric %; T/R ratio (higher = more likely to distort).
- **Grain complexity (1–5)** — derived from the Grain/Texture + Color/Appearance text: 1 = straight, fine, uniform; 3 = interlocked or wavy; 5 = strongly figured (curly, burl, spiral, chatoyant). Heuristic; read the description.
- **Price tier (1–5)** — derived from the Pricing/Availability wording: 1 inexpensive/abundant · 3 moderate · 5 rare/very expensive. Many entries say "No data available" and sit at 3.
- **Color family** — from the Color/Appearance text (White/cream → Yellow → Orange → Red/pink → Purple → Green → Gray → Brown → Dark brown/black → Variable). **Color hex** is the median color measured from the unfinished photo where one exists.
- **Photos** — **unfinished** = dry raw sample; **finished (sealed)** = the same sample after a clear finish. Both fields are blank where the source has no image. Endgrain is mentioned in a species note only where the source provided it, not as a promised photo set.

## Coverage and limits

- 455 species: 313 with both unfinished and finished photos; 78 with only one; 64 with no photo on the source site. Endgrain is not guaranteed; check the species note and its source URL.
- Data are transcribed from The Wood Database; descriptions are condensed.
- Species are deduplicated by scientific name (synonyms/varieties on the source kept separate only where they have their own page). Where the source had two records for the same scientific name, the richer record was kept.
- **Photo credit:** wood photos © Eric Meier, The Wood Database — stored locally for personal reference only; each species note carries its source URL. Do not republish.
- Source pages: [thewooddatabase.com](https://www.wood-database.com). Date read: 2027-01-02.

## Requesting a full page
Run `hermes-page-request wood "Acacia"` to queue a full page for any species here. See [[Requesting a full page]] for the reusable command and examples.

## Related

[[Wood]] · [[Wood calculator]] · [[Wood stains, dyes, oils and finishes]] · [[Wood list]] · [[Prices and shipping]] · [[Quick tools]] · [[Materials A to Z]]
