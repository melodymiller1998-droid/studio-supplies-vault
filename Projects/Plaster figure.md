---
type: project
stage: Idea
started: 2026-12-31
mixes:
  - title: Toughened plaster
    family: plaster
    copies: 1
    items:
      - n: Water
        g: 339.17
      - n: Acrylic liquid
        g: 105.99
      - n: Denscal WH
        g: 1059.9
      - n: Spanish red
        g: 10.6
      - n: Titanium dioxide
        g: 10.6
  - title: Mold Star 30
    family: silicone
    copies: 1
    items:
      - n: Mold Star 30
        g: 969.06
costs:
  - what: Wet-dry paper 80-3000 grit, 30 sheets
    amount: 1
    each: 21.53
    from: "[[Wet-dry paper 80-3000 grit, 30 sheets (eBay)]]"
cssclasses:
  - calc
tags:
  - project
reading:
  - "[[Toughened plaster]]"
  - "[[Silicone]]"
  - "[[Clay and wax]]"
  - "[[Water and strength]]"
  - "[[Drying tracker]]"
  - "[[Grinders and abrasives]]"
---
```datacorejsx
const { Project } = await dc.require("Scripts/project.jsx");
return Project;
```

## Notes
