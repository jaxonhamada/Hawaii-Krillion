{
// Rarity tiers, most common to most revered. Depth is how far the answer sinks.
const TIERS = [
  { name: "Iʻa", en: "reef fish", pts: 10, depth: 100, color: "var(--t0)", emoji: "🐟" },
  { name: "Heʻe", en: "octopus", pts: 30, depth: 300, color: "var(--t1)", emoji: "🐙" },
  { name: "Honu", en: "sea turtle", pts: 60, depth: 600, color: "var(--t2)", emoji: "🐢" },
  { name: "Koholā", en: "humpback whale", pts: 85, depth: 850, color: "var(--t3)", emoji: "🐋" },
  { name: "Manō", en: "shark", pts: 100, depth: 1000, color: "var(--t4)", emoji: "🦈" }
];
// Simple flat silhouettes, drawn in a 80×40 box with currentColor.
const ANIMALS = [
  '<ellipse cx="34" cy="20" rx="20" ry="11"/><path d="M52 20 l18 -12 v24z"/><path d="M30 9 l8 -6 l6 7z"/><circle cx="22" cy="17" r="2.2" fill="#0b2a3a"/>',
  '<ellipse cx="40" cy="13" rx="13" ry="11"/><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M30 20 q-6 8 -14 9"/><path d="M35 23 q-3 8 -9 13"/><path d="M40 24 q0 8 3 13"/><path d="M45 23 q4 7 10 11"/><path d="M50 20 q7 6 14 6"/></g><circle cx="35" cy="12" r="2" fill="#0b2a3a"/><circle cx="45" cy="12" r="2" fill="#0b2a3a"/>',
  '<ellipse cx="30" cy="8" rx="9" ry="3.4" transform="rotate(-30 30 8)"/><ellipse cx="30" cy="32" rx="9" ry="3.4" transform="rotate(30 30 32)"/><ellipse cx="54" cy="9" rx="6" ry="2.6" transform="rotate(30 54 9)"/><ellipse cx="54" cy="31" rx="6" ry="2.6" transform="rotate(-30 54 31)"/><ellipse cx="42" cy="20" rx="17" ry="12"/><circle cx="64" cy="20" r="5.5"/><path d="M34 14 l8 -4 l8 4 v12 l-8 4 l-8 -4z" fill="none" stroke="#0b2a3a" stroke-width="1.4" opacity=".6"/>',
  '<path d="M4 22 q18 -15 46 -9 q12 3 18 -6 l8 1 l-7 8 q-3 11 -22 13 q-28 4 -43 -7z"/><path d="M28 27 l-10 12 l16 -9z"/><circle cx="14" cy="21" r="1.8" fill="#0b2a3a"/>',
  '<path d="M2 22 q20 -11 44 -8 l9 -12 l3 13 q10 2 16 -7 l-2 11 l5 10 q-8 -6 -18 -4 q-26 6 -57 -3z"/><path d="M30 26 l-4 8 l10 -6z"/><circle cx="12" cy="20" r="1.8" fill="#0b2a3a"/>'
];
// The voyage: points needed to reach each island, and where it sits on the scene.
const ISLANDS = [
  { at: 0,   name: "Hawaiʻi Island", x: 712, y: 236 },
  { at: 100, name: "Maui",           x: 598, y: 230 },
  { at: 175, name: "Kahoʻolawe",     x: 549, y: 240 },
  { at: 250, name: "Lānaʻi",         x: 511, y: 230 },
  { at: 325, name: "Molokaʻi",       x: 456, y: 238 },
  { at: 400, name: "Oʻahu",          x: 355, y: 232 },
  { at: 475, name: "Kauaʻi",         x: 241, y: 238 },
  { at: 550, name: "Niʻihau",        x: 177, y: 232 },
  { at: 625, name: "Nihoa",          x: 110, y: 238 },
  { at: 700, name: "Mokumanamana",   x: 44,  y: 232 }
];
const PER_GAME = 7, SECONDS = 30;
const LAUNCH = new Date(2026, 11, 20); // Day 1, local time
const P = window.PROMPTS;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => n.toLocaleString("en-US");
const wait = ms => new Promise(r => setTimeout(r, ms));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- matching ----------
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[ʻ'’‘`]/g, "").replace(/&/g, "and")
  .replace(/^\s*(the|mount|mt\.?)\s+/, "").replace(/[^a-z0-9]/g, "");
const depl = s => s.length > 4 && s.endsWith("s") ? s.slice(0, -1) : s;
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
const INDEX = P.map(p => {
  const list = [];
  p.t.forEach((tier, ti) => tier.forEach(entry => {
    const names = entry.split("|").map(x => x.trim()).filter(Boolean);
    names.forEach(n => list.push({ key: depl(norm(n)), tier: ti, show: names[0] }));
  }));
  return list;
});
function match(pi, raw) {
  const k = depl(norm(raw));
  if (k.length < 2) return null;
  let best = null, bestD = 9;
  for (const e of INDEX[pi]) {
    if (e.key === k) return e;
    const tol = k.length >= 10 ? 2 : k.length >= 6 ? 1 : 0;
    if (!tol) continue;
    const d = lev(k, e.key);
    if (d <= tol && d < bestD) { best = e; bestD = d; }
  }
  return best;
}

// ---------- facts and recordings ----------
// REVEAL_FACTS (facts.js) is grouped by prompt text, so new or reordered prompts don't break it.
const FACT_INDEX = P.map(p => {
  const m = new Map();
  for (const g of window.REVEAL_FACTS || []) {
    if (!g.q.some(s => p.q.includes(s))) continue;
    for (const [name, v] of Object.entries(g.f)) if (!m.has(name)) m.set(name, Array.isArray(v) ? v[0] : v);
  }
  const answers = new Set(p.t.flat().map(e => e.split("|")[0].trim()));
  for (const name of m.keys()) if (!answers.has(name)) m.delete(name);
  return m;
});
// The answer's own fact, or one about another answer to the same prompt. The pick
// depends only on the answer, so a page reload shows the same one.
function factFor(pi, answer) {
  const m = FACT_INDEX[pi];
  if (m.has(answer)) return { name: answer, text: m.get(answer), own: true };
  const names = [...m.keys()];
  if (!names.length) return null;
  const n = [...(answer || "")].reduce((h, c) => (h * 31 + c.codePointAt(0)) >>> 0, 7);
  const name = names[n % names.length];
  return { name, text: m.get(name), own: false };
}
// RECORDINGS (audio/recordings.js) maps an answer, in lower case, to a file in audio/. No recording, no button.
let voice = null;
const recordingOf = name => { const k = name.toLowerCase(), all = window.RECORDINGS || {}; return Object.hasOwn(all, k) ? all[k] : null; };
function stopVoice() { if (voice) { voice.pause(); voice = null; } }
function playVoice(name) {
  stopVoice();
  const file = recordingOf(name);
  if (!file) return;
  voice = new Audio("audio/" + encodeURIComponent(file));
  voice.play().catch(() => toastMsg("That recording couldn't play."));
}

// ---------- daily seed ----------
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const dayNum = () => Math.max(1, Math.round((today() - LAUNCH) / 864e5) + 1);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const dailySet = n => shuffle(P.map((_, i) => i), rng(n * 9973 + 17)).slice(0, PER_GAME);

// ---------- storage ----------
const KEY = "makai-v1"; // kept from the earlier name so streaks carry over
// Saved games store prompt positions, so bump BANK whenever prompts are removed or reordered.
const BANK = 2;
function load() {
  let d; try { d = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { d = {}; }
  if (d.bank !== BANK) { delete d.games; delete d.seen; d.bank = BANK; }
  return d;
}
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }

// ---------- state ----------
let S = { mode: "home", practice: false, day: dayNum(), order: [], i: 0, results: [], tried: [] };
let timer = null, left = SECONDS, sound = true, revealRun = 0;

const ptsOf = res => res.reduce((a, r) => a + (r.tier >= 0 ? TIERS[r.tier].pts : 0), 0);
const islandIdx = pts => ISLANDS.reduce((k, s, i) => pts >= s.at ? i : k, 0);
const islandOf = pts => ISLANDS[islandIdx(pts)];

// ---------- scene: island labels, route, canoe ----------
$("labels").innerHTML = ISLANDS.map((s, i) => `<text class="lbl" id="lb${i}" x="${s.x}" y="${i % 2 ? 257 : 214}">${esc(s.name)}</text>`).join("");
const pts2 = ISLANDS.map(s => `${s.x},${s.y}`).join(" ");
$("route").setAttribute("points", pts2);
function voyagePoint(pts) {
  const i = islandIdx(pts), a = ISLANDS[i], b = ISLANDS[i + 1];
  if (!b) return { x: a.x, y: a.y, i, f: 0 };
  const f = Math.min(1, (pts - a.at) / (b.at - a.at));
  return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f, i, f };
}
function setVoyage(pts) {
  const v = voyagePoint(pts), isle = ISLANDS[v.i];
  $("isle").textContent = isle.name;
  const n = Math.round(pts);
  $("pts").textContent = `${n} point${n === 1 ? "" : "s"}`;
  $("waa").setAttribute("transform", `translate(${v.x.toFixed(1)} ${v.y.toFixed(1)})`);
  $("waa").style.transform = `translate(${v.x.toFixed(1)}px, ${v.y.toFixed(1)}px)`;
  const done = ISLANDS.slice(0, v.i + 1).map(s => `${s.x},${s.y}`);
  done.push(`${v.x.toFixed(1)},${v.y.toFixed(1)}`);
  $("wake").setAttribute("points", done.join(" "));
  ISLANDS.forEach((_, i) => $("lb" + i).classList.toggle("on", i === v.i));
}

// Phones: drop the empty top of the sky, since the header sits above the scene there.
const narrow = matchMedia("(max-width: 640px)");
const fitScene = () => document.querySelector("svg.scene").setAttribute("viewBox", narrow.matches ? "0 120 800 180" : "0 0 800 300");
fitScene(); narrow.addEventListener?.("change", fitScene);

// Public-domain Hawaiian classics, one short ʻukulele riff per question.
// Notes are [MIDI pitch, beats]. Transcribed from public-domain sheet music:
// Aloha ʻOe and Hawaiʻi Aloha from flutetunes.com MIDI; Hawaiʻi Ponoʻī from
// "Favorite Hawaiian Songs"; Ke Kali Nei Au, Kaimana Hila and Na Lei O Hawaiʻi
// from Charles E. King's "Hawaiian Melodies" (all published before 1930).
const SONGS = [
  { name: "Aloha ʻOe", by: "Queen Liliʻuokalani, 1878", bpm: 96, root: 56,
    notes: [[63, .5], [65, 1], [68, 1], [73, 1.5], [65, .5], [63, 1], [68, 1], [72, 1.5]] },
  { name: "Hawaiʻi Ponoʻī", by: "King Kalākaua and Henri Berger, 1874", bpm: 112, root: 55,
    notes: [[71, 1], [71, 1], [71, 1], [71, 1.5], [69, .5], [69, 1], [74, 1], [69, 1], [72, 1], [72, 1.5], [71, .5], [71, 1]] },
  { name: "Hawaiʻi Aloha", by: "Lorenzo Lyons, 1800s", bpm: 100, root: 57,
    notes: [[64, .5], [69, .5], [73, .5], [73, .5], [74, .5], [73, .5], [73, .5], [69, .5], [69, .5], [66, .5], [64, 2]] },
  { name: "Ke Kali Nei Au", by: "Charles E. King, 1926", bpm: 104, root: 63,
    notes: [[67, 2], [70, 1], [62, 1], [63, 3], [68, 2], [72, 1], [68, 1], [67, 2], [70, 1], [72, 1], [70, 2]] },
  { name: "Kaimana Hila", by: "Charles E. King, 1916", bpm: 92, root: 55,
    notes: [[67, .5], [67, .5], [67, .5], [66, 1], [64, 1.5], [69, .25], [69, .25], [69, .5], [71, .5], [72, .5], [71, .5], [69, 1.5]] },
  { name: "Na Lei O Hawaiʻi", by: "Charles E. King, 1915", bpm: 108, root: 65,
    notes: [[72, 1.5], [72, .5], [72, 1.5], [72, .5], [72, 1], [72, 1.5], [70, .5], [69, .5], [67, .5], [62, 1.5], [62, .5], [64, 2], [65, 2]] }
];

// ---------- sound effects (all synthesized with Web Audio, no files) ----------
const SFX = (() => {
  let ac = null, master = null, noise = null, riffBus = null;
  const ctx = () => {
    if (!sound) return null;
    try {
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        master = ac.createGain(); master.gain.value = .7; master.connect(ac.destination);
        noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
        const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    } catch { return null; }
  };
  const env = (g, t, peak, a, dec) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); };
  function osc(type, f, t, peak, a, dec, f2) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + dec);
    env(g, t, peak, a, dec); o.connect(g).connect(master); o.start(t); o.stop(t + a + dec + .05);
  }
  function hiss(t, dur, type, f, f2, peak, a = .02) {
    const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = noise; s.loop = true; fl.type = type; fl.frequency.setValueAtTime(f, t);
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur);
    env(g, t, peak, a, Math.max(.05, dur - a)); s.connect(fl).connect(g).connect(master); s.start(t); s.stop(t + dur + .05);
  }
  // A short plucked string, used for the ʻukulele strums.
  const pluck = (f, t, peak = .12) => { osc("triangle", f, t, peak, .004, .7); osc("sine", f * 2, t, peak * .3, .004, .35); };
  const PENTA = [523, 587, 659, 784, 880, 1047];
  return {
    click() { if (!ctx()) return; osc("square", 900, ac.currentTime, .04, .002, .03); },
    tick() { if (!ctx()) return; osc("square", 1100, ac.currentTime, .05, .002, .04); },
    wrong() { if (!ctx()) return; const t = ac.currentTime; osc("sine", 240, t, .22, .01, .2, 150); osc("triangle", 120, t, .08, .01, .18); },
    // The pū (conch shell): a breathy horn that bends up into pitch, with a little vibrato.
    pu(t0) {
      if (!ctx()) return; const t = t0 ?? ac.currentTime;
      const o = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain(), fl = ac.createBiquadFilter(), g = ac.createGain();
      o.type = "sawtooth"; o.frequency.setValueAtTime(176, t); o.frequency.exponentialRampToValueAtTime(196, t + .25);
      lfo.frequency.value = 5.5; lg.gain.value = 2.5; lfo.connect(lg).connect(o.frequency);
      fl.type = "lowpass"; fl.frequency.value = 850; fl.Q.value = 2;
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.2, t + .2); g.gain.setValueAtTime(.2, t + 1); g.gain.exponentialRampToValueAtTime(.0001, t + 1.5);
      o.connect(fl).connect(g).connect(master); o.start(t); lfo.start(t); o.stop(t + 1.55); lfo.stop(t + 1.55);
      hiss(t, 1.4, "bandpass", 1400, 900, .03, .2);
    },
    splash() { if (!ctx()) return; const t = ac.currentTime; hiss(t, .45, "bandpass", 2200, 400, .5, .005); osc("sine", 700, t, .15, .005, .25, 140); },
    bubble() { if (!ctx()) return; const f = 380 + Math.random() * 500; osc("sine", f, ac.currentTime, .05, .004, .07, f * 1.9); },
    descend(ms) { if (!ctx()) return; const t = ac.currentTime, d = ms / 1000; hiss(t, d, "lowpass", 900, 140, .16, .3); osc("sine", 90, t, .05, .3, d - .3, 55); },
    land(tier) {
      if (!ctx()) return; const t = ac.currentTime;
      osc("sine", 140, t, .4, .005, .35, 45); hiss(t, .25, "lowpass", 400, 120, .2, .005);
      for (let i = 0; i <= tier; i++) osc("triangle", PENTA[i + 1], t + .12 + i * .09, .11, .005, .5);
      if (tier >= 4) this.pu(t + .6);
    },
    float() { if (!ctx()) return; const t = ac.currentTime; [0, .18, .4].forEach((d, i) => osc("sine", 500 - i * 80, t + d, .05, .005, .1, 800 - i * 100)); osc("sine", 330, t + .2, .06, .02, .6, 220); },
    waves() { if (!ctx()) return; const t = ac.currentTime; hiss(t, 1.6, "lowpass", 300, 900, .14, .6); },
    // Play a song's opening phrase on a plucked ʻukulele, over a soft strum of its home chord.
    riff(song, delay = 0) {
      if (!ctx()) return; this.stopRiff();
      const bus = ac.createGain(); bus.gain.value = .85; bus.connect(master); riffBus = bus;
      const hz = m => 440 * 2 ** ((m - 69) / 12), beat = 60 / song.bpm;
      let t = ac.currentTime + .08 + delay;
      const pl = (f, at, peak, len) => {
        [[ "triangle", 1, peak ], [ "sine", 2, peak * .35 ], [ "sine", 3, peak * .12 ]].forEach(([ty, h, p]) => {
          const o = ac.createOscillator(), g = ac.createGain();
          o.type = ty; o.frequency.value = f * h; env(g, at, p, .004, len / h);
          o.connect(g).connect(bus); o.start(at); o.stop(at + len + .05);
        });
      };
      [0, 4, 7, 12].forEach((iv, i) => pl(hz(song.root + iv), t + i * .03, .05, 1.2));
      song.notes.forEach(([m, b]) => { pl(hz(m), t, .13, Math.min(1.4, b * beat + .35)); t += b * beat; });
    },
    stopRiff() {
      if (!riffBus || !ac) return;
      const b = riffBus; riffBus = null;
      b.gain.setTargetAtTime(.0001, ac.currentTime, .08); setTimeout(() => b.disconnect(), 600);
    },
    strum(chord = [392, 262, 330, 440], delay = 0) { if (!ctx()) return; const t = ac.currentTime + delay; chord.forEach((f, i) => pluck(f, t + i * .035)); },
    island() { this.strum([392, 262, 330, 440], .7); this.strum([392, 294, 349, 494], 1.15); },
    finale(perfect) { this.strum(); this.strum([392, 247, 294, 392], .45); this.strum([392, 262, 330, 523], .9); if (perfect) this.pu((ac?.currentTime || 0) + 1.5); }
  };
})();

// ---------- views ----------
function show(id) {
  for (const s of ["home", "play", "end"]) $(s).hidden = s !== id;
  S.mode = id;
  window.Boards?.view(id, dayNum());
}
const tiersHTML = () => TIERS.map((t, i) => `<div class="tier t${i}" style="background:${t.color}"><svg class="glyph" viewBox="0 0 80 40" fill="currentColor" aria-hidden="true">${ANIMALS[i]}</svg><b>${t.pts}</b><small>${t.name}</small></div>`).join("");

function renderHome() {
  const d = dayNum();
  $("dayline").textContent = `Day ${d} · Hawaiʻi, daily`;
  $("homeDay").textContent = `Day ${d}`;
  $("startBtn").textContent = load().games?.[d] ? "See today's voyage" : "Start today's voyage";
  setVoyage(0);
  show("home");
}

// Practice and "Play again" rounds never repeat a prompt until every other prompt
// has been played, so back-to-back demo rounds always bring new questions.
function freshSet(daily) {
  const st = load();
  let seen = (st.seen || []).filter(i => i < P.length);
  let pool = P.map((_, i) => i).filter(i => !daily.includes(i) && !seen.includes(i));
  if (pool.length < PER_GAME) { seen = []; pool = P.map((_, i) => i).filter(i => !daily.includes(i)); }
  const pick = shuffle(pool, Math.random).slice(0, PER_GAME);
  st.seen = seen.concat(pick); save(st);
  return pick;
}

function startGame(practice) {
  const d = dayNum(), st = load();
  if (!practice && st.games?.[d]) { S = { ...S, practice: false, day: d, order: st.games[d].order, results: st.games[d].results, i: PER_GAME }; return renderEnd(); }
  const daily = dailySet(d);
  const order = practice ? freshSet(daily) : daily;
  S = { mode: "play", practice, day: d, order, i: 0, results: [], tried: [] };
  SFX.pu();
  renderPrompt();
}

function renderPrompt() {
  const pi = S.order[S.i];
  show("play");
  $("pNum").textContent = `${S.practice ? "Practice · " : ""}${S.i + 1} of ${PER_GAME}`;
  $("pQ").textContent = P[pi].q;
  const song = SONGS[(S.i + S.day) % SONGS.length];
  $("pSong").textContent = `♪ ${song.name} · ${song.by}`;
  SFX.riff(song, S.i === 0 ? 1.5 : 0); // let the opening pū finish first
  $("hint").textContent = "";
  S.tried = S.tried || [];
  drawTried();
  $("ansIn").value = "";
  setVoyage(ptsOf(S.results));
  left = SECONDS; tick();
  clearInterval(timer);
  timer = setInterval(() => { left -= .25; tick(); if (left > 0 && left <= 5 && left % 1 === 0) SFX.tick(); if (left <= 0) finishPrompt(null); }, 250);
  setTimeout(() => $("ansIn").focus({ preventScroll: true }), 50);
}
function tick() {
  $("pClock").textContent = Math.ceil(Math.max(0, left)) + "s";
  $("pBar").firstElementChild.style.width = Math.max(0, left / SECONDS * 100) + "%";
  $("pBar").classList.toggle("low", left <= 8);
}
const drawTried = () => { $("tried").innerHTML = S.tried.map(t => `<span>${esc(t)}</span>`).join(""); };

function submit(e) {
  e.preventDefault();
  const raw = $("ansIn").value.trim();
  if (!raw || S.mode !== "play") return;
  const m = match(S.order[S.i], raw);
  if (m) return finishPrompt(m);
  S.tried.push(raw); drawTried();
  $("hint").textContent = "That one floats away. Try another.";
  $("ansIn").value = "";
  const f = $("ansForm"); f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake");
  SFX.wrong();
}

function finishPrompt(m) {
  clearInterval(timer);
  SFX.stopRiff();
  S.results.push({ p: S.order[S.i], tier: m ? m.tier : -1, answer: m ? m.show : null, timeUp: !m && left <= 0, tries: S.tried });
  S.tried = [];
  S.i++;
  renderReveal(true);
}

// ---------- the dive: Krillion-style, the camera follows the answer down ----------
const PXM = 3, BOTTOM = 1120; // px per metre, deepest metre drawn
const SURF = Math.ceil(Math.max(innerHeight, screen.height || 0, 700) / 2) + 160; // enough sky to fill the screen at the start
const FACTS = [
  [70, "Black coral, the state gem, grows here"],
  [200, "The twilight zone begins"],
  [250, "Deep 7 bottomfish: ʻōpakapaka and onaga"],
  [540, "NELHA in Kona pumps deep seawater from here"],
  [1060, "The midnight zone. No sunlight reaches here"]
];
const LIMU = '<svg viewBox="0 0 40 90" width="60" height="135" fill="#0b2a3a"><path d="M20 90 q-6 -20 2 -40 q-12 -8 -6 -22 q4 10 10 12 q-6 -16 4 -30 q2 14 -2 22 q10 4 8 18 q-6 -6 -12 -4 q-4 20 2 44z"/></svg>';
const FISH = c => `<svg viewBox="0 0 80 40" width="34" height="17" fill="${c}">${ANIMALS[0]}</svg>`;
function buildWorld() {
  const H = SURF + BOTTOM * PXM, y = m => SURF + m * PXM;
  let h = `<div class="w-sky" style="height:${SURF}px"></div>
    <div class="w-sea" style="top:${SURF}px;height:${H - SURF}px"></div>
    <div class="snow" style="top:${y(160)}px;height:${H - y(160)}px"></div>
    <div class="niho-line" style="top:${SURF - 2}px"></div>
    <svg class="w-waa" style="top:${SURF - 52}px" viewBox="-30 -34 60 40"><path d="M-22 0 h40 q4 0 6 -5 l2 5 q-4 6 -12 6 h-32 q-6 0 -10 -7z" fill="#8a5a3b"/><path d="M-20 -3 h36" stroke="#2a2340" stroke-width="2"/><path d="M-6 -3 l-10 -26 q6 2 10 -2 q-4 14 0 28z" fill="#fff3dc"/><path d="M8 -3 l-8 -24 q6 2 9 -2 q-4 13 -1 26z" fill="#c8323a"/></svg>
    <div class="ruler" style="top:${SURF}px;height:${H - SURF}px"></div>`;
  for (let m = 0; m <= BOTTOM; m += 25) h += `<div class="tick${m % 100 ? "" : " big"}" style="top:${y(m)}px">${m % 100 ? "" : `<span>${m} m</span>`}</div>`;
  FACTS.forEach(([m, t], i) => h += `<div class="fact${i % 2 ? " r" : ""}" style="top:${y(m)}px;${i % 2 ? "right:96px" : "left:24px"}">${esc(t)}</div>`);
  TIERS.forEach((t, i) => h += `<div class="tline" style="top:${y(t.depth)}px;color:${t.color}"><span>${t.name} · ${t.pts}</span><svg viewBox="0 0 80 40" fill="currentColor">${ANIMALS[i]}</svg></div>`);
  // a little reef life near the surface
  [[6, 34], [86, 48]].forEach(([x, m]) => h += `<div class="deco" style="left:${x}%;top:${y(m) - 135}px">${LIMU}</div>`);
  [[18, 14], [72, 26], [30, 110], [64, 150]].forEach(([x, m], k) => h += `<div class="deco" style="left:${x}%;top:${y(m)}px">${FISH(k % 2 ? "#0b2a3a" : "#2a9d8f")}</div>`);
  const w = $("world"); w.innerHTML = h; w.style.height = H + "px";
}
buildWorld();
const camTo = m => { $("world").style.transform = `translateY(${(innerHeight / 2 - (SURF + m * PXM)).toFixed(1)}px)`; $("dDepth").textContent = fmt(Math.max(0, Math.round(m))) + " m"; };
function bubbles(n) {
  for (let k = 0; k < n; k++) {
    const b = document.createElement("i"); b.className = "bub";
    b.style.left = (innerWidth / 2 + Math.random() * 90 - 45) + "px";
    b.style.top = (innerHeight / 2 + 10) + "px";
    b.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
    b.style.animationDelay = Math.random() * .3 + "s";
    $("dive").appendChild(b); setTimeout(() => b.remove(), 1800);
  }
}

async function renderReveal(animate) {
  const run = ++revealRun;
  S.mode = "reveal";
  const r = S.results[S.results.length - 1], p = P[r.p];
  const before = ptsOf(S.results.slice(0, -1)), after = ptsOf(S.results);
  const d = $("dive"), tk = $("dToken"), card = $("dCard");
  d.hidden = false; card.hidden = true;
  tk.className = "dtoken"; tk.removeAttribute("data-tier"); tk.textContent = r.answer ? `“${r.answer}”` : (r.timeUp ? "Time's up" : "Skipped");
  $("dScore").textContent = before;
  fillCard(r, p);
  const go = animate && !reduced;
  camTo(-30);
  if (r.tier >= 0) {
    const target = TIERS[r.tier].depth;
    if (go) {
      await wait(500); if (run !== revealRun) return;
      SFX.splash();
      const dur = 1300 + target * 2.3, t0 = performance.now();
      SFX.descend(dur);
      let lastB = 0;
      await new Promise(res => {
        const step = now => {
          if (run !== revealRun) return res();
          const f = Math.min(1, (now - t0) / dur), e = f < .5 ? 4 * f ** 3 : 1 - (-2 * f + 2) ** 3 / 2;
          const m = -30 + (target + 30) * e;
          camTo(m);
          tierTint(tk, TIERS.reduce((k, t, i) => m >= t.depth - 1 ? i : k, -1));
          if (now - lastB > 260 && f < .92) { bubbles(2); SFX.bubble(); lastB = now; }
          f < 1 ? requestAnimationFrame(step) : res();
        };
        requestAnimationFrame(step);
      });
      if (run !== revealRun) return;
      await wait(550);
    } else camTo(target);
    tierTint(tk, r.tier);
    tk.classList.add("gone");
    SFX.land(r.tier);
    if (r.tier >= 3 && go) confetti();
  } else {
    camTo(-30);
    if (go) { tk.classList.add("float"); SFX.float(); await wait(1300); if (run !== revealRun) return; }
    else tk.classList.add("gone");
  }
  $("dScore").textContent = after;
  card.hidden = false;
  $("nextBtn").textContent = S.i >= PER_GAME ? "See your voyage" : "Sail on";
  setTimeout(() => $("nextBtn").focus({ preventScroll: true }), 50);
}

// The sinking answer box takes on the colour of each tier line it passes.
function tierTint(tk, i) {
  if (i < 0 || tk.dataset.tier === String(i)) return;
  tk.dataset.tier = i;
  tk.classList.remove("hit"); void tk.offsetWidth; tk.classList.add("hit");
}

const QUIPS = ["A common catch. Most people thought of it.", "A little deeper than most.", "Genuinely uncommon. Nice pull.", "Deep water. Few people come down here.", "Manō territory. Hardly anyone finds this one."];
function fillCard(r, p) {
  const t = TIERS[r.tier], a = $("dAnimal");
  if (t) {
    a.innerHTML = ANIMALS[r.tier]; a.style.color = t.color; a.style.display = "";
    $("dTier").textContent = t.name; $("dTier").style.color = t.color;
    $("dAns").textContent = `“${r.answer}”`;
    $("dPts").innerHTML = `<em>+${t.pts} pts</em> · sank ${fmt(t.depth)} m`;
    $("dQuip").textContent = QUIPS[r.tier];
  } else {
    a.style.display = "none";
    $("dTier").textContent = r.timeUp ? "Time's up" : "Skipped"; $("dTier").style.color = "var(--mute)";
    $("dAns").textContent = "Nothing sank this time.";
    $("dPts").innerHTML = "<em>+0 pts</em>";
    $("dQuip").textContent = "";
  }
  const hear = $("dHear"), said = r.answer && recordingOf(r.answer);
  hear.hidden = !said;
  if (said) { hear.setAttribute("aria-label", `Hear ${r.answer}`); hear.onclick = () => playVoice(r.answer); }
  const fact = factFor(r.p, r.answer);
  $("dFact").hidden = !fact;
  $("dFact").innerHTML = fact ? `<b>${fact.own ? "Did you know?" : `About ${esc(fact.name)}`}</b>${esc(fact.text)}` : "";
  const from = r.tier >= 4 ? [] : r.tier >= 0 ? [4, 3, 2, 1].filter(x => x > r.tier) : [0, 1, 2, 3, 4];
  const picks = [];
  for (const x of from) {
    shuffle(p.t[x], Math.random).slice(0, r.tier >= 0 && x === 4 ? 2 : 1).forEach(o => picks.push([o.split("|")[0], x]));
    if (picks.length >= 4) break;
  }
  $("dLead").textContent = r.tier >= 4 ? "Nothing sinks deeper than that." : r.tier >= 0 ? "Rarer answers that would have sunk deeper" : "Answers that would have worked";
  Missed.render($("dMissed"), p.q, r.tries, raw => depl(norm(raw)));
  $("dChips").innerHTML = picks.slice(0, 4).map(([n, x]) => `<span class="chip"><i style="background:${TIERS[x].color}"></i>${esc(n)}<small>${TIERS[x].name}</small></span>`).join("");
}

function next() {
  revealRun++;
  stopVoice();
  $("dive").hidden = true;
  const now = ptsOf(S.results), was = ptsOf(S.results.slice(0, -1));
  setVoyage(now);
  if (now > was) SFX.waves();
  if (islandIdx(now) > islandIdx(was) && S.i < PER_GAME) SFX.island();
  S.i >= PER_GAME ? endGame() : renderPrompt();
}

function endGame() {
  if (!S.practice) {
    const st = load();
    st.games = st.games || {};
    if (!st.games[S.day]) {
      st.games[S.day] = { order: S.order, results: S.results };
      st.streak = st.last === S.day - 1 ? (st.streak || 0) + 1 : 1;
      st.last = S.day;
      st.best = Math.max(st.best || 0, ptsOf(S.results));
      save(st);
    }
  }
  renderEnd();
}

function renderEnd() {
  const pts = ptsOf(S.results), isle = islandOf(pts), st = load(), i = islandIdx(pts), nxt = ISLANDS[i + 1];
  show("end");
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  if (!S.practice) window.Boards?.ended({ day: S.day, tiers: S.results.map(r => r.tier) });
  $("eDay").textContent = `Day ${S.day}`;
  $("eMode").textContent = S.practice ? "Practice" : "Today's voyage";
  $("eTitle").textContent = "Setting sail from Hawaiʻi Island…";
  $("eLine").textContent = "Your points carry the waʻa west.";
  $("sStreak").textContent = st.streak || 0;
  $("sBest").textContent = st.best ?? "—";
  $("eSum").innerHTML = S.results.map(r => {
    const t = TIERS[r.tier];
    return `<div><span class="sq" style="background:${t ? t.color : "#3f5f6c"}"></span><span class="q"><b>${esc(r.answer || "No answer")}${t ? " · " + t.name : ""}</b>${esc(P[r.p].q)}</span><span class="pts">${t ? "+" + t.pts : "0"}</span></div>`;
  }).join("");
  if (!S.practice) {
    const ms = new Date(today().getTime() + 864e5) - new Date();
    $("nextIn").textContent = `Next voyage in ${Math.floor(ms / 36e5)}h ${Math.floor(ms % 36e5 / 6e4)}m.`;
  } else $("nextIn").textContent = "Play again for 7 new questions. Extra rounds don't count toward your streak.";
  sailTo(pts, () => {
    $("eTitle").textContent = nxt ? `You sailed to ${isle.name}` : "You sailed the whole chain";
    $("eLine").textContent = nxt
      ? `${pts} points. ${nxt.at - pts} more would have reached ${nxt.name}.`
      : `${pts} points, all the way to Mokumanamana. A perfect voyage.`;
    if (!nxt) confetti();
    SFX.finale(!nxt);
  });
}

// End-of-game voyage: the waʻa sails from Hawaiʻi Island while the score counts up
// with it, strumming as each island is reached. A new run cancels an old one.
let sailRun = 0;
function sailTo(pts, done) {
  const run = ++sailRun, waa = $("waa"), sp = $("sPts");
  if (reduced || pts <= 0) { setVoyage(pts); sp.textContent = pts; return done(); }
  waa.classList.add("sailing");
  setVoyage(0); sp.textContent = 0;
  const dur = Math.min(7000, 1800 + pts * 7.5);
  let t0 = null, lastI = 0, shown = 0;
  SFX.waves();
  const step = now => {
    if (run !== sailRun || S.mode !== "end") { waa.classList.remove("sailing"); return; }
    t0 ??= now;
    const k = Math.min(1, (now - t0) / dur), e = (1 - Math.cos(Math.PI * k)) / 2, p = pts * e;
    setVoyage(p);
    const n = Math.round(p);
    if (n !== shown) { shown = n; sp.textContent = n; }
    const i = islandIdx(p);
    if (i > lastI) {
      lastI = i;
      const up = Math.pow(2, Math.min(i, 9) / 12 * 2);
      SFX.strum([392, 262, 330, 440].map(f => f * up));
      const lb = $("lb" + i); lb.classList.remove("pop"); void lb.getBBox(); lb.classList.add("pop");
      $("eTitle").textContent = `Passing ${ISLANDS[i].name}…`;
    }
    if (k < 1) return requestAnimationFrame(step);
    waa.classList.remove("sailing"); setVoyage(pts); sp.textContent = pts; done();
  };
  requestAnimationFrame(step);
}

// Add the game's address to shared results, but only on a public web page others can open.
const siteLink = () => location.protocol === "https:" && !window.claude && !/claude/.test(location.hostname) ? `\n${location.origin}${location.pathname}` : "";
function shareText() {
  const pts = ptsOf(S.results);
  return `Kamaʻāina ${S.practice ? "practice" : "Day " + S.day} · sailed to ${islandOf(pts).name}\n${S.results.map(r => r.tier >= 0 ? TIERS[r.tier].emoji : "🫧").join("")}\n${pts} points${siteLink()}`;
}
async function share() {
  const txt = shareText();
  try { await navigator.clipboard.writeText(txt); toastMsg("Copied. Paste it anywhere."); }
  catch { toastMsg(txt.replace(/\n/g, "  ")); }
}
function toastMsg(m) {
  const t = document.createElement("div"); t.className = "toast"; t.textContent = m;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
function confetti() {
  if (reduced) return;
  const cols = ["#c8323a", "#f2c14e", "#2a9d8f", "#fff3dc", "#ef7d5a"];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("i"); c.className = "confetti";
    c.style.left = 20 + Math.random() * 60 + "vw"; c.style.top = 30 + Math.random() * 10 + "vh";
    c.style.background = cols[i % cols.length]; c.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    c.style.animationDelay = Math.random() * .3 + "s";
    document.body.appendChild(c); setTimeout(() => c.remove(), 1900);
  }
}

// ---------- events ----------
$("tiersHome").innerHTML = $("tiersHow").innerHTML = tiersHTML();
$("startBtn").onclick = () => startGame(false);
$("practiceBtn").onclick = () => startGame(true);
$("againBtn").onclick = () => startGame(true);
$("ansForm").onsubmit = submit;
$("skipBtn").onclick = () => { left = 1; finishPrompt(null); };
$("nextBtn").onclick = next;
addEventListener("resize", () => { if (!$("dive").hidden && !$("dCard").hidden) { const r = S.results[S.results.length - 1]; camTo(r && r.tier >= 0 ? TIERS[r.tier].depth : -30); } });
$("shareBtn").onclick = share;
$("howBtn").onclick = () => { $("how").hidden = false; $("howClose").focus(); };
$("howClose").onclick = () => { $("how").hidden = true; const st = load(); st.seenHow = 1; save(st); };
$("how").onclick = e => { if (e.target.id === "how") $("howClose").click(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("how").hidden) $("howClose").click(); });
$("snd").onclick = () => {
  sound = !sound;
  $("snd").textContent = sound ? "Sound on" : "Sound off";
  $("snd").setAttribute("aria-pressed", sound);
  SFX.click();
  const st = load(); st.mute = !sound; save(st);
};

// ---------- boot (keeps a game in progress across page reloads) ----------
function start(data) {
  const st = load();
  if (st.mute) { sound = false; $("snd").textContent = "Sound off"; $("snd").setAttribute("aria-pressed", "false"); }
  renderHome();
  if (data && data.bank === BANK && data.order && data.order.length && data.day === dayNum() && data.mode !== "home") {
    S = { ...data, tried: [] }; delete S.bank;
    if (S.mode === "end" || S.i >= PER_GAME && S.mode !== "reveal") { S.i = PER_GAME; endGame(); }
    else if (S.mode === "reveal") renderReveal(false);
    else renderPrompt();
  } else if (!st.seenHow) $("how").hidden = false;
}
Missed.flush();
window.claude?.hot?.snapshot?.(() => ({ ...S, bank: BANK }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
