// Relief tile demo — editable source for the 3D embed in [[Test project]]
// Units: millimetres (OpenSCAD units are mm; STL has no unit tag, treat as mm).
// Purpose: flat-backed stepped relief tile to trial a silicone mold and plaster cast.
// Parting line: z = 0 (flat back). No undercuts: all sidewalls are vertical.
// Intended fabrication: print a master in PLA (0.2 mm layers), seal and box in
// platinum silicone; or use as a two-part mold blank with the split at the back.
// Expected result: 60 x 60 x 10 mm, 25924 mm^3 (25.924 cm^3), watertight.

size = 60;          // overall X and Y (mm)
base_h = 6;         // flat back to shoulder (mm)
border_w = 3;       // raised frame width (mm)
border_h = 2;       // frame height above base (mm), z 6..8
panel = 30;         // central square panel side (mm)
panel_h = 3;        // panel height above base (mm), z 6..9
cap = 16;           // central cap square side (mm)
cap_h = 1;          // cap height above panel (mm), z 9..10

$fn = 24;

union() {
    // Flat base slab, z 0..6
    cube([size, size, base_h]);

    // Raised border frame, z 6..8
    translate([0, 0, base_h])
        cube([size, border_w, border_h]);
    translate([0, size - border_w, base_h])
        cube([size, border_w, border_h]);
    translate([0, border_w, base_h])
        cube([border_w, size - 2 * border_w, border_h]);
    translate([size - border_w, border_w, base_h])
        cube([border_w, size - 2 * border_w, border_h]);

    // Stepped central panel, z 6..9
    translate([(size - panel) / 2, (size - panel) / 2, base_h])
        cube([panel, panel, panel_h]);

    // Central cap, z 9..10
    translate([(size - cap) / 2, (size - cap) / 2, base_h + panel_h])
        cube([cap, cap, cap_h]);
}
