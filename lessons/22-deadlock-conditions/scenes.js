/* Lesson 22: Deadlock and its 4 Necessary Conditions: animated scenes
 * Checks done before publishing (scripts in the author's scratch folder):
 *  - every resource allocation graph shown here was checked with a cycle finder plus the
 *    "let some process finish and release" reduction (single-instance cycle = deadlock;
 *    multi-instance example B: cycle but no deadlock, finish order P3, P1, P2; example C: deadlock);
 *  - every numerical (n(k - 1) + 1 and its reverse forms) was checked by a brute-force search over
 *    every order of one-at-a-time requests, and by hand.
 * Resource allocation graph drawing: process = circle, resource type = rectangle with one dot per
 * instance, request edge P -> R (dashed, to the box), assignment edge R -> P (solid, from a dot).
 */
const L22_COL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80', unit: '#fbbf24', H: '#94a3b8', L: '#f87171' };

/* ---------- small helpers ---------- */
async function l22Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l22Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l22Show(s, ids) { ids.forEach(i => s.show(i)); }
function l22Geo(s) { return s.geo || (s.geo = {}); }

/* Process = circle (drawn with the engine's el()/txt() helpers and registered as a normal stage item) */
function l22Proc(s, id, x, y, label, color = '#38bdf8') {
  const g = el('g', { transform: `translate(${x},${y})` }, s.L.nodes);
  el('circle', { cx: 0, cy: 0, r: 26, fill: '#1c2654', stroke: color, 'stroke-width': 3 }, g);
  txt(g, 0, 1, label, { class: 'node-label', 'dominant-baseline': 'middle' });
  s._reg(id, g, x, y);
  l22Geo(s)[id] = { kind: 'p', x, y, r: 26 };
}
/* Resource type = rectangle with one dot per instance; label above / below / left / right */
function l22Res(s, id, x, y, label, n, side = 'above') {
  const w = Math.max(64, 24 * n + 30), h = 40;
  const g = el('g', { transform: `translate(${x},${y})` }, s.L.nodes);
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill: '#1e293b', stroke: '#fbbf24', 'stroke-width': 2.5 }, g);
  const dots = [];
  for (let i = 0; i < n; i++) {
    const dx = (i - (n - 1) / 2) * 24;
    el('circle', { cx: dx, cy: 0, r: 6, fill: '#fbbf24' }, g);
    dots.push([x + dx, y]);
  }
  const L = { above: [0, -h / 2 - 10, 'middle'], below: [0, h / 2 + 22, 'middle'], left: [-w / 2 - 12, 5, 'end'], right: [w / 2 + 12, 5, 'start'] }[side];
  txt(g, L[0], L[1], label, { class: 'node-label', 'text-anchor': L[2] });
  s._reg(id, g, x, y);
  l22Geo(s)[id] = { kind: 'r', x, y, w, h, dots };
}
/* centre of 'P1', 'R1' (box) or 'R1.0' (dot 0) */
function l22Ctr(s, ref) {
  const [rid, dot] = ref.split('.');
  const g = l22Geo(s)[rid];
  return dot !== undefined ? g.dots[+dot] : [g.x, g.y];
}
/* where a line toward point T leaves the shape */
function l22Edge0(s, ref, T) {
  const [rid, dot] = ref.split('.');
  const g = l22Geo(s)[rid];
  const [cx, cy] = l22Ctr(s, ref);
  const dx = T[0] - cx, dy = T[1] - cy, d = Math.hypot(dx, dy);
  if (g.kind === 'p') return [cx + dx / d * (g.r + 3), cy + dy / d * (g.r + 3)];
  if (dot !== undefined) return [cx + dx / d * 9, cy + dy / d * 9];
  const t = Math.min((g.w / 2 + 3) / Math.abs(dx || 1e-9), (g.h / 2 + 3) / Math.abs(dy || 1e-9));
  return [cx + dx * t, cy + dy * t];
}
/* Arrow from -> to. style: 'req' (dashed orange), 'asg' (solid green), 'req-hot' / 'asg-hot' (red, for a cycle) */
function l22Arrow(s, id, from, to, style) {
  const A0 = l22Ctr(s, from), B0 = l22Ctr(s, to);
  const A = l22Edge0(s, from, B0), B = l22Edge0(s, to, A0);
  const hot = style.endsWith('hot');
  const col = hot ? '#f87171' : style.startsWith('req') ? '#fb923c' : '#4ade80';
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = (B[0] - A[0]) / L, ny = (B[1] - A[1]) / L;
  const base = [B[0] - nx * 13, B[1] - ny * 13];
  const g = el('g', {}, s.L.links);
  const ln = el('line', { x1: A[0], y1: A[1], x2: base[0], y2: base[1], stroke: col, 'stroke-width': hot ? 4 : 3, 'stroke-linecap': 'round' }, g);
  if (style.startsWith('req')) ln.setAttribute('stroke-dasharray', '9 7');
  el('polygon', { points: `${B[0]},${B[1]} ${base[0] - ny * 7},${base[1] + nx * 7} ${base[0] + ny * 7},${base[1] - nx * 7}`, fill: col }, g);
  s._reg(id, g, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2);
}
/* The diamond layout used by the two graph scenes */
const L22_POS = { R1: [400, 100], P1: [200, 205], P2: [600, 205], R2: [400, 305], P3: [400, 205] };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what',
  title: 'Deadlock: one pen, one notebook, two people',
  build(s) {
    s.tag('title', 400, 24, 'Deadlock: everyone waits, nobody moves', 'title');
    s.tag('circ', 400, 70, '🔁 each one waits for the other', 'bad');
    s.node('riya', 170, 150, '👩', 'Riya', { w: 96, h: 72, iconSize: 34 });
    s.node('aman', 630, 150, '👨', 'Aman', { w: 96, h: 72, iconSize: 34 });
    s.area('table', 400, 150, 200, 90, 'TABLE', '');
    s.packet('pen', '🖊️ pen', '#38bdf8');
    s.packet('book', '📓 notebook', '#a78bfa');
    s.tag('need', 400, 250, 'To write a note you need BOTH the pen and the notebook', 'plain');
    s.tag('w1', 170, 245, 'holds the pen · waits for the notebook', 'note');
    s.tag('w2', 630, 245, 'holds the notebook · waits for the pen', 'note');
    s.tag('dead', 400, 300, 'DEADLOCK: both wait forever, nobody ever writes', 'bad');
    s.tag('m1', 170, 295, 'Riya = process P1');
    s.tag('m2', 630, 295, 'Aman = process P2');
    s.tag('m3', 400, 328, 'pen = resource R1 · notebook = resource R2', 'plain');
    s.tag('ex', 400, 300, 'Same pattern: traffic gridlock · two threads, two locks · two bank transfers', 'note');
    s.tag('d1', 400, 362, 'Deadlock = a set of processes, each waiting for a resource held by another in the set');
    s.tag('d2', 400, 394, '→ nobody can continue, so nobody ever releases anything', 'good');
  },
  steps: [
    { text: 'Riya and Aman each need to write a note. To write, you need <b>both</b> the pen and the notebook. There is only one pen and one notebook on the table.',
      async run(s, a) {
        l22Show(s, ['title', 'riya', 'aman', 'table', 'need']);
        await l22Go(s, a, 'pen', [345, 168]); await l22Go(s, a, 'book', [450, 168]);
      } },
    { text: 'Riya picks up the pen. At the very same moment, Aman picks up the notebook.',
      async run(s, a) {
        s.hide('need');
        await Promise.all([l22Go(s, a, 'pen', [268, 150]), l22Go(s, a, 'book', [522, 150])]);
      } },
    { text: 'Now Riya waits for the notebook, and Aman waits for the pen. Neither of them will put down what they are holding.',
      run(s) { s.show('w1'); s.show('w2'); } },
    { text: 'Each one is waiting for the other, in a circle. Nobody can write, ever. This is a <b>deadlock</b>.',
      run(s) { s.show('circ'); s.show('dead'); s.hl('riya'); s.hl('aman'); } },
    { text: 'In an operating system, the people are <b>processes</b>, and the pen and the notebook are <b>resources</b>. Process P1 holds R1 and waits for R2. Process P2 holds R2 and waits for R1.',
      run(s) { s.hl('riya', false); s.hl('aman', false); s.hide('dead'); l22Show(s, ['m1', 'm2', 'm3']); } },
    { text: 'So, a deadlock is a set of processes in which every process is waiting for a resource held by another process in the same set. Nobody can continue, so nobody ever releases anything.',
      run(s) { s.show('d1'); s.show('d2'); } },
    { text: 'You will meet the same pattern in traffic gridlock at a crossroads, in two threads that take two locks in opposite order, and in two bank transfers. A deadlock never fixes itself.',
      run(s) { l22Hide(s, ['m1', 'm2', 'm3']); s.show('ex'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'conditions',
  title: 'The 4 necessary (Coffman) conditions',
  build(s) {
    s.tag('title', 400, 24, 'Deadlock needs ALL FOUR conditions at the same time', 'title');
    l22Proc(s, 'p1', 105, 110, 'P1', L22_COL.P1);
    l22Proc(s, 'p2', 695, 110, 'P2', L22_COL.P2);
    s.packet('r1', '🖊️ R1', '#38bdf8');
    s.packet('r2', '📓 R2', '#a78bfa');
    s.tag('wa', 400, 92, 'P1 holds R1 · waits for R2 →', 'note');
    s.tag('wb', 400, 130, '← P2 holds R2 · waits for R1', 'note');
    const rows = [
      ['1. Mutual exclusion', 'Only one process at a time can use the resource (one writer per pen)'],
      ['2. Hold and wait', 'Holds one resource AND waits for another (P1: has R1, wants R2)'],
      ['3. No preemption', 'A resource can\'t be taken away by force; only its holder releases it'],
      ['4. Circular wait', 'A circle of waiting: P1 waits for P2, and P2 waits for P1'],
    ];
    rows.forEach(([n, m], i) => { s.tag('c' + i, 140, 185 + i * 43, n, 'note'); s.tag('m' + i, 500, 185 + i * 43, m); });
    s.tag('sum1', 400, 362, 'ALL FOUR true at the same time → deadlock is possible', 'bad');
    s.tag('sum2', 400, 397, 'Break ANY ONE → no deadlock (that is prevention, Lesson 23)', 'good');
  },
  steps: [
    { text: 'A deadlock can happen only when four conditions are all true at the same time. They are called the <b>Coffman conditions</b>, after a 1971 paper by Edward Coffman. Let\'s find each one in our example.',
      async run(s, a) {
        l22Show(s, ['title', 'p1', 'p2', 'wa', 'wb']);
        await l22Go(s, a, 'r1', [182, 110]); await l22Go(s, a, 'r2', [618, 110]);
      } },
    { text: 'One: <b>mutual exclusion</b>. A resource can be used by only one process at a time. Only one person can write with the pen.',
      run(s) { s.show('c0'); s.show('m0'); } },
    { text: 'Two: <b>hold and wait</b>. A process holds at least one resource, and at the same time waits for another one. P1 holds R1 and waits for R2.',
      run(s) { s.show('c1'); s.show('m1'); } },
    { text: 'Three: <b>no preemption</b>. Preemption means taking something away by force. Here, nobody can snatch R1 from P1. It is released only when P1 itself chooses to release it.',
      run(s) { s.show('c2'); s.show('m2'); } },
    { text: 'Four: <b>circular wait</b>. There is a circle of waiting. P1 waits for P2, and P2 waits for P1. With three processes, it could be P1 waits for P2, P2 waits for P3, and P3 waits for P1.',
      run(s) { s.show('c3'); s.show('m3'); } },
    { text: 'These are called <b>necessary</b> conditions. All four must hold together. If even one of them is missing, a deadlock cannot happen.',
      run(s) { s.show('sum1'); } },
    { text: 'For example, if P1 were allowed to take R2 by force, there would be no deadlock. Lesson 23 uses exactly this idea: break one condition, and deadlock is prevented.',
      run(s) { s.show('sum2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rag',
  title: 'Resources, instances and the resource allocation graph',
  build(s) {
    s.tag('title', 400, 24, 'Resource allocation graph: who holds what, who waits for what', 'title');
    // part 1: instances and request, use, release
    l22Res(s, 'printer', 250, 150, 'Printer (3 instances)', 3, 'above');
    l22Res(s, 'lockL', 550, 150, 'Lock L (1 instance)', 1, 'above');
    s.tag('i1', 250, 205, '3 identical printers = 1 type, 3 instances', 'plain');
    s.tag('i2', 550, 205, 'a mutex lock = 1 instance', 'plain');
    s.tag('ru1', 175, 275, '1. Request (wait if busy)', 'note');
    s.tag('ra1', 318, 275, '→', 'plain');
    s.tag('ru2', 400, 275, '2. Use', 'note');
    s.tag('ra2', 470, 275, '→', 'plain');
    s.tag('ru3', 560, 275, '3. Release', 'good');
    s.tag('ru4', 400, 318, 'lock() … unlock()   ·   wait(S) … signal(S)   ·   open() … close()', 'plain');
    // part 2: the graph
    l22Proc(s, 'P1', ...L22_POS.P1, 'P1', L22_COL.P1);
    l22Proc(s, 'P2', ...L22_POS.P2, 'P2', L22_COL.P2);
    l22Res(s, 'R1', ...L22_POS.R1, 'R1', 1, 'above');
    l22Res(s, 'R2', ...L22_POS.R2, 'R2', 1, 'right');
    l22Arrow(s, 'q11', 'P1', 'R1', 'req');            // P1 requests R1 (demo)
    l22Arrow(s, 'a11', 'R1.0', 'P1', 'asg');          // R1 assigned to P1
    l22Arrow(s, 'q12', 'P1', 'R2', 'req');
    l22Arrow(s, 'a22', 'R2.0', 'P2', 'asg');
    l22Arrow(s, 'q21', 'P2', 'R1', 'req');
    l22Arrow(s, 'h11', 'R1.0', 'P1', 'asg-hot');
    l22Arrow(s, 'h12', 'P1', 'R2', 'req-hot');
    l22Arrow(s, 'h22', 'R2.0', 'P2', 'asg-hot');
    l22Arrow(s, 'h21', 'P2', 'R1', 'req-hot');
    s.tag('lg0', 400, 330, 'circle = process · rectangle = resource type · dot = one instance', 'plain');
    s.tag('lg1', 225, 362, 'dashed arrow = request edge (P → R)', 'note');
    s.tag('lg2', 575, 362, 'solid arrow = assignment edge (R → P)', 'good');
    s.tag('rel', 400, 205, 'P1 released R1 → the edge is removed', 'plain');
    s.tag('cyc', 400, 190, 'Cycle: P1 → R2 → P2 → R1 → P1', 'bad');
    s.tag('dead', 400, 232, '→ DEADLOCK', 'bad');
    s.tag('rule', 400, 397, 'No cycle → no deadlock · cycle + only single instances → DEADLOCK', 'big');
  },
  steps: [
    { text: 'First, two words. A resource type can have several identical copies, called <b>instances</b>. Three identical printers are one resource type with three instances. A mutex lock is a resource with exactly one instance.',
      run(s) { l22Show(s, ['title', 'printer', 'lockL', 'i1', 'i2']); } },
    { text: 'A process always uses a resource in three steps: <b>request</b>, <b>use</b>, and <b>release</b>. If the resource is busy, the request has to wait. In code, that is lock and unlock, or wait and signal.',
      run(s) { l22Show(s, ['ru1', 'ra1', 'ru2', 'ra2', 'ru3', 'ru4']); } },
    { text: 'The operating system can draw all of this as a <b>resource allocation graph</b>. A process is a circle. A resource type is a rectangle, with one dot for each instance.',
      run(s) { l22Hide(s, ['printer', 'lockL', 'i1', 'i2', 'ru1', 'ra1', 'ru2', 'ra2', 'ru3', 'ru4']); l22Show(s, ['P1', 'R1', 'lg0']); } },
    { text: 'When P1 asks for R1, we draw a <b>request edge</b>: an arrow from the process to the resource box. It means P1 is waiting for R1.',
      run(s) { s.show('q11'); s.show('lg1'); } },
    { text: 'When the request is granted, the arrow flips. Now it is an <b>assignment edge</b>, from the instance dot to the process. It means P1 holds R1 and can use it.',
      run(s) { s.hide('q11'); s.show('a11'); s.show('lg2'); } },
    { text: 'When P1 releases R1, the edge is simply removed. So the graph shows all three steps: request, use and release.',
      run(s) { s.hide('a11'); s.show('rel'); } },
    { text: 'Now our deadlock example. R1 is assigned to P1, and P1 requests R2. R2 is assigned to P2, and P2 requests R1.',
      run(s) { l22Hide(s, ['rel', 'lg0']); l22Show(s, ['a11', 'q12', 'P2', 'R2', 'a22', 'q21']); } },
    { text: 'Follow the arrows: P1 to R2, R2 to P2, P2 to R1, and R1 back to P1. The path comes back to where it started, so it is a <b>cycle</b>. Every resource here has only one instance, so this cycle means a deadlock.',
      run(s) { l22Show(s, ['h11', 'h12', 'h22', 'h21', 'cyc', 'dead']); } },
    { text: 'So the first two rules are: no cycle means no deadlock. And a cycle in which every resource has a single instance means a deadlock, for sure. Next, see what changes when a resource has several instances.',
      run(s) { s.show('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cycle',
  title: 'A cycle with several instances: maybe a deadlock',
  build(s) {
    s.tag('title', 400, 24, 'R2 has TWO instances. Is a cycle still a deadlock?', 'title');
    l22Proc(s, 'P1', ...L22_POS.P1, 'P1', L22_COL.P1);
    l22Proc(s, 'P2', ...L22_POS.P2, 'P2', L22_COL.P2);
    l22Proc(s, 'P3', ...L22_POS.P3, 'P3', L22_COL.P3);
    l22Res(s, 'R1', ...L22_POS.R1, 'R1 (1 instance)', 1, 'above');
    l22Res(s, 'R2', ...L22_POS.R2, 'R2 (2 instances)', 2, 'right');
    l22Arrow(s, 'e1', 'R1.0', 'P1', 'asg');
    l22Arrow(s, 'e2', 'P1', 'R2', 'req');
    l22Arrow(s, 'e3', 'R2.1', 'P2', 'asg');
    l22Arrow(s, 'e4', 'P2', 'R1', 'req');
    l22Arrow(s, 'e5', 'R2.0', 'P3', 'asg');
    l22Arrow(s, 'e6', 'P3', 'R1', 'req');
    l22Arrow(s, 'e7', 'R2.0', 'P1', 'asg');   // after P3 finishes
    l22Arrow(s, 'e8', 'R1.0', 'P2', 'asg');   // after P1 finishes
    [['h1', 'R1.0', 'P1', 'asg-hot'], ['h2', 'P1', 'R2', 'req-hot'], ['h3', 'R2.1', 'P2', 'asg-hot'], ['h4', 'P2', 'R1', 'req-hot'],
     ['h5', 'R2.0', 'P3', 'asg-hot'], ['h6', 'P3', 'R1', 'req-hot']].forEach(([id, f, t, st]) => l22Arrow(s, id, f, t, st));
    s.tag('f1', ...L22_POS.P1, 'P1 ✔ done', 'good');
    s.tag('f2', ...L22_POS.P2, 'P2 ✔ done', 'good');
    s.tag('f3', ...L22_POS.P3, 'P3 ✔ done', 'good');
    s.tag('n1', 400, 362, 'R1 → P1 · P1 → R2 · R2 → P2 · P2 → R1 · and R2 → P3', 'plain');
    s.tag('n2', 400, 362, 'Cycle: P1 → R2 → P2 → R1 → P1 … but is it a deadlock?', 'bad');
    s.tag('n3', 400, 362, 'P3 holds one R2 instance and waits for nothing → P3 can finish', 'note');
    s.tag('n4', 400, 362, 'P3 done → its R2 instance is free → P1\'s request is granted', 'good');
    s.tag('n5', 400, 362, 'P1 finishes → R1 goes to P2 → P2 finishes', 'good');
    s.tag('n5b', 400, 397, 'A cycle, but NO deadlock (finish order: P3, P1, P2)', 'big');
    s.tag('n6', 400, 362, 'Change: P3 ALSO requests R1 before it can finish', 'note');
    s.tag('n7', 400, 362, 'P1 waits for R2 · P2 and P3 wait for R1 · no instance is free', 'bad');
    s.tag('n7b', 400, 397, '→ nobody can finish: DEADLOCK', 'bad');
    s.tag('r1', 400, 362, 'No cycle → no deadlock · cycle + single instances → deadlock', 'good');
    s.tag('r2', 400, 397, 'Cycle + several instances → MAYBE: check if some process can finish', 'big');
  },
  steps: [
    { text: 'Now let R2 have <b>two</b> instances, shown by two dots. R1 still has one. R1 is held by P1, and P1 requests R2. R2\'s two instances are held by P2 and P3. P2 requests R1.',
      run(s) { l22Show(s, ['title', 'P1', 'P2', 'P3', 'R1', 'R2', 'e1', 'e2', 'e3', 'e4', 'e5', 'n1']); } },
    { text: 'Follow the arrows: P1 to R2, R2 to P2, P2 to R1, and R1 back to P1. There is a cycle again. But is this a deadlock?',
      run(s) { s.hide('n1'); l22Show(s, ['h1', 'h2', 'h3', 'h4', 'n2']); } },
    { text: 'Look at P3. It holds one instance of R2, and it is not waiting for anything. So P3 can finish its work.',
      run(s) { l22Hide(s, ['h1', 'h2', 'h3', 'h4', 'n2']); s.show('n3'); } },
    { text: 'P3 finishes and releases its instance of R2. Now one instance of R2 is free, so P1\'s request is granted.',
      async run(s, a) {
        l22Hide(s, ['n3', 'P3', 'e5']); s.show('f3'); s.show('n4');
        await s.wait(500, a);
        s.hide('e2'); s.show('e7');
      } },
    { text: 'P1 now has both resources. It finishes and releases them. Then P2 gets R1 and finishes too. Everyone finished. So here, a cycle did <b>not</b> mean a deadlock.',
      async run(s, a) {
        l22Hide(s, ['n4', 'P1', 'e1', 'e7']); s.show('f1'); s.show('n5');
        await s.wait(500, a);
        s.hide('e4'); s.show('e8');
        await s.wait(600, a);
        l22Hide(s, ['P2', 'e3', 'e8']); s.show('f2'); s.show('n5b');
      } },
    { text: 'Now change one thing. Before it can finish, P3 also needs R1. So we add a request edge from P3 to R1.',
      run(s) {
        l22Hide(s, ['f1', 'f2', 'f3', 'e7', 'e8', 'n5', 'n5b']);
        l22Show(s, ['P1', 'P2', 'P3', 'e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'n6']);
      } },
    { text: 'Now every process is waiting. P1 waits for R2, and P2 and P3 both wait for R1. No instance is free, so nobody can finish. This time, it <b>is</b> a deadlock.',
      run(s) { s.hide('n6'); l22Show(s, ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'n7', 'n7b']); } },
    { text: 'So remember three rules. No cycle: no deadlock. A cycle with single instances: deadlock. A cycle with several instances: maybe. Check whether some process can finish and free its resources.',
      run(s) { l22Hide(s, ['n7', 'n7b']); s.show('r1'); s.show('r2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'code',
  title: 'Deadlock in code: two threads, two locks, opposite order',
  build(s) {
    s.tag('title', 400, 24, 'The same deadlock in real code', 'title');
    s.bar('t1', 190, 72, 250, 36, 'Thread 1', '#0369a1');
    s.bar('t2', 610, 72, 250, 36, 'Thread 2', '#6d28d9');
    const L1 = ['lock(A)', 'lock(B)', 'use A and B', 'unlock(B); unlock(A)'];
    const L2 = ['lock(B)', 'lock(A)', 'use A and B', 'unlock(A); unlock(B)'];
    L1.forEach((t, i) => s.bar('a' + i, 190, 122 + i * 42, 250, 34, t, '#334155'));
    L2.forEach((t, i) => s.bar('b' + i, 610, 122 + i * 42, 250, 34, t, '#334155'));
    s.tag('la', 400, 135, 'Lock A: free');
    s.tag('lb', 400, 205, 'Lock B: free');
    s.tag('s1', 190, 296, '✖ waits for B (held by T2)', 'bad');
    s.tag('s2', 610, 296, '✖ waits for A (held by T1)', 'bad');
    s.tag('cs', 400, 345, 'T1 locks A … then a context switch gives the CPU to T2', 'plain');
    s.tag('dead', 400, 345, 'DEADLOCK: each holds one lock and waits for the other, forever', 'bad');
    s.tag('all4', 400, 385, 'one owner per lock · hold and wait · can\'t take a lock away · a circle', 'plain');
    s.tag('luck', 400, 345, 'Not every run: if T1 takes A and B before the switch, there is no deadlock', 'note');
    s.tag('seen', 400, 345, 'Seen before: swapped waits (Lesson 20) · dining philosophers · wait(S); wait(Q)', 'plain');
    s.tag('fix', 400, 388, 'Fix: every thread takes A before B (one fixed order) → no circle', 'good');
  },
  steps: [
    { text: 'Here is the same deadlock in real code. Two threads share two locks, A and B. Thread 1 locks A, then B. Thread 2 locks B, then A. That is the <b>opposite order</b>.',
      run(s) { l22Show(s, ['title', 't1', 't2', 'a0', 'a1', 'a2', 'a3', 'b0', 'b1', 'b2', 'b3', 'la', 'lb']); } },
    { text: 'Thread 1 runs first and locks A. Then a context switch happens, and thread 2 gets the CPU.',
      run(s) { s.hl('a0'); s.setText('la', 'Lock A 🔒 T1'); s.show('cs'); } },
    { text: 'Thread 2 locks B. So far, so good. Each thread now holds one lock.',
      run(s) { s.hl('a0', false); s.hl('b0'); s.setText('lb', 'Lock B 🔒 T2'); } },
    { text: 'Now thread 1 tries to lock B. Thread 2 holds it, so thread 1 blocks. Thread 2 tries to lock A. Thread 1 holds it, so thread 2 blocks too.',
      run(s) { s.hl('b0', false); s.hl('a1'); s.hl('b1'); s.show('s1'); s.show('s2'); } },
    { text: 'Both wait forever. That is a deadlock, and all four conditions hold: each lock has one owner, each thread holds one lock and waits for the other, a lock cannot be taken away, and the waiting forms a circle.',
      run(s) { s.hide('cs'); s.show('dead'); s.show('all4'); } },
    { text: 'But it does not happen on every run. If thread 1 had taken both locks before the switch, everything would have worked. That is why deadlock bugs are so hard to catch in testing.',
      run(s) { s.hide('dead'); s.show('luck'); } },
    { text: 'You have seen this pattern before: the swapped waits in producer consumer, and the dining philosophers. The usual fix is to take the locks in the <b>same order</b> in every thread. Lesson 23 explains why that works.',
      run(s) { l22Hide(s, ['luck', 'all4']); s.show('seen'); s.show('fix'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'numerical',
  title: 'The classic numerical: minimum instances = n(k − 1) + 1',
  build(s) {
    s.tag('title', 400, 22, 'GATE 2014: 3 programs, each needs 3 tape units. Minimum units for no deadlock?', 'title');
    s.area('pool', 400, 86, 640, 64, 'FREE TAPE UNITS', '');
    const CX = [150, 400, 650];
    CX.forEach((cx, i) => {
      s.area('pa' + i, cx, 200, 210, 96, 'P' + (i + 1) + ' (needs 3)', '');
      [-62, 0, 62].forEach((dx, j) => s.bar('sl' + i + j, cx + dx, 214, 52, 36, '', '#1e293b'));
      s.tag('w' + i, cx, 272, 'holds 2 · waits for 1 more', 'note');
      s.tag('d' + i, cx, 272, '✔ got 3 → finished', 'good');
    });
    for (let u = 1; u <= 7; u++) s.packet('u' + u, String(u), L22_COL.unit);
    s.tag('bad6', 400, 318, '6 units: each holds 2 and waits for 1 more, 0 free → DEADLOCK', 'bad');
    s.tag('add1', 400, 318, '7 units: even in the same worst case, 1 unit is still free', 'good');
    s.tag('ans', 400, 354, '→ P1 gets it, finishes, frees 3 → P2 and P3 finish. Answer: 7', 'good');
    s.tag('f1', 400, 352, 'Minimum instances = n(k − 1) + 1', 'big');
    s.tag('f2', 400, 392, 'here: 3 × (3 − 1) + 1 = 7    (n processes, each needs at most k)', 'plain');
    s.tag('g1', 400, 100, 'GATE 1992: 6 tape drives, each process may need 3. Maximum processes, always safe?');
    s.tag('g2', 400, 140, 'n(3 − 1) + 1 ≤ 6  →  2n ≤ 5  →  n ≤ 2.5  →  n = 2 (round DOWN)', 'good');
    s.tag('g3', 400, 178, 'Check: n = 3 → each holds 2 → all 6 used, all wait → deadlock', 'plain');
    s.tag('h1', 400, 228, 'GATE 2018: 3 processes share 4 instances. Largest K that always avoids deadlock?');
    s.tag('h2', 400, 268, '3(K − 1) + 1 ≤ 4  →  3K ≤ 6  →  K ≤ 2  →  answer 2', 'good');
    s.tag('k1', 400, 100, 'GATE 1993: peak demands 3, 4 and 6. For what m will deadlock not occur?');
    s.tag('k2', 400, 140, 'Worst case held = (3 − 1) + (4 − 1) + (6 − 1) = 2 + 3 + 5 = 10', 'note');
    s.tag('k3', 400, 178, 'Minimum safe m = 10 + 1 = 11', 'good');
    s.tag('k4', 400, 228, 'Options 7, 9, 10, 13 → answer 13   (10 can still deadlock!)', 'bad');
  },
  steps: [
    { text: 'This numerical is asked again and again. GATE 2014: a system has three programs, and each needs three tape units. What is the minimum number of tape units so that a deadlock can never happen?',
      run(s) { l22Show(s, ['title', 'pool', 'pa0', 'pa1', 'pa2']); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.show('sl' + i + j); } },
    { text: 'Think of the worst case. Suppose there are 6 units. The programs ask for units one at a time, and each program gets 2.',
      async run(s, a) {
        for (let u = 1; u <= 6; u++) await l22Go(s, a, 'u' + u, [180 + (u - 1) * 72, 98], 300);
        await s.wait(300, a);
        const CX = [150, 400, 650];
        for (let u = 1; u <= 6; u++) { const p = (u - 1) % 3, slot = u <= 3 ? 0 : 1; await l22Go(s, a, 'u' + u, [CX[p] - 62 + slot * 62, 214], 450); }
      } },
    { text: 'Now every program waits for its third unit, but no unit is free, and nobody gives one back. So with 6 units, a deadlock is possible.',
      run(s) { l22Show(s, ['w0', 'w1', 'w2', 'bad6']); } },
    { text: 'Now add just one more unit, 7 in total. Even in that same worst case, one unit is still free.',
      async run(s, a) { s.hide('bad6'); s.show('add1'); await l22Go(s, a, 'u7', [400, 98]); } },
    { text: 'Give it to P1. P1 now has all 3 units, finishes, and releases them. Those units let P2 and P3 get their third unit and finish too. So the answer is <b>7</b>.',
      async run(s, a) {
        await l22Go(s, a, 'u7', [212, 214]);
        s.hide('w0'); s.show('d0'); s.show('ans');
        await s.wait(400, a);
        await Promise.all([l22Go(s, a, 'u1', [462, 214]), l22Go(s, a, 'u4', [712, 214]), l22Go(s, a, 'u7', [400, 98])]);
        l22Hide(s, ['w1', 'w2']); s.show('d1'); s.show('d2');
      } },
    { text: 'The general rule: if n processes each need at most k units, the worst case holds n times, k minus 1, units. Add one more, and a deadlock is impossible. Here, 3 times 2, plus 1, is 7.',
      run(s) { l22Hide(s, ['add1', 'ans']); s.show('f1'); s.show('f2'); } },
    { text: 'Now the reverse question, from GATE 1992. There are 6 tape drives, and each process may need 3. How many processes are always safe? n times 2, plus 1, must be at most 6. So n is at most 2.5. Round down: the answer is 2.',
      run(s) {
        l22Hide(s, ['pool', 'pa0', 'pa1', 'pa2', 'd0', 'd1', 'd2']);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.hide('sl' + i + j);
        for (let u = 1; u <= 7; u++) s.hide('u' + u);
        s.setText('title', 'More patterns: maximum processes, largest K, different needs');
        s.setText('f2', 'turned around: n(k − 1) + 1 ≤ R → solve for n or k, then round DOWN');
        l22Show(s, ['g1', 'g2', 'g3']);
      } },
    { text: 'And GATE 2018. Three processes share 4 instances. What is the largest K so that a deadlock never happens? 3 times, K minus 1, plus 1, must be at most 4. So K is at most 2.',
      run(s) { s.show('h1'); s.show('h2'); } },
    { text: 'Last, different needs, from GATE 1993. The peak demands are 3, 4 and 6. The worst case holds 2 plus 3 plus 5, which is 10. So the minimum safe number is 11. The options were 7, 9, 10 and 13, so the answer is 13.',
      run(s) { l22Hide(s, ['g1', 'g2', 'g3', 'h1', 'h2']); l22Show(s, ['k1', 'k2', 'k3', 'k4']); s.setText('f2', 'different needs: (k1 − 1) + (k2 − 1) + … + (kn − 1) + 1'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'vs-starvation',
  title: 'Deadlock vs starvation (and livelock)',
  build(s) {
    s.tag('title', 400, 24, 'Deadlock vs starvation vs livelock', 'title');
    s.area('A', 140, 165, 250, 190, 'DEADLOCK', '');
    s.area('B', 400, 165, 250, 190, 'STARVATION (Lesson 15)', '');
    s.area('C', 660, 165, 250, 190, 'LIVELOCK', '');
    s.packet('dp1', 'P1', L22_COL.P1); s.packet('dp2', 'P2', L22_COL.P2);
    s.tag('dl1', 140, 180, '🔁 each waits for the other', 'note');
    s.tag('dl2', 140, 215, 'nobody in the group moves', 'plain');
    s.tag('dl3', 140, 240, 'never ends by itself', 'plain');
    s.bar('cpu', 470, 150, 60, 34, 'CPU', '#0f766e');
    s.packet('L', 'L', L22_COL.L);
    ['h1', 'h2', 'h3'].forEach((h, i) => s.packet(h, 'H' + (i + 1), L22_COL.H));
    s.tag('st1', 400, 190, 'L waits, maybe forever', 'note');
    s.tag('st2', 400, 215, 'others keep running', 'plain');
    s.tag('st3', 400, 240, 'the system still makes progress', 'plain');
    s.packet('la', 'A', '#fbbf24'); s.packet('lb', 'B', '#f472b6');
    s.tag('ll1', 660, 195, 'both step aside the same way', 'note');
    s.tag('ll2', 660, 222, 'busy, changing state …', 'plain');
    s.tag('ll3', 660, 244, '… but no progress', 'plain');
    s.tag('fx1', 140, 290, 'Fix: Lessons 23–24', 'good');
    s.tag('fx2', 400, 290, 'Fix: aging, fair queue', 'good');
    s.tag('fx3', 660, 290, 'Fix: random back-off', 'good');
    s.tag('test', 400, 336, 'Test: if the busy work stops, a starved process runs · a deadlock never ends by itself', 'plain');
    s.tag('sum', 400, 378, 'Deadlock is a form of starvation · starvation is NOT a deadlock (no circle)', 'big');
  },
  steps: [
    { text: 'Deadlock and starvation are easy to mix up. In a deadlock, a whole group of processes wait for each other, and none of them can ever move.',
      async run(s, a) {
        l22Show(s, ['title', 'A', 'dl1', 'dl2', 'dl3']);
        await l22Go(s, a, 'dp1', [100, 135]); await l22Go(s, a, 'dp2', [180, 135]);
      } },
    { text: 'In <b>starvation</b>, from Lesson 15, the system keeps running. Other processes keep getting the resource, while one unlucky process, L, waits for a very long time, maybe forever.',
      async run(s, a) {
        l22Show(s, ['B', 'cpu', 'st1', 'st2', 'st3']);
        await l22Go(s, a, 'L', [330, 150]);
        for (const h of ['h1', 'h2', 'h3']) {
          s.at(h, [300, 110]); s.show(h);
          await s.move(h, [[300, 110], [470, 112]], 600, a);
          if (h !== 'h3') s.hide(h);           // H3 stays on the CPU: the others keep running
        }
      } },
    { text: 'The fixes are different. Starvation is fixed with <b>aging</b>, or a fair, first come, first served queue. Deadlock needs prevention, avoidance, or detection and recovery, which come in Lessons 23 and 24.',
      run(s) { s.show('fx1'); s.show('fx2'); } },
    { text: 'A quick test: in starvation, if the busy processes stop coming, the waiting process finally runs. A deadlock never ends by itself.',
      run(s) { s.show('test'); } },
    { text: '<b>Livelock</b> is a cousin of deadlock. The processes are not blocked. They keep reacting to each other, like two people in a corridor who keep stepping aside the same way. They are busy, but nobody gets anywhere.',
      async run(s, a) {
        l22Show(s, ['C', 'll1', 'll2', 'll3', 'fx3']);
        await Promise.all([l22Go(s, a, 'la', [620, 140]), l22Go(s, a, 'lb', [700, 140])]);
        for (const y of [112, 168, 140]) await Promise.all([s.move('la', [s.p('la'), [620, y]], 450, a), s.move('lb', [s.p('lb'), [700, y]], 450, a)]);
      } },
    { text: 'One last link: a deadlock is a form of starvation, because the stuck processes also wait forever. But starvation is not a deadlock, because there is no circle of waiting.',
      run(s) { s.show('sum'); } },
  ]
},
];
