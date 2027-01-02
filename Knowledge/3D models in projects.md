---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
---
**Short version:** the "Embed 3D" plugin (v1.2.2, `.obsidian/plugins/3d_embeds`) shows model files in a note from a `3D` fenced block. Keep the editable OpenSCAD source beside the exported mesh, check that the mesh is watertight and in millimetres, and link both from the project page. See the working demo in [[Test project]].

**Related:** [[3D model tools]] · [[Mold block designer]] · [[3D printing for sculpture]] · [[Molds and releases]]

## Supported formats

Verified against `main.js` in `.obsidian/plugins/3d_embeds` (plugin v1.2.2): the loader list is `stl`, `glb`, `obj`, `fbx`, `3mf`, and the loader `switch` handles exactly those five (`.obj` can use an optional `.mtl` sidecar). The manifest also lists `.gltf`, but `.gltf` is **not** handled by the loader switch — convert `.gltf` to `.glb` before embedding. An `.scad` file is editable source, not an embeddable mesh — export it first.

| Format | Loader support |
|---|---|
| `.stl`, `.obj` (+ `.mtl`), `.glb`, `.fbx`, `.3mf` | Supported by the loader switch |
| `.gltf` | Manifest lists it, loader does **not** handle it; convert to `.glb` |
| `.scad` | Editable source only; export a mesh first | Put meshes under `Assets/Models/` with simple, unique filenames; the embed resolves the `name` field as an Obsidian link path, so a vault-relative path such as `Assets/Models/relief-tile-demo.stl` is unambiguous.

## Embed syntax

Start a fenced block labelled `3D` and put the JSON object's *contents* inside it — no outer braces, and a comma at the end of every line except the last. Required fields: `camera.LookatXYZ`, `camera.camPosXYZ`, and for each entry in `models`: `name`, `scale`, `position`, `rotation`. Optional blocks: `scene`, `lights`, `stl` (hex colour without `#`, wireframe flag), `renderBlock` (width percentage, height in pixels, alignment), and `gridSettings` / `cell1`… for `3D-grid`.

```text
"models": [
  { "name": "Assets/Models/relief-tile-demo.stl", "scale": 1, "position": [0, 0, 0], "rotation": [0, 0, 0] }
],
"camera": { "camPosXYZ": [0, 60, 90], "LookatXYZ": [0, 0, 5] },
"scene": { "showGuiOverlay": false, "autoRotation": [0, 0.001, 0], "backgroundColor": "transparent", "showGroundShadows": false, "orbitControlDamping": true, "showAxisHelper": false, "length": 5, "showGridHelper": false, "gridSize": 10 },
"stl": { "stlColorHexString": "606060", "stlWireframe": false },
"renderBlock": { "widthPercentage": 100, "height": 300, "alignment": "center" }
```

`position` and `camera` values are in scene units (mm at `scale`: 1). `rotation` is `[x, y, z]` in **degrees** (three.js default XYZ Euler order, converted to radians by the plugin), not millimetres. `scale` is a dimensionless **viewer** multiplier: keep `scale`: 1 for 1:1 work and frame a large mesh with the camera first; if you do lower `scale` to display it, that never changes the exported mesh or its fabrication dimensions. The plugin's own command "Insert 3D embed" builds the same block from selected model file references in the note.

## Generate and export from OpenSCAD

Keep one `.scad` source per asset with the dimensions as named variables at the top, plus comments for the parting line, undercuts and intended fabrication. Export a mesh from the CLI:

```text
openscad -o Assets/Models/relief-tile-demo.stl Assets/Models/relief-tile-demo.scad
```

On this machine `openscad` was not on PATH on 2027-01-01 (it is available in `cachyos-extra-v3` / `extra` as version 2021.01, not installed here). The demo `[[relief-tile-demo.stl]]` was generated from the same box union as `[[relief-tile-demo.scad]]` with a small Python script instead; when OpenSCAD is installed, re-export and re-run the checks below before replacing it. Other CAD tools can export `.obj` or `.glb` directly, which the plugin also reads.

## Checks before use

- **Watertight / closed:** every mesh edge belongs to exactly two triangles with opposite winding, normals point outward, no degenerate triangles, Euler characteristic `V - E + F = 2` for a simple solid, and signed volume is positive. Non-manifold or open meshes fail slicers and mold-making.
- **Units:** STL carries no unit tag. Use millimetres everywhere, keep `scale`: 1 for 1:1 prints, and state the unit in the `.scad` header. If a tool exports in metres or inches, rescale before embedding. Viewer `scale` or `rotation` does not resize or reorient the file on disk.
- **Dimensions and volume:** compare the bounding box and volume against the source calculation (the demo is 60 × 60 × 10 mm, 25.924 cm³) to catch a stray factor of 10 or a missing union member.
- **Fabrication fit:** check wall thickness, minimum feature size and printer tolerances against the chosen process; for a mold master, confirm the parting line and draft so the piece releases without tearing the silicone. See [[3D printing for sculpture]] and [[Molds and releases]].

## Project brief template

3D generation is per-project work, not a vault-wide feature. Before starting a model, get these from the user — the list below is a **template to fill in**, not a brief that has been supplied:

| Item | What to ask |
|---|---|
| Dimensions | Overall X × Y × Z in mm, plus any critical fit or tolerance |
| Parting line | Where the mold or print splits, and which face sits flat |
| Undercuts | Overhangs, locked-in shapes, or none; draft angle if any |
| Intended fabrication | Printed master (printer, material, layer height), silicone block/brush-on mold, plaster or cement cast, CNC/foam, or direct 3D print |
| Detail and finish | Minimum feature size, surface texture, tolerances for post-sanding |

Add the checked mesh, its `.scad` source and the `3D` embed to the project page ([[Project costs]] lists project pages), then record the measured dimensions and volume in the same section so the numbers can be verified later. For the dimension-to-source calculator and managed export flow, see [[3D model designer]] and [[3D model tools]].
