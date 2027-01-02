---
type: guide
updated: 2026-12-31
cssclasses:
  - calc
tags:
  - project
---
Start a project, add mixes and other costs, and get its price, shopping list and steps. Prices come from the [[Master sheet]], so a change there changes every project.

**Visual workflow:** [[Project canvas template.canvas|Project canvas template]] (duplicate for a new project) · [[Test project.canvas|Worked example]]

```datacorejsx
const { Projects } = await dc.require("Scripts/project.jsx");
return Projects;
```

![[Projects.base]]

The **Save to project** button in the [[Plaster batch calculator]], [[GFRC batch calculator]] and [[Silicone calculator]] sends amounts here.

**Project cost** counts what you use up, with tax and shipping. **To buy it all new** counts whole packages. Steps are built from the mix type, so follow the product label where they differ.
