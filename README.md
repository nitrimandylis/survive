<div align="center">

<img src="icons/icon-512.png" width="120" alt="survive">

### `SCHOOL DAYS LEFT // ONE NUMBER, NO MERCY`

*a countdown pwa for the last stretch of the IB diploma, recounted at the 15:00 bell*

![pwa](https://img.shields.io/badge/pwa-installable-ff4f1a?style=flat-square&labelColor=111111) ![hosting](https://img.shields.io/badge/hosting-github_pages-ece4d3?style=flat-square&labelColor=111111) ![license](https://img.shields.io/badge/license-MIT-ece4d3?style=flat-square&labelColor=111111) ![frameworks](https://img.shields.io/badge/frameworks-0-ff4f1a?style=flat-square&labelColor=111111) ![days](https://img.shields.io/badge/days-finite-ff4f1a?style=flat-square&labelColor=111111)

<img src=".github/assets/survive.png" width="320" alt="survive on a phone">

</div>

---

## 🪦 What is this

One giant number in Clash Display that tells you how many school days are left. It lives on the home screen, opens offline, and drops by one every weekday at 15:00 Athens time, because that is when the last bell rings and the day stops counting against you.

When school runs out, the number moves on to the next phase on its own: mock days, then days until the first paper, then papers left out of 14, then a final screen. Under it sit three milestones and the whole year drawn as tally marks, one per day, with each finished week struck through. It is a memento mori that has been told your exam timetable.

```console
nick@survive:~$ open https://survive.nicktrim.com
[✓] 42 school days left. last bell fri 26 feb, 15:00.
[i] 37% of the year is gone. the wall agrees.
```

## ⏳ The phases

| | phase | what it actually counts |
|---|---|---|
| 01 | **school** | weekdays until fri 26 feb, minus christmas break and 1 feb. today counts until 15:00 |
| 02 | **mocks** | weekdays from 1 to 22 mar, minus 15 mar (same 15:00 rule) |
| 03 | **home** | calendar days until greek paper 1 on mon 26 apr |
| 04 | **exams** | papers left out of 14, each one gone the minute it ends |
| 05 | **done** | nothing. after 18 may 15:15 it just says FREE |

## 🚀 Run it

Open [survive.nicktrim.com](https://survive.nicktrim.com) on a phone and add it to the home screen. To run it locally:

```bash
git clone https://github.com/nitrimandylis/survive.git
cd survive
python3 -m http.server 8000
```

Add `?now=2027-03-10T09:00` to the URL to see any moment of the year (useful for checking the math, less so for morale).

## 🔩 Under the hood

| file | job |
|---|---|
| `index.html` | the whole app: markup, styles, and the date math, dates at the top of the script |
| `sw.js` | network first, cache fallback, so it still opens on the bus with no signal |
| `manifest.webmanifest` | home screen name, colours, icons |
| `icons/` | one tally bundle, struck through |
| `CNAME` | points github pages at survive.nicktrim.com |

**Stack:** HTML · CSS · vanilla JS · Clash Display (Fontshare) · GitHub Pages

---

<div align="center">

**[Nick Trimandylis](https://github.com/nitrimandylis)**

`EVERY DAY ENDS AT 15:00`

MIT licensed.

</div>
