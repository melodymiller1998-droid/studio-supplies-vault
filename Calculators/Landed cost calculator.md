---
type: calculator
solves: Is the online price really cheaper?
online_price: 35
online_shipping: 30
local_price: 60
round_trip_miles: 12
pounds: 25
tax_percent: 8.81
cost_per_mile: 0.3
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
Up to four offers, with tax, shipping, driving and leftovers.

```datacorejsx
const { Landed } = await dc.require("Scripts/tools.jsx");
return Landed;
```

**Read:** [[Prices and shipping]] · [[Prices.base]]
