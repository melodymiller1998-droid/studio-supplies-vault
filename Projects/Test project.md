---
type: project
stage: Idea
started: 2026-12-31
mixes:
  - title: GFRC face coat
    family: gfrc
    copies: 1
    items:
      - n: White Portland
        g: 731.49
      - n: Metakaolin
        g: 182.87
      - n: Fine sand
        g: 914.36
      - n: Acrylic liquid
        g: 122.52
      - n: Water
        g: 224.93
      - n: Plasticizer
        g: 5.49
      - n: Titanium dioxide
        g: 18.34
  - title: Mold Max 30
    family: silicone
    copies: 1
    items:
      - n: Mold Max 30
        g: 1865.66
  - title: GFRC face coat
    family: gfrc
    copies: 1
    items:
      - n: White Portland
        g: 731.49
      - n: Metakaolin
        g: 182.87
      - n: Fine sand
        g: 914.36
      - n: Acrylic liquid
        g: 122.52
      - n: Water
        g: 224.93
      - n: Plasticizer
        g: 5.49
      - n: Titanium dioxide
        g: 18.34
costs:
  - what: Pencil Grinder
    amount: 1
    each: 30
  - what: Polishing kit
    amount: 1
    each: 25.32
    from: "[[Polishing kit (Enkay)]]"
  - what: Galvanized wire, 16 gauge, 200 ft
    amount: 2
    each: 10.74
    from: "[[Galvanized wire, 16 gauge, 200 ft (Home Depot)]]"
  - what: Diamond points, 50 pieces
    amount: 1
    each: 21.75
    from: "[[Diamond points, 50 pieces (Harbor Freight)]]"
  - what: Wet-dry paper 80-3000 grit, 30 sheets
    amount: 1
    each: 21.53
    from: "[[Wet-dry paper 80-3000 grit, 30 sheets (eBay)]]"
cssclasses:
  - calc
tags:
  - project
reading:
  - "[[Cement and GFRC]]"
  - "[[How cement hardens]]"
  - "[[How silicone cures]]"
---
```datacorejsx
const { Project } = await dc.require("Scripts/project.jsx");
return Project;
```

## Notes
