# Kamaʻāina: daily Hawaiʻi trivia

A daily rarity trivia game about Hawaiʻi, in the spirit of Krillion. You get 7 prompts, 30 seconds each. Type any answer that fits; wrong guesses are free. After each answer, the camera follows it down through the ocean like Krillion, past depth markers and Hawaiʻi ocean facts. The rarer it is, the deeper it sinks (10 m per point). Your total points sail a waʻa (voyaging canoe) from Hawaiʻi Island west up the chain, and your final score is the island you reach.

| Tier | Animal | Points | Depth |
| --- | --- | --- | --- |
| Iʻa | reef fish | 10 | 100 m |
| Heʻe | octopus | 30 | 300 m |
| Honu | sea turtle | 60 | 600 m |
| Koholā | humpback whale | 85 | 850 m |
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

- `index.html`: layout, colours, niho manō and kapa patterns, petroglyphs and the island-chain scene (inline SVG)
- `game.js`: game logic, including the daily prompt pick, answer matching, timer, the dive animation (`buildWorld`, `renderReveal`), the voyage, scoring and streaks. The tiers and islands are the `TIERS` and `ISLANDS` arrays at the top.
- `prompts.js`: the prompt bank, 70 prompts and about 9,100 answers. Each prompt lists answers in five tiers, common to rare. `"Display|alias|alias"` adds spellings. Matching ignores case, ʻokina, macrons and punctuation, and forgives a small typo on longer names.
- `boards.js`, `boards-data.js`, `boards.css`: leaderboards (islands, schools and players), with the lists of islands, schools and nickname words. They stay hidden until the database is connected. Set `window.BOARDS_SAMPLE = true` before `boards.js` loads to see them with made-up scores.
- `supabase/migrations/20261224000000_leaderboards.sql`: the leaderboard tables and rules. To take a cheater off the boards, set `hidden = true` on their row in `game.board_players`.
- `test/`: `node test/boards-data.test.js` checks that the lists and the SQL match; `test/leaderboards.test.sql` tests the rules on an empty local Postgres.

## Run it

There's no build step. Open `index.html` in a browser, or serve the folder with `npx serve .`. It also works on GitHub Pages: Settings → Pages → deploy from `main`.

Day 1 is 2026-12-20 (`LAUNCH` in `game.js`). Each day picks 7 prompts from the bank with a date seed, so everyone gets the same set. Streaks and results are kept in the browser's localStorage.
