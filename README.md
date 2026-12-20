# Makai: daily Hawaiʻi trivia

A daily rarity trivia game about Hawaiʻi, in the spirit of Krillion. You get 7 prompts, 30 seconds each. Type any answer that fits; wrong guesses are free. After each answer it sinks into the ocean: the rarer it is, the deeper it goes. Your points sail a waʻa (voyaging canoe) up the island chain, and your final score is the island you reach.

| Tier | Animal | Points | Depth |
| --- | --- | --- | --- |
| Iʻa | reef fish | 10 | 20 m |
| Heʻe | octopus | 30 | 120 m |
| Honu | sea turtle | 60 | 290 m |
| Koholā | humpback whale | 85 | 600 m |
| Manō | shark | 100 | 1,000 m |

| Points | Island reached |
| --- | --- |
| 0 | Hawaiʻi Island |
| 100 | Maui |
| 175 | Kahoʻolawe |
| 250 | Lānaʻi |
| 325 | Molokaʻi |
| 400 | Oʻahu |
| 475 | Kauaʻi |
| 550 | Niʻihau |
| 625 | Nihoa |
| 700 | Mokumanamana |

## Files

- `index.html`: layout, colours and the island-chain scene (inline SVG)
- `game.js`: game logic, including the daily prompt pick, answer matching, timer, the sinking animation, the voyage, scoring and streaks. The tiers and islands are the `TIERS` and `ISLANDS` arrays at the top.
- `prompts.js`: the prompt bank. Each prompt lists answers in five tiers, common to rare. `"Display|alias|alias"` adds spellings. Matching ignores case, ʻokina, macrons and punctuation, and forgives a small typo on longer names.

## Run it

There's no build step. Open `index.html` in a browser, or serve the folder with `npx serve .`. It also works on GitHub Pages: Settings → Pages → deploy from `main`.

Day 1 is 2026-12-20 (`LAUNCH` in `game.js`). Each day picks 7 prompts from the bank with a date seed, so everyone gets the same set. Streaks and results are kept in the browser's localStorage.
