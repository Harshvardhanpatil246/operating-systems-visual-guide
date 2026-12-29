// Screenshot EVERY step of EVERY scene of a lesson (headless Edge), so layouts can be checked by eye.
// Usage: node tools/all-steps.mjs lessons/NN-name <outputDir> [sceneId]
// Files: <outputDir>/<sceneNo>-<sceneId>-<stepNo>.png
import { spawn } from 'child_process';
import fs from 'fs'; import path from 'path'; import os from 'os';
import { pathToFileURL } from 'url';

const dir = path.resolve(process.argv[2]);
const out = process.argv[3];
const only = process.argv[4];
if (!out) { console.error('Usage: node tools/all-steps.mjs lessons/NN-name <outputDir> [sceneId]'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'osvg-steps-'));
// Port 0 = Edge picks a free port (safe when many runs happen at once)
const edge = spawn(EDGE, ['--headless=new', '--disable-gpu', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = {}; let onLoad = () => {};
const send = (m, p = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = { res, rej }; ws.send(JSON.stringify({ id: i, method: m, params: p })); });

try {
  let port = 0;
  for (let k = 0; k < 100 && !port; k++) { try { port = +fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} if (!port) await sleep(150); }
  let url;
  for (let k = 0; k < 50 && !url; k++) { try { url = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!url) await sleep(200); }
  if (!url) throw new Error('Edge did not start');
  ws = new WebSocket(url); await new Promise(r => ws.onopen = r);
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pend[m.id]) { m.error ? pend[m.id].rej(new Error(m.error.message)) : pend[m.id].res(m.result); delete pend[m.id]; } if (m.method === 'Page.loadEventFired') onLoad(); };
  await send('Page.enable'); await send('Runtime.enable');
  // Tall viewport so a whole player always fits on screen (avoids cropped / shifted screenshots)
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 1400, deviceScaleFactor: 1, mobile: false });
  const loaded = new Promise(r => onLoad = r);
  await send('Page.navigate', { url: pathToFileURL(path.join(dir, 'index.html')).href }); await loaded; await sleep(800);
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  await ev('Narrator.setOn(false)');
  const scenes = await ev('ALL_PLAYERS.map(p => ({ id: p.scene.id, n: p.scene.steps.length }))');
  let count = 0;
  for (let s = 0; s < scenes.length; s++) {
    if (only && scenes[s].id !== only) continue;
    for (let k = 0; k < scenes[s].n; k++) {
      // Jump to step k, let the animation and fades finish, then scroll the player to the top of the viewport
      await ev(`(async () => { const p = ALL_PLAYERS[${s}]; p.pause(); p.speed = 50; await p.go(${k}); await new Promise(r => setTimeout(r, 900)); p.root.scrollIntoView({ block: 'center', behavior: 'instant' }); await new Promise(r => setTimeout(r, 150)); })()`);
      const r = await ev(`(() => { const b = ALL_PLAYERS[${s}].root.getBoundingClientRect(); return { x: b.x + scrollX, y: b.y + scrollY, w: b.width, h: b.height }; })()`);
      const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false, clip: { x: r.x, y: r.y, width: r.w, height: r.h, scale: 1 } });
      fs.writeFileSync(path.join(out, `${s + 1}-${scenes[s].id}-${k + 1}.png`), Buffer.from(shot.data, 'base64'));
      count++;
    }
  }
  console.log(`saved ${count} step screenshots to ${out}`);
} catch (e) {
  console.error('all-steps failed:', e.message); process.exitCode = 1;
} finally {
  try { ws?.close(); } catch {}
  edge.kill(); await sleep(400);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
