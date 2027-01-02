---
type: calculator
solves: Poured block versus brushed-on layers
unit: in
l: 8
w: 6
h: 6
fill: 45
wall: 0.5
layers: 4
coat_thickness: 0.1
waste_percent: 12
cost_per_lb: 0
updated: 2027-01-01
cssclasses:
  - calc
tags:
  - calculator
---
Compare block and brushed-on volume, weight, and cost at your own price per pound.

```datacorejsx
const { BlockVsBrush } = await dc.require("Scripts/tools.jsx");
return BlockVsBrush;
```

**Read:** [[Silicone calculator]] · [[Silicone]] · [[Molds and releases]]
