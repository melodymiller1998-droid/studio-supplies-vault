---
type: guide
updated: 2027-01-02
tags:
  - guide
  - metalworking
---
# Metal database
**Short version:** 59 base metals and alloys in one sortable table with melting points, hardness, density, reactivity, casting gates and safety flags. Start with [[Pewter and tin alloys]] for small low-melt pours, [[Bronze]] for foundry sculpture, and [[Steel and armatures]] for rod and frames. Real molten metal belongs in a foundry, hot shop or supervised class; see [[High temperature casting]] first.

![[Metal database.base#All metals]]

## How to sort
Use the view menu on the embedded table or click a column header. Views: **All metals**, **Lowest melting first**, **Highest melting**, **Hardest**, **Cheapest**, **By color**, **By class**, **By base metal**, **Casting-friendly** and **Safety and reactivity**. Notes live in `Materials/Metal database/Metals/` as `Name (element).md` for pure elements and `Name (alloy).md` for alloys; the `(element)` / `(alloy)` suffix avoids duplicate basenames with the existing [[Copper]], [[Iron]], [[Bronze]] and [[Aluminum]] casting pages.

## Fields and methods
- **Class and base metals** — `Base metal` (33 pure elements) or `Alloy` (26 named compositions). Alloys list their principal `base_metals`, so the **By base metal** view shows every copper-, iron-, aluminium- or nickel-based entry.
- **Melting point (°C)** — pure elements from Wikipedia element infoboxes `(f)`; alloys from the cited grade or range. Where a source gives a range, the sort field is its midpoint `(est)` and the note shows the exact range. `not found` means no sourced number was located; never guess it.
- **Hardness** — Mohs, Vickers HV and Brinell HB where sourced `(f)`. Different scales are **not** interchangeable: sort **Hardest** by Vickers HV (midpoint of a cited range, `(est)`), with Mohs as a tiebreaker. Tungsten carbide is a cemented carbide composite, so its Mohs 9.0–9.5 and ~2,600 HV come from its WC grains.
- **Density (kg/m³)** — sourced g/cm³ × 1,000 `(calc)`.
- **Price tier (1–5)** — a relative heuristic `(est)`: 1 = cheap and abundant, 3 = moderate, 5 = precious or rare. Not a price quote; see [[Master sheet]] and [[Prices and shipping]] for dated SKU prices.
- **Color family and color hex** — visual grouping and an approximate swatch `(est)`, not a measured lab color.
- **Workability, casting gate and safety gate** — short shop judgments from the linked casting and metalworking pages `(inf)`: `Foundry only`, `Foundry or class`, `Precautions`, `Not for a home studio` or `NOT FOR A HOME STUDIO`.
- **Reactivity and fume flags** — oxidation and patina behavior, galvanic pairs and critical fume/toxicity warnings. Cross-reference [[Metalworking chemistry]], [[How patinas form]] and [[Safety]].

## Reactivity in one minute
Reactivity drives both patina and risk. Noble metals ([[Gold (element)]], [[Platinum (element)]], the platinum-group metals) resist oxidation. Passivating metals ([[Aluminium (element)]], [[Titanium (element)]], [[Chromium (element)]], [[Stainless steel (alloy)]]) form a thin oxide film that stops further attack, unless chlorides or wet cement break it down. Iron and ordinary carbon steel rust; copper darkens to brown and then verdigris ([[How patinas form]]). Galvanic contact between dissimilar metals in water accelerates corrosion of the less noble partner ([[Metalworking chemistry]]).

The fume column is the hard gate: **beryllium**, **cadmium**, **lead**, **mercury**, **osmium tetroxide**, **zinc oxide** and **hexavalent chromium** are not home-studio hot-work materials. Zinc oxide fume from galvanized steel causes metal fume fever even if you grind back around a joint ([[Metalworking#Galvanized and coated metal]]). A P100 stops dust, not vapor.

## Photos and sources
Every entry carries one Wikimedia Commons photo stored in `Assets/Metal database/` with its creator and free license (CC BY, CC BY-SA, CC0, public domain or Free Art License) in [[Photo credits]] and on its own note. Some alloy photos show an object or sample made from the alloy rather than a pure ingot; the credit line names the file. Physical-property data were read 2027-01-02 from the linked Wikipedia element infoboxes and alloy articles `(f)`, plus the vault's [[Iron]], [[Zinc]], [[Pewter and tin alloys]], [[Bronze]] and [[Brass]] pages for foundry ranges `(s/f)`. Blanks are honest `not found` entries, not estimates.

## Request a full page
Want a deeper page on one entry, such as a full page on acacia in [[Wood database]] or a full page on copper here? Run `hermes-page-request metal "Copper"` (or `hermes-page-request wood "Acacia"` / `hermes-page-request "Full page: Acacia"`). It queues a Medium `Full page` request in `Additions/Requests/` linked to this database and the entry. See [[Requesting a full page]] for commands and how new databases are discovered automatically.

**Tools:** [[Landed cost calculator]] · [[Unit converter]] · [[Quick tools]]

## Related
[[High temperature casting]] · [[Metalworking]] · [[Metalworking alloys and casting]] · [[Metalworking chemistry]] · [[Metalworking welding]] · [[Pewter and tin alloys]] · [[Bronze]] · [[Steel and armatures]] · [[Wood database]] · [[Requesting a full page]] · [[Materials A to Z]] · [[Safety]]

## Notes
