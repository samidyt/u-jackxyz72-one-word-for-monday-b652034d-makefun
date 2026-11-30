[![Competition](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/samidyt/u-jackxyz72-one-word-for-monday-b652034d-makefun/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)
[![Reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/samidyt/u-jackxyz72-one-word-for-monday-b652034d-makefun/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d)

# One Word for Monday — Upday

Entry for the [One Word for Monday](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d) bounty on [make.fun](https://make.fun).

## The word

**Upday**

One word offered as a new name for Monday — nothing else, no pitch, no explanation, just the word itself.

Why it works as a replacement for Monday:

- It reads as a **name**, not a description or a joke: the `-day` ending makes it sit on a calendar beside Tuesday, Wednesday, Thursday like it always belonged there.
- It is **easy to say and to remember** after hearing it once — two syllables, five letters.
- It fits the feel of the first day of a working week: **brisk and upbeat, not gloomy** — the week starts on the up.
- It slides into ordinary sentences wherever Monday would go: "See you Upday", "Upday morning", "next Upday".

## How it runs

`main.ts` (Node 22, standard library only) writes exactly `Upday` — five bytes, no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set). A built-in self-check refuses to write anything that is not one word of 1–20 characters.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
