// Connection to the game's shared database (Supabase), used by features that need a server.
// The url and publishable key are safe to publish: with them a browser can only call the
// functions granted in supabase/migrations. Leave them blank and online features stay off.
window.Backend = (() => {
  const CONFIG = { url: "https://xyllmobyeskulippdgag.supabase.co", key: "sb_publishable_yY_xSttLp9nybYK55CfKhQ_6V2ad8Xa" };
  const PLAYER = "kamaaina-player";
  let memoryId = null;
  const newId = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c =>
    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16));

  return {
    get ready() { return Boolean(CONFIG.url && CONFIG.key); },

    // A random id for this browser. It holds nothing about the person playing.
    player() {
      try {
        let id = localStorage.getItem(PLAYER);
        if (!id) localStorage.setItem(PLAYER, id = newId());
        return id;
      } catch { return memoryId ??= newId(); }
    },

    // Call a database function. Rejects on any failure; err.status is 0 when the server wasn't reached.
    async rpc(name, args = {}) {
      const fail = (message, status) => Object.assign(new Error(message), { status });
      if (!this.ready) throw fail("Online features are off", 0);
      let res;
      try {
        res = await fetch(`${CONFIG.url}/rest/v1/rpc/${name}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: CONFIG.key },
          body: JSON.stringify(args),
          signal: AbortSignal.timeout?.(8000)
        });
      } catch (e) { throw fail(e.message, 0); }
      if (!res.ok) throw fail(await res.text().catch(() => res.statusText), res.status);
      const text = await res.text();
      return text ? JSON.parse(text) : null;
    }
  };
})();
