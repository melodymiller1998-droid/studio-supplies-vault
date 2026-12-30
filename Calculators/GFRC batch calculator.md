---
type: calculator
solves: Every ingredient for a cement shell
area_sq_ft: 4
thickness_in: 0.5
metakaolin_percent: 15
water_ratio: 0.32
acrylic_solids_percent: 6
acrylic_liquid_strength: 45
fiber_percent: 3
extra_percent: 10
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above.

Sand equals binder. Assumes the mix weighs about 2.0 kg per liter. **Test first**, as in [[Outdoor GFRC]].

| Ingredient | Grams |
|---|---|
| Wet mix needed | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100))` |
| White Portland | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) / (2 + this.water_ratio + this.acrylic_solids_percent/100) * (1 - this.metakaolin_percent/100))` |
| Metakaolin | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) / (2 + this.water_ratio + this.acrylic_solids_percent/100) * this.metakaolin_percent/100)` |
| Sand | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) / (2 + this.water_ratio + this.acrylic_solids_percent/100))` |
| Acrylic liquid | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) / (2 + this.water_ratio + this.acrylic_solids_percent/100) * this.acrylic_solids_percent / this.acrylic_liquid_strength)` |
| Water to add | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) / (2 + this.water_ratio + this.acrylic_solids_percent/100) * (this.water_ratio - this.acrylic_solids_percent / this.acrylic_liquid_strength * (1 - this.acrylic_liquid_strength/100)))` |
| AR glass fiber (backing only) | `= round(this.area_sq_ft * this.thickness_in * 4719 * (1 + this.extra_percent/100) * this.fiber_percent / (100 - this.fiber_percent))` |

If "water to add" goes below zero, your acrylic is too weak for that dose. **More:** [[Cement and GFRC]] · [[Kaolin and metakaolin]]
