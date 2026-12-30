---
type: calculator
solves: Is it dry enough to seal?
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
new_date: 2026-12-30
new_weight: ""
weights:
  - 2026-12-28=1500
  - 2026-12-29=1300
  - 2026-12-30=1299.5
---
Weigh it each day. This tells you when it's safe to seal.

```datacorejsx
const { Drying } = await dc.require("Scripts/tools.jsx");
return Drying;
```

**Read:** [[Finishes]] · [[Water and strength]]
