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
shape: Dome
---
Weights for any mold, wall or skin. Your settings are remembered.

```datacorejsx
const { Plaster } = await dc.require("Scripts/mixes.jsx");
return Plaster;
```

**Read:** [[Gypsum]] · [[Mixing math]] · [[Water and strength]]
