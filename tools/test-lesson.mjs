// Headless-Edge test for a lesson.
// Usage: node tools/test-lesson.mjs lessons/01-introduction-to-operating-systems [screenshotDir]
// Checks: no JS errors on the lesson page, question bank and home page; every scene auto-plays to its last step;
// question bank renders every question. Optionally saves a screenshot of each scene's final step.
import { spawn } from 'child_process';
import fs from 'fs'; import path from 'path'; import os from 'os';
import { pathToFileURL } from 'url';

const dir = path.resolve(process.argv[2]);
const shotDir = process.argv[3];
const root = path.resolve(dir, '../..');
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'osvg-edge-'));
// Port 0 = Edge picks a free port and writes it to DevToolsActivePort (safe when many tests run at once)
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let PORT = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws, id = 0; const pending = {}; const errors = [];
function send(method, params = {}) {
  return new Promise((res, rej) => { const i = ++id; pending[i] = { res, rej }; ws.send(JSON.stringify({ id: i, method, params })); });
}
async function connect() {
  for (let k = 0; k < 100 && !PORT; k++) {
    try { PORT = +fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {}
    if (!PORT) await sleep(150);
  }
  for (let k = 0; k < 50; k++) {
    try { const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); const pg = list.find(t => t.type === 'page'); if (pg) return pg.webSocketDebuggerUrl; } catch {}
    await sleep(200);
  }
  throw new Error('Edge did not start');
}
async function open(url) {
  const loaded = new Promise(r => { onLoad = r; });
  await send('Page.navigate', { url });
  await loaded; await sleep(600);
}
let onLoad = () => {};
async function evalJS(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
}

let fail = false;
const check = (ok, msg) => { console.log((ok ? '  ✅ ' : '  ❌ ') + msg); if (!ok) fail = true; };
try {
  ws = new WebSocket(await connect());
  await new Promise(r => ws.onopen = r);
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending[m.id]) { m.error ? pending[m.id].rej(new Error(m.error.message)) : pending[m.id].res(m.result); delete pending[m.id]; }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push('console.error: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
    if (m.method === 'Page.loadEventFired') onLoad();
  };
  await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

  // 1. Lesson page: auto-play every scene
  console.log('Lesson page');
  await open(pathToFileURL(path.join(dir, 'index.html')).href);
  const res = await evalJS(`(async () => {
    Narrator.setOn(false);
    const out = [];
    for (const p of ALL_PLAYERS) {
      p.speed = 6;
      const t0 = performance.now();
      const done = await Promise.race([p.playFromStart().then(() => true), new Promise(r => setTimeout(() => r(false), 240000))]);
      out.push({ id: p.scene.id, steps: p.scene.steps.length, reachedEnd: done && p.i === p.last, ms: Math.round(performance.now() - t0) });
    }
    return { out, scenesOnPage: document.querySelectorAll('[data-scene]').length };
  })()`);
  check(res.out.length === res.scenesOnPage, `${res.out.length} of ${res.scenesOnPage} scene placeholders mounted`);
  res.out.forEach(s => check(s.reachedEnd, `scene "${s.id}": ${s.steps} steps, played to the end (${s.ms} ms at 6x)`));

  // 2. Screenshots of each scene's final step
  if (shotDir) {
    fs.mkdirSync(shotDir, { recursive: true });
    await open(pathToFileURL(path.join(dir, 'index.html')).href + '?step=last');
    await sleep(1500);
    await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1400, deviceScaleFactor: 1, mobile: false });
    const ids = await evalJS(`ALL_PLAYERS.map(p => p.scene.id)`);
    for (let k = 0; k < ids.length; k++) {
      // Scroll the player to the top of the (tall) viewport, then capture it: avoids cropped / shifted shots
      const r = await evalJS(`(async () => { const p = ALL_PLAYERS[${k}]; p.root.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => setTimeout(r, 200)); const b = p.root.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height }; })()`);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 } });
      fs.writeFileSync(path.join(shotDir, ids[k] + '.png'), Buffer.from(shot.data, 'base64'));
    }
    console.log('  📸 screenshots saved to ' + shotDir);
  }

  // 3. Question bank
  console.log('Question bank');
  await open(pathToFileURL(path.join(dir, 'questions.html')).href);
  const qb = await evalJS(`({ rendered: document.querySelectorAll('.bank-q').length, data: QBANK.sections.reduce((n, s) => n + s.qs.length, 0),
    badScene: QBANK.sections.flatMap(s => s.qs).filter(q => q.scene !== 'gate' && !['what','why','functions','multitasking','example','relevance','differences','interview','gate'].includes(q.scene)).length })`);
  check(qb.rendered === qb.data && qb.data > 0, `${qb.rendered} of ${qb.data} questions rendered`);
  const anchors = await evalJS(`QBANK.sections.flatMap(s => s.qs).map(q => q.scene)`);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const missing = [...new Set(anchors)].filter(a => !html.includes(`id="${a}"`));
  check(missing.length === 0, missing.length ? 'missing anchors on lesson page: ' + missing.join(', ') : 'every question links to an existing section');

  // 4. Home page
  console.log('Home page');
  await open(pathToFileURL(path.join(root, 'index.html')).href);
  const home = await evalJS(`document.getElementById('count').textContent`);
  check(/\d+ of \d+/.test(home), 'roadmap rendered: ' + home);

  check(errors.length === 0, errors.length ? 'JS errors:\n     ' + errors.join('\n     ') : 'no JavaScript errors on any page');
} catch (e) {
  console.error('  ❌ test crashed:', e.message); fail = true;
} finally {
  try { ws?.close(); } catch {}
  edge.kill();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  console.log(fail ? '\nRESULT: FAILED' : '\nRESULT: ALL PASSED');
  process.exit(fail ? 1 : 0);
}
