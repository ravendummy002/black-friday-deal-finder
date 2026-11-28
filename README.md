# DealScout — Real Black Friday 2026 Deals, Checked Today

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/ravendummy002/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/ravendummy002/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealScout is a Black Friday and Cyber Monday deal finder with 27 real deals, each checked against its store on Saturday 28 November 2026. Every deal shows the product, its store, a link to it at that store, the sale price, the usual price, the time the price was checked, and where the price was read — plus a verdict that says whether the cut is really a deal (40%+ off, 25–39%, or under 25%). Search and filters by category, store and discount all work, and each deal opens its own page with the full evidence.

## Run it

```sh
node --experimental-strip-types main.ts
```

Or open the site directly — it is plain static files, no build step:

```sh
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

`main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How the deals were checked

On 28 November 2026 the agent read the Black Friday prices for each deal from the store's own listing or a deals roundup quoting the store that day (The Shortcut, 9to5Mac, CNN Underscored, TechRadar, Benzinga/TradingView, FINCHANNEL, Koupon and the Walmart ad roundups), cross-checked across at least two sources where the price mattered, and recorded the source in each deal's data. Nothing here is a guessed price or a copied store page — the design, text and verdicts are DealScout's own.

---

<sub>Entered on [make.fun](https://make.fun/?ref=r16q3s2q&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
