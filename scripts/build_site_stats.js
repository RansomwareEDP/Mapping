// Writes data/site-stats.json: every count and date the front page and the
// Research Hub display, read from the data files themselves so nobody types them.
// Run from the repo root: node scripts/build_site_stats.js
// Commits are left to the "Update site stats" action, which ignores a change in
// the timestamp alone.
const fs = require('fs'), vm = require('vm');
const text = f => fs.readFileSync(f, 'utf8');
const json = f => JSON.parse(text(f));
const win = { MAP_PACKS: {} };
const run = (f, expr) => {
  const ctx = vm.createContext({ window: win, MAP_PACKS: win.MAP_PACKS });
  return vm.runInContext(text(f) + '\n;' + expr, ctx);
};
const pages = d => fs.readdirSync(d).filter(f => f.endsWith('.html') && f !== 'index.html').length;

const map = run('data/packs/structure.js', 'window.MAP_PACKS.structure');
const events = run('data/packs/events.js', 'window.MAP_PACKS.events.byNode');
const lineage = run('data/lineage-data.js', 'RW_DATA');
const exLineage = run('data/exchange-lineage-data.js', 'EX_DATA');
const enforcement = json('data/enforcement.json');

const stats = {
  // Groups come from the library list, not the files in the folder, so a
  // supplement sitting beside a profile is never counted as a group.
  groups: run('groups/groups-data.js', 'window.GROUPS').length,
  exchanges: pages('exchanges'),
  bphs: pages('bphs'),
  mapNodes: map.nodes.length,
  mapEdges: map.edges.length,
  eventsTo: Object.values(events).flat().map(e => e.month).sort().pop(),
  lineage: [lineage.nodes.length, lineage.edges.length],
  exchangeLineage: [exLineage.nodes.length, exLineage.edges.length],
  scoreboard: json('data/scoreboard.json').operations.length,
  scoreboardAsOf: json('data/scoreboard.json').meta.asOf,
  episodes: run('data/reconstitution-data.js', 'window.RECONSTITUTION').episodes.length,
  episodesAsOf: run('data/reconstitution-data.js', 'window.RECONSTITUTION').meta.asOf,
  actions: enforcement.actions.length,
  individuals: enforcement.individuals.length,
  actionsAsOf: enforcement.meta.asOf,
  kpiBuilt: run('kpi/data/registry.js', 'window.EDP_REGISTRY').meta.generated
};
// The tracker page loads enforcement-data.js. Rebuild it from enforcement.json so
// the page can never fall behind the data file again.
const wrapped = 'window.ENFORCEMENT = ' + text('data/enforcement.json').trim() + ';\n';
if (text('data/enforcement-data.js') !== wrapped) {
  fs.writeFileSync('data/enforcement-data.js', wrapped);
  console.log('Rebuilt data/enforcement-data.js');
}
const out = 'data/site-stats.json';
let old = {};
try { old = json(out); } catch (e) {}
const { updated, ...before } = old;
if (JSON.stringify(before) === JSON.stringify(stats)) {
  console.log('Counts unchanged; nothing to write.');
} else {
  stats.updated = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  fs.writeFileSync(out, JSON.stringify(stats, null, 2) + '\n');
  console.log(stats);
}
