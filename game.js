{
// Rarity tiers, most common to most revered. Depth is how far the answer sinks.
const TIERS = [
  { name: "Iʻa", en: "reef fish", pts: 10, depth: 20, color: "var(--t0)", emoji: "🐟" },
  { name: "Heʻe", en: "octopus", pts: 30, depth: 120, color: "var(--t1)", emoji: "🐙" },
  { name: "Honu", en: "sea turtle", pts: 60, depth: 290, color: "var(--t2)", emoji: "🐢" },
  { name: "Koholā", en: "humpback whale", pts: 85, depth: 600, color: "var(--t3)", emoji: "🐋" },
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

// ---------- daily seed ----------
const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const dayNum = () => Math.max(1, Math.round((today() - LAUNCH) / 864e5) + 1);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const dailySet = n => shuffle(P.map((_, i) => i), rng(n * 9973 + 17)).slice(0, PER_GAME);

// ---------- storage ----------
const KEY = "makai-v1";
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }

// ---------- state ----------
let S = { mode: "home", practice: false, day: dayNum(), order: [], i: 0, results: [], tried: [] };
let timer = null, left = SECONDS, sound = true, audio = null, revealRun = 0;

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
  $("pts").textContent = `${pts} point${pts === 1 ? "" : "s"}`;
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

// ---------- sound ----------
function tone(freqs, dur = .12, type = "triangle") {
  if (!sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    let t = audio.currentTime;
    freqs.forEach(f => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur); t += dur * .8;
    });
  } catch {}
}
function bloop(depthFrac) {
  if (!sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime;
    o.type = "sine"; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(140 - depthFrac * 60, t + 1.4);
    g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.5);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1.5);
  } catch {}
}

// ---------- views ----------
function show(id) {
  for (const s of ["home", "play", "reveal", "end"]) $(s).hidden = s !== id;
  S.mode = id;
}
const tiersHTML = () => TIERS.map((t, i) => `<div class="tier t${i}" style="background:${t.color}"><b>${t.pts}</b><small>${t.name}</small></div>`).join("");

function renderHome() {
  const d = dayNum();
  $("dayline").textContent = `Day ${d} · Hawaiʻi, daily`;
  $("homeDay").textContent = `Day ${d}`;
  $("startBtn").textContent = load().games?.[d] ? "See today's voyage" : "Start today's voyage";
  setVoyage(0);
  show("home");
}

function startGame(practice) {
  const d = dayNum(), st = load();
  if (!practice && st.games?.[d]) { S = { ...S, practice: false, day: d, order: st.games[d].order, results: st.games[d].results, i: PER_GAME }; return renderEnd(); }
  const daily = dailySet(d);
  const order = practice ? shuffle(P.map((_, i) => i).filter(i => !daily.includes(i)), Math.random).slice(0, PER_GAME) : daily;
  S = { mode: "play", practice, day: d, order, i: 0, results: [], tried: [] };
  tone([392, 523]);
  renderPrompt();
}

function renderPrompt() {
  const pi = S.order[S.i];
  show("play");
  $("pNum").textContent = `${S.practice ? "Practice · " : ""}${S.i + 1} of ${PER_GAME}`;
  $("pQ").textContent = P[pi].q;
  $("hint").textContent = "";
  S.tried = S.tried || [];
  drawTried();
  $("ansIn").value = "";
  setVoyage(ptsOf(S.results));
  left = SECONDS; tick();
  clearInterval(timer);
  timer = setInterval(() => { left -= .25; tick(); if (left <= 0) finishPrompt(null); }, 250);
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
  tone([180], .14, "square");
}

function finishPrompt(m) {
  clearInterval(timer);
  S.results.push({ p: S.order[S.i], tier: m ? m.tier : -1, answer: m ? m.show : null, timeUp: !m && left <= 0 });
  S.tried = [];
  S.i++;
  renderReveal(true);
}

// ---------- reveal with the sinking animation ----------
$("bands").innerHTML = TIERS.map((t, i) =>
  `<div class="band" id="band${i}" style="top:${i * 20}%"><span class="nm"><b style="color:${t.color}">${t.pts}</b>${t.name} · ${fmt(t.depth)} m</span><svg viewBox="0 0 80 40" fill="currentColor" style="color:${t.color}">${ANIMALS[i]}</svg></div>`).join("");

function bubbles(n) {
  const oc = $("ocean"), tk = $("token");
  for (let k = 0; k < n; k++) {
    const b = document.createElement("i"); b.className = "bub";
    b.style.left = (tk.offsetLeft + (Math.random() * 80 - 40)) + "px";
    b.style.top = (tk.offsetTop + 10) + "px";
    b.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
    b.style.animationDelay = Math.random() * .3 + "s";
    oc.appendChild(b); setTimeout(() => b.remove(), 1800);
  }
}
function countDepth(to, ms) {
  const el = $("depth"), t0 = performance.now();
  const step = now => {
    const f = Math.min(1, (now - t0) / ms), e = 1 - (1 - f) ** 3;
    el.textContent = fmt(Math.round(to * e)) + " m";
    if (f < 1 && S.mode === "reveal") requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

async function renderReveal(animate) {
  const run = ++revealRun;
  const r = S.results[S.results.length - 1], p = P[r.p];
  const before = ptsOf(S.results.slice(0, -1)), after = ptsOf(S.results);
  show("reveal");
  $("rNum").textContent = `${S.results.length} of ${PER_GAME}`;
  $("rPts").textContent = `${before} points`;
  $("rQ").textContent = p.q;
  $("result").classList.remove("on");
  $("nextBtn").textContent = S.i >= PER_GAME ? "See your voyage" : "Next prompt";
  TIERS.forEach((_, i) => $("band" + i).classList.remove("hit"));
  setVoyage(before);

  const tk = $("token");
  $("tokenTxt").textContent = r.answer || (r.timeUp ? "Time's up" : "Skipped");
  tk.className = "token"; tk.style.top = "-50px"; $("depth").textContent = "0 m";
  fillResult(r, p);

  const go = animate && !reduced;
  if (r.tier >= 0) {
    const target = (r.tier * 20 + 10) + "%";
    if (go) {
      void tk.offsetWidth;
      tk.classList.add("sink");
      tk.style.top = `calc(${target} - 18px)`;
      bloop(r.tier / 4);
      countDepth(TIERS[r.tier].depth, 1500);
      bubbles(5); setTimeout(() => run === revealRun && bubbles(4), 600);
      await wait(1500);
      if (run !== revealRun) return;
    } else {
      tk.style.top = `calc(${target} - 18px)`;
      $("depth").textContent = fmt(TIERS[r.tier].depth) + " m";
    }
    $("band" + r.tier).classList.add("hit");
    tone(r.tier >= 3 ? [523, 659, 784, 1047] : [523, 659], .12);
    if (r.tier >= 3 && go) confetti();
  } else {
    tk.classList.add("float");
    if (go) tone([220, 175], .16, "sine");
    if (go) { await wait(900); if (run !== revealRun) return; }
  }
  $("result").classList.add("on");
  $("rPts").textContent = `${after} points`;
  setVoyage(after);
  setTimeout(() => $("nextBtn").focus({ preventScroll: true }), 50);
}

function fillResult(r, p) {
  const b = $("rBadge");
  if (r.tier >= 0) {
    const t = TIERS[r.tier];
    b.textContent = t.name; b.style.background = t.color; b.className = "badge t" + r.tier;
    $("rGot").textContent = `+${t.pts} · ${r.answer}`;
  } else {
    b.textContent = r.timeUp ? "Time" : "Skipped"; b.style.background = "#3f5f6c"; b.className = "badge";
    $("rGot").textContent = "+0";
  }
  const from = r.tier >= 4 ? [] : r.tier >= 0 ? [4, 3, 2, 1].filter(t => t > r.tier) : [0, 1, 2, 3, 4];
  const picks = [];
  for (const t of from) {
    shuffle(p.t[t], Math.random).slice(0, r.tier >= 0 && t === 4 ? 2 : 1).forEach(o => picks.push([o.split("|")[0], t]));
    if (picks.length >= 4) break;
  }
  $("rLead").textContent = r.tier >= 4 ? "Manō, the deepest tier. Nothing sinks further than that." : r.tier >= 0 ? "Rarer answers that would have sunk deeper" : "Answers that would have worked";
  $("rChips").innerHTML = picks.slice(0, 4).map(([n, t]) => `<span class="chip"><i style="background:${TIERS[t].color}"></i>${esc(n)}<small>${TIERS[t].name}</small></span>`).join("");
}

function next() { S.i >= PER_GAME ? endGame() : renderPrompt(); }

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
  setVoyage(pts);
  $("eDay").textContent = `Day ${S.day}`;
  $("eMode").textContent = S.practice ? "Practice" : "Today's voyage";
  $("eTitle").textContent = nxt ? `You sailed to ${isle.name}` : "You sailed the whole chain";
  $("eLine").textContent = nxt
    ? `${pts} points. ${nxt.at - pts} more would have reached ${nxt.name}.`
    : `${pts} points, all the way to Mokumanamana. A perfect voyage.`;
  $("sPts").textContent = pts;
  $("sStreak").textContent = st.streak || 0;
  $("sBest").textContent = st.best ?? "—";
  $("eSum").innerHTML = S.results.map(r => {
    const t = TIERS[r.tier];
    return `<div><span class="sq" style="background:${t ? t.color : "#3f5f6c"}"></span><span class="q"><b>${esc(r.answer || "No answer")}${t ? " · " + t.name : ""}</b>${esc(P[r.p].q)}</span><span class="pts">${t ? "+" + t.pts : "0"}</span></div>`;
  }).join("");
  if (!S.practice) {
    const ms = new Date(today().getTime() + 864e5) - new Date();
    $("nextIn").textContent = `Next voyage in ${Math.floor(ms / 36e5)}h ${Math.floor(ms % 36e5 / 6e4)}m.`;
  } else $("nextIn").textContent = "Practice rounds don't count toward your streak.";
  if (!nxt) confetti();
}

function shareText() {
  const pts = ptsOf(S.results);
  return `Makai ${S.practice ? "practice" : "Day " + S.day} · sailed to ${islandOf(pts).name}\n${S.results.map(r => r.tier >= 0 ? TIERS[r.tier].emoji : "🫧").join("")}\n${pts} points`;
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
$("shareBtn").onclick = share;
$("howBtn").onclick = () => { $("how").hidden = false; $("howClose").focus(); };
$("howClose").onclick = () => { $("how").hidden = true; const st = load(); st.seenHow = 1; save(st); };
$("how").onclick = e => { if (e.target.id === "how") $("howClose").click(); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("how").hidden) $("howClose").click(); });
$("snd").onclick = () => {
  sound = !sound;
  $("snd").textContent = sound ? "Sound on" : "Sound off";
  $("snd").setAttribute("aria-pressed", sound);
  const st = load(); st.mute = !sound; save(st);
};

// ---------- boot (keeps a game in progress across page reloads) ----------
function start(data) {
  const st = load();
  if (st.mute) { sound = false; $("snd").textContent = "Sound off"; $("snd").setAttribute("aria-pressed", "false"); }
  renderHome();
  if (data && data.order && data.order.length && data.day === dayNum() && data.mode !== "home") {
    S = { ...data, tried: [] };
    if (S.mode === "end" || S.i >= PER_GAME && S.mode !== "reveal") { S.i = PER_GAME; endGame(); }
    else if (S.mode === "reveal") renderReveal(false);
    else renderPrompt();
  } else if (!st.seenHow) $("how").hidden = false;
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
