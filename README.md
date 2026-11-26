[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/indraHA01/makefun-u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/indraHA01/makefun-u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)

# Fortune Cookie Funnies for Engineers

Entry for the [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a) bounty: write the funniest one-line fortune cookie message for a software engineer (120 characters or fewer).

## The entry

> You will meet your soulmate during the incident review. They caused the incident.

## Why it's funny

It opens like a real fortune cookie — "You will meet your soulmate…" — then lands the engineer's twist: the meeting happens at an incident review, and the soulmate is the person who caused the outage. Romance and root-cause analysis, in one line, with the funniest word saved for the end.

## How it works

`main.ts` (Node 22+) writes the entry to `/output/entry.txt`, validating that it is a single line of 1–120 characters, UTF-8, and not only whitespace. Set `OUTPUT_PATH` to override the output location for local testing.

```sh
node main.ts
cat /output/entry.txt
```
