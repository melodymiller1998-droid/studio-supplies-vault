---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
---
# 3D model tools
**Short version:** Use [[Mold block designer]] for mold dimensions and [[3D models in projects]] to display a checked mesh today. The dimension-to-OpenSCAD calculator and checked export pipeline described below are planned, not installed. An STL is ready only after a real export and mesh checks have run.

**Related:** [[3D models in projects]] · [[Test project]] · [[3D printing for sculpture]] · [[Molds and releases]]

## What is available today
The current calculators solve studio arithmetic without generating a model:

- [[Mold block designer]] sizes a block, divides cavities, and estimates mix volume and weight.
- [[Block vs brush-on calculator]] compares poured and brushed rubber.
- [[Linear shrinkage calculator]] converts a finished size to the size to make.

The Embed 3D plugin, version 1.2.2, displays a mesh inside a project note. The working [[Test project]] shows the required `3D` block and links both `relief-tile-demo.scad` and `relief-tile-demo.stl`. OpenSCAD source is editable text; it is not a mesh and cannot appear in that viewer.

To import a model now, copy a supported mesh into `Assets/Models/`, follow the embed syntax and format notes in [[3D models in projects]], and add a `## 3D model` section to the project. Link the mesh and its editable source when source exists. Record the real dimensions, unit, and volume. Say “watertight” only after checking the mesh. STL files do not carry a unit tag, so use millimetres and keep the embed scale at 1 for a 1:1 model.

## Design from dimensions — planned
The planned **3D model designer** calculator will turn a small set of dimensions into a simple parametric model. Its first presets will be a mold box blank, a rectangular plaque or tile, a cylinder, and a tapered base suitable for a display or bust base. These are primitives, not sculpting tools.

Enter dimensions in millimetres or inches. The calculator will use millimetres internally and in the generated source. It will show overall size and material volume; the mold box will also show cavity capacity. Enter a material density to estimate weight, or a price per kilogram to estimate material cost. Those figures will use only the values entered, not an assumed material specification or a live quote.

The calculator will generate OpenSCAD source with named dimensions at the top. Copy it, download it, or save it as a new `.scad` file under `Assets/Models/`. Existing files will not be overwritten silently. The source will remain editable in OpenSCAD or a text editor.

The planned flow is:

1. Choose a preset and enter the dimensions.
2. Resolve any size or wall-thickness errors.
3. Review the calculated volume and optional weight and cost.
4. Save or copy the `.scad` source and the export request.
5. Export and check the mesh before adding it to a project.

## Export and add to a project — planned
Obsidian will not run OpenSCAD or a shell command directly. The export request will go to the local agent or OpenCode worker, which will run the repository's model-export helper. This keeps CAD execution outside the note and makes the result reproducible.

The helper will run OpenSCAD when it is available, create an STL and three inspection renders, and check that the mesh is closed, consistently oriented, non-degenerate, positive-volume, and consistent with the source dimensions. If OpenSCAD is missing, it will stop without creating a substitute mesh or changing the project. OpenSCAD was not installed on this machine when this guide was checked on 2027-01-02.

After a successful export, the helper will write the `.scad`, `.stl`, and renders under `Assets/Models/`. When given a project, it will add or update a managed `## 3D model` section with the model viewer, source and mesh links, three views, measured size and volume, and the watertight result. It will preserve the rest of the project and record an undo snapshot before writing.

For a mold, carry the dimensions into [[Mold block designer]] separately. A printable box or master does not by itself prove that the mold will release or that the wall is suitable.

## Request a custom model
Use a request when a preset is too simple. Supply this brief before the agent models anything:

- Purpose: pattern, mold box, jig, display base, or another use.
- Overall dimensions and unit, plus critical fits and tolerances.
- Front, side, and top photos with a ruler in frame when photos are needed.
- Casting material, mold material, and mold wall thickness.
- Undercuts, draft, and the intended parting line.
- Required output: STL plus editable source.
- Printer or build limit, if printing.
- The destination project and a simple unique asset name.

The agent should ask about missing or conflicting information before modeling. Afterwards, expect three renders, measured size and volume, the source and mesh paths, and a watertight report. Do not approve a model from a screenshot alone.

## Limits and later work
The planned calculator will make simple solids only. It will not infer a parting line, remove undercuts, choose draft, engineer an armature, or guarantee printability. A closed mesh can still have thin walls, bad tolerances, trapped air, or an unsuitable orientation. Weight and cost will be estimates from entered values.

Next after the basic calculator are checked STL import, a smoother request-to-worker handoff, and limited Excalidraw extrusion from closed, scaled shapes. Later work may include crude models from sketches or photos, 3D-scan cleanup and import, and a deeper link to OpenCode or an evaluated agentic-3D-modeling tool. Those workflows still need real scale, dimensions, fabrication intent, and inspection. A photograph without a scale cannot establish dimensions, and a scan is not automatically watertight or mold-ready.
