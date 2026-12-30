---
type: calculator
solves: Did the kaolin roast fully?
raw_dry_g: 1000
after_roasting_g: 865
needed_metakaolin_g: 500
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
Plan a kiln load, then check it by weight.

```datacorejsx
const { Roast } = await dc.require("Scripts/mixes.jsx");
return Roast;
```

**Read:** [[Kaolin and metakaolin]] · [[Pozzolans and metakaolin]]
