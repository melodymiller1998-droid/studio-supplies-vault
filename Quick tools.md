---
type: guide
updated: 2026-12-31
cssclasses:
  - calc
tags:
  - studio
---
Works on the note you have open, or the last one you opened.

**Routes:** [[Projects.base#Projects|My projects]] · [[Ideas.base|Ideas inbox]] (vault `type: suggestion` notes from **Meta+Shift+N**; see [[About suggestions]]). All calculator entries live in `CALC` inside `Scripts/quick.jsx`.
The panel's **All suggestions** button lists desktop quiet suggestions from `hermes-desk suggest`, a separate store from vault ideas.

```datacorejsx
const { Quick } = await dc.require("Scripts/quick.jsx");
return Quick;
```
