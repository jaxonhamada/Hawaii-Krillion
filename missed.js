// "That should count": players flag a guess that didn't score, so real gaps in the answer
// lists get found. Flags wait in localStorage until the server has them, so a flag made
// offline is sent on a later visit. With no database set in backend.js, no buttons are shown.
window.Missed = (() => {
  const KEY = "kamaaina-missed", KEEP = 200;
  const MAX = 80; // the longest answer the server accepts
  let sending = null;

  // { "<question>\n<answer key>": { q, a, k, sent } }
  let memory = {};
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return memory; } };
  const write = d => {
    const keys = Object.keys(d);
    // Forget the oldest delivered flags first; they are only kept to show "Sent".
    keys.filter(k => d[k].sent).slice(0, Math.max(0, keys.length - KEEP)).forEach(k => delete d[k]);
    memory = d;
    try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
  };
  const id = (q, k) => `${q}\n${k}`;

  async function sendAll() {
    for (const [key, f] of Object.entries(read())) {
      if (f.sent) continue;
      let done = true;
      try {
        done = await Backend.rpc("report_missed_answer",
          { p_player: Backend.player(), p_prompt: f.q, p_answer: f.a, p_answer_key: f.k }) !== "limit";
      } catch (e) {
        // A 400 means the server will never take this one, so don't keep retrying it.
        if (e.status !== 400) return;
      }
      if (!done) return; // over today's limit: try again another day
      const d = read();
      if (d[key]) { d[key].sent = true; write(d); }
    }
  }
  const flush = () => {
    if (!window.Backend?.ready) return Promise.resolve();
    return sending = (sending || Promise.resolve()).then(sendAll).catch(() => {});
  };

  function flag(q, a, k) {
    const d = read();
    d[id(q, k)] ??= { q, a, k, sent: false };
    write(d);
    return flush();
  }

  return {
    flush,
    // Fill `box` with one button per guess. `tries` is what the player typed; `keyOf` normalises it.
    render(box, q, tries, keyOf) {
      const guesses = new Map();
      for (const a of window.Backend?.ready && tries || []) {
        const k = keyOf(a);
        if (k.length >= 2 && k.length <= MAX && a.length <= MAX && !guesses.has(k)) guesses.set(k, a);
      }
      box.replaceChildren();
      box.hidden = !guesses.size;
      if (!guesses.size) return;

      const lead = document.createElement("p");
      lead.className = "lead";
      lead.textContent = guesses.size > 1 ? "Were any of your other guesses right?" : "Was your other guess right?";
      const list = document.createElement("div");
      list.className = "misses";
      const note = document.createElement("p");
      note.className = "missnote";
      note.setAttribute("aria-live", "polite");

      const flagged = read();
      for (const [k, a] of guesses) {
        const b = document.createElement("button"), word = document.createElement("span"), act = document.createElement("b");
        b.type = "button"; b.className = "miss";
        word.textContent = `“${a}”`;
        const done = () => { b.disabled = true; act.textContent = "✓ Flagged"; };
        act.textContent = "That should count";
        if (flagged[id(q, k)]) done();
        b.append(word, " ", act);
        b.onclick = () => {
          done();
          note.textContent = "Mahalo! We'll check it. It won't change today's score.";
          document.getElementById("nextBtn")?.focus({ preventScroll: true });
          flag(q, a, k);
        };
        list.append(b);
      }
      box.append(lead, list, note);
    }
  };
})();
