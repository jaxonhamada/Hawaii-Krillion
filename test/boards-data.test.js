// Checks that boards-data.js and supabase/migrations/20261224000000_leaderboards.sql list the same islands, schools and nickname words.
const fs = require("fs"), path = require("path");
global.window = {};
require("../boards-data.js");
const D = window.BOARD_DATA, sql = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261224000000_leaderboards.sql"), "utf8");
const ids = table => [...sql.match(new RegExp(`insert into game\\.board_${table} values([^;]*);`))[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
const max = col => +sql.match(new RegExp(`${col} between 0 and (\\d+)`))[1];
let bad = 0;
const same = (what, a, b) => {
  const miss = a.filter(x => !b.includes(x)), extra = b.filter(x => !a.includes(x));
  const dup = a.filter((x, i) => a.indexOf(x) !== i);
  if (miss.length || extra.length || dup.length) { bad++; console.log(`${what}: missing from SQL [${miss}], only in SQL [${extra}], repeated [${dup}]`); }
};
same("islands", D.islands.map(i => i[0]), ids("islands"));
same("schools", D.schools.map(s => s[0]), ids("schools"));
if (max("adjective") !== D.adjectives.length - 1) { bad++; console.log("adjective count differs"); }
if (max("animal") !== D.animals.length - 1) { bad++; console.log("animal count differs"); }
console.log(bad ? "FAILED" : `ok: ${D.islands.length} islands, ${D.schools.length} schools`);
process.exit(bad ? 1 : 0);
