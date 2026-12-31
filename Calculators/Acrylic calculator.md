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
Acrylic is part water. This counts it for you.

```datacorejsx
const { Acrylic } = await dc.require("Scripts/mixes.jsx");
return Acrylic;
```

**Read:** [[Acrylic solids]] · [[Polymers and resins]] · [[How acrylics form films]]
