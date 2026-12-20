{
const TIERS = [
  { name: "Myna", pts: 10, color: "var(--t0)", sq: "🟩" },
  { name: "Nēnē", pts: 30, color: "var(--t1)", sq: "🟨" },
  { name: "Honu", pts: 60, color: "var(--t2)", sq: "🟧" },
  { name: "Koholā", pts: 85, color: "var(--t3)", sq: "🟥" },
  { name: "Menehune", pts: 100, color: "var(--t4)", sq: "🟦" }
];
const BASE_FT = 9200, SUMMIT_FT = 13803, FT_PER_PT = 8, PER_GAME = 7, SECONDS = 30;
const LAUNCH = new Date(2026, 11, 20); // Day 1, local time
const LANDMARKS = [
  [9200, "Hale Pōhaku"], [10000, "Silversword slope"], [10800, "Cinder cones"],
  [11600, "Ice age moraine"], [12400, "Keanakākoʻi quarry"], [13020, "Lake Waiau"],
  [13600, "Observatory row"], [13803, "Puʻu Wēkiu summit"]
];
const P = window.PROMPTS;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => n.toLocaleString("en-US");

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
const KEY = "mauka-v1";
function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} }

// ---------- state ----------
let S = { mode: "home", practice: false, day: dayNum(), order: [], i: 0, results: [], tried: [] };
let timer = null, left = SECONDS, sound = true, audio = null;

const ptsOf = res => res.reduce((a, r) => a + (r.tier >= 0 ? TIERS[r.tier].pts : 0), 0);
const feetOf = pts => Math.min(SUMMIT_FT, BASE_FT + pts * FT_PER_PT);
const placeOf = ft => LANDMARKS.filter(l => ft >= l[0]).pop()[1];

// ---------- scene ----------
const trail = document.getElementById("trail"), marker = $("marker");
function setAltitude(ft) {
  $("feet").textContent = fmt(ft) + " ft";
  $("where").textContent = placeOf(ft);
  const p = (ft - BASE_FT) / (SUMMIT_FT - BASE_FT);
  const pt = trail.getPointAtLength(trail.getTotalLength() * Math.max(0, Math.min(1, p)));
  marker.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
}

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

// ---------- views ----------
function show(id) {
  for (const s of ["home", "play", "reveal", "end"]) $(s).hidden = s !== id;
  S.mode = id;
}
function tiersHTML() {
  return TIERS.map((t, i) => `<div class="tier t${i}" style="background:${t.color}"><b>${t.pts}</b><small>${t.name}</small></div>`).join("");
}

function renderHome() {
  const d = dayNum();
  $("dayline").textContent = `Day ${d} · Hawaiʻi, daily`;
  $("homeDay").textContent = `Day ${d}`;
  const st = load();
  $("startBtn").textContent = st.games?.[d] ? "See today's climb" : "Start today's climb";
  setAltitude(BASE_FT);
  show("home");
}

function startGame(practice) {
  const d = dayNum();
  const st = load();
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
  setAltitude(feetOf(ptsOf(S.results)));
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
function drawTried() {
  $("tried").innerHTML = S.tried.map(t => `<span>${esc(t)}</span>`).join("");
}

function submit(e) {
  e.preventDefault();
  const raw = $("ansIn").value.trim();
  if (!raw || S.mode !== "play") return;
  const m = match(S.order[S.i], raw);
  if (m) return finishPrompt(m);
  S.tried.push(raw); drawTried();
  $("hint").textContent = "Not on the trail. Try another.";
  $("ansIn").value = "";
  const f = $("ansForm"); f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake");
  tone([180], .14, "square");
}

function finishPrompt(m) {
  clearInterval(timer);
  const pi = S.order[S.i];
  S.results.push({ p: pi, tier: m ? m.tier : -1, answer: m ? m.show : null });
  S.tried = [];
  S.i++;
  renderReveal();
}

function renderReveal() {
  const r = S.results[S.results.length - 1], p = P[r.p];
  const ft = feetOf(ptsOf(S.results));
  show("reveal");
  $("rNum").textContent = `${S.results.length} of ${PER_GAME}`;
  $("rFeet").textContent = fmt(ft) + " ft";
  $("rQ").textContent = p.q;
  const b = $("rBadge");
  if (r.tier >= 0) {
    const t = TIERS[r.tier];
    b.textContent = t.name; b.style.background = t.color; b.className = "badge t" + r.tier;
    $("rGot").textContent = `+${t.pts} · ${r.answer}`;
    tone(r.tier >= 3 ? [523, 659, 784, 1047] : [523, 659], .12);
    if (r.tier >= 3) confetti();
  } else {
    b.textContent = left <= 0 ? "Time" : "Skipped"; b.style.background = "#4d5f55"; b.className = "badge";
    $("rGot").textContent = "+0";
    tone([220, 175], .16, "sine");
  }
  // Suggestions: rarer answers (or one per tier on a miss)
  const from = r.tier >= 4 ? [] : r.tier >= 0 ? [4, 3, 2, 1].filter(t => t > r.tier) : [0, 1, 2, 3, 4];
  const picks = [];
  for (const t of from) {
    const opts = shuffle(p.t[t], Math.random).slice(0, r.tier >= 0 ? (t === 4 ? 2 : 1) : 1);
    opts.forEach(o => picks.push([o.split("|")[0], t]));
    if (picks.length >= 4) break;
  }
  $("rLead").textContent = r.tier >= 4 ? "The rarest tier. Nothing climbs higher than that." : r.tier >= 0 ? "Rarer answers that would have climbed higher" : "Answers that would have worked";
  $("rChips").innerHTML = picks.slice(0, 4).map(([n, t]) => `<span class="chip"><i style="background:${TIERS[t].color}"></i>${esc(n)}<small>${TIERS[t].name}</small></span>`).join("");
  $("nextBtn").textContent = S.i >= PER_GAME ? "See your climb" : "Next prompt";
  setAltitude(ft);
  setTimeout(() => $("nextBtn").focus({ preventScroll: true }), 50);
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
      st.best = Math.max(st.best || 0, feetOf(ptsOf(S.results)));
      save(st);
    }
  }
  renderEnd();
}

function renderEnd() {
  const pts = ptsOf(S.results), ft = feetOf(pts), st = load();
  show("end");
  setAltitude(ft);
  $("eDay").textContent = `Day ${S.day}`;
  $("eMode").textContent = S.practice ? "Practice" : "Today's climb";
  $("eTitle").textContent = ft >= SUMMIT_FT ? "You summited Mauna Kea" : `You reached ${placeOf(ft)}`;
  $("eLine").textContent = ft >= SUMMIT_FT
    ? `${fmt(ft)} ft, standing on Puʻu Wēkiu above the clouds.`
    : `${fmt(ft)} ft. ${fmt(Math.ceil((SUMMIT_FT - ft) / FT_PER_PT))} more points would have put you on the summit.`;
  $("sPts").textContent = pts;
  $("sStreak").textContent = st.streak || 0;
  $("sBest").textContent = st.best ? fmt(st.best) : "—";
  $("eSum").innerHTML = S.results.map(r => {
    const t = TIERS[r.tier];
    return `<div><span class="sq" style="background:${t ? t.color : "#4d5f55"}"></span><span class="q"><b>${esc(r.answer || "No answer")}</b>${esc(P[r.p].q)}</span><span class="pts">${t ? "+" + t.pts : "0"}</span></div>`;
  }).join("");
  if (!S.practice) {
    const ms = new Date(today().getTime() + 864e5) - new Date();
    const h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4);
    $("nextIn").textContent = `Next climb in ${h}h ${m}m.`;
  } else $("nextIn").textContent = "Practice rounds don't count toward your streak.";
  if (ft >= SUMMIT_FT) confetti();
}

function shareText() {
  const pts = ptsOf(S.results), ft = feetOf(pts);
  return `Mauka ${S.practice ? "practice" : "Day " + S.day} · ${fmt(ft)} ft\n${S.results.map(r => r.tier >= 0 ? TIERS[r.tier].sq : "⬛").join("")}\n${pts} points · ${placeOf(ft)}`;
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
  const cols = ["#d9622b", "#e3a72f", "#6a8a63", "#f3e9d2", "#3d5f82"];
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
    if (S.mode === "end" || S.i >= PER_GAME) { S.i = PER_GAME; endGame(); }
    else if (S.mode === "reveal") renderReveal();
    else renderPrompt();
  } else if (!st.seenHow) $("how").hidden = false;
}
window.claude?.hot?.snapshot?.(() => S);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
