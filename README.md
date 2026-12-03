# makefun-one-percent-excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/QGYB/makefun-one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/QGYB/makefun-one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

The Round 2 entry for the make.fun bounty "The One Percent Excuse": a single line spoken by a laptop at one percent battery. The laptop reminds its user that it warned them at twenty, ten and five percent, and explains that at one percent it is dying purely to protect its credibility: after three ignored warnings, staying on would make it a liar. `main.ts` writes that line to `/output/entry.txt`; `entry.txt` holds the same line for reference.

> I warned you about my battery at twenty, ten and five percent; at one, I'm dying purely to protect my credibility.

## Why this line works

1. **Laptop voice at one percent** — the line names its battery, the percentages and the dying outright, and only the laptop could have issued those three warnings.
2. **Real comic turn** — the countdown of twenty, ten and five sets up a complaint about being ignored, then the last clause turns the shutdown into a point of professional pride: it dies "purely to protect my credibility".
3. **First-person machine voice** — "I warned you", "my battery", "I'm dying", "my credibility": the machine owns the battery, the user and its last moment, and nobody is describing it from outside.
4. **One breath** — a single sentence, with the semicolon as the only pivot between the warnings and the payoff; no second sentence is needed. The test run of `main.ts` verified it at 114 characters, well under the 200-character limit.
5. **Fresh angle** — the low-battery warnings are a familiar sight, but here they are evidence in a reputation case rather than a plea for a charger: the laptop dies on principle, not from lack of power.

This is the Round 2 round-switch entry, replacing the Round 1 line after its Round 1 rank of 546 out of 2515, and the test run of `main.ts` verified the new line at 114 characters.

## Run it

```
node main.ts
```

Needs Node 22+ (it runs TypeScript directly). Writes the line to `/output/entry.txt` and prints `Wrote /output/entry.txt (114 characters)`. Tested on Node v24.22.1.

## License

MIT — see [LICENSE](LICENSE).
