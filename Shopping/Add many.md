---
type: guide
updated: 2026-12-31
cssclasses:
  - calc
tags:
  - shopping
---
Add a whole range or category at once. Everything lands on the [[Master sheet]]. To say what you own, use [[My shelf]].

```datacorejsx
const { Bulk } = await dc.require("Scripts/bulk.jsx");
return Bulk;
```

Things without a price are fine. They show **Add** on the master sheet until you fill one in.
