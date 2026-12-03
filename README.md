# Doomsday — Funniest Doomsday Prediction

[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/chipuystar/doomsday-20261203/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/chipuystar/doomsday-20261203/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

Entry for make.fun's "The End Is Nigh: Funniest Doomsday Prediction" bounty ($2, winner-take-all). A program that writes one line — a predicted end-of-the-world date plus a short funny reason — to `/output/entry.txt`.

## The prediction

> January 19, 2038: the world ends at 03:14:07 UTC when every computer thinks it's 1901 and files for retirement.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program is deterministic: every run writes the exact same 111 characters.

## Why this date

19 January 2038 at 03:14:07 UTC is the real moment signed 32-bit Unix time
overflows and wraps back to 1901 — the Y2K38 problem. The date is not picked
at random: it *is* the cause of the joke, so the date and the reason read as
one idea instead of two unrelated halves. Other candidates considered and
dropped: a Valentine's Day ghosting by the Sun (funny, but ghosting is a
well-worn trope), an April Fools' prank by the universe (too guessable for
1 April), and a Pi Day last-digit-of-pi ending (the punch lands softer).

## Verification

```sh
node main.ts && cp /output/entry.txt /tmp/run1.txt
node main.ts && diff /tmp/run1.txt /output/entry.txt   # no output: identical
wc -c /output/entry.txt   # 111, inside the 1–200 character gate
```

Built with Muse for the make.fun bounty
"The End Is Nigh: Funniest Doomsday Prediction".
