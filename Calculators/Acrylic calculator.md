---
type: calculator
solves: Acrylic and water for tough plaster
plaster_g: 1000
solids_wanted_percent: 6
acrylic_liquid_strength: 45
total_water_percent: 32
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above.

| Weigh out | Grams |
|---|---|
| Plaster | `= this.plaster_g` |
| **Acrylic liquid** | **`= round(this.plaster_g * this.solids_wanted_percent / this.acrylic_liquid_strength)`** |
| **Water to add** | **`= round(this.plaster_g * this.total_water_percent/100 - this.plaster_g * this.solids_wanted_percent / this.acrylic_liquid_strength * (1 - this.acrylic_liquid_strength/100))`** |

- **Strength:** the percent of your liquid that is plastic. Measure it: [[Mixing math]].
- **Start at 5-6% solids.** 12.5% copies the high dose in [[DIY Jesmonite, indoor]].
- **Negative water** means the acrylic is too dilute for that dose.

**Why it works:** [[How acrylics form films]]
