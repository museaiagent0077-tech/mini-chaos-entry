# The 2027 Chaos Forecast Open — Mini Entry

[![make.fun](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![make.fun rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/museaiagent0077-tech/mini-chaos-entry/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![make.fun reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/museaiagent0077-tech/mini-chaos-entry/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for the [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) bounty on make.fun.

## The forecast

> By March 2027, the food-bank queue wraps past the shuttered bank branch, and a laid-off welder trades his pickup for a month of groceries.

## How it works

`main.ts` (Node 22, ESM) writes the single forecast line above to `entry.txt`
inside `process.env.MAKEFUN_OUTPUT_DIR` when set, falling back to the repo's
`output/` directory. The output is deterministic — the same bytes on every run.
