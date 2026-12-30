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
Dose, new water, and a test ladder.

```datacorejsx
const { Plasticizer } = await dc.require("Scripts/mixes.jsx");
return Plasticizer;
```

**Read:** [[Plasticizers]] · [[How plasticizers work]]
