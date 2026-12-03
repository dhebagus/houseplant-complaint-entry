# The Houseplant's Complaint — v2

One-line entry for the make.fun bounty "The Houseplant's Complaint"
(slug `u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb`).

## The line

> I'm only ever watered when guests are coming, so I've started wilting on purpose every Friday — see you at the next dinner party.

129 characters, a single line.

## The angle

v1 complained about losing to the plastic plant next door — a well-worn
angle. v2 picks a different grievance: this plant is only ever watered
when guests are coming, i.e. it is decor, not a dependent. So it has
started wilting on purpose every Friday, weaponising the one bit of
leverage it has — its own appearance — and the punchline lands as a
cheerful threat: see you at the next dinner party.

## How it runs

`main.ts` (Node 22, standard library only) writes the line, UTF-8 with a
trailing newline, to `entry.txt` in the output directory
(`MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`), creating that
directory when needed. Before writing, it removes stale `dossier.json`
and the `game/` and `screenshots/` subfolders from inside the output
directory, but never the output directory itself.
