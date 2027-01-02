---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
---
# 3D model tools
**Short version:** Use [[3D model designer]] to turn dimensions into editable OpenSCAD source, then run the repository exporter to create a checked STL, three renders, and a managed project section. The calculator saves source only; an STL exists only after a real export with OpenSCAD installed.

**Related:** [[3D model designer]] · [[3D models in projects]] · [[Test project]] · [[3D printing for sculpture]] · [[Molds and releases]]

## What is available today
[[Mold block designer]] sizes a block, divides cavities, and estimates mix volume and weight. [[Block vs brush-on calculator]] compares poured and brushed rubber. [[Linear shrinkage calculator]] converts a finished size to the size to make. [[3D model designer]] is installed: it creates parametric OpenSCAD source and an export request, not a mesh.

The Embed 3D plugin, version 1.2.2, displays a mesh inside a project note. The working [[Test project]] shows the required `3D` block and links both `relief-tile-demo.scad` and `relief-tile-demo.stl`. OpenSCAD source is editable text; it is not a mesh and cannot appear in that viewer.

For a manually supplied mesh, copy a supported file into `Assets/Models/`, follow [[3D models in projects]] for embed syntax and checks, and link the mesh and its source when source exists. Record the real dimensions and unit. Say “watertight” only after checking the mesh. STL files do not carry a unit tag, so use millimetres and keep `scale`: 1 for a 1:1 model.

## Design from dimensions
Open [[3D model designer]] from Quick tools ("3D model") or the Calculators folder. It saves 18 fields in the note frontmatter: model name, preset, unit, length, width, height, wall, bottom, diameter, top_diameter, density_g_cm3, price_per_kg, purpose, material, parting_line, undercuts, printer_limit_mm, and project_path.

Four presets make simple solids: **Mold box blank** (length, width, height, side wall, bottom; open top with a 0.1 mm Boolean epsilon), **Plaque / tile** (length, width, thickness), **Cylinder** (diameter, height), and **Tapered base** (bottom diameter, top diameter, height). Changing preset keeps your dimensions. Switching `mm` / `in` converts all visible dimension fields; millimetres are canonical in the calculations and the generated `.scad`. The first line of the source is one `STUDIO_MODEL` JSON comment carrying the expected bounds and volumes.

The page shows a schematic preview (not the exported mesh), bounding size, material volume, and mold cavity capacity where relevant. Enter your own density to show a weight estimate; enter density and price per kilogram to show a material estimate. Both are withheld when unset, and no material constant or catalog price is assumed. A parseable `XxYxZ` printer limit reports fit or over-limit in the stated orientation; no auto-rotation occurs.

Use **Copy .scad**, **Download .scad**, or **Save new .scad** to get editable source at `Assets/Models/NAME.scad`, where NAME is the normalized slug. Save new refuses an existing slug with `Name exists; change the model name` and never overwrites. **Copy export request** copies a Markdown brief for a worker and states whether the source was actually saved. Invalid geometry shows stop notes and withholds all four actions.

## Export and add to a project
Obsidian cannot run OpenSCAD or invoke a shell. Hand the copied request to Hermes or OpenCode, or run the exporter from `/home/jackson/Projects/claude-price-source`:

```text
python3 tools/model_export.py \
  --vault "/home/jackson/Documents/Art/Studio Supplies" \
  --scad "Assets/Models/sample-model.scad" \
  --slug sample-model \
  --project "Projects/MY-PROJECT.md" \
  [--openscad /path/to/openscad] \
  [--build-limit XxYxZ] [--replace] [--keep-build]
```

`--vault` defaults to the Studio Supplies vault; `--scad` accepts an absolute path or a path relative to the vault; `--slug` must be the normalized lowercase name; `--project` is optional and must be a vault-relative `Projects/*.md` path. `--openscad` overrides the `OPENSCAD` environment variable and PATH lookup. `--build-limit` checks measured bounds in the stated orientation; `--keep-build` retains the scratch staging directory.

The exporter validates the one schema-1 metadata line, stages outside the vault, runs OpenSCAD to produce a binary or ASCII STL, parses and checks the mesh (degenerate triangles, open or nonmanifold edges, winding, single component, Euler V-E+F, positive signed volume, bounds within `max(0.02 mm, 0.00001 × largest dimension)`, and analytic versus measured volume), then renders isometric, front, and top PNGs at 1200 × 900. It commits `Assets/Models/NAME.scad`, `NAME.stl`, and three `NAME-{isometric,front,top}.png` files. With `--project`, it inserts one managed `## 3D model` section before `## Notes`, carrying source and mesh links, measured size and volume, analytic volume, watertight result, three renders, and a `3D` embed whose camera is derived from measured bounds. It refuses an unmanaged `## 3D model` section or mismatched markers and leaves all other project text unchanged. One `vault_change.py` snapshot covers every output, post-write hashes are checked, and a partial failure attempts undo. Success prints one JSON object with paths, metrics, and `change_id`.

Existing destinations or a matching managed project block are refused unless `--replace` is given; a repeat export of the same slug requires it. Never replace the `relief-tile-demo` assets.

**Status:** calculator math (19 tests), JSX smoke tests, and exporter/project/undo unit tests (36 tests, 1 skipped) pass offline with a controlled fake OpenSCAD. OpenSCAD is not installed on this machine, so T6 end-to-end acceptance is blocked: real STL export, real renders, watertight checking on a generated mesh, and Obsidian interaction are implemented but NOT manually verified.

## Request a custom model
Use a request when a preset is too simple. Supply this brief before the agent models anything:

- Purpose: pattern, mold box, jig, display base, or another use.
- Overall dimensions and unit, plus critical fits and tolerances.
- Front, side, and top photos with a ruler in frame when photos are needed.
- Casting material, mold material, and mold wall thickness.
- Undercuts, draft, and the intended parting line.
- Required output: STL plus editable source.
- Printer or build limit, if printing.
- Destination project and a simple unique asset name.

Ask about missing or conflicting information before modeling; never infer absolute scale from pixels alone. Afterwards, expect three renders, measured mesh size and volume, the source and mesh paths, and a watertight report. Do not approve a model from a screenshot alone.

## Limits and later work
The calculator makes simple solids only. It does not infer a parting line, remove undercuts, choose draft, engineer an armature, or guarantee printability. A closed mesh can still have thin walls, bad tolerances, trapped air, or an unsuitable orientation. Weight and material estimates come only from entered values. For mold sizing, carry the dimensions into [[Mold block designer]] separately; a printable box or master does not prove the mold will release.

Next after T6 are checked STL import, a smoother request-to-worker handoff, and limited Excalidraw extrusion from closed, scaled shapes. Later work may include crude models from sketches or photos, scan cleanup, and a deeper OpenCode link; those workflows still need real scale, dimensions, fabrication intent, and inspection.
