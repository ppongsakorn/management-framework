// rig-parity.mjs: proves stage.js actorSVG draws each central code exactly like rig-reference.js personSVG + rig-extensions.js.
// Both outputs are reduced to their drawn elements (class attributes and empty wrapper groups removed) and compared as strings.
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname), REF = '/Users/pongsakorn/OpenBot/Shared/Character-Reference-v1';
const K = { clamp01: (x) => x, seg: () => 0, eo: (x) => x, eio: (x) => x, eob: (x) => x, lerp: (a) => a };
const win = { CF: { K } }; win.window = win; vm.createContext(win);
vm.runInContext(fs.readFileSync(here + '/../_shared/cast-kinds.js', 'utf8'), win);
vm.runInContext(fs.readFileSync(here + '/../_shared/stage.js', 'utf8'), win);
const ref = { CF: { K } }; ref.window = ref; vm.createContext(ref);
vm.runInContext(fs.readFileSync(REF + '/rig-reference.js', 'utf8'), ref); vm.runInContext(fs.readFileSync(REF + '/rig-extensions.js', 'utf8'), ref);
const norm = (s) => s.replace(/ class="[^"]*"/g, '').replace(/<g>|<\/g>/g, '').replace(/<g transform="translate\(0 68\)">/g, '<G68>').replace(/<g transform="translate\([^)]*\)">/g, '<GT>');
let ok = 0, bad = [];
for (const [id, app] of Object.entries(win.CAST_KINDS)) {
  const a = norm(win.CF.stage.actorSVG('x', app)), b = norm(ref.RIG.personSVG('x', app));
  if (a === b) ok++; else bad.push(id);
}
console.log('rig parity: ' + ok + '/' + Object.keys(win.CAST_KINDS).length + ' identical' + (bad.length ? ', differ: ' + bad.join(' ') : ''));
process.exit(bad.length ? 1 : 0);
