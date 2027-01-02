---
type: project
stage: Idea
started: 2026-12-31
demo: true
mixes:
  - title: GFRC face coat
    family: gfrc
    copies: 2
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

**Canvas:** [[Test project.canvas|Test project canvas]] — mixes, costs, 3D model and build flow on one board.

> [!info] Demo fixture
> This note is a **demo** for the 3D viewer and project-cost workflows (`demo: true`), not a real sculpture or a tested production plan. Its duplicate face coat is now one 2-layer mix (`copies: 2`), and Mold Max 30 still has no used-price figure.

## 3D model

Demo asset: a flat-backed stepped relief tile blank for a mold or cast master. Editable source: [[relief-tile-demo.scad]]; exported mesh: [[relief-tile-demo.stl]]. Units mm; 60 x 60 x 10 mm, 25.924 cm^3, watertight (404 triangles, 204 vertices, 606 edges, Euler V-E+F = 2). Parting line at z = 0 (flat back), no undercuts, intended for a PLA master boxed in platinum silicone. See [[3D models in projects]] for the embed syntax and checks.

```3D
"models": [
  { "name": "Assets/Models/relief-tile-demo.stl", "scale": 1, "position": [0, 0, 0], "rotation": [0, 0, 0] }
],
"camera": { "camPosXYZ": [0, 60, 90], "LookatXYZ": [0, 0, 5] },
"scene": { "showGuiOverlay": false, "autoRotation": [0, 0.001, 0], "backgroundColor": "transparent", "showGroundShadows": false, "orbitControlDamping": true, "showAxisHelper": false, "length": 5, "showGridHelper": false, "gridSize": 10 },
"stl": { "stlColorHexString": "606060", "stlWireframe": false },
"renderBlock": { "widthPercentage": 100, "height": 300, "alignment": "center" }
```

## Notes
