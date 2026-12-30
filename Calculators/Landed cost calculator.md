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
> [!calc] Change the numbers in **Properties** above.

| | Total | Per lb |
|---|---|---|
| Online | $`= round(this.online_price * (1 + this.tax_percent/100) + this.online_shipping, 2)` | $`= round((this.online_price * (1 + this.tax_percent/100) + this.online_shipping) / this.pounds, 2)` |
| Local | $`= round(this.local_price * (1 + this.tax_percent/100) + this.round_trip_miles * this.cost_per_mile, 2)` | $`= round((this.local_price * (1 + this.tax_percent/100) + this.round_trip_miles * this.cost_per_mile) / this.pounds, 2)` |

**Cheaper:** `= choice(this.online_price * (1 + this.tax_percent/100) + this.online_shipping < this.local_price * (1 + this.tax_percent/100) + this.round_trip_miles * this.cost_per_mile, "Online", "Local")`

**Don't know the shipping?** See the guesses in [[Prices and shipping]].
