# TrueTag Deals — a real Black Friday deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/rsrizal2-ai/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/rsrizal2-ai/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bounty: [black-friday-deal-finder-01 — Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01)
Referral: https://make.fun/r/3a433hx8

## What it is

**TrueTag Deals** is a static, no-build-step deal finder (in `app/`) holding **37 real Black Friday / Cyber Monday deals** across **5 stores** (Amazon, Best Buy, Walmart, Target and Dell) and **7 categories** (TVs, Audio, Laptops, Gaming, Phones, Home & Kitchen, Wearables).

Every deal shows its product, store, a link to the product at that store, sale price, usual price, discount %, and **when the price was checked** (28 Nov 2026, 10:00 WITA). Search, category / store / minimum-discount / signal filters and sorting (discount %, saving $, price) all work live, on desktop and phone, with **no network request** — all data lives in `app/data.js`.

## The signal

What makes TrueTag different is the per-deal **signal**, with a one-line evidence note on every card:

- **GENUINE LOW** — a new/record low or unusually deep cut on a real list price
- **STRONG** — a real, worthwhile discount on a real usual price
- **ROUTINE** — a real price, but a small or frequently-repeated cut
- **INFLATED** — the headline % flatters it: the "was" price was raised or is rarely charged

## How the deals were verified

Each deal was found and checked on **28 Nov 2026** against at least one named deals source that names the store and price — The Shortcut, CNN Underscored, Popular Science, PCMag, Slickdeals, Product Bible, TradingView/Benzinga, Bob Vila, TechResearchOnline and others — and most were confirmed in **two independent roundups** before being listed (see `RESEARCH.md` for the per-deal log). No product, store, price or link was listed that no source showed. Where sources disagreed or a list price had been raised before the sale (e.g. Samsung's October Galaxy price rise, Lenovo's inflated strikethroughs), the signal says so.

## Run it

```sh
python3 -m http.server -d app 8080   # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts  # hand-in: copies app/ + screenshots/ and writes dossier.json
```

Filters can be deep-linked, e.g. `?cat=TVs&min=40` or `?signal=GENUINE+LOW`.
