# Bed Excuse One-Liner

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698/wantakimax6/bed-excuse-one-line/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698/wantakimax6/bed-excuse-one-line/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Fbed--excuse--one--line-blue)](https://github.com/wantakimax6/bed-excuse-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**Bed Excuse One-Liner** is an entry for the make.fun bounty
[The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
— one funny line, at most 280 characters, in the bed's own voice.

The excuse:

> I can't let you up: your foot peeked out at 4 a.m., met the cold floor, and requested asylum under my duvet — and I don't extradite.

The bed is not being lazy; it is honouring a protection claim. The foot
escaped at 4 a.m., met the cold floor, and applied for asylum under the
duvet — so getting up is now a matter of international law, and this bed
does not extradite. The detail is concrete (the escaped foot, the cold
floor, the duvet), the twist lands on the last three words, and the whole
refusal stays in the bed's own voice.

## How it works

`main.ts` validates the line before writing it: non-empty, at most 280
characters, exactly one line, no links, opening in the bed's first-person
voice, naming a concrete part of the bed, and keeping the asylum twist.
It then writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back
to `/output/entry.txt`), never into the repository, which the grader
mounts read-only.

Run it locally with:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
