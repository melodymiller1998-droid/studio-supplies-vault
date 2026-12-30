---
type: calculator
solves: Did the kaolin roast fully?
raw_dry_g: 1000
after_roasting_g: 865
needed_metakaolin_g: 500
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above. Weigh the kaolin **bone dry** first.

| Result | |
|---|---|
| Weight lost | `= round((this.raw_dry_g - this.after_roasting_g) / this.raw_dry_g * 100, 1)`% |
| **Roasted** | **`= round((this.raw_dry_g - this.after_roasting_g) / this.raw_dry_g / 0.1395 * 100)`%** of the full loss |
| Verdict | `= choice((this.raw_dry_g - this.after_roasting_g) / this.raw_dry_g > 0.125, "Looks done. Now do the lime test", "Roast it longer")` |
| Raw kaolin to buy for what you need | `= round(this.needed_metakaolin_g / 0.8605)` g |

Full loss is 13.95% for pure kaolin. Real clays hold some sand, so they lose a little less. This shows the water has gone. It **can't show overheating**, so do the lime test in [[Kaolin and metakaolin]].
