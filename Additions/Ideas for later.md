Suggested by Claude on Dec 31, 2026. **Nothing here starts until you ask.** Add notes under any idea.

- [ ] **1. Pour mode.** A phone page for a recipe: batch size filled in, big steps, timers. At the end it asks how the pour went and saves the test. *Check first: do the calculators work on your phone?*
- [ ] **2. Swatch wall.** A photo grid of your test tiles, filtered by pigment, dose and base. Best built with 1, so each pour fills it.
- [ ] **3. My results in recipes.** Each recipe shows your set times, ratings and photos beside the published numbers, and flags where they disagree. *Needs a few finished tests.*
- [x] **4. Shelf that counts down.** Done Dec 31, 2026. On [[My shelf]], use **Take off what I used**. It warns when something is low, or old once you add a **Bought** date.
- [ ] **5. Piece pages.** Photos, materials, hours, cost and a suggested price, with a one-page PDF for buyers or galleries.

- [ ] **6. Save to project from every calculator.** Plaster, GFRC and silicone have it now. Resin, acrylic, plasticizer and clay don't.
- [ ] **7. Shelf-aware projects.** A project's buy list skips what you already own, and one button takes the whole project off your shelf.
- [ ] **8. Ask on the phone.** Use a free online model there; keep the computer's own model on the desktop.

## Plans, so these go faster later
**1. Pour mode.** New `Scripts/pour.jsx` and a `Pour` page. Reuse `MIXES` and `STEPS` in `recipes.js`, `Timer` in `tools.jsx`, `saveTest` in `kit.jsx`, and `UseUp` in `makes.jsx` for the shelf. Add a Pour button to Quick tools. First check: open Quick tools on the phone and try a calculator.
**2. Swatch wall.** A cards view in `Databases/Studio tests.base` using a `photo` property. Add `pigment`, `dose` and `base` to the test template and to `saveTest`. Little or no new code.
**3. My results in recipes.** A small block in each recipe that lists tests whose `recipe` links to it, with averages. Needs about three finished tests.
**5. Piece pages.** Extend `Templates/New piece`. Link a piece to its project, read the cost from there, and use the method in [[Pricing artwork]]. Obsidian's own Export to PDF makes the sheet.
**6. Save to project.** Pass each calculator's amounts to `K.SaveTo`, as `Silicone` does in `tools.jsx`. Names must match `PRICE` in `recipes.js`, or they show "No price".
**7. Shelf-aware projects.** In `project.jsx`, match each ingredient to the shelf with `kindOf`, and count amounts with `count` in `makes.jsx`. Keep "To buy it all new" as it is and add a second figure.
**8. Ask on the phone.** First check that Ask opens on the phone. Then add an OpenRouter route to `Scripts/local.js`, used only on mobile. Send only the question plus matching prices and guide text, never shelf, tests, projects or notes. Keep a no-spend key in that phone's local storage, never in the vault. If it fails, show the matching pages.

## Notes
