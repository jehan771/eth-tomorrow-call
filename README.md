# ETH Tomorrow Call — ETH Tomorrow: Sharpest Price Call Wins

[![make.fun competition](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/jehan771/eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![make.fun reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/jehan771/eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

A program that writes the sharpest one-sentence ETH call for the next trading
day — direction, one key catalyst, one exact invalidation level — to
`/output/entry.txt`.

> Long ETH tomorrow — the Fed announces its rate decision with ETH oversold at $1,430 after a 14% weekly slide; wrong below $1,381.

Market data at build time (9 Dec 2026 ~08:30 WIB, verified live):
ETH ~$1,430 (CoinGecko $1,427.35; Finnhub 1428.74 USDT; CoinGlass $1,434.9),
-13.8% over 7 days, daily RSI ~28 (oversold), support S1 $1,381,
pivot/resistance $1,466–$1,500. Catalyst: the Fed announces its rate decision
tomorrow, 10 Dec (FOMC 9–10 Dec). Invalidation $1,381 sits below the current
price, consistent with a LONG call.

The call was picked by local head-to-head evaluation (LONG vs SHORT on the
published judge brief, then iterated on catalyst precision and invalidation),
recorded in LOCAL_EVAL.md. It is frozen in `main.ts` and written
deterministically on every run. 129 characters, one sentence.

Run it with Node 22.18+:

```sh
node main.ts
```

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4).
