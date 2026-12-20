# Mauka: daily Hawaiʻi trivia

A daily rarity trivia game about Hawaiʻi. You get 7 prompts, 30 seconds each. Type any answer that fits; wrong guesses are free. The rarer your answer, the more points you earn and the higher you climb Mauna Kea (8 ft a point, from Hale Pōhaku at 9,200 ft to Puʻu Wēkiu at 13,803 ft).

| Tier | Points |
| --- | --- |
| Myna | 10 |
| Nēnē | 30 |
| Honu | 60 |
| Koholā | 85 |
| Menehune | 100 |

## Files

- `index.html` – layout, styles and the illustrated Mauna Kea scene (inline SVG)
- `game.js` – game logic: daily prompt pick, answer matching, timer, scoring, streaks
- `prompts.js` – the prompt bank. Each prompt lists answers in five tiers, common to rare. `"Display|alias|alias"` adds spellings. Matching ignores case, ʻokina, macrons and punctuation, and forgives a small typo on longer names.

## Run it

No build step. Open `index.html` in a browser, or serve the folder (`npx serve .`). It also works on GitHub Pages: Settings → Pages → deploy from `main`.

Day 1 is 2026-12-20 (`LAUNCH` in `game.js`). Each day picks 7 prompts from the bank with a date seed, so everyone gets the same set. Streaks and results are kept in the browser's localStorage.
