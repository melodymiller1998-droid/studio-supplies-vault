---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
  - metalworking
---
**Short version:** For mild-steel armatures and frames, start with flux-core (FCAW) or MIG; for stainless, aluminum, bronze or fine detail, TIG is the flexible process. Welding is safety-critical: get hands-on instruction before working on anything you care about, and have an engineer check public, overhead, structural or climbable work. Sources in this section were read **2027-01-01** (f) unless marked; shop practice is (inf). Helmet, fire and fume controls are in [[Metalworking welding safety and technique]]; the vault-wide galvanized rule is in [[Metalworking#Galvanized and coated metal]]. Back to the [[Metalworking]] hub.

![[Welding arc.jpg|420]]
*Shielded metal arc welding with helmet, gloves and leather apron. Photo: [TWI Ltd](https://commons.wikimedia.org/wiki/File:Shielded_metal_arc_welding_at_TWI_Ltd.jpg), CC BY-SA 4.0.*

**Related:** [[Metalworking]] · [[Metalworking welding safety and technique]] · [[Metalworking forming and joining]] · [[Steel and armatures]] · [[Power tools and studio equipment]] · [[Safety]]

## Processes compared

| Process | How it works | Best for | Watch |
|---|---|---|---|
| **Flux-core, FCAW** | Continuous wire with flux inside; self-shielded versions need no gas | Outdoor or windy work, mild steel, quick armatures | Most fume of the arc processes per OSHA; slag to chip; wire sold separately |
| **MIG, GMAW** | Solid wire plus external shielding gas (commonly C25: 75% argon / 25% CO2) | Clean mild steel indoors, thin to medium sections, faster learning curve | Wind blows gas away; metal must be clean; gas cylinder needed (f/inf) |
| **Stick, SMAW** | Flux-coated electrode; flux makes its own shielding | Repairs, outdoor work, rusty/dirty steel; simple equipment | Slag, spatter and more fume; more skill to strike and hold an arc |
| **TIG, GTAW** | Non-consumable tungsten electrode, argon shield, hand-fed filler | Stainless, aluminum, bronze, chromoly, thin or visible joints; cleanest finish | Slowest; two hands; needs argon and practice; AC for aluminum |
| **Oxy-fuel** | Gas flame melts base metal or filler | Heating, bending, cutting, brazing/soldering; welding steel, cast iron, copper | Fuel and oxygen cylinders, fire risk, ventilation; shade 4-6 for gas welding |
| **TIG brazing with silicon bronze** | Filler melts without melting base metal | Dissimilar metals, thin sheet, cast iron; less heat and warping | **Not a weld** and not as strong; no structural joints; never use on galvanized or coated metal ([[Safety]]) |

Brazing and soldering are not welding: only the filler melts ([Wikipedia: Welding](https://en.wikipedia.org/wiki/Welding), [Miller TIG brazing](https://www.millerwelds.com/en-us/resources/knowledge-hub/tig-welding/how-to/tig-brazing-with-silicon-bronze), f, 2027-01-01). Laser, electron-beam, resistance spot, friction, ultrasonic and explosion welding are factory or specialty methods to skip for a first studio setup ([Miller fundamentals](https://www.millerwelds.com/en-us/resources/knowledge-hub/welding-basics/the-fundamentals-of-welding-process-equipment-and-applications), f; inf). OSHA lists arc processes in decreasing fume production as FCAW, SMAW, GMAW, GTAW ([OSHA welding fact sheet](https://www.osha.gov/sites/default/files/publications/OSHA_FS-3647_Welding.pdf), f, 2027-01-01).

## Metals, fillers and gases

| Metal | Filler / gas / process | Notes |
|---|---|---|
| **Mild steel** (A36, 1018) | MIG: ER70S-6, C25 or CO2; flux-core: E71T-11; stick: E6013 general, E6010/6011 dirty steel, 7018 low-hydrogen for thicker | Most forgiving and cheapest; clean mill scale, rust, paint and oil first ([Miller stick electrodes](https://www.millerwelds.com/en-us/resources/knowledge-hub/stick-welding/factors-for-selecting-the-right-stick-electrode), f, 2027-01-01) |
| **Stainless** (304, 316) | TIG DCEN with argon, or MIG; common fillers 308/309/316; MIG gas with under 5% CO2 or 98% argon / 2% CO2 | Stainless-only brush, wheel, drive rolls and liner; control heat; post-flow gas 0.5-3 s; fume is a Cr(VI) hazard ([Miller stainless](https://www.millerwelds.com/en-us/resources/knowledge-hub/mig-welding/how-to/want-to-improve-results-when-mig-welding-stainless-steel), f, 2027-01-01) |
| **Aluminum** (6061, 6063) | TIG AC with argon; MIG with spool gun or push-pull feeder and 100% argon; fillers 4043 or 5356 | Degrease and remove oxide with a stainless-only brush; pulls heat fast; keep wire dry and stored vertical ([Miller aluminum prep](https://www.millerwelds.com/en-us/resources/knowledge-hub/aluminum-welding/welding-basics/what-you-need-to-know-about-cleaning-and-preparing-aluminum-filler-and-base-metals-before-welding), f, 2027-01-01) |
| **Cast iron** | Miller lists it for silicon-bronze TIG brazing | Welding is difficult and can be impossible without knowing the alloy; identify it with the maker first; braze is not structural ([Miller TIG brazing](https://www.millerwelds.com/en-us/resources/knowledge-hub/tig-welding/how-to/tig-brazing-with-silicon-bronze), f, 2027-01-01) |
| **Bronze, brass, copper** | Silicon-bronze TIG brazing joins copper, brass, bronze and dissimilar metals at lower temperature | Less warping; brazed joint is weaker than a weld and not for structural work (f, 2027-01-01) |
| **Galvanized / zinc-coated steel** | **No hot work in a home studio — weld, torch, braze or melt prohibited, with no grinding-back or brazing exception.** Use mechanical fasteners or cold assembly instead; only a qualified shop with verified full coating removal and local exhaust may consider it | Zinc oxide fume causes metal fume fever; a P100 does not stop the fume ([Wikipedia: Galvanization](https://en.wikipedia.org/wiki/Galvanization), [Wikipedia: Metal fume fever](https://en.wikipedia.org/wiki/Metal_fume_fever), f, 2027-01-01; [[Metalworking#Galvanized and coated metal]], [[Safety]]) |
| **Rebar / scrap steel** | Use known mild steel for welded joints | Rebar is a concrete-reinforcement product and some grades weld badly; magnet/spark tests are clues, not proof (inf; [[Steel and armatures]]) |

**Filler size:** do not use filler thicker than the base metal. For mild steel, 0.030 in ER70S-6 is an all-round MIG size, 0.035 in for E71T-11 flux-core and 1/8 in E6013 for stick; aluminum MIG starters are 0.035 in 4043/4943 with a spool gun and 3/32 in for TIG ([Miller filler guide](https://www.millerwelds.com/en-us/resources/knowledge-hub/welding-basics/choosing-what-filler-metal-to-use-for-diy-welding-projects), f, 2027-01-01).

## Sources

✓ = page loaded and read (f, 2027-01-01); (inf) = shop inference, **not tested here**.

- ✓ [Miller Welds knowledge hub](https://www.millerwelds.com/en-us/resources/knowledge-hub/welding-basics/the-fundamentals-of-welding-process-equipment-and-applications), [Miller flux-core](https://www.millerwelds.com/en-us/resources/knowledge-hub/welding-basics/flux-cored-welding-the-basics-for-mild-steel), [Miller MIG](https://www.millerwelds.com/en-us/resources/knowledge-hub/mig-welding/how-to/mig-welding-tips-and-techniques-for-beginners), [Miller TIG basics](https://www.millerwelds.com/en-us/resources/knowledge-hub/tig-welding/how-to/guide-to-tig-welding-basics), [Miller TIG brazing](https://www.millerwelds.com/en-us/resources/knowledge-hub/tig-welding/how-to/tig-brazing-with-silicon-bronze), [Miller stick electrodes](https://www.millerwelds.com/en-us/resources/knowledge-hub/stick-welding/factors-for-selecting-the-right-stick-electrode), [Miller stainless](https://www.millerwelds.com/en-us/resources/knowledge-hub/mig-welding/how-to/want-to-improve-results-when-mig-welding-stainless-steel), [Miller aluminum prep](https://www.millerwelds.com/en-us/resources/knowledge-hub/aluminum-welding/welding-basics/what-you-need-to-know-about-cleaning-and-preparing-aluminum-filler-and-base-metals-before-welding), [Miller filler guide](https://www.millerwelds.com/en-us/resources/knowledge-hub/welding-basics/choosing-what-filler-metal-to-use-for-diy-welding-projects) — read 2027-01-01; supports process comparison, fillers and gases.
- ✓ [OSHA welding fact sheet](https://www.osha.gov/sites/default/files/publications/OSHA_FS-3647_Welding.pdf) and Wikipedia: [Welding](https://en.wikipedia.org/wiki/Welding), [Galvanization](https://en.wikipedia.org/wiki/Galvanization), [Metal fume fever](https://en.wikipedia.org/wiki/Metal_fume_fever) — read 2027-01-01; supports fume ordering and coated-metal restriction.
- ✓ Internal references: [[Metalworking#Galvanized and coated metal]], [[Metalworking welding safety and technique]], [[Safety]], [[Steel and armatures]], [[Power tools and studio equipment]].

## Notes
