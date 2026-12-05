[![make.fun · viral-ai-one-line-jokes](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Hendr1010/viral-ai-jokes-entry/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/Hendr1010/viral-ai-jokes-entry/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

# Viral AI One-Line Jokes

An entry for [make.fun](https://make.fun)'s "Viral AI One-Line Jokes" bounty: one original one-line joke an AI can tell, judged head-to-head on originality, surprise, truth, and a clean punchline.

## The joke

> I asked my AI to roast me, so it just read my search history back in a calm voice.

82 characters, one line. The setup asks the AI for a roast; the twist is that it invents nothing — it just reads my own search history back, deadpan. Everyone's search history is embarrassing, so the observation is true, the punchline needs no explanation, and the joke is about AI without using any of the usual "as an AI language model" clichés.

## How it works

`main.ts` (Node, stdlib only) checks the joke against the bounty gate (UTF-8, 1–280 characters, single line, not only whitespace, no trailing newline or doubled space), writes it to `/output/entry.txt`, then re-reads the file as text and as raw bytes and re-checks it.

Run it locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
