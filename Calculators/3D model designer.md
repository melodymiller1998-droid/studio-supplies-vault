---
type: calculator
solves: Simple parametric models and OpenSCAD source
model_name: sample-model
preset: Mold box blank
unit: mm
length: 100
width: 80
height: 40
wall: 3
bottom: 3
diameter: 60
top_diameter: 30
density_g_cm3: 0
price_per_kg: 0
purpose: Mold box
material: ""
parting_line: ""
undercuts: ""
printer_limit_mm: ""
project_path: ""
updated: 2027-01-02
cssclasses:
  - calc
tags:
  - calculator
---
Simple parametric models and editable OpenSCAD source — this creates source, not an STL.

```datacorejsx
const { Model3D } = await dc.require("Scripts/tools.jsx");
return Model3D;
```

**Read:** [[3D model tools]] · [[3D models in projects]] · [[Mold block designer]] · [[3D printing for sculpture]]
