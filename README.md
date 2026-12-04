# Thursday 3 December 2026 Front Page

[![make.fun](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/ice-makefun/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/ice-makefun/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203)

One image that sums up the world's news of **Thursday 3 December 2026** — drawn
entirely by code, no photographs.

## The day in one page

- **Kyiv** — a Russian missile hits the Oasis shopping centre in Obolon, killing
  at least four people; Ukraine's drones strike a refinery in Tatarstan.
- **Riyadh** — debris from an intercepted Houthi cruise missile falls on an
  office tower in Olaya, injuring four; four Syrian officers are killed at a
  Saudi naval base the same day.
- **New Delhi** — parliament votes to grow the lower house from 543 to up to
  850 seats and redraw the electoral map.
- **Washington** — Nvidia chief Jensen Huang tells the US Senate he believes
  some Nvidia chips are reaching China.
- **United Nations** — the strongest El Niño on record is set to peak in
  December or January; famine warnings flash red in Sudan, South Sudan and
  Somalia.

Around the world, in brief: Venezuela, Ethiopia, Gaza, Denmark, Nepal, South
Korea, Norway and France.

## How it is made

`frontpage.png` (1024×1024, 131,915 bytes) is drawn by a Python + PIL program
from the day's reported news — masthead, headlines, five illustrated stories
and an eight-item world brief. `main.ts` (Node 22, standard library only)
checks the picture against the gate's limits and copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png`. Running it twice writes the same bytes.

Built for the [make.fun bounty](https://make.fun/bounty/news-image-20261203)
"Sum up 3 December's world news in one image" ($100, 50 places).
