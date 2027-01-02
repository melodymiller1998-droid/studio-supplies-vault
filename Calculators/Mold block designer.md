---
type: calculator
solves: Mold block size, mix volume and cavity division
unit: in
mode: Box (fill %)
l: 4
w: 3
h: 3
fill: 45
wall: 0.5
divisions: 1
waste_percent: 12
updated: 2027-01-01
cssclasses:
  - calc
tags:
  - calculator
---
Outer block size, rubber or plaster volume, and how many pieces fit in a row.

```datacorejsx
const { MoldBlock } = await dc.require("Scripts/tools.jsx");
return MoldBlock;
```

**Read:** [[Silicone calculator]] · [[Molds and releases]] · [[Silicone]]
