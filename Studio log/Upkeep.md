---
type: guide
updated: 2026-12-31
cssclasses:
  - calc
tags:
  - studio
---
Keeps prices and pages current. Costs you typed on the [[Master sheet]] are never changed.

```datacorejsx
const { Upkeep } = await dc.require("Scripts/upkeep.jsx");
return Upkeep;
```

**How it stays safe:** a page that fails changes nothing. A change over 25%, or a page showing another product, waits for you above. Shipping changes only when the store publishes one exact US rate.

**Can't be automatic:** Home Depot, Lowe's and other stores that block scripts or price by store. Check those yourself.

Last check: [[Vault health]]
