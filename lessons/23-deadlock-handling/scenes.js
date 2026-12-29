/* Lesson 23: Deadlock Prevention, Avoidance, Detection, Recovery: animated scenes
 * Every graph and number shown here was checked with a small script (cycle search on the
 * wait-for graphs, the single-resource safety check, the multi-instance detection algorithm,
 * and an exhaustive interleaving search for the two-lock example) and by hand.
 * Notation (same as Lesson 22): process = circle, resource = rectangle with one dot per instance,
 * request edge P → R (amber: "waits for"), assignment edge R → P (green: "held by").
 */
const L23_REQ = '#fbbf24';   // request edge P → R, and wait-for edge Pi → Pj
const L23_ASG = '#4ade80';   // assignment edge R → P
const L23_CYC = '#f87171';   // highlighted cycle
const L23_CLM = '#a78bfa';   // claim edge (dashed)

/* Process = circle. Uses the engine's node-box style, so s.hl(id) makes it glow. */
function l23Proc(s, id, x, y, label, r = 23) {
  const g = el('g', { transform: `translate(${x},${y})`, class: 'node' }, s.L.nodes);
  el('circle', { cx: 0, cy: 0, r, class: 'node-box' }, g);
  txt(g, 0, 1, label, { class: 'node-label', 'dominant-baseline': 'middle' });
  s._reg(id, g, x, y);
  Object.assign(s.items[id], { shape: 'c', r });
}
/* Resource = rectangle with its name and one dot per instance. */
function l23Res(s, id, x, y, label, dots = 1, w = 54, h = 38) {
  const g = el('g', { transform: `translate(${x},${y})`, class: 'node' }, s.L.nodes);
  el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, class: 'node-box' }, g);
  txt(g, 0, -5, label, { class: 'node-label', 'dominant-baseline': 'middle' });
  for (let i = 0; i < dots; i++) el('circle', { cx: (i - (dots - 1) / 2) * 11, cy: 10, r: 3.5, fill: '#fbbf24' }, g);
  s._reg(id, g, x, y);
  Object.assign(s.items[id], { shape: 'r', hw: w / 2, hh: h / 2 });
}
/* Point on the border of a circle / rectangle item, in the direction of (tx, ty) */
function l23Border(it, tx, ty, gap) {
  const dx = tx - it.x, dy = ty - it.y, d = Math.hypot(dx, dy);
  if (it.shape === 'c') { const k = (it.r + gap) / d; return [it.x + dx * k, it.y + dy * k]; }
  const k = Math.min((it.hw + gap) / Math.max(Math.abs(dx), 1e-6), (it.hh + gap) / Math.max(Math.abs(dy), 1e-6));
  return [it.x + dx * k, it.y + dy * k];
}
/* Directed edge with an arrowhead, from item a to item b */
function l23Edge(s, id, a, b, color, o = {}) {
  const A = s.items[a], B = s.items[b];
  const [x1, y1] = l23Border(A, B.x, B.y, 3), [x2, y2] = l23Border(B, A.x, A.y, 4);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const g = el('g', {}, s.L.links);
  const ln = el('line', { x1, y1, x2: x2 - Math.cos(ang) * 11, y2: y2 - Math.sin(ang) * 11, stroke: color, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  if (o.dashed) ln.setAttribute('stroke-dasharray', '7 6');
  const head = el('polygon', { points: '0,0 -13,-7 -13,7', fill: color, transform: `translate(${x2},${y2}) rotate(${ang * 180 / Math.PI})` }, g);
  s._reg(id, g, (x1 + x2) / 2, (y1 + y2) / 2);
  Object.assign(s.items[id], { parts: [ln, head], col: color });
}
/* Recolour an edge (e.g. red for a cycle), or back to its own colour */
function l23Paint(s, id, on = true) {
  const it = s.items[id]; const c = on ? L23_CYC : it.col;
  it.parts[0].setAttribute('stroke', c); it.parts[1].setAttribute('fill', c);
  it.g.style.filter = on ? 'drop-shadow(0 0 5px rgba(248,113,113,.8))' : '';
}
/* Glow any item (tag, area, ring): the engine's hl() only lights up nodes and bars */
function l23Glow(s, id, on = true) {
  s.items[id].g.style.filter = on ? 'drop-shadow(0 0 7px rgba(34,211,238,.95))' : '';
}
function l23Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l23Show(s, ids) { ids.forEach(i => s.show(i)); }
async function l23Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'four-ways',
  title: 'Four ways to handle deadlock',
  build(s) {
    s.tag('title', 400, 24, 'Four ways to handle deadlock', 'title');
    // recall: two-process deadlock
    l23Proc(s, 'p1', 290, 200, 'P1'); l23Proc(s, 'p2', 510, 200, 'P2');
    l23Res(s, 'r1', 400, 115, 'R1'); l23Res(s, 'r2', 400, 285, 'R2');
    l23Edge(s, 'e1', 'r1', 'p1', L23_ASG); l23Edge(s, 'e2', 'p1', 'r2', L23_REQ);
    l23Edge(s, 'e3', 'r2', 'p2', L23_ASG); l23Edge(s, 'e4', 'p2', 'r1', L23_REQ);
    s.tag('recall', 400, 350, 'Lesson 22: P1 holds R1 and waits for R2 · P2 holds R2 and waits for R1 → stuck forever', 'bad');
    s.tag('need4', 400, 392, 'Needs all 4: Mutual exclusion · Hold and wait · No preemption · Circular wait', 'plain');
    // the four cards
    s.tag('top', 400, 52, 'Top row: never let a deadlock happen', 'plain');
    s.area('c1', 205, 130, 370, 120, '1. PREVENTION', '');
    s.tag('c1a', 205, 125, 'Break one of the 4 conditions', 'good');
    s.tag('c1b', 205, 160, 'Fixed rules at design time, e.g. lock ordering', 'plain');
    s.area('c2', 595, 130, 370, 120, '2. AVOIDANCE', '');
    s.tag('c2a', 595, 125, 'Say yes only if the system stays SAFE', 'good');
    s.tag('c2b', 595, 160, 'Needs each process\'s maximum need in advance', 'plain');
    s.area('c3', 205, 280, 370, 120, '3. DETECTION + RECOVERY', '');
    s.tag('c3a', 205, 275, 'Let it happen, find it, then fix it', 'note');
    s.tag('c3b', 205, 310, 'Kill a process, or take a resource back', 'plain');
    s.area('c4', 595, 280, 370, 120, '4. IGNORE IT (THE OSTRICH APPROACH)', '');
    s.tag('c4a', 595, 275, 'Pretend it never happens; restart if it does', 'note');
    s.tag('c4b', 595, 310, 'The approach Windows and UNIX take', 'plain');
    s.tag('bot', 400, 362, 'Bottom row: let it happen, or ignore it', 'plain');
    s.tag('sum', 400, 397, 'More safety = more cost. Choose by how often deadlocks happen.', 'big');
  },
  steps: [
    { text: 'Quick recall from Lesson 22. P1 holds R1 and waits for R2. P2 holds R2 and waits for R1. Neither can ever continue: a <b>deadlock</b>. It needs all four conditions together: mutual exclusion, hold and wait, no preemption and circular wait. So what can an operating system do about it?',
      run(s) { l23Show(s, ['title', 'p1', 'p2', 'r1', 'r2', 'e1', 'e2', 'e3', 'e4', 'recall', 'need4']); } },
    { text: 'There are four ways. Way one is <b>prevention</b>. We make fixed rules, at design time, so that at least one of the four conditions can never be true. Then a deadlock is simply impossible.',
      run(s) { l23Hide(s, ['p1', 'p2', 'r1', 'r2', 'e1', 'e2', 'e3', 'e4', 'recall', 'need4']); l23Show(s, ['c1', 'c1a', 'c1b']); } },
    { text: 'Way two is <b>avoidance</b>. Each process tells the operating system, in advance, the most it will ever need. Then, before granting any request, the operating system checks: will the system still be <b>safe</b>? If not, the process waits.',
      run(s) { l23Show(s, ['c2', 'c2a', 'c2b']); } },
    { text: 'Prevention and avoidance both make sure a deadlock <b>never</b> happens.',
      run(s) { s.show('top'); l23Glow(s, 'c1'); l23Glow(s, 'c2'); } },
    { text: 'Way three is <b>detection and recovery</b>. The operating system lets deadlocks happen. From time to time it looks for one, and when it finds one, it breaks it, by killing a process or by taking a resource away.',
      run(s) { l23Glow(s, 'c1', false); l23Glow(s, 'c2', false); l23Show(s, ['c3', 'c3a', 'c3b']); } },
    { text: 'Way four: <b>ignore it</b>. This is called the ostrich approach: pretend there is no problem. If a deadlock ever happens, the user restarts the program or the computer. Textbook notes say this is the approach that Windows and UNIX take.',
      run(s) { l23Show(s, ['c4', 'c4a', 'c4b']); } },
    { text: 'So the bottom row lets deadlocks happen, or ignores them. The trade-off: more safety costs more. Prevention and avoidance cost something all the time. Detection costs when it runs. Ignoring costs nothing, until something freezes.',
      run(s) { s.show('bot'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'prevention',
  title: 'Prevention: break one of the four conditions',
  build(s) {
    s.tag('title', 400, 22, 'Prevention: make ONE of the 4 conditions impossible', 'title');
    s.tag('h1', 100, 58, 'Condition', 'plain'); s.tag('h2', 390, 58, 'How to break it', 'plain'); s.tag('h3', 680, 58, 'Cost', 'plain');
    const rows = [
      ['Mutual exclusion', '#6d28d9', 'Make it sharable (e.g. a read-only file)', 'Printers can\'t share'],
      ['Hold and wait', '#0369a1', 'Ask for ALL resources at the start', 'Low utilization, starvation'],
      ['No preemption', '#b45309', 'Refused? Release everything you hold', 'Lost work; not printers'],
      ['Circular wait', '#15803d', 'Number resources; ask in increasing order', 'One order for everyone'],
    ];
    rows.forEach(([c, col, how, cost], i) => {
      const y = 105 + i * 60;
      s.bar('c' + i, 100, y, 170, 40, c, col);
      s.tag('w' + i, 390, y, how);
      s.tag('k' + i, 680, y, cost, i === 3 ? 'note' : 'bad');
    });
    s.tag('idea', 400, 345, 'Deadlock needs ALL 4 at the same time → break just ONE and it can never happen', 'note');
    s.tag('hw2', 400, 345, 'Hold and wait, other way: ask only when you hold nothing', 'plain');
    s.tag('why', 400, 345, 'A circle needs someone holding a BIGGER number while waiting for a SMALLER one: not allowed', 'good');
    s.tag('star', 400, 390, '⭐ Used in practice: break circular wait (lock ordering)', 'big');
  },
  steps: [
    { text: 'Prevention. A deadlock needs all four conditions at the same time. So if we design the system so that just <b>one</b> of them can never be true, a deadlock can never happen. Let us try each one.',
      run(s) { l23Show(s, ['title', 'h1', 'h2', 'h3', 'c0', 'c1', 'c2', 'c3', 'idea']); } },
    { text: 'Mutual exclusion. We could make a resource sharable, like a read-only file that many processes read together. But a printer, or a lock protecting data, must be used by one at a time. So this condition usually <b>cannot</b> be removed.',
      run(s) { s.hl('c0'); s.show('w0'); s.show('k0'); } },
    { text: 'Hold and wait. Rule: a process must ask for <b>all</b> its resources at the start, before it runs. Another version: it may ask only when it holds nothing, so it releases everything first. Either way, it never holds one thing while waiting for another.',
      run(s) { s.hl('c0', false); s.hl('c1'); s.show('w1'); s.hide('idea'); s.show('hw2'); } },
    { text: 'The cost: <b>low resource utilization</b>, because resources are reserved early and sit idle. And <b>starvation</b>: a process that needs many popular resources together may wait for a very long time.',
      run(s) { s.show('k1'); l23Glow(s, 'k1'); } },
    { text: 'No preemption. Rule: if a process holding resources asks for one that is not free, it must <b>release everything</b> it holds, and start again later. This works for things whose state can be saved, like memory, but not for a printer: half a printout is useless.',
      run(s) { l23Glow(s, 'k1', false); s.hl('c1', false); s.hide('hw2'); s.hl('c2'); s.show('w2'); s.show('k2'); } },
    { text: 'Circular wait. Rule: give every resource type a <b>number</b>, and every process must request resources only in <b>increasing</b> order. The cost is small: we must plan one order, and every programmer must follow it.',
      run(s) { s.hl('c2', false); s.hl('c3'); s.show('w3'); s.show('k3'); } },
    { text: 'Why does numbering work? To close a circle, some process must hold a bigger number while waiting for a smaller one. The rule forbids exactly that. So the circle can never close.',
      run(s) { s.show('why'); l23Glow(s, 'w3'); } },
    { text: 'The Silberschatz textbook slides say breaking circular wait is the <b>most common</b> method, and the free textbook OSTEP calls lock ordering the most practical one. That is what you will use in real code.',
      run(s) { l23Glow(s, 'w3', false); s.show('star'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lock-order',
  title: 'Lock ordering: two threads, two locks',
  build(s) {
    s.tag('title', 400, 22, 'Lock ordering: the prevention you will actually use', 'title');
    s.area('code', 165, 150, 300, 170, 'THE CODE', '');
    s.tag('c1', 165, 115, 'T1:  lock(A);  lock(B);');
    s.tag('c2', 165, 160, 'T2:  lock(B);  lock(A);', 'bad');
    s.tag('c2f', 165, 160, 'T2:  lock(A);  lock(B);', 'good');
    s.tag('rule', 165, 205, 'Rule: A is #1, B is #2, lower first', 'note');
    s.tag('leg', 575, 58, 'Lock → thread: holds it  ·  thread → lock: waits for it', 'plain');
    l23Proc(s, 't1', 440, 115, 'T1'); l23Proc(s, 't2', 440, 295, 'T2');
    l23Res(s, 'la', 700, 115, 'Lock A', 1, 76); l23Res(s, 'lb', 700, 295, 'Lock B', 1, 76);
    l23Edge(s, 'aT1', 'la', 't1', L23_ASG);
    l23Edge(s, 'bT2', 'lb', 't2', L23_ASG);
    l23Edge(s, 't1B', 't1', 'lb', L23_REQ);
    l23Edge(s, 't2A', 't2', 'la', L23_REQ);
    l23Edge(s, 'bT1', 'lb', 't1', L23_ASG);
    l23Edge(s, 'aT2', 'la', 't2', L23_ASG);
    s.tag('dead', 400, 350, 'Bad timing: T1 got A, T2 got B. Each waits for the other → circular wait → DEADLOCK', 'bad');
    s.tag('ok1', 400, 350, 'T2 asks for A first and waits, holding NOTHING → no circle can form', 'good');
    s.tag('ok2', 400, 350, 'T1 gets B, finishes, unlocks both → now T2 gets A, then B ✔', 'good');
    s.tag('chk', 400, 392, 'We tried every possible timing: the wrong order can deadlock, the same order never does', 'plain');
    s.tag('real', 400, 350, 'Bank transfer: always lock the LOWER account number first', 'note');
    s.tag('pg', 400, 392, 'PostgreSQL docs: acquire locks on multiple objects "in a consistent order"', 'plain');
  },
  steps: [
    { text: 'Here is the prevention method you will really use. Two threads, T1 and T2, both need two locks, A and B. But T1 takes A first, and T2 takes B first.',
      run(s) { l23Show(s, ['title', 'code', 'c1', 'c2', 'leg', 't1', 't2', 'la', 'lb']); } },
    { text: 'Bad timing. T1 locks A. The green arrow from lock A to T1 means: A is held by T1.',
      run(s) { s.show('aT1'); l23Glow(s, 'c1'); } },
    { text: 'Just then, T2 locks B. Now each thread holds one lock.',
      run(s) { l23Glow(s, 'c1', false); l23Glow(s, 'c2'); s.show('bT2'); } },
    { text: 'T1 now asks for B, which T2 holds. T2 asks for A, which T1 holds. The amber arrows mean "waits for". Follow the arrows: it is a circle. Circular wait, so both threads are stuck forever: a <b>deadlock</b>.',
      run(s) { l23Glow(s, 'c2', false); s.show('t1B'); s.show('t2A'); ['aT1', 'bT2', 't1B', 't2A'].forEach(e => l23Paint(s, e)); s.show('dead'); } },
    { text: 'The fix: give each lock a number. A is number 1, B is number 2. Every thread must take the lower number first. So T2 also locks A first, then B. Let us run the same bad timing again. T1 locks A.',
      run(s) {
        ['aT1', 'bT2', 't1B', 't2A'].forEach(e => l23Paint(s, e, false));
        l23Hide(s, ['dead', 'c2', 'bT2', 't1B', 't2A']); l23Show(s, ['c2f', 'rule', 'aT1']);
      } },
    { text: 'T2 now asks for A, its first lock. A is taken, so T2 waits. But T2 is holding <b>nothing</b>. Nobody is waiting for T2, so no circle can form.',
      run(s) { s.show('t2A'); s.show('ok1'); } },
    { text: 'T1 takes B, finishes its work, and unlocks both. Now T2 gets A, and then B. Nobody is ever stuck. We tried every possible timing with a small program: the wrong order can deadlock, the same order never does.',
      async run(s, a) {
        s.hide('ok1'); s.show('ok2'); s.show('bT1');
        await s.wait(900, a); l23Hide(s, ['aT1', 'bT1', 't2A']);
        await s.wait(500, a); s.show('aT2'); await s.wait(500, a); s.show('bT2');
        s.show('chk');
      } },
    { text: 'Real world. A bank transfer locks two accounts. Always lock the <b>lower</b> account number first. Databases give the same advice: the PostgreSQL documentation says to acquire locks on several objects in a consistent order.',
      run(s) { l23Hide(s, ['ok2', 'chk']); l23Show(s, ['real', 'pg']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'safe-unsafe',
  title: 'Avoidance: safe state, unsafe state, deadlock',
  build(s) {
    s.tag('title', 400, 22, 'Avoidance: grant a request only if the system stays SAFE', 'title');
    // set diagram (right)
    s.area('all', 600, 205, 340, 300, 'SAFE STATES (no deadlock possible)', '');
    s.tag('safeN', 600, 103, 'a safe sequence exists', 'plain');
    s.ring('uns', 600, 235, 105, 'UNSAFE', '#f59e0b');
    s.tag('unsN', 600, 182, 'deadlock MAY happen', 'plain');
    s.ring('dl', 625, 280, 50, 'DEADLOCK', '#ef4444');
    s.packet('now', 'now', '#38bdf8');
    // table (left)
    s.tag('tot', 180, 50, '12 tape drives, 3 processes', 'plain');
    const X = [55, 135, 215, 300];
    ['Process', 'Max', 'Has', 'Need'].forEach((h, j) => s.tag('h' + j, X[j], 80, h, 'plain'));
    const T = [['P0', '10', '5', '5'], ['P1', '4', '2', '2'], ['P2', '9', '2', '7']];
    T.forEach((r, i) => r.forEach((v, j) => s.tag(`t${i}${j}`, X[j], 113 + i * 34, v)));
    s.tag('av', 180, 222, 'Available = 12 − 9 = 3', 'big');
    s.tag('l1', 180, 262, 'P1 needs 2 ≤ 3 ✔ → finishes → 5 free', 'good');
    s.tag('l2', 180, 297, 'P0 needs 5 ≤ 5 ✔ → finishes → 10 free', 'good');
    s.tag('l3', 180, 332, 'P2 needs 7 ≤ 10 ✔ → finishes → 12 free', 'good');
    s.tag('seq', 180, 372, 'Safe sequence: P1 → P0 → P2', 'good');
    s.tag('u1', 180, 262, 'P2 asks 1 more → pretend: Has 3, Need 6', 'note');
    s.tag('u2', 180, 297, 'P1 needs 2 ≤ 2 ✔ → finishes → 4 free', 'good');
    s.tag('u3', 180, 332, 'P0 needs 5 > 4 ✖ · P2 needs 6 > 4 ✖', 'bad');
    s.tag('useq', 180, 372, 'No safe sequence → UNSAFE', 'bad');
    s.tag('ref', 600, 383, 'So the OS says NO → P2 waits', 'bad');
    s.tag('f1', 180, 280, 'P0, P2 later ask for all they need → DEADLOCK', 'bad');
    s.tag('f2', 180, 330, 'P0 finishes early without asking → all finish', 'good');
    s.tag('trap', 400, 400, 'Unsafe ≠ deadlock. Unsafe = no guarantee. Deadlock is inside unsafe.', 'note');
    s.tag('tool', 400, 400, 'One instance each → graph with claim edges · Many instances → Banker\'s algorithm (Lesson 24)', 'plain');
  },
  steps: [
    { text: 'Avoidance works with three kinds of state. A <b>safe</b> state: there is an order in which every process can get what it needs and finish, so no deadlock is possible. An <b>unsafe</b> state: there is no such order, so a deadlock may happen. And deadlock itself sits <b>inside</b> the unsafe region.',
      run(s) { l23Show(s, ['title', 'all', 'safeN', 'uns', 'unsN', 'dl']); } },
    { text: 'The rule of avoidance: each process declares its <b>maximum</b> need in advance. On every request, the operating system pretends to grant it and checks whether the state is still safe. Example from the Silberschatz textbook: 12 tape drives and three processes.',
      run(s) {
        s.show('tot');
        for (let j = 0; j < 3; j++) s.show('h' + j);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.show(`t${i}${j}`);
      } },
    { text: 'Need is Max minus what a process already has: P0 needs 5 more, P1 needs 2, P2 needs 7. The processes hold 9 drives in total, so 3 are available.',
      run(s) { s.show('h3'); for (let i = 0; i < 3; i++) s.show(`t${i}3`); s.show('av'); } },
    { text: 'Is it safe? P1 needs 2, and 3 are free, so P1 can finish and return its 2: now 5 are free. P0 needs 5: it can finish, and then 10 are free. P2 needs 7: it finishes too. So P1, P0, P2 is a <b>safe sequence</b>, and the state is <b>safe</b>.',
      async run(s, a) {
        s.show('l1'); await s.wait(600, a); s.show('l2'); await s.wait(600, a); s.show('l3'); await s.wait(400, a);
        s.show('seq'); await l23Go(s, a, 'now', [470, 325]);
      } },
    { text: 'Now P2 asks for <b>one more</b> drive. Pretend to grant it: P2 has 3 and needs 6, and only 2 are free. P1 can still finish, which frees 4. But P0 needs 5 and P2 needs 6. Neither can be sure to finish. There is no safe sequence: the new state would be <b>unsafe</b>.',
      async run(s, a) {
        l23Hide(s, ['l1', 'l2', 'l3', 'seq']);
        s.setText('t22', '3'); s.setText('t23', '6'); s.setText('av', 'Available = 2');
        s.show('u1'); await s.wait(500, a); s.show('u2'); await s.wait(500, a); s.show('u3'); s.show('useq');
        await l23Go(s, a, 'now', [535, 240]);
      } },
    { text: 'So the avoidance algorithm says no. P2 must wait, even though drives are free right now. That waiting is the price of avoidance. The system stays in the safe state.',
      async run(s, a) {
        s.setText('t22', '2'); s.setText('t23', '7'); s.setText('av', 'Available = 12 − 9 = 3');
        s.show('ref'); await l23Go(s, a, 'now', [470, 325]);
      } },
    { text: 'A classic exam trap: unsafe does <b>not</b> mean deadlock. Had we said yes, deadlock would be possible, not certain. If P0 and P2 later ask for everything they need, they wait forever: deadlock. But if P0 finishes early without asking for more, everyone finishes. Unsafe only means: no guarantee.',
      run(s) {
        l23Hide(s, ['u1', 'u2', 'u3', 'useq', 'ref']); s.show('f1'); s.show('f2'); s.show('trap'); l23Glow(s, 'dl');
        s.setText('t22', '3'); s.setText('t23', '6'); s.setText('av', 'Had we said yes: 2 free');
        s.at('now', [535, 240]);
      } },
    { text: 'Which algorithm does this check? If every resource has only one instance, the resource allocation graph with claim edges, explained below the animation. With many instances, <b>Banker\'s algorithm</b>, which you will practise fully in Lesson 24.',
      run(s) {
        l23Glow(s, 'dl', false); s.hide('trap'); s.show('tool');
        s.setText('t22', '2'); s.setText('t23', '7'); s.setText('av', 'Available = 12 − 9 = 3'); s.at('now', [470, 325]);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'wait-for',
  title: 'Detection with one instance of each resource: the wait-for graph',
  build(s) {
    s.tag('title', 400, 22, 'Detection: make a wait-for graph, then look for a cycle', 'title');
    s.link('div', [400, 44], [400, 410], { dashed: true });
    s.tag('hL', 200, 50, 'Resource allocation graph (one instance each)', 'plain');
    s.tag('hR', 600, 50, 'Wait-for graph: resource boxes removed', 'plain');
    s.tag('leg', 200, 76, 'amber P → R: waits for R  ·  green R → P: held by P', 'plain');
    s.tag('rule', 600, 76, 'Pi → Pj: Pi waits for something Pj holds', 'plain');
    // left: RAG hexagon
    l23Proc(s, 'P1', 200, 120, 'P1'); l23Res(s, 'R2', 291, 172, 'R2'); l23Proc(s, 'P2', 291, 278, 'P2');
    l23Res(s, 'R3', 200, 330, 'R3'); l23Proc(s, 'P3', 109, 278, 'P3'); l23Res(s, 'R1', 109, 172, 'R1');
    l23Res(s, 'R4', 65, 388, 'R4'); l23Proc(s, 'P4', 165, 388, 'P4');
    l23Edge(s, 'r1p1', 'R1', 'P1', L23_ASG); l23Edge(s, 'p1r2', 'P1', 'R2', L23_REQ);
    l23Edge(s, 'r2p2', 'R2', 'P2', L23_ASG); l23Edge(s, 'p2r3', 'P2', 'R3', L23_REQ);
    l23Edge(s, 'r3p3', 'R3', 'P3', L23_ASG); l23Edge(s, 'p3r1', 'P3', 'R1', L23_REQ);
    l23Edge(s, 'r4p4', 'R4', 'P4', L23_ASG); l23Edge(s, 'p3r4', 'P3', 'R4', L23_REQ);
    // right: wait-for graph
    l23Proc(s, 'W1', 600, 125, 'P1'); l23Proc(s, 'W2', 700, 290, 'P2'); l23Proc(s, 'W3', 500, 290, 'P3'); l23Proc(s, 'W4', 500, 385, 'P4');
    l23Edge(s, 'w12', 'W1', 'W2', L23_REQ); l23Edge(s, 'w23', 'W2', 'W3', L23_REQ); l23Edge(s, 'w31', 'W3', 'W1', L23_REQ);
    l23Edge(s, 'w34', 'W3', 'W4', L23_REQ);
    s.tag('cyc', 620, 343, 'CYCLE → P1, P2, P3 deadlocked', 'bad');
    s.tag('p4ok', 640, 385, 'P4 waits for nobody: fine', 'good');
    s.tag('ord', 640, 343, 'Finish order: P4, P3, P2, P1', 'plain');
    s.tag('noc', 640, 385, 'No cycle → no deadlock', 'good');
    // summary cards
    s.area('k1', 205, 150, 370, 140, 'ONE INSTANCE OF EACH RESOURCE', '');
    s.tag('k1a', 205, 140, 'Cycle in the wait-for graph = deadlock', 'good');
    s.tag('k1b', 205, 180, 'Searching for a cycle: about n² steps', 'plain');
    s.area('k2', 595, 150, 370, 140, 'SEVERAL INSTANCES', '');
    s.tag('k2a', 595, 140, 'A cycle is NOT enough to prove deadlock', 'bad');
    s.tag('k2b', 595, 180, 'Use the detection algorithm (next scene)', 'plain');
    s.area('k3', 400, 320, 760, 140, 'WHEN SHOULD THE OS RUN DETECTION?', '');
    s.tag('k3a', 400, 305, 'Every time a request cannot be granted: finds it at once, but costly', 'note');
    s.tag('k3b', 400, 345, 'Periodically, or when CPU use drops (e.g. below 40%): cheaper, harder to find the cause', 'plain');
  },
  steps: [
    { text: 'Detection lets deadlocks happen and checks from time to time. First, the easy case: every resource has only <b>one</b> instance. Here is a resource allocation graph. A green arrow from a resource to a process means: held by. An amber arrow from a process to a resource means: waits for.',
      run(s) {
        l23Show(s, ['title', 'div', 'hL', 'leg', 'P1', 'P2', 'P3', 'P4', 'R1', 'R2', 'R3', 'R4']);
        l23Show(s, ['r1p1', 'p1r2', 'r2p2', 'p2r3', 'r3p3', 'p3r1', 'r4p4']);
      } },
    { text: 'Read it: P1 holds R1 and waits for R2. P2 holds R2 and waits for R3. P3 holds R3 and waits for R1. P4 holds R4 and waits for nothing.',
      run(s) { s.hl('P4'); } },
    { text: 'Now make the <b>wait-for graph</b>. Remove the resource boxes, and draw an arrow from one process to another when the first waits for something the second holds. P1 waits for R2, and R2 is held by P2, so: P1 to P2.',
      run(s) {
        s.hl('P4', false); l23Show(s, ['hR', 'rule', 'W1', 'W2', 'W3', 'W4', 'w12']);
        l23Paint(s, 'p1r2'); l23Paint(s, 'r2p2');
      } },
    { text: 'The same way: P2 waits for R3, held by P3, so P2 to P3. And P3 waits for R1, held by P1, so P3 to P1. P4 gets no arrow at all.',
      run(s) { l23Paint(s, 'p1r2', false); l23Paint(s, 'r2p2', false); s.show('w23'); s.show('w31'); } },
    { text: 'Now look for a <b>cycle</b>. P1 to P2, P2 to P3, P3 back to P1. A cycle! With one instance of each resource, a cycle means <b>deadlock</b>. P1, P2 and P3 are deadlocked. P4 waits for nobody, so it is fine.',
      run(s) {
        ['w12', 'w23', 'w31'].forEach(e => l23Paint(s, e)); ['W1', 'W2', 'W3'].forEach(p => s.hl(p));
        s.show('cyc'); s.show('p4ok');
      } },
    { text: 'What if P3 had been waiting for R4 instead of R1? Then the arrows go P1 to P2, P2 to P3, P3 to P4. That is a chain, not a cycle. So there is <b>no deadlock</b>: P4 finishes and frees R4, then P3 runs, then P2, then P1.',
      run(s) {
        ['w12', 'w23', 'w31'].forEach(e => l23Paint(s, e, false)); ['W1', 'W2', 'W3'].forEach(p => s.hl(p, false));
        l23Hide(s, ['cyc', 'p4ok', 'p3r1', 'w31']); l23Show(s, ['p3r4', 'w34', 'ord', 'noc']);
      } },
    { text: 'Remember the rule. With one instance of each resource, a cycle in the wait-for graph means deadlock, and searching for a cycle takes about n squared steps for n processes. With several instances, a cycle is <b>not</b> enough to prove deadlock. Then we use the detection algorithm, in the next scene.',
      run(s) {
        l23Hide(s, ['div', 'hL', 'hR', 'leg', 'rule', 'P1', 'P2', 'P3', 'P4', 'R1', 'R2', 'R3', 'R4', 'r1p1', 'p1r2', 'r2p2', 'p2r3', 'r3p3', 'p3r4', 'r4p4',
          'W1', 'W2', 'W3', 'W4', 'w12', 'w23', 'w34', 'ord', 'noc']);
        l23Show(s, ['k1', 'k1a', 'k1b', 'k2', 'k2a', 'k2b']);
      } },
    { text: 'When should the operating system run detection? Every time a request cannot be granted at once: it finds a deadlock immediately, but it costs a lot. Or only now and then, for example when CPU use drops below 40 percent: much cheaper, but by then it is harder to tell which process caused it.',
      run(s) { l23Show(s, ['k3', 'k3a', 'k3b']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'detect-multi',
  title: 'Detection with several instances: the GATE 2007 numerical',
  build(s) {
    s.tag('title', 400, 22, 'GATE CSE 2007: X, Y, Z have 5 units each. Is there a deadlock? Who finishes LAST?', 'title');
    const X = [60, 190, 320];
    ['Process', 'Allocation  X Y Z', 'Request  X Y Z'].forEach((h, j) => s.tag('h' + j, X[j], 66, h, 'plain'));
    const T = [['P0', '1  2  1', '1  0  3'], ['P1', '2  0  1', '0  1  2'], ['P2', '2  2  1', '1  2  0']];
    T.forEach((r, i) => r.forEach((v, j) => s.tag(`t${i}${j}`, X[j], 104 + i * 38, v)));
    ['', '', ''].forEach((_, i) => {
      s.tag('n' + i, 450, 104 + i * 38, 'not finished', 'plain');
      s.tag('d' + i, 450, 104 + i * 38, ['finished 2nd ✔', 'finished 1st ✔', 'finished 3rd ✔'][i], 'good');
      s.tag('x' + i, 450, 104 + i * 38, 'stuck ✖', 'bad');
    });
    s.tag('avc', 650, 66, 'Available = (5, 5, 5) − (5, 4, 3)', 'plain');
    s.tag('work', 650, 110, 'Work = (0, 1, 2)', 'big');
    s.tag('l1', 400, 232, 'P0 asks (1, 0, 3): needs 1 X, but 0 free ✖ not now', 'bad');
    s.tag('l2', 400, 268, 'P1 asks (0, 1, 2) ≤ (0, 1, 2) ✔ → Work + (2, 0, 1) = (2, 1, 3)', 'good');
    s.tag('l3', 400, 304, 'P0 asks (1, 0, 3) ≤ (2, 1, 3) ✔ → Work + (1, 2, 1) = (3, 3, 4)', 'good');
    s.tag('l4', 400, 340, 'P2 asks (1, 2, 0) ≤ (3, 3, 4) ✔ → Work + (2, 2, 1) = (5, 5, 5)', 'good');
    s.tag('res', 400, 390, 'No deadlock. Order P1, P0, P2 → P2 finishes LAST', 'big');
    s.tag('v1', 400, 250, 'What if P1 asked (0, 2, 2)? Work (0, 1, 2): P0 ✖ (X) · P1 ✖ (Y) · P2 ✖ (X, Y)', 'note');
    s.tag('v2', 400, 300, 'Nobody can finish → P0, P1, P2 are all DEADLOCKED', 'bad');
    s.tag('df1', 400, 250, 'Like Banker\'s safety check, but it uses the CURRENT Request, not the future Need', 'note');
    s.tag('df2', 400, 300, 'A process that holds nothing counts as finished from the start', 'plain');
    s.tag('df3', 400, 345, 'At the end: every unfinished process is deadlocked', 'bad');
  },
  steps: [
    { text: 'With several instances of a resource, a cycle is not enough, so we use the <b>detection algorithm</b>. Let us solve GATE 2007. Three resource types, X, Y and Z, with 5 units each. For each process we know what it holds, its allocation, and what it is waiting for right now, its request.',
      run(s) {
        l23Show(s, ['title', 'h0', 'h1', 'h2']);
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.show(`t${i}${j}`);
      } },
    { text: 'Step one: find what is free. The processes hold 5 X, 4 Y and 3 Z. So available is 0 X, 1 Y and 2 Z. Call this <b>Work</b>. All three processes hold something, so none is finished yet.',
      run(s) { l23Show(s, ['avc', 'work', 'n0', 'n1', 'n2']); } },
    { text: 'Find a process whose request fits in Work. P0 asks for 1 X, but no X is free, so not now. P1 asks for 0, 1 and 2: that fits. So P1 can finish and give back what it holds: Work becomes 2, 1 and 3.',
      async run(s, a) {
        s.show('l1'); await s.wait(700, a); s.show('l2'); l23Glow(s, 't11');
        s.hide('n1'); s.show('d1'); s.setText('work', 'Work = (2, 1, 3)');
      } },
    { text: 'Try P0 again: 1, 0 and 3 now fits in 2, 1 and 3. P0 finishes and returns 1, 2 and 1. Work becomes 3, 3 and 4.',
      run(s) { l23Glow(s, 't11', false); s.show('l3'); l23Glow(s, 't02'); s.hide('n0'); s.show('d0'); s.setText('work', 'Work = (3, 3, 4)'); } },
    { text: 'P2 asks for 1, 2 and 0, which fits in 3, 3 and 4. P2 finishes too, and Work is back to 5, 5 and 5.',
      run(s) { l23Glow(s, 't02', false); s.show('l4'); l23Glow(s, 't22'); s.hide('n2'); s.show('d2'); s.setText('work', 'Work = (5, 5, 5)'); } },
    { text: 'Every process could finish, so there is <b>no deadlock</b>. The order was P1, then P0, then P2. So P2 finishes <b>last</b>: that is the answer to the GATE question.',
      run(s) { l23Glow(s, 't22', false); s.show('res'); } },
    { text: 'Now a what-if. Suppose P1 had asked for 2 units of Y instead of 1. With Work at 0, 1 and 2, P0 cannot go, P1 cannot go, and P2 cannot go. Nobody can finish, so P0, P1 and P2 are <b>deadlocked</b>.',
      run(s) {
        l23Hide(s, ['l1', 'l2', 'l3', 'l4', 'res', 'd0', 'd1', 'd2', 'n0', 'n1', 'n2']);
        s.setText('t12', '0  2  2'); l23Glow(s, 't12'); s.setText('work', 'Work = (0, 1, 2)');
        l23Show(s, ['x0', 'x1', 'x2', 'v1', 'v2']);
      } },
    { text: 'How is this different from Banker\'s algorithm? It uses each process\'s <b>current</b> request, not its future need. A process that holds nothing counts as finished from the start. And at the end, every process that could not finish is deadlocked.',
      run(s) {
        l23Glow(s, 't12', false); s.setText('t12', '0  1  2'); l23Hide(s, ['x0', 'x1', 'x2', 'v1', 'v2']);
        s.setText('work', 'Work = Available'); l23Show(s, ['df1', 'df2', 'df3']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'recovery',
  title: 'Recovery: kill a victim, or take a resource back',
  build(s) {
    s.tag('title', 400, 22, 'Recovery: break the cycle', 'title');
    s.tag('hL', 190, 52, 'Detection found: P1 → P2 → P3 → P1', 'bad');
    l23Proc(s, 'P1', 190, 125, 'P1'); l23Proc(s, 'P2', 300, 290, 'P2'); l23Proc(s, 'P3', 80, 290, 'P3');
    s.tag('h1', 190, 88, 'holds R1', 'plain'); s.tag('h2', 300, 328, 'holds R2', 'plain'); s.tag('h3', 80, 328, 'holds R3', 'plain');
    l23Edge(s, 'w12', 'P1', 'P2', L23_REQ); l23Edge(s, 'w23', 'P2', 'P3', L23_REQ); l23Edge(s, 'w31', 'P3', 'P1', L23_REQ);
    s.tag('kill', 268, 125, '✖ aborted', 'bad');
    s.tag('res4', 190, 385, 'P1 aborted → R1 free → P3, then P2 finish ✔', 'good');
    s.tag('pre', 190, 385, 'R1 taken from P1 → P3 goes on; P1 rolled back', 'note');
    s.link('div', [400, 44], [400, 410], { dashed: true });
    s.tag('o1', 595, 78, '(a) Kill processes (process termination)', 'note');
    s.tag('a1', 595, 113, 'Abort ALL: sure, but all their work is lost');
    s.tag('a2', 595, 148, 'Abort ONE at a time, re-check after each');
    s.tag('v1', 595, 180, 'Cheapest victim: low priority, little work done,', 'plain');
    s.tag('v2', 595, 202, 'few resources held, batch rather than interactive', 'plain');
    s.tag('o2', 595, 245, '(b) Take a resource away (preemption)', 'note');
    s.tag('i1', 595, 282, '1. Select a victim at minimum cost');
    s.tag('i2', 595, 317, '2. Roll it back (often: restart it)');
    s.tag('i3', 595, 352, '3. Starvation: same victim every time?', 'bad');
    s.tag('fix', 595, 392, 'Fix: add the number of rollbacks to the cost', 'good');
    s.tag('dbh', 595, 110, 'Real world: databases detect and recover', 'note');
    s.tag('db1', 595, 160, 'PostgreSQL: aborts one of the transactions');
    s.tag('db2', 595, 200, 'MySQL InnoDB: rolls back a small transaction');
    s.tag('db3', 595, 240, 'The application should retry the transaction', 'good');
  },
  steps: [
    { text: 'Detection found a deadlock: P1 waits for P2, P2 waits for P3, and P3 waits for P1. Now we must <b>recover</b>. There are two ways: kill processes, or take resources away.',
      run(s) { l23Show(s, ['title', 'hL', 'P1', 'P2', 'P3', 'h1', 'h2', 'h3', 'w12', 'w23', 'w31', 'div']); ['w12', 'w23', 'w31'].forEach(e => l23Paint(s, e)); } },
    { text: 'Way one: <b>kill processes</b>. The simplest is to abort <b>all</b> the deadlocked processes. That surely breaks the deadlock, but all the work they did is lost.',
      run(s) { s.show('o1'); s.show('a1'); } },
    { text: 'Gentler: abort <b>one process at a time</b>, and run detection again after each, until the cycle is gone. Which process first? The cheapest <b>victim</b>: low priority, little work done so far, few resources held, a batch job rather than one a user is waiting on.',
      run(s) { l23Show(s, ['a2', 'v1', 'v2']); } },
    { text: 'Say we abort P1. Its resource, R1, becomes free. P3 was waiting for R1, so P3 gets it and finishes, and frees R3. Then P2 gets R3 and finishes. The cycle is broken.',
      async run(s, a) {
        s.show('kill'); s.items.P1.g.style.opacity = '0.35'; s.setText('h1', 'R1 is free now');
        await s.wait(600, a); l23Hide(s, ['w12', 'w31']); s.setText('h3', 'got R1, finished ✔');
        await s.wait(600, a); s.hide('w23'); s.setText('h2', 'got R3, finished ✔'); s.show('res4');
      } },
    { text: 'Way two: <b>resource preemption</b>, which means taking a resource away from a process. Go back to the deadlock. We take R1 from P1 and give it to P3, so P3 can go on. But P1 cannot simply continue without R1. It must be <b>rolled back</b>.',
      run(s) {
        l23Hide(s, ['kill', 'res4']); s.items.P1.g.style.opacity = ''; l23Show(s, ['w12', 'w23']); ['w12', 'w23'].forEach(e => l23Paint(s, e, false));
        s.setText('h1', 'R1 taken away'); s.setText('h2', 'holds R2'); s.setText('h3', 'holds R3 + R1');
        s.show('o2'); s.show('pre');
      } },
    { text: 'Preemption has three issues. One: <b>select a victim</b>, at minimum cost. Two: <b>rollback</b>. The victim goes back to an earlier safe point, and often the only safe choice is to restart it from the beginning. Three: <b>starvation</b>.',
      run(s) { l23Show(s, ['i1', 'i2', 'i3']); } },
    { text: 'Starvation means: if the same process is picked as the victim every time, it never finishes. The fix from the textbook: include the <b>number of rollbacks</b> in the cost, so a process that was rolled back often is less likely to be picked again. It is the same idea as aging in Lesson 15.',
      run(s) { s.show('fix'); l23Glow(s, 'i3'); } },
    { text: 'Real world: databases do detection and recovery for you. A transaction is a group of database changes done as one unit. PostgreSQL detects deadlocks and aborts one of the transactions. MySQL rolls back a transaction, preferring a small one. Your application should simply retry it.',
      run(s) {
        l23Glow(s, 'i3', false); l23Hide(s, ['o1', 'a1', 'a2', 'v1', 'v2', 'o2', 'i1', 'i2', 'i3', 'fix']);
        l23Show(s, ['dbh', 'db1', 'db2', 'db3']);
      } },
  ]
},
];
