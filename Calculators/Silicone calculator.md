---
type: calculator
solves: Pounds of rubber and cost
box_length_in: 6
box_width_in: 5
box_height_in: 4
object_volume_cu_in: 40
brush_area_sq_in: 200
brush_thickness_in: 0.3
cu_in_per_lb: 24
price_per_lb: 14.25
updated: 2026-12-30
cssclasses:
  - calc
tags:
  - calculator
---
> [!calc] Change the numbers in **Properties** above. Includes 15% extra.

| | Pounds | Cost |
|---|---|---|
| **Poured block** | `= round((this.box_length_in * this.box_width_in * this.box_height_in - this.object_volume_cu_in) / this.cu_in_per_lb * 1.15, 1)` | $`= round((this.box_length_in * this.box_width_in * this.box_height_in - this.object_volume_cu_in) / this.cu_in_per_lb * 1.15 * this.price_per_lb, 2)` |
| **Brushed skin** | `= round(this.brush_area_sq_in * this.brush_thickness_in / this.cu_in_per_lb * 1.15, 1)` | $`= round(this.brush_area_sq_in * this.brush_thickness_in / this.cu_in_per_lb * 1.15 * this.price_per_lb, 2)` |

**Cubic inches per lb:** Mold Star 30 24.7 · Rebound 25 23.5 · Dragon Skin 20 25.6 · OOMOO 30 20.6
**Object volume:** sink it in a full bucket and measure what spills. 1 cup = 14.4 cubic inches.
**More:** [[Silicone]] · [[Molds and releases]]
