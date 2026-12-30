---
type: calculator
solves: Grams of plasticizer and the new water
binder_g: 1000
dose_percent: 0.25
normal_water_percent: 34.5
water_cut_percent: 10
price_per_lb: 23.12
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above.

| Weigh out | Amount |
|---|---|
| **Plasticizer** | **`= round(this.binder_g * this.dose_percent/100, 2)` g** |
| **Water** | **`= round(this.binder_g * this.normal_water_percent/100 * (1 - this.water_cut_percent/100))` g** instead of `= round(this.binder_g * this.normal_water_percent/100)` g |
| Cost of this dose | $`= round(this.binder_g * this.dose_percent/100 / 454 * this.price_per_lb, 2)` |

**Start at:** Melment 0.25%. PCE powder 0.1%. Go up by small steps and stay under the maker's limit. **More:** [[Plasticizers]]
