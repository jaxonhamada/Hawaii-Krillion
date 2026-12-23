// Leaderboards: today's players, island against island, school against school.
// Loaded after boards-data.js and before game.js. game.js calls Boards.view(screen, day) on every
// screen change and Boards.ended({day, tiers}) when a daily voyage is finished.
//
// Scores live in the database behind window.Backend (backend.js). Without a database the
// boards stay hidden, unless the page sets window.BOARDS_SAMPLE = true, which shows made-up scores.
window.Boards = (() => {
const D = window.BOARD_DATA, KEY = "kamaaina-boards-v1", NEED = 5, NAME_MAX = 20;
const ISLE = Object.fromEntries(D.islands), SCHOOL = Object.fromEntries(D.schools.map(s => [s[0], s[1]]));
const STATE = "Statewide";
const SAMPLE = !!window.BOARDS_SAMPLE;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const on = () => SAMPLE || !!window.Backend?.ready;
const rand = n => Math.floor(Math.random() * n);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const box = () => document.getElementById("boards");

// ---------- this browser's player: a random key, a made-up nickname and a crew ----------
const load = () => { try { const m = JSON.parse(localStorage.getItem(KEY)); return m?.name ? m : null; } catch { return null; } };
const store = me => { try { me ? localStorage.setItem(KEY, JSON.stringify(me)) : localStorage.removeItem(KEY); } catch {} };
const pick = a => a[rand(a.length)];
const newName = () => { let n; do n = `${pick(D.adjectives)} ${pick(D.animals)}`; while (n.length > NAME_MAX); return n; };
const tidy = s => String(s || "").normalize("NFC").replace(/\s+/g, " ").trim();
// The database makes the final call (game.board_clean_name). This only catches the simple cases early.
function nameProblem(n) {
  if (n.length < 2 || n.length > NAME_MAX) return `Names are 2 to ${NAME_MAX} letters long.`;
  if (!/^[A-Za-z0-9À-ÖØ-öø-ɏʻʼ‘’'._ -]+$/.test(n) || !/[A-Za-zÀ-ÖØ-öø-ɏ]/.test(n)) return "Use letters, numbers and spaces.";
  if (/\d{7}/.test(n.replace(/\D/g, ""))) return "Leave out phone numbers.";
  return "";
}
function newKey() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const h = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, "0")).join("");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20)}`;
}

let me = load(), draft = null, oops = "";
let screen = "home", day = 1, game = null; // game: today's finished voyage, if there is one
let open = false, tab = "players", isle = "", span = "day", data = null, status = "", run = 0;

// ---------- talking to the database ----------
const api = SAMPLE ? sampleApi() : {
  submit: a => Backend.rpc("boards_submit", a),
  read: a => Backend.rpc("boards_read", a),
  leave: a => Backend.rpc("boards_leave", a)
};
async function post() {
  if (!me || !game || me.posted === game.day && !me.changed) return;
  await api.submit({ p_key: me.key, p_day: game.day, p_tiers: game.tiers, p_name: me.name, p_island: me.island, p_school: me.school || null });
  if (me.posted !== game.day) me.sailed = { island: me.island, school: me.school }; // a name change keeps today's crew
  me.posted = game.day; me.changed = false; store(me);
}
async function refresh() {
  const r = ++run;
  keepForm();
  if (!data) status = "Loading the boards…";
  draw();
  try {
    try { await post(); } catch (e) {
      if (!/name not allowed/.test(e.message)) throw e;
      if (r === run) { draft = { ...me }; oops = "That name can't go on the boards. Try another."; }
    }
    const got = await api.read({ p_day: day, p_key: me ? me.key : null, p_island: isle || null });
    if (r !== run) return;
    data = got; status = "";
  } catch {
    if (r !== run) return;
    data = null; status = me && game && me.posted !== game.day ? "Your score didn't post. Check your connection and try again." : "The boards didn't load. Check your connection and try again.";
  }
  draw();
}

// ---------- drawing ----------
const crewId = kind => (me?.posted === day && me.sailed || me || {})[kind];
const seg = (name, now, opts, small) => `<div class="bseg${small ? " small" : ""}" role="group" aria-label="${name}">${opts.map(([v, t]) => `<button type="button" data-${name}="${v}" aria-pressed="${v === now}">${t}</button>`).join("")}</div>`;
const row = (cls, rk, nm, sub, sc, pct) => `<li class="${cls}"><span class="rk">${rk}</span><span class="nm">${esc(nm)}${sub ? `<small>${esc(sub)}</small>` : ""}</span><span class="sc">${sc}</span>${pct == null ? "" : `<span class="tr" aria-hidden="true"><i style="width:${Math.max(1, Math.min(100, pct)).toFixed(1)}%"></i></span>`}</li>`;

function playersHTML() {
  const where = isle === "away" ? "away from home" : isle ? `on ${ISLE[isle]}` : "in all Hawaiʻi", mine = data.players.find(p => p.me);
  let h = `<label class="bpick">Show<select id="bIsle"><option value="">All Hawaiʻi</option>${D.islands.map(([v, t]) => `<option value="${v}"${v === isle ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`;
  if (!data.players.length) return h + `<p class="bline">${isle ? `Nobody ${where} has posted a score yet today.` : "Nobody has posted a score yet today."}</p>`;
  if (mine) h += `<p class="bline">You're number ${mine.place} of ${plural(data.total, "player")} ${where} today.</p>`;
  return h + `<ol class="blist">${data.players.map((p, i) => row((p.me ? "me" : "") + (i >= 20 ? " gap" : ""), p.place, p.name + (p.me ? " (you)" : ""), isle ? "" : ISLE[p.island], p.points)).join("")}</ol>`;
}

// The rivalry in one line: my crew against the next one up, or the one chasing it.
function rivalry(list, kind, names) {
  const id = crewId(kind), i = list.findIndex(c => c.id === id), when = span === "day" ? "today" : "this week";
  if (!id) return kind === "school" ? "Pick your school to join its crew." : "";
  const my = names[id];
  if (i < 0 || list[i].points == null) {
    const n = NEED - (i < 0 ? 0 : list[i].players);
    return span === "day" && n > 0 ? `${my} needs ${n} more ${n === 1 ? "player" : "players"} to get on the board today.` : `${my} isn't on the board yet this week.`;
  }
  const gap = (a, b) => { const g = Math.round((a - b) * 10) / 10; return `${g} ${g === 1 ? "point" : "points"}`; };
  const up = list[i - 1], down = list[i + 1];
  if (up && up.points === list[i].points) return `${my} is tied with ${names[up.id]} ${when}.`;
  if (up) return `${my} is ${gap(up.points, list[i].points)} behind ${names[up.id]} ${when}.`;
  if (down && down.points != null) return down.points === list[i].points ? `${my} is tied with ${names[down.id]} for first ${when}.` : `${my} leads ${names[down.id]} by ${gap(list[i].points, down.points)} ${when}.`;
  return `${my} is alone at the top ${when}.`;
}
function crewsHTML(kind) {
  const names = kind === "island" ? ISLE : SCHOOL, list = data[kind + "s"][span].filter(c => names[c.id]), id = crewId(kind);
  const ranked = list.filter(c => c.points != null), waiting = list.filter(c => c.points == null).sort((a, b) => (b.id === id) - (a.id === id));
  const top = ranked[0]?.points || 1, line = rivalry(list, kind, names);
  const place = c => 1 + ranked.filter(x => x.points > c.points).length;
  let shown = ranked.slice(0, 20); const mine = ranked.find(c => c.id === id);
  if (mine && !shown.includes(mine)) shown = shown.concat(mine);
  let h = seg("span", span, [["day", "Today"], ["week", "This week"]], true);
  if (line) h += `<p class="bline">${esc(line)}</p>`;
  h += `<p class="bnote">${kind === "island" ? "Average score of everyone sailing for the island." : "Average of each school's best 5 scores, so more players can only help."} ${span === "week" ? "The week adds up each day's score, Sunday to Saturday." : `It takes ${NEED} players to get on the board.`}</p>`;
  if (!ranked.length) h += `<p class="bnote">No ${kind} has ${NEED} players yet ${span === "day" ? "today" : "this week"}.</p>`;
  h += `<ol class="blist">${shown.map((c, i) => row((c.id === id ? "me" : "") + (i >= 20 ? " gap" : ""), place(c), names[c.id], span === "day" ? plural(c.players, "player") : "", c.points, c.points / top * 100)).join("")}`;
  if (span === "day") h += waiting.slice(0, 6).map(c => row((c.id === id ? "me " : "") + "wait", "–", names[c.id], `${c.players} of ${NEED} players`, "")).join("");
  h += "</ol>";
  if (mine) h += `<div class="blinks"><button class="link" type="button" data-act="challenge">Copy a challenge to send</button></div>`;
  return h;
}

function formHTML() {
  const f = draft, groups = [...D.islands.filter(i => i[0] !== "away"), ["state", STATE]];
  const opt = (v, t, now) => `<option value="${v}"${v === now ? " selected" : ""}>${esc(t)}</option>`;
  const posted = me && game && me.posted === game.day;
  return `<form class="card bform" id="bForm">
    <h2>${me ? "Change your crew" : "Sail for your island"}</h2>
    <p>${me ? (posted ? "A new name shows right away. Today's score stays with the crew you posted it for, so a new crew starts with your next voyage." : "Changes count from your next posted score.") : "Post your daily score for your island and your school. Five players put a school on the board."}</p>
    <label for="bName">Name <small>Everyone can see it, so use a nickname, not your full name.</small></label>
    <div class="bname"><input id="bName" type="text" maxlength="${NAME_MAX}" autocomplete="off" spellcheck="false" placeholder="Type a name" value="${esc(f.name || "")}"${oops ? ' aria-invalid="true"' : ""} aria-describedby="bOops"><button class="ghost" type="button" data-act="reroll">Pick one for me</button></div>
    <p class="boops" id="bOops" role="alert">${esc(oops)}</p>
    <label>Island<select id="bIsland" required>${opt("", "Choose your island", f.island || "")}${D.islands.map(([v, t]) => opt(v, t, f.island)).join("")}</select></label>
    <label>What school you grad? <small>Or go to now. You can leave this blank.</small><select id="bSchool">${opt("", "No school", f.school || "")}${groups.map(([g, t]) => { const s = D.schools.filter(x => x[2] === g).sort((a, b) => a[1].replace(/^ʻ/, "").localeCompare(b[1].replace(/^ʻ/, ""), "haw")); return s.length ? `<optgroup label="${esc(t)}">${s.map(x => opt(x[0], x[1], f.school)).join("")}</optgroup>` : ""; }).join("")}</select></label>
    <p class="bnote">We keep your name, island, school and score, and delete scores after 35 days. Your school is never shown next to your name.</p>
    <div class="row"><button class="btn" type="submit">${me ? "Save" : game ? "Post my score" : "Join the boards"}</button>${me ? `<button class="ghost" type="button" data-act="cancel">Cancel</button>` : ""}</div>
    ${me ? `<button class="link" type="button" data-act="leave">Leave the boards and delete my scores</button>` : ""}
  </form>`;
}

function draw() {
  const el = box(); if (!el) return;
  const show = on() && (screen === "end" || screen === "home" && open);
  el.hidden = !show;
  const hb = document.getElementById("boardsBtn");
  if (hb) { hb.hidden = !on(); hb.setAttribute("aria-expanded", open); }
  if (!show) return;
  if (!me && !draft) draft = {};
  let body = status ? `<p class="bline" role="status">${esc(status)}</p>${data || /^Loading/.test(status) ? "" : `<div class="row"><button class="ghost" type="button" data-act="retry">Try again</button></div>`}`
    : data ? (tab === "players" ? playersHTML() : crewsHTML(tab === "islands" ? "island" : "school")) : "";
  el.innerHTML = `${draft ? formHTML() + '<div style="height:28px"></div>' : ""}
    <div class="bhead"><h2>Leaderboards</h2>${SAMPLE ? '<span class="bsample">Sample scores, for preview</span>' : ""}</div>
    ${seg("tab", tab, [["players", "Players"], ["islands", "Island vs island"], ["schools", "School vs school"]])}
    ${body}
    ${me && !draft ? `<div class="blinks"><button class="link" type="button" data-act="edit">${esc(me.name)}, sailing for ${esc([ISLE[me.island], SCHOOL[me.school]].filter(Boolean).join(" and "))}. Change name or crew</button></div>` : ""}`;
}

function keepForm() { // typed choices survive a redraw
  const i = document.getElementById("bIsland"), s = document.getElementById("bSchool");
  if (draft && i) { draft.name = document.getElementById("bName").value; draft.island = i.value; draft.school = s.value; }
}
function redraw(focus) { keepForm(); draw(); if (focus) box().querySelector(focus)?.focus({ preventScroll: true }); }

function say(m) {
  const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = m;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
async function challenge() {
  const kind = tab === "islands" ? "island" : "school", names = kind === "island" ? ISLE : SCHOOL;
  const txt = `Kamaʻāina, daily Hawaiʻi trivia: ${rivalry(data[kind + "s"][span], kind, names)} Who you sailing for?`;
  try { await navigator.clipboard.writeText(txt); say("Copied. Paste it anywhere."); } catch { say(txt); }
}
async function leave() {
  try { await api.leave({ p_key: me.key }); } catch { return say("That didn't go through, so your scores are still up. Try again."); }
  me = null; store(null); draft = null; data = null; say("Your scores are deleted."); refresh();
}

function wire() {
  const el = box(); if (!el) return;
  el.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tab) { tab = b.dataset.tab; return redraw(`[data-tab=${tab}]`); }
    if (b.dataset.span) { span = b.dataset.span; return redraw(`[data-span=${span}]`); }
    const act = b.dataset.act;
    if (act === "reroll") { keepForm(); draft.name = newName(); oops = ""; draw(); el.querySelector("[data-act=reroll]").focus({ preventScroll: true }); }
    if (act === "edit") { draft = { ...me }; oops = ""; draw(); document.getElementById("bForm").scrollIntoView({ block: "nearest" }); document.getElementById("bName").focus({ preventScroll: true }); }
    if (act === "cancel") { draft = null; oops = ""; draw(); el.querySelector("[data-act=edit]")?.focus({ preventScroll: true }); }
    if (act === "leave") leave();
    if (act === "retry") refresh();
    if (act === "challenge") challenge();
  });
  el.addEventListener("submit", e => {
    e.preventDefault(); keepForm();
    draft.name = tidy(draft.name); oops = nameProblem(draft.name);
    if (oops) { draw(); return document.getElementById("bName").focus({ preventScroll: true }); }
    if (!ISLE[draft.island]) return;
    me = { ...me, changed: true, key: me?.key || newKey(), name: draft.name, island: draft.island, school: draft.school || "" };
    store(me); draft = null;
    tab = "players"; isle = "";
    refresh().then(() => (draft ? document.getElementById("bName") : el.querySelector(`[data-tab=${tab}]`))?.focus({ preventScroll: true }));
  });
  el.addEventListener("change", e => {
    if (e.target.id !== "bIsle") return;
    isle = e.target.value; keepForm();
    refresh().then(() => document.getElementById("bIsle")?.focus({ preventScroll: true }));
  });
  const hb = document.getElementById("boardsBtn");
  if (hb) hb.onclick = () => { open = !open; open ? refresh() : draw(); };
}
wire();

// ---------- sample scores for previews: same rules as the SQL, kept in this browser only ----------
function sampleApi() {
  const rnd = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const PTS = [10, 30, 60, 85, 100], mine = {};
  const homes = { oahu: 46, hawaii: 21, maui: 17, kauai: 13, molokai: 6, lanai: 3, away: 12 };
  const crewSchools = { oahu: ["farrington", "kahuku", "mckinley", "mililani", "punahou", "iolani", "waianae", "ks-kapalama"], hawaii: ["hilo", "waiakea", "konawaena"], maui: ["baldwin", "lahainaluna", "maui-high"], kauai: ["kapaa", "kauai-high"], molokai: ["molokai-high"], lanai: ["lanai-high"] };
  const first = ["Kai", "Leilani", "Makoa", "Tita", "Uncle Bo", "Auntie Nani", "Braddah J", "Keoni", "Mele", "Noa", "Pua", "Ikaika", "Malia", "Koa", "Kawika", "Sis", "Tutu Kane", "Nalani"];
  const sampleName = r => r() < .7 ? first[Math.floor(r() * first.length)] + (r() < .5 ? " " + (1 + Math.floor(r() * 98)) : "") : `${D.adjectives[Math.floor(r() * 24)]} ${D.animals[Math.floor(r() * 24)]}`;
  function dayRows(d) {
    const r = rnd(d * 7919 + 5), rows = [];
    for (const [island, n] of Object.entries(homes)) for (let i = 0; i < n; i++) {
      const few = crewSchools[island] || crewSchools.oahu;
      let pts = 0; for (let q = 0; q < 7; q++) { const x = r(); pts += x < .1 ? 0 : PTS[Math.min(4, Math.floor(r() * r() * 6))]; }
      rows.push({ name: sampleName(r), island, school: r() < .85 ? few[Math.floor(r() * few.length)] : null, points: pts });
    }
    if (mine[d]) rows.push(mine[d]);
    return rows;
  }
  const crewDay = (kind, d) => {
    const by = {}; dayRows(d).forEach(s => { if (s[kind]) (by[s[kind]] ||= []).push(s.points); });
    return Object.entries(by).map(([id, p]) => {
      const n = p.length, use = kind === "school" ? p.sort((a, b) => b - a).slice(0, 5) : p;
      return { id, players: n, points: n >= NEED ? Math.round(use.reduce((a, b) => a + b, 0) / use.length * 10) / 10 : null };
    });
  };
  const crews = (kind, a, b) => {
    const t = {}; for (let d = a; d <= b; d++) crewDay(kind, d).forEach(c => { const x = t[c.id] ||= { id: c.id, players: 0, points: null }; x.players = Math.max(x.players, c.players); if (c.points != null) x.points = Math.round(((x.points || 0) + c.points) * 10) / 10; });
    return Object.values(t).sort((x, y) => (y.points ?? -1) - (x.points ?? -1) || y.players - x.players);
  };
  const put = (d, a) => {
    mine[d] ||= { me: true, island: a.p_island, school: a.p_school, points: a.p_tiers.reduce((x, t) => x + (PTS[t] || 0), 0) };
    mine[d].name = a.p_name;
  };
  return {
    submit: async a => put(a.p_day, a),
    leave: async () => { for (const d in mine) delete mine[d]; },
    read: async a => {
      // After a reload the sample store is empty, so put back a score this browser already posted.
      if (me && game && me.posted === a.p_day && !mine[a.p_day]) put(a.p_day, { p_name: me.name, p_island: me.sailed.island, p_school: me.sailed.school, p_tiers: game.tiers });
      const rows = dayRows(a.p_day).filter(p => !a.p_island || p.island === a.p_island).sort((x, y) => y.points - x.points || !!y.me - !!x.me), wk = a.p_day - (a.p_day - 1) % 7;
      const ranked = rows.map(p => ({ ...p, school: undefined, place: 1 + rows.filter(o => o.points > p.points).length }));
      return { total: rows.length, players: ranked.filter((p, i) => i < 20 || p.me), islands: { day: crews("island", a.p_day, a.p_day), week: crews("island", wk, a.p_day) }, schools: { day: crews("school", a.p_day, a.p_day), week: crews("school", wk, a.p_day) } };
    }
  };
}

return {
  view(id, d) {
    if (d !== day) { day = d; data = null; game = null; }
    const was = screen; screen = id;
    if (id !== "home") open = false;
    if (on() && id === "end" && was !== "end") refresh(); else redraw();
  },
  ended(g) { game = g; if (on() && screen === "end") refresh(); }
};
})();
