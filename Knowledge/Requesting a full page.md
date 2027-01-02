---
type: guide
updated: 2027-01-02
tags:
  - guide
  - knowledge
---
# Requesting a full page
**Short version:** Run `hermes-page-request DATABASE ITEM` to turn any database row into a Queued research request. Example: `hermes-page-request wood "Acacia"` or `hermes-page-request "Full page: Copper" --database metal`.

Use this for [[Wood database]], [[Metal database]], [[Pigment database]], or any future `Materials/* database` with a matching hub page. The command writes `Additions/Requests/Full page - ITEM.md` with `type: "request"`, `kind: "Full page"`, `depth: "Medium"`, `status: "Queued"` and an `ask` that links the database hub and the existing row, so the normal research queue picks it up.

## Commands
```text
hermes-page-request --list                         # discover available databases
hermes-page-request wood "Acacia"                  # queue a full page for Acacia
hermes-page-request metal "Copper" --notes "Include brazing notes"
hermes-page-request "Full page: Acacia"            # infers the database from the item
hermes-page-request metal "Copper" --dry-run       # preview without writing
```
The command never overwrites an existing request: it adds ` (2)`, ` (3)` and so on. `--vault PATH` or `STUDIO_VAULT` points it at another vault for testing. Future databases are discovered automatically from `Materials/* database` folders with a matching hub note; add a `Species`, `Metals`, `Stones`, `Items` or `Entries` subfolder for row lookup.

## What happens next
Queued **Medium** requests go to the normal drafting lane (see [[Research requests]] and [[Style guide]]). The writer expands the short database entry into a full page with qualities, working notes, safety, sourcing and links; the request note is then deleted after its content lands. If you want a specific angle, pass `--notes` or paste links under the request's body line.

## Related
[[Wood database]] · [[Metal database]] · [[Research requests]] · [[Materials A to Z]] · [[How to use this vault]] · [[Quick tools]]
