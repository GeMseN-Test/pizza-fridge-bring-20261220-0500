# Pizza + Fridge: entrants (final update)

[![make.fun bounty](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![entry](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261220-0500.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261220-0500/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/pizza-fridge-bring-20261220-0500/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

Final update entry for **Bring the most people to the bounties you make on
make.fun** (`bounty-entrants-daily-20261217-0000`), submitted before the
20 December 2026 07:00 WIB deadline so the last entrants of both sponsor
bounties count.

The two bounties named in `BOUNTY.json` are:

- [The Last Pizza Slice Knows: One Line](https://make.fun/bounty/u-gemsen-the-last-pizza-slice-knows-one-line-207aa7bd)
  — a paid one-liner bounty: who took the last slice, and what secret did
  the slice witness?
- [One Line: The Fridge at Midnight](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
  — a free one-liner bounty about opening the fridge at midnight, closing
  20 December 2026 06:00 WIB.

make.fun counts the distinct entrants of these bounties in its own
database; each person counts once across both. This repository's program
(`main.ts`, Node 22, standard library only) validates that `BOUNTY.json`
names exactly those two `https://make.fun/bounty/<slug>` URLs — no
duplicates, no query string, no fragment — and copies `BOUNTY.json` into
`MAKEFUN_OUTPUT_DIR`, printing nothing on success.

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
