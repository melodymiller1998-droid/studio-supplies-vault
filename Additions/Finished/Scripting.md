Some things have been covered in other notes. More or less I want you to create scripts that lower cost of editing this document for you, and make edits and interacting easier for me. If one doesn't already exist, a script for price updates that can be run from the document or adjacent to it would be good, but that script should also be safe. doesn't overwrite shipping costs if changed manually and only does so when shipping cost is certain, and only works with static, predictable outputs. If a webpage goes down, then no result is returned by default. With all that said I want it to work with ai running it as well, not only claude but potentially a free model that upkeep the price updates regularly and do more involved actions to ensure more complete returns. Maybe it could flag any anomolies or uncorrectable errors. 
but yeah, overall create scripts to make this a living document.

## What was done, December 31
- One script, `Scripts/studio.py`, updates prices, adds materials, drafts pages, finds problems and undoes its last price run. Run it from [[Upkeep]], from a terminal, or by any AI.
- It reads only prices that stores publish as fixed data. No page, no change. Big jumps wait for you.
- It never touches costs you typed. It changes shipping only if the store publishes one exact US rate.
