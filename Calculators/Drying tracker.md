---
type: calculator
solves: Is it dry enough to seal?
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
Weigh it each day. This tells you when it's safe to seal.

```datacorejsx
const { Drying } = await dc.require("Scripts/tools.jsx");
return Drying;
```

**Read:** [[Finishes]] · [[Water and strength]]
