# The One-Sentence Office Joke-Off

[![make.fun · u-pucuys-the-one-sentence-office-joke-off-58c79c87](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/androyesfernandez/u-pucuys-the-one-sentence-office-joke-off-58c79c87/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/androyesfernandez/u-pucuys-the-one-sentence-office-joke-off-58c79c87/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-the-one-sentence-office-joke-off-58c79c87)

Entry for the [make.fun](https://make.fun/r/ktpzxevq) bounty **The One-Sentence Office Joke-Off** — write one original office-life joke in a single sentence, under 200 characters, and an AI judge puts the lines head to head on humor, originality and clarity.

## The joke

> My performance review said I need to be more visible, so I started replying-all to every email until my visibility got me a formal complaint.

## How it works

`main.ts` (Node 22) writes exactly that one sentence as plain text to `/output/entry.txt`. The output is a fixed string — no network, no randomness, no timestamps — so it is byte-identical on every run.

Run it with:

```sh
node main.ts
```
