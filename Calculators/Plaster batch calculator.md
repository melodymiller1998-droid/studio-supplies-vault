---
type: calculator
solves: Plaster and water for a mold
length_in: 8
width_in: 6
depth_in: 1
water_per_100: 34.5
extra_percent: 10
pigment_percent: 1
citric_percent: 0
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above. The answers update by themselves.

| Result | Amount |
|---|---|
| Mold volume | `= round(this.length_in * this.width_in * this.depth_in * 16.387)` mL |
| **Plaster** | **`= round(this.length_in * this.width_in * this.depth_in * 16.387 * (1 + this.extra_percent/100) / (1/2.76 + this.water_per_100/100))` g** |
| **Water** | **`= round(this.length_in * this.width_in * this.depth_in * 16.387 * (1 + this.extra_percent/100) / (1/2.76 + this.water_per_100/100) * this.water_per_100/100)` g** |
| Pigment | `= round(this.length_in * this.width_in * this.depth_in * 16.387 * (1 + this.extra_percent/100) / (1/2.76 + this.water_per_100/100) * this.pigment_percent/100, 1)` g |
| Citric acid | `= round(this.length_in * this.width_in * this.depth_in * 16.387 * (1 + this.extra_percent/100) / (1/2.76 + this.water_per_100/100) * this.citric_percent/100, 2)` g |

**Water per 100:** Denscal WH 34.5 · Denscal ST 30 · K-13 37 · K-59 69
**Odd shape?** Fill it with rice, measure the rice in mL, and enter length = mL ÷ 16.4, width 1, depth 1.
**Citric acid:** start at 0.05. **More:** [[Mixing math]] · [[Gypsum]]
