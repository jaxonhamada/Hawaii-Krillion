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
- `missed.js`: the "That should count" button on the reveal card. Players flag a guess that didn't score.
- `backend.js`: the connection to the game's database. Leave the url and key blank and online features stay off.
- `supabase/migrations/`: the database tables and functions
- `share.png`, `icon.svg`, `icon.png`: link preview and tab icons
- `prompts.js`: the prompt bank, 70 prompts and about 15,800 answers. Each prompt lists answers in five tiers, common to rare. `"Display|alias|alias"` adds spellings. Matching ignores case, ʻokina, macrons and punctuation, and forgives a small typo on longer names.
- `facts.js`: the one-line facts on the reveal card, grouped by prompt, with the source each was checked against. An answer without its own fact shows one about another answer to the same prompt.
- `audio/`: recordings of Hawaiian words by a speaker. `word-list.csv` is the list to read. Name each file by its number (`001.mp3`), put it in this folder, then run `node tools/recordings.js build`. A "Hear it" button appears on answers that have a recording. After adding facts or answers, `node tools/recordings.js list` adds the new words to the end of the list.
- `boards.js`, `boards-data.js`, `boards.css`: leaderboards (islands, schools and players), with the lists of islands, schools and suggested names. They stay hidden until the database is connected. Set `window.BOARDS_SAMPLE = true` before `boards.js` loads to see them with made-up scores.
- `supabase/migrations/20261224000000_leaderboards.sql`: the leaderboard tables and rules. To take a cheater or a bad name off the boards, set `hidden = true` on their row in `game.board_players`. To block a word in names, add it to `game.board_blocked_words`.
- `test/`: `node test/boards-data.test.js` checks that the lists and the SQL match; `test/leaderboards.test.sql` tests the rules on an empty local Postgres.

## Missed answers

Flagged guesses land in the private table `game.missed_answers`. To see the gaps, most requested first, run this in the Supabase SQL editor:

```sql
select prompt, answer, players from game.missed_answer_list;
```

Once an answer is added to `prompts.js` or turned down, record it so it leaves the list:

```sql
insert into game.missed_answer_reviews (prompt, answer_key, decision)
select prompt, answer_key, 'added' from game.missed_answer_list where answer = 'shoots';
```

Each browser counts once per answer, using a random id. No names or accounts are stored.

## Run it

There's no build step. Open `index.html` in a browser, or serve the folder with `npx serve .`. The public site is served by GitHub Pages from `main`, at https://jaxonhamada.github.io/kamaaina/. Every push to `main` goes live within a few minutes.

Day 1 is 2026-12-20 (`LAUNCH` in `game.js`). Each day picks 7 prompts from the bank with a date seed, so everyone gets the same set. Streaks and results are kept in the browser's localStorage.
