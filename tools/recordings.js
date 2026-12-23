// Hawaiian word recordings.
//   node tools/recordings.js list   rebuild audio/word-list.csv, the list for the speaker to read
//   node tools/recordings.js build  rebuild audio/recordings.js from the files in audio/
// A recording is named by its number in the list, with anything after it: 001.mp3 or "001 aloha.mp3". MP3 or WAV only.
// Numbers never change once given: "list" keeps the existing rows and adds new words at the end.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), dir = path.join(root, "audio");
const LIST = path.join(dir, "word-list.csv");
global.window = {};
require(path.join(root, "prompts.js")); require(path.join(root, "facts.js"));
const HAWAIIAN = /^[aeiouāēīōūhklmnpwʻ ]+$/i;
// Spelled with Hawaiian letters, but not Hawaiian words.
const SKIP = new Set(["Pipeline", "Palm", "Pineapple", "Opah", "OluKai"]);
const low = w => w.toLowerCase(); // Aloha ʻOe and Aloha ʻoe share one recording
const csv = v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
function readList() {
  if (!fs.existsSync(LIST)) return [];
  return fs.readFileSync(LIST, "utf8").replace(/^\ufeff/, "").split(/\r?\n/).slice(1).filter(Boolean)
    .map(l => { const m = l.match(/^(\d+),(?:"((?:[^"]|"")*)"|([^,]*))/); return m && { n: m[1], word: (m[2] ?? m[3]).replace(/""/g, '"') }; }).filter(Boolean);
}
function wanted() {
  const info = new Map(), seen = new Set(); // word -> what it means, or the question it answers
  const add = (w, about) => {
    if (!HAWAIIAN.test(w) || SKIP.has(w) || seen.has(low(w))) return;
    seen.add(low(w)); info.set(w, about);
  };
  for (const g of window.REVEAL_FACTS) for (const [k, v] of Object.entries(g.f))
    add(k, Array.isArray(v) ? v[0] : v);
  for (const p of window.PROMPTS) for (const e of [...p.t[0], ...p.t[1]]) {
    const k = e.split("|")[0].trim();
    add(k, `From the question: ${p.q}`);
  }
  return info;
}
const cmd = process.argv[2];
if (cmd === "list") {
  const info = wanted(), old = readList(), have = new Set(old.map(r => low(r.word)));
  let n = old.reduce((m, r) => Math.max(m, +r.n), 0);
  const rows = old.concat([...info.keys()].filter(w => !have.has(low(w))).map(word => ({ n: String(++n).padStart(3, "0"), word })));
  fs.writeFileSync(LIST, "\ufeff" + ["Number,Word,Meaning or where it appears", ...rows.map(r => [r.n, r.word, info.get(r.word) || ""].map(csv).join(","))].join("\r\n") + "\r\n");
  console.log(`${rows.length} words in ${path.relative(root, LIST)}`);
} else if (cmd === "build") {
  const byN = new Map(readList().map(r => [+r.n, r.word])), out = {};
  for (const f of fs.readdirSync(dir).sort()) {
    if (!/\.(mp3|wav)$/i.test(f)) continue;
    const word = byN.get(parseInt(f, 10));
    if (!word) { console.warn(`Skipped ${f}: its number isn't in the word list`); continue; }
    out[low(word)] = f;
  }
  fs.writeFileSync(path.join(dir, "recordings.js"), `// Built by tools/recordings.js from the files in this folder. Don't edit by hand.\nwindow.RECORDINGS = ${JSON.stringify(out, null, 2)};\n`);
  console.log(`${Object.keys(out).length} of ${byN.size} words recorded`);
} else { console.error("Usage: node tools/recordings.js list|build"); process.exit(1); }
