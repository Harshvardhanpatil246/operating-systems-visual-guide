/* Lesson 33: Disk Scheduling: animated scenes
 * One request queue for every algorithm (the classic textbook queue):
 *   cylinders 0 to 199, head at 53, requests in arrival order 98, 183, 37, 122, 14, 124, 65, 67.
 * Conventions shown in the scenes: the head moves towards larger cylinder numbers (towards 199) for SCAN,
 * C-SCAN, LOOK and C-LOOK; the return jump of C-SCAN / C-LOOK is counted.
 * Every number shown here was checked with a small disk-scheduling simulator (all six algorithms,
 * both directions, return jump counted or not) and by hand.
 */
const L33C = { FCFS: '#f87171', SSTF: '#4ade80', SCAN: '#38bdf8', LOOK: '#fbbf24', CSCAN: '#a78bfa', CLOOK: '#f472b6', head: '#22d3ee' };
const l33X = c => 70 + c * 3.3;                       // cylinder 0..199 → x 70..727

/* A custom SVG shape registered as a stage item, so show/hide/hl work like the engine's own items */
function l33Shape(s, id, layer, tag, attrs, x = 0, y = 0) {
  const g = el('g', { transform: `translate(${x},${y})` }, s.L[layer]);
  el(tag, attrs, g);
  s._reg(id, g, x, y);
  return g;
}
/* Small tween helper: f(t) for t 0..1; instant when not animating */
function l33Tween(s, a, ms, f) {
  if (!a || s.dead) { f(1); return Promise.resolve(); }
  const dur = ms / s.speed, t0 = performance.now();
  return new Promise(res => {
    const fr = now => {
      if (s.dead) return res();
      const t = Math.min(1, (now - t0) / dur);
      f(t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
      if (t < 1) requestAnimationFrame(fr); else res();
    };
    requestAnimationFrame(fr);
  });
}
/* Change a tag's style class first, then its text, so the background box is sized for the new font */
function l33Msg(s, id, text, cls = '') {
  s.items[id].g.setAttribute('class', ('tag ' + cls + ' item on').replace(/\s+/g, ' '));
  s.setText(id, text);
}
const l33Show = (s, ids) => ids.forEach(i => s.show(i));
const l33Hide = (s, ids) => ids.forEach(i => s.hide(i));

/* Annulus wedge path centred on (0,0): radii r0..r1, angles a0..a1 in degrees */
function l33Wedge(r0, r1, a0, a1) {
  const p = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
  return `M ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}

/* ---- head-movement chart: cylinder axis on top, time going down ---- */
function l33Axis(s) {
  const cyl = [0, 14, 37, 53, 65, 67, 98, 122, 124, 183, 199];
  const row1 = [14, 53, 65, 98, 122, 183];
  l33Shape(s, 'axis', 'areas', 'line', { x1: l33X(0), y1: 84, x2: l33X(199), y2: 84, stroke: '#6b7bd0', 'stroke-width': 2 });
  cyl.forEach(c => {
    l33Shape(s, 'gd' + c, 'areas', 'line', { x1: l33X(c), y1: 84, x2: l33X(c), y2: 346, stroke: c === 53 ? '#3f6f8a' : '#2a3670', 'stroke-width': 1, 'stroke-dasharray': '3 5' });
    s.tag('ax' + c, l33X(c), row1.includes(c) ? 52 : 70, String(c), 'plain');
  });
  s.tag('axn', 30, 60, 'cylinder', 'plain');
  s.tag('axt', 30, 215, 'time ↓', 'plain');
}
const L33AXIS = ['axis', 'axn', 'axt', ...[0, 14, 37, 53, 65, 67, 98, 122, 124, 183, 199].flatMap(c => ['gd' + c, 'ax' + c])];

/* Build one path (hidden): dots pre+'d'+k, segments pre+'s'+k (k = 1..n-1). step = vertical gap. */
function l33Path(s, pre, path, color, step, dashed = []) {
  const pts = path.map((c, k) => [l33X(c), 100 + k * step]);
  pts.forEach((p, k) => l33Shape(s, pre + 'd' + k, 'nodes', 'circle', { r: 5, fill: color, stroke: '#ffffff', 'stroke-width': 1.5 }, p[0], p[1]));
  for (let k = 1; k < pts.length; k++) {
    const ln = s.link(pre + 's' + k, pts[k - 1], pts[k], { dashed: dashed.includes(k) });
    ln.style.stroke = color; ln.style.strokeWidth = 3; ln.style.strokeLinecap = 'butt';   // butt caps: no stray dot when the segment is hidden
  }
  return pts;
}
function l33Head(s, x, y) {
  l33Shape(s, 'hd', 'packets', 'circle', { r: 8, fill: L33C.head, stroke: '#ffffff', 'stroke-width': 2 }, x, y);
}
/* Draw segments k1..k2 of a path, moving the head marker along them */
async function l33Segs(s, a, pre, pts, k1, k2) {
  for (let k = k1; k <= k2; k++) {
    s.show(pre + 's' + k);
    await s.move('hd', [pts[k - 1], pts[k]], 800, a);
    s.show(pre + 'd' + k);
  }
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'disk-structure',
  title: 'Inside a hard disk: platter, surface, track, sector, cylinder, head, arm',
  build(s) {
    s.tag('title', 400, 22, 'Inside a hard disk (HDD): the parts you must name', 'title');
    const C = [200, 205];
    l33Shape(s, 'plat', 'areas', 'circle', { r: 135, fill: '#1c2654', stroke: '#3b4a94', 'stroke-width': 2 }, ...C);
    [55, 78, 101, 124].forEach((r, i) => l33Shape(s, 'tr' + i, 'areas', 'circle', { r, fill: 'none', stroke: '#4b5bb8', 'stroke-width': 1.5 }, ...C));
    l33Shape(s, 'trk', 'areas', 'circle', { r: 101, fill: 'none', stroke: '#22d3ee', 'stroke-width': 4 }, ...C);
    l33Shape(s, 'sec', 'areas', 'path', { d: l33Wedge(90, 112, 196, 224), fill: '#f59e0b', 'fill-opacity': 0.9, stroke: '#fde68a', 'stroke-width': 1.5 }, ...C);
    l33Shape(s, 'spin', 'nodes', 'circle', { r: 14, fill: '#0b1020', stroke: '#9aa4cc', 'stroke-width': 2 }, ...C);
    l33Shape(s, 'arm', 'nodes', 'line', { x1: 0, y1: 0, x2: -94, y2: -95, stroke: '#cbd5e1', 'stroke-width': 6, 'stroke-linecap': 'round' }, 395, 300);
    l33Shape(s, 'piv', 'nodes', 'circle', { r: 11, fill: '#334155', stroke: '#cbd5e1', 'stroke-width': 2 }, 395, 300);
    l33Shape(s, 'head', 'packets', 'rect', { x: -9, y: -6, width: 18, height: 12, rx: 3, fill: '#22d3ee', stroke: '#ffffff', 'stroke-width': 1.5 }, 301, 205);
    s.tag('l1', 610, 80, '💿 Platter: a spinning disk with 2 surfaces');
    s.tag('rpm', 610, 112, 'Typical speed: 7,200 to 15,000 RPM (OSTEP)', 'plain');
    s.tag('l2', 610, 158, '⭕ Track: one ring on a surface', 'good');
    s.tag('l3', 610, 204, '🟧 Sector: a piece of a track (often 512 bytes)', 'note');
    s.tag('l4', 610, 250, '🔹 Read/write head on an arm, 1 per surface');
    // side view
    s.tag('sv', 560, 78, 'Side view: 3 platters = 6 surfaces = 6 heads', 'plain');
    s.bar('sp', 520, 205, 14, 196, '', '#64748b');
    [130, 205, 280].forEach((y, i) => s.bar('p' + i, 520, y, 200, 12, '', '#3b4a94'));
    s.bar('ac', 730, 205, 12, 196, '', '#94a3b8');
    [116, 144, 191, 219, 266, 294].forEach((y, i) => {
      l33Shape(s, 'am' + i, 'nodes', 'line', { x1: 0, y1: 0, x2: -124, y2: 0, stroke: '#cbd5e1', 'stroke-width': 3 }, 724, y);
      l33Shape(s, 'hh' + i, 'packets', 'rect', { x: -8, y: -4, width: 16, height: 8, rx: 2, fill: '#22d3ee' }, 596, y);
    });
    l33Shape(s, 'cyl', 'areas', 'rect', { x: -14, y: -96, width: 28, height: 192, rx: 6, fill: 'rgba(34,211,238,.10)', stroke: '#22d3ee', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, 596, 205);
    s.tag('cylT', 590, 330, 'Cylinder = the same track on every surface', 'good');
    s.tag('addr', 400, 372, 'A sector is found by: cylinder + head (surface) + sector number', 'note');
    s.tag('cap', 400, 404, 'Capacity = surfaces × tracks per surface × sectors per track × bytes per sector', 'good');
  },
  steps: [
    { text: 'A hard disk drive, or H D D, stores data on round, flat plates called <b>platters</b>. They spin very fast, typically seven thousand two hundred to fifteen thousand rotations per minute. Each platter has two sides, called <b>surfaces</b>.',
      run(s) { l33Show(s, ['title', 'plat', 'spin', 'l1', 'rpm']); } },
    { text: 'Each surface is divided into rings, one inside another, called <b>tracks</b>. Think of the rings of a tree trunk. A surface has thousands of tracks.',
      run(s) { l33Show(s, ['tr0', 'tr1', 'tr2', 'tr3', 'trk', 'l2']); } },
    { text: 'Each track is cut into small pieces called <b>sectors</b>. A sector is the smallest piece the disk reads or writes, traditionally 512 bytes.',
      run(s) { l33Show(s, ['sec', 'l3']); s.hl('l3'); } },
    { text: 'To read or write, a <b>read write head</b> floats just above the surface. There is one head for every surface, and each head sits at the end of an <b>arm</b>. The arm swings the head in and out, from one track to another.',
      run(s) { s.hl('l3', false); l33Show(s, ['arm', 'piv', 'head', 'l4']); } },
    { text: 'A real disk stacks several platters on one spindle. Here, 3 platters give 6 surfaces, so there are 6 heads. All the arms are joined together, so <b>all the heads move together</b>.',
      run(s) {
        l33Hide(s, ['l1', 'rpm', 'l2', 'l3', 'l4']);
        l33Show(s, ['sv', 'sp', 'p0', 'p1', 'p2', 'ac', ...[0, 1, 2, 3, 4, 5].flatMap(i => ['am' + i, 'hh' + i])]);
      } },
    { text: 'Because the heads move together, they are always over the same track number on every surface. That set of tracks, one above another, is called a <b>cylinder</b>. So moving the arm means choosing a cylinder.',
      run(s) { l33Show(s, ['cyl', 'cylT']); s.hl('cylT'); } },
    { text: 'So a sector is found by three numbers: its cylinder, its head, which means the surface, and its sector number. And the capacity of a disk is surfaces, times tracks per surface, times sectors per track, times bytes per sector.',
      run(s) { s.hl('cylT', false); l33Show(s, ['addr', 'cap']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'access-time',
  title: 'Disk access time = seek time + rotational latency + transfer time',
  build(s) {
    s.tag('title', 400, 22, 'Disk access time = seek time + rotational latency + transfer time', 'title');
    const C = [185, 205];
    l33Shape(s, 'plat', 'areas', 'circle', { r: 125, fill: '#1c2654', stroke: '#3b4a94', 'stroke-width': 2 }, ...C);
    [48, 72, 96, 118].forEach((r, i) => l33Shape(s, 'tr' + i, 'areas', 'circle', { r, fill: 'none', stroke: '#4b5bb8', 'stroke-width': 1.5 }, ...C));
    l33Shape(s, 'tt', 'areas', 'circle', { r: 72, fill: 'none', stroke: '#22d3ee', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, ...C);
    // the wanted sector, inside a rotating inner group
    const g = el('g', { transform: `translate(${C[0]},${C[1]})` }, s.L.areas);
    const rot = el('g', { transform: 'rotate(-150)' }, g);
    el('path', { d: l33Wedge(62, 82, -12, 12), fill: '#f59e0b', stroke: '#fde68a', 'stroke-width': 1.5 }, rot);
    s._reg('ws', g, ...C); s.items.ws.rot = rot;
    l33Shape(s, 'spin', 'nodes', 'circle', { r: 12, fill: '#0b1020', stroke: '#9aa4cc', 'stroke-width': 2 }, ...C);
    l33Shape(s, 'arm', 'nodes', 'line', { x1: 0, y1: 0, x2: -97, y2: 0, stroke: '#cbd5e1', 'stroke-width': 6, 'stroke-linecap': 'round' }, 400, 205);
    l33Shape(s, 'piv', 'nodes', 'circle', { r: 11, fill: '#334155', stroke: '#cbd5e1', 'stroke-width': 2 }, 400, 205);
    l33Shape(s, 'hd', 'packets', 'rect', { x: -9, y: -6, width: 18, height: 12, rx: 3, fill: '#22d3ee', stroke: '#ffffff', 'stroke-width': 1.5 }, 303, 205);
    s.tag('want', 185, 343, 'Wanted: the 🟧 sector on the dashed track', 'plain');
    l33Shape(s, 'glow', 'packets', 'circle', { r: 20, fill: 'rgba(34,211,238,.30)', stroke: '#22d3ee', 'stroke-width': 2 }, 257, 205);
    s.tag('form', 400, 374, 'Access time = seek + rotational latency + transfer (+ controller time, if given)', 'note');
    s.tag('c1', 615, 80, '① Seek: move the arm to the right track', 'bad');
    s.tag('c2', 615, 122, '② Rotational latency: wait for the sector', 'note');
    s.tag('c3', 615, 164, '③ Transfer: read the data as it passes', 'good');
    s.tag('avg', 615, 214, 'Average latency = half a rotation', 'good');
    s.tag('wst', 615, 246, 'Worst case = one full rotation', 'plain');
    s.tag('rot', 615, 282, 'One rotation (ms) = 60,000 ÷ RPM', 'note');
    s.tag('xf', 615, 318, 'Transfer time = data size ÷ transfer rate', 'plain');
    s.tag('e0', 615, 80, 'Seek 4 ms · 6000 RPM · read 4 KB at 40 MB/s', 'plain');
    s.tag('e1', 615, 116, 'Seek = 4 ms (given)', 'bad');
    s.tag('e2', 615, 152, 'One rotation = 60,000 ÷ 6000 = 10 ms', 'note');
    s.tag('e3', 615, 188, 'Average latency = 10 ÷ 2 = 5 ms', 'note');
    s.tag('e4', 615, 224, 'Transfer = 4 KB ÷ 40,000 KB/s = 0.1 ms', 'good');
    s.tag('e5', 615, 266, 'Total = 4 + 5 + 0.1 = 9.1 ms', 'big');
    s.tag('e6', 615, 304, '(here 1 MB = 1000 KB)', 'plain');
    s.tag('g1', 400, 374, 'GATE 2011: 100 random accesses · seek 10 ms · 6000 RPM → latency 5 ms · transfer ignored', 'note');
    s.tag('g2', 400, 405, '100 × (10 + 5) ms = 1500 ms = 1.5 s', 'good');
  },
  steps: [
    { text: 'A program asks the disk for one block of data. It sits in the orange sector, on the dashed inner track. Right now the head is over the outer track. Reading it takes three steps, one after another.',
      run(s) { l33Show(s, ['title', 'plat', 'tr0', 'tr1', 'tr2', 'tr3', 'tt', 'ws', 'spin', 'arm', 'piv', 'hd', 'want']); } },
    { text: 'Step one is the <b>seek</b>. The arm moves the head to the correct track. The time for this is the <b>seek time</b>. It is mechanical, so it is slow, and it is usually the biggest part.',
      async run(s, a) {
        s.show('c1');
        const arm = s.items.arm.g.querySelector('line');
        await l33Tween(s, a, 1200, t => { const x = 303 - 46 * t; s.at('hd', [x, 205]); arm.setAttribute('x2', x - 400); });
      } },
    { text: 'Step two is the <b>rotational latency</b>. The head is on the right track, but the sector is somewhere else on the ring. The head simply waits while the platter spins the sector round to it.',
      async run(s, a) {
        s.show('c2');
        await l33Tween(s, a, 1800, t => s.items.ws.rot.setAttribute('transform', `rotate(${-150 + 150 * t})`));
      } },
    { text: 'How long is that wait? Sometimes the sector is just arriving, sometimes it has just gone past. On average it is <b>half a rotation</b> away, and in the worst case, one full rotation. One rotation, in milliseconds, is sixty thousand divided by the rotations per minute.',
      run(s) { l33Show(s, ['avg', 'wst', 'rot']); s.hl('avg'); } },
    { text: 'Step three is the <b>transfer</b>. As the sector passes under the head, its data is read or written. The transfer time is the data size divided by the transfer rate. It is usually tiny.',
      run(s) { s.hl('avg', false); l33Show(s, ['c3', 'xf', 'glow']); } },
    { text: 'Add the three parts: disk access time equals seek time, plus rotational latency, plus transfer time. If a question also gives a controller time, add that too.',
      run(s) { s.hide('glow'); s.show('form'); } },
    { text: 'A worked example. Seek time is 4 milliseconds, the disk spins at 6000 rotations per minute, and we read 4 kilobytes at 40 megabytes per second. One rotation is sixty thousand divided by 6000, which is 10 milliseconds, so the average latency is 5. The transfer is 4 kilobytes divided by 40 thousand kilobytes per second, which is 0.1 milliseconds. Total: <b>9.1 milliseconds</b>.',
      async run(s, a) {
        l33Hide(s, ['c1', 'c2', 'c3', 'avg', 'wst', 'rot', 'xf']);
        for (const id of ['e0', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6']) { s.show(id); await s.wait(350, a); }
      } },
    { text: 'A real gate 2011 question. An app loads 100 libraries, each with one random disk access. Seek time is 10 milliseconds and the disk spins at 6000 rotations per minute, so the average latency is 5. Transfer is ignored. Each access takes 10 plus 5, which is 15 milliseconds, so all 100 take <b>1.5 seconds</b>.',
      run(s) { s.hide('form'); l33Show(s, ['g1', 'g2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fcfs-chart',
  title: 'FCFS: serve the requests in arrival order',
  build(s) {
    s.tag('title', 400, 22, 'FCFS · head at 53 · queue: 98, 183, 37, 122, 14, 124, 65, 67 · cylinders 0–199', 'title');
    l33Axis(s);
    const path = [53, 98, 183, 37, 122, 14, 124, 65, 67];
    s.pts = l33Path(s, 'f', path, L33C.FCFS, 30);
    l33Head(s, ...s.pts[0]);
    s.tag('sum', 400, 374, '', 'note');
    s.tag('msg', 400, 405, '', 'plain');
  },
  steps: [
    { text: 'This one request queue is used for every algorithm in this lesson. The disk has cylinders 0 to 199. The head is at cylinder 53. Requests arrived in this order: 98, 183, 37, 122, 14, 124, 65, 67. In the picture, going down means later in time.',
      run(s) { l33Show(s, ['title', ...L33AXIS, 'hd', 'fd0']); s.setText('msg', 'Head movement = how many cylinders the head travels. Smaller is better.'); s.show('msg'); } },
    { text: 'First come, first served simply serves the requests in the order they arrived, just like the ticket queue of Lesson 14. First, the head moves from 53 to 98. That is 45 cylinders.',
      async run(s, a) { s.setText('sum', 'Moves: 45'); s.show('sum'); s.setText('msg', 'FCFS rule: serve in arrival order'); await l33Segs(s, a, 'f', s.pts, 1, 1); } },
    { text: 'Next is 183, another 85 cylinders. Then the head swings all the way back to 37. That one wild swing costs 146 cylinders.',
      async run(s, a) { s.setText('sum', 'Moves: 45 + 85 + 146 = 276'); await l33Segs(s, a, 'f', s.pts, 2, 3); } },
    { text: 'Then up again to 122, 85 more, and back down to 14, 108 more. The head keeps crossing the whole disk.',
      async run(s, a) { s.setText('sum', 'Moves: 45 + 85 + 146 + 85 + 108 = 469'); await l33Segs(s, a, 'f', s.pts, 4, 5); } },
    { text: 'Then 14 to 124, which is 110. Then 124 to 65, which is 59. And finally 65 to 67, just 2.',
      async run(s, a) { s.setText('sum', 'Moves: 45 + 85 + 146 + 85 + 108 + 110 + 59 + 2 = 640'); await l33Segs(s, a, 'f', s.pts, 6, 8); } },
    { text: 'Add every move: 45, plus 85, plus 146, plus 85, plus 108, plus 110, plus 59, plus 2. The total head movement is <b>640 cylinders</b>. This is the well known textbook answer.',
      run(s) { l33Msg(s, 'msg', 'Total head movement (FCFS) = 640 cylinders', 'big'); } },
    { text: 'So first come, first served is simple and fair, and no request ever starves. But the head keeps swinging back and forth across the disk, so the total movement is large. It is fine only when very few requests are waiting.',
      run(s) { l33Msg(s, 'msg', '✅ Simple, fair, no starvation   ❌ wild swings → lots of head movement', 'good'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sstf-chart',
  title: 'SSTF: always go to the nearest request',
  build(s) {
    s.tag('title', 400, 22, 'SSTF (Shortest Seek Time First) · same queue · head at 53', 'title');
    l33Axis(s);
    const path = [53, 65, 67, 37, 14, 98, 122, 124, 183];
    s.pts = l33Path(s, 's', path, L33C.SSTF, 30);
    l33Shape(s, 'ring', 'nodes', 'circle', { r: 13, fill: 'none', stroke: '#ef4444', 'stroke-width': 3 }, ...s.pts[8]);
    l33Head(s, ...s.pts[0]);
    s.tag('sum', 400, 374, '', 'note');
    s.tag('msg', 400, 405, '', 'plain');
  },
  steps: [
    { text: 'Shortest seek time first. From wherever the head is now, always go to the <b>nearest</b> waiting request. The O S T E P textbook says the disk scheduler follows the idea of shortest job first, from Lesson 14.',
      run(s) { l33Show(s, ['title', ...L33AXIS, 'hd', 'sd0']); s.setText('msg', 'Rule: the nearest pending request next (either direction)'); s.show('msg'); } },
    { text: 'From 53, cylinder 65 is 12 away and 37 is 16 away. So the head goes to 65. From 65, cylinder 67 is only 2 away.',
      async run(s, a) { s.setText('sum', 'From 53: 65 is 12 away, 37 is 16 away → 65 · then 67 (2)'); s.show('sum'); await l33Segs(s, a, 's', s.pts, 1, 2); } },
    { text: 'From 67, cylinder 37 is 30 away and 98 is 31 away. 37 is nearer, by just one cylinder, so the head turns back to 37, and then goes on to 14.',
      async run(s, a) { s.setText('sum', 'From 67: 37 is 30 away, 98 is 31 away → 37 · then 14 (23)'); await l33Segs(s, a, 's', s.pts, 3, 4); } },
    { text: 'Nothing is left on the low side now. From 14, the head goes up and serves 98, 122, 124, and finally 183.',
      async run(s, a) { s.setText('sum', 'Moves: 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59'); await l33Segs(s, a, 's', s.pts, 5, 8); } },
    { text: 'The total is <b>236 cylinders</b>. That is far less than 640 for first come, first served. Shortest seek time first gives low movement and high throughput.',
      run(s) { s.setText('sum', 'Moves: 12 + 2 + 30 + 23 + 84 + 24 + 2 + 59 = 236'); l33Msg(s, 'msg', 'Total head movement (SSTF) = 236 cylinders   (FCFS: 640)', 'big'); } },
    { text: 'But there is a catch. If new requests keep arriving near the head, a far request, like 183, may wait for a very long time, even forever. That is <b>starvation</b>, the same problem shortest job first has.',
      run(s) { l33Msg(s, 'msg', '⚠ New requests near the head keep coming → a far request (183) can starve', 'bad'); s.show('ring'); } },
    { text: 'Also, always taking the nearest request is a greedy choice, and it is not always the best. Going to 37 and 14 first, and then up to 183, needs only 208 cylinders.',
      run(s) { s.hide('ring'); l33Msg(s, 'msg', 'Not always optimal: 53 → 37 → 14 → 65 … 183 = 208 cylinders', 'note'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'scan-look-chart',
  title: 'SCAN (elevator) and LOOK',
  build(s) {
    s.tag('title', 400, 22, 'SCAN (elevator) and LOOK · same queue · head at 53, moving towards 199', 'title');
    l33Axis(s);
    const step = 240 / 9;
    s.pts = l33Path(s, 'c', [53, 65, 67, 98, 122, 124, 183, 199, 37, 14], L33C.SCAN, step);
    s.lpts = l33Path(s, 'l', [53, 65, 67, 98, 122, 124, 183, 37, 14], L33C.LOOK, step);
    l33Head(s, ...s.pts[0]);
    s.tag('sum', 400, 374, '', 'note');
    s.tag('msg', 400, 405, '', 'plain');
  },
  steps: [
    { text: '<b>SCAN</b>, also called the <b>elevator algorithm</b>. The head keeps moving in one direction and serves every request it passes, until it reaches the <b>end of the disk</b>. Then it turns around. Here, the head is moving towards bigger cylinder numbers.',
      run(s) { l33Show(s, ['title', ...L33AXIS, 'hd', 'cd0']); s.setText('msg', 'Given: the head is moving towards 199 (larger cylinder numbers)'); s.show('msg'); } },
    { text: 'Going up from 53, it serves 65, 67, 98, 122, 124 and 183, in order of position, not in order of arrival. That is 130 cylinders so far.',
      async run(s, a) { s.setText('sum', 'Moves: 12 + 2 + 31 + 24 + 2 + 59 = 130'); s.show('sum'); await l33Segs(s, a, 'c', s.pts, 1, 6); } },
    { text: 'SCAN does not turn at 183. It carries on to the very end, cylinder 199, even though nobody asked for it. That is 16 more.',
      async run(s, a) { s.setText('sum', 'Moves: 130 + 16 (to the end, 199) = 146'); await l33Segs(s, a, 'c', s.pts, 7, 7); } },
    { text: 'Then it reverses and serves the rest on the way down: 37, then 14.',
      async run(s, a) { s.setText('sum', 'Moves: 146 + 162 + 23 = 331'); await l33Segs(s, a, 'c', s.pts, 8, 9); } },
    { text: 'The total for SCAN is <b>331 cylinders</b>. A quick shortcut: 199 minus 53 to go up, plus 199 minus 14 to come down. That is 146 plus 185.',
      run(s) { l33Msg(s, 'msg', 'SCAN = (199 − 53) + (199 − 14) = 146 + 185 = 331', 'big'); } },
    { text: '<b>LOOK</b> is the smarter SCAN. It looks ahead, sees no request beyond 183, and turns around right there. Then it serves 37 and 14. LOOK needs 130 plus 169, which is <b>299 cylinders</b>.',
      async run(s, a) {
        l33Hide(s, ['cs7', 'cs8', 'cs9', 'cd7', 'cd8', 'cd9']);
        s.at('hd', s.pts[6]);
        s.setText('sum', 'LOOK = (183 − 53) + (183 − 14) = 130 + 169 = 299');
        l33Msg(s, 'msg', 'LOOK turns at the last request (183), not at the end (199)', 'note');
        await l33Segs(s, a, 'l', s.lpts, 7, 8);
      } },
    { text: 'This is exactly how a lift works. Going up, it stops at every floor someone asked for, then it comes back down. It does not suddenly reverse because someone behind it is closer. So no request waits forever.',
      run(s) { l33Msg(s, 'msg', '🏢 Like a lift: stop at each requested floor on the way, then come back · no starvation', 'good'); } },
    { text: 'Careful: the answer depends on the direction. If the head were moving towards 0 instead, SCAN would be 236 and LOOK 208. Always read the direction given in the question.',
      run(s) { l33Msg(s, 'msg', '⚠ Head moving towards 0 instead → SCAN = 236, LOOK = 208. Read the direction!', 'note'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cscan-clook-chart',
  title: 'C-SCAN and C-LOOK: one direction only',
  build(s) {
    s.tag('title', 400, 22, 'C-SCAN and C-LOOK · same queue · head at 53, serving upwards only', 'title');
    l33Axis(s);
    const step = 24;
    s.pts = l33Path(s, 'c', [53, 65, 67, 98, 122, 124, 183, 199, 0, 14, 37], L33C.CSCAN, step, [8]);
    s.lpts = l33Path(s, 'l', [53, 65, 67, 98, 122, 124, 183, 14, 37], L33C.CLOOK, step, [7]);
    l33Head(s, ...s.pts[0]);
    s.tag('sum', 400, 374, '', 'note');
    s.tag('msg', 400, 405, '', 'plain');
  },
  steps: [
    { text: '<b>C-SCAN</b>, or circular SCAN, serves requests in <b>one direction only</b>. Here, upwards, towards 199.',
      run(s) { l33Show(s, ['title', ...L33AXIS, 'hd', 'cd0']); s.setText('msg', 'Rule: serve only while moving up; at the end, jump back to 0'); s.show('msg'); } },
    { text: 'Going up from 53, it serves 65 through 183, just like SCAN, and continues to the end, cylinder 199. That is 146 cylinders.',
      async run(s, a) { s.setText('sum', 'Moves: 130 + 16 = 146'); s.show('sum'); await l33Segs(s, a, 'c', s.pts, 1, 7); } },
    { text: 'At the end it jumps straight back to cylinder 0, the dashed line, <b>without serving anything</b> on the way. That return trip is 199 cylinders.',
      async run(s, a) { s.setText('sum', 'Moves: 146 + 199 (return jump, dashed)'); await l33Segs(s, a, 'c', s.pts, 8, 8); } },
    { text: 'Then it moves up again from 0, and serves 14 and 37. Counting the jump, the total is 146 plus 199 plus 37, which is <b>382 cylinders</b>.',
      async run(s, a) { s.setText('sum', 'Moves: 146 + 199 + 14 + 23 = 382'); await l33Segs(s, a, 'c', s.pts, 9, 10); } },
    { text: 'Do we count the return jump? Questions differ. Gate 2016 and Geeks for Geeks count it, so this course counts it, unless the question says not to. Counted: 382. Not counted: 183.',
      run(s) { l33Msg(s, 'msg', 'Return jump counted → 382 · not counted → 183 · this course counts it unless told', 'note'); } },
    { text: 'Why go round in one direction? Fairness. Back and forth SCAN passes the middle cylinders more often than the edges. Circular SCAN treats every cylinder the same way, so waiting times are more even.',
      run(s) { l33Msg(s, 'msg', '✅ More uniform waiting time: every cylinder is visited once per round', 'good'); } },
    { text: '<b>C-LOOK</b> is the look version. It goes up only to the last request, 183, jumps to the lowest request, 14, and serves 37. That is 130, plus 169, plus 23: <b>322 cylinders</b>, or 153 if the jump is not counted.',
      async run(s, a) {
        l33Hide(s, ['cs7', 'cs8', 'cs9', 'cs10', 'cd7', 'cd8', 'cd9', 'cd10']);
        s.at('hd', s.pts[6]);
        s.setText('sum', 'C-LOOK = 130 + 169 (jump 183 → 14) + 23 = 322   (without the jump: 153)');
        l33Msg(s, 'msg', 'C-LOOK: turn at the last request, jump to the lowest request', 'note');
        await l33Segs(s, a, 'l', s.lpts, 7, 8);
      } },
    { text: 'A real gate 2016 question used C-LOOK: head at 63 moving up, requests 47, 38, 121, 191, 87, 11, 92, 10. Up to 191 is 128, the jump to 10 is 181, and up to 47 is 37. The accepted answer is <b>346</b>, with the jump counted.',
      run(s) { l33Msg(s, 'msg', 'GATE 2016 (C-LOOK): 128 + 181 + 37 = 346 (jump counted)', 'big'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compare-all',
  title: 'All six algorithms on the same queue',
  build(s) {
    s.tag('title', 400, 22, 'Total head movement · same queue · head at 53 moving up · return jumps counted', 'title');
    const R = [['FCFS', 640, L33C.FCFS], ['SSTF', 236, L33C.SSTF], ['SCAN', 331, L33C.SCAN], ['C-SCAN', 382, L33C.CSCAN], ['LOOK', 299, L33C.LOOK], ['C-LOOK', 322, L33C.CLOOK]];
    R.forEach(([n, v, c], i) => {
      const y = 70 + i * 40, w = v * 0.8;
      s.tag('n' + i, 100, y, n);
      s.bar('b' + i, 165 + w / 2, y, w, 28, String(v), c);
    });
    s.tag('star', 400, 312, '* C-SCAN and C-LOOK include the return jump (183 and 153 without it)', 'plain');
    s.tag('m1', 400, 350, '', 'plain');
    s.tag('m2', 400, 390, '', 'plain');
  },
  steps: [
    { text: 'Let us compare all six on the same queue: head at 53, moving up, return jumps counted. First come, first served needs 640 cylinders. Shortest seek time first needs only 236.',
      run(s) { l33Show(s, ['title', 'n0', 'b0', 'n1', 'b1']); } },
    { text: 'SCAN needs 331, C-SCAN 382, LOOK 299, and C-LOOK 322.',
      run(s) { l33Show(s, ['n2', 'b2', 'n3', 'b3', 'n4', 'b4', 'n5', 'b5', 'star']); } },
    { text: 'Shortest seek time first has the least movement here, and the best throughput. But a far request can <b>starve</b>.',
      run(s) { s.hl('b1'); l33Msg(s, 'm1', 'SSTF: least movement, best throughput · ❌ far requests can starve', 'bad'); } },
    { text: 'First come, first served moves the most, but it is fair. Requests are served in the order they arrive, so nobody starves.',
      run(s) { s.hl('b1', false); s.hl('b0'); l33Msg(s, 'm2', 'FCFS: most movement · ✅ fair, no starvation', 'good'); } },
    { text: 'SCAN and LOOK avoid starvation by sweeping across the disk. LOOK saves the trip to the end. The circular versions move a bit more, but they give more uniform waiting times.',
      run(s) {
        s.hl('b0', false); ['b2', 'b3', 'b4', 'b5'].forEach(b => s.hl(b));
        l33Msg(s, 'm1', 'SCAN / LOOK: sweep → no starvation · LOOK skips the empty trip to the end', 'good');
        l33Msg(s, 'm2', 'C-SCAN / C-LOOK: one direction → more uniform waiting time', 'note');
      } },
    { text: 'Which one should an operating system use? With a very light load, only one request waits at a time, so all of them behave the same. For busier disks, SCAN and LOOK style algorithms avoid starvation.',
      run(s) {
        ['b2', 'b3', 'b4', 'b5'].forEach(b => s.hl(b, false));
        l33Msg(s, 'm1', 'Light load: one request at a time → all algorithms are equal', '');
        l33Msg(s, 'm2', 'Busy disk: SCAN / LOOK family avoids starvation (UIC course notes)', 'good');
      } },
    { text: 'One last point. A solid state drive, an S S D, has no moving head, so seek time is the same for every location. These algorithms matter much less there. They are about spinning hard disks.',
      run(s) {
        l33Msg(s, 'm1', '⚡ SSD: no moving head → seek time is the same everywhere', 'note');
        l33Msg(s, 'm2', 'So FCFS / SSTF / SCAN … matter for spinning hard disks (HDD)', '');
      } },
  ]
},
];
