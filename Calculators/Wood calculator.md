---
type: calculator
solves: Board feet, waste, packs and landed wood cost
dataset: Woodworkers Source (premium hardwood)
item: 4/4 Basswood pack, 2 boards, 4×36 in
thickness_in: 2
width_in: 4
length_ft: 8
qty: 6
waste_percent: 15
packing: Whole boards / packs (up)
price_override: 0
tax_percent: 8.81
include_tax: true
updated: 2027-01-01
cssclasses:
  - calc
tags:
  - calculator
shipping_override: ""
---
Board feet, volume conversions, waste, pack rounding and landed cost for Home Depot framing stock and Woodworkers Source hardwood.

```datacorejsx
const { WoodCost } = await dc.require("Scripts/tools.jsx");
return WoodCost;
```

**Read:** [[Wood]] · [[Wood list]] · [[Prices and shipping]] · [[Landed cost calculator]]
