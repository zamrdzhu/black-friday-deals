# black-friday-deals

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zamrdzhu/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zamrdzhu/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**RealDeal** — a Black Friday and Cyber Monday deal finder that checks the price
before it believes the discount. 40 verified deals across 7 stores (Amazon,
Best Buy, Walmart, Target, Costco, Dell, Google Store), each with its product,
store, store link, sale price, usual price, discount and the time its price was
checked (28 Nov 2026), plus an honest verdict on whether it is really a deal —
REAL DEAL, STRONG PRICE, DECENT CUT or ROUTINE SALE. Search and filter by
category, store and discount, sort by discount, saving or price, and compare the
same product across stores (AirPods Pro 3 at four stores, MacBook Air M5 at
two). A static site: no build step, no network requests, works on desktop and
phone.

## Run it

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080
```

Hand the entry in (writes the site, its screenshots and dossier.json):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `app/index.html` — the page: header, stats, filters, cross-store comparison, deal grid, method note
- `app/deals.js` — the 40 verified deals, stores, categories and comparison groups
- `app/verdict.js` — the “is it really a deal?” verdict bands, computed from the two prices
- `app/finder.js` — search, filters, sorting, rendering and the comparison tables
- `app/style.css` — the whole look: system fonts, no network loads
- `screenshots/` — 4 renders of the site running (desktop cover, filtered view, deal grid, phone)
- `main.ts` — the entry program: copies `app/` and `screenshots/` to the output and writes `dossier.json`

## How the deals were checked

Every price was read on Saturday 28 November 2026 at the store named on the
card, or in a deals roundup naming the store and the price (The Shortcut,
WIRED, Mashable, DealNews, TradingView, BeeBulletin, Yahoo Shopping). Each
card names its source. A deal whose price or link could not be confirmed is
not listed, and the discount is always computed from the two prices shown, so
the percentage adds up. Prices move during the sale — open the store link to
confirm before you buy.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ta9jpaag&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
