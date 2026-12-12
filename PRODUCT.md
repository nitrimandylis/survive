# survive

A countdown PWA for the last stretch of the IB Diploma. One giant number in Clash Display, dark, memento mori.

## What it shows

The big number always counts the phase you are in:

| Phase | Until | Counts |
|---|---|---|
| school | Fri 26 Feb 2027, 15:00 | school days left (weekdays minus holidays) |
| mocks | Mon 22 Mar 2027 | mock weekdays left (15 Mar off) |
| home | Mon 26 Apr 2027 | calendar days to the first paper |
| exams | Tue 18 May 2027, 15:15 | papers left, out of 14 |
| done | forever | FREE |

A school day drops off at 15:00 Athens time, when the last bell rings.

Under it: three milestones (mocks, first paper, free) and the year as a wall of tally marks, one per day, one bundle per week, from 11 Sep 2026.

Preview any moment with `?now=2027-03-10T09:00`.

## How it is built

- `index.html`: everything, vanilla HTML/CSS/JS. Dates live in the script at the top.
- `sw.js`: network first, cache fallback, so it opens offline.
- `manifest.webmanifest` + `icons/`: home screen install.
- Hosted on GitHub Pages at https://survive.nicktrim.com (CNAME file, Cloudflare grey-cloud CNAME to nitrimandylis.github.io).

## Open

- The last school day (26 Feb) is a placeholder until school confirms it.
- Autumn holidays before today are not marked on the wall (cosmetic only).
