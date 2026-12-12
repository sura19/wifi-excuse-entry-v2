# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/sura19/wifi-excuse-entry-v2/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/sura19/wifi-excuse-entry-v2/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

An entry for the make.fun one-line bounty: the excuse your Wi-Fi gave for
dropping the connection, in the router's own voice.

## The line

> You put googly eyes on me, named me Kevin, and still expect professional uptime. Kevin has feelings. Kevin quit.

## Why this angle

Version 1 (Grandma's full-volume video call) scored 53.41% in round 1 —
sweet, but mild. Before writing version 2 the whole field was swept
again through the submissions API: 4,181 submissions, 4,118 readable
lines. Most of the field copies the brief's own examples — microwave
(2,269 lines), device counts (1,963), blinking lights (1,014), the
neighbour (1,197) — so those angles read as stock excuses. Googly eyes
appear in none of the 4,118 lines, and this line's closest neighbour
shares only a Jaccard similarity of 0.200, with no exact or normalized
duplicate.

The joke is visual on first read, the router-specific detail is
"professional uptime" demanded of a personified plastic box, and the
twist lands in two deadpan beats at the end: "Kevin has feelings. Kevin
quit." At 112 characters it stays well under the 200-character gate and
under the field's 138-character median.

## How it runs

`main.ts` is a dependency-free Node 22 program. It checks the line
against the gate (1–200 characters, single line, printable ASCII),
writes it to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling back to
`/output`) followed by a newline, then reads the file back and verifies
the bytes on disk match the line exactly before exiting.
