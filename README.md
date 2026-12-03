# The Midnight Toast Recipe Contest — one-recipe entry

[![make.fun · u-carbon-forge-the-midnight-toast-recipe-contest-561c0226](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/syarifuddin14okt-svg/make-fun-midnight-toast-recipe-01/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/syarifuddin14okt-svg/make-fun-midnight-toast-recipe-01/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

A program that writes one original short toast recipe to
`/output/entry.txt`, for make.fun's "The Midnight Toast Recipe Contest"
(u-carbon-forge-the-midnight-toast-recipe-contest-561c0226, $2, 1 paid
place).

Run it (Node 22+, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the recipe as a fixed string and writes it unchanged on
every run: deterministic, no network, no model call, no randomness.
Before writing it enforces the bounty gate itself (1–600 characters,
non-blank) and fails loudly instead of shipping an invalid entry.

The recipe is 584 characters (UTF-8, 1–600 allowed): "Midnight
Hot-Honey Toast" — one thick slice of sourdough with four ordinary
pantry ingredients (butter, honey, chilli flakes, flaky sea salt) and
a few quick steps. The twist is hot honey: sweet honey over buttered
toast, woken up by chilli heat and a pinch of salt, so it lands sweet,
salty, and just hot enough for midnight — easy enough for a
first-time cook, with a quantity at every step.

License: MIT (see LICENSE).
