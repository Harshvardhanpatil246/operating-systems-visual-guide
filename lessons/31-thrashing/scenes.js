/* Lesson 31: Thrashing: animated scenes
 * Every number shown here was checked with a small script (working-set simulator, D vs m sums,
 * LRU / FIFO on a looping reference string) and by hand:
 *   - GATE 1992 working set (window 4): faults at t = 1, 4, 6, 9, 10 → 5 faults; sizes sum 32 → average 3.2
 *   - Testbook: 1 2 3 1 4 2 3 5 with window 4 → working set {2, 3, 4, 5}
 *   - Loop 1 2 3 4 1 2 3 4 with LRU: 4 frames → 4 faults, 3 frames → 8 faults (every reference)
 *   - D = 4 + 5 + 3 = 12 > m = 10; suspend P2 → D = 7
 */
const L31_COL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80', P4: '#fbbf24' };

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l31Go(s, a, id, to, ms = 700) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l31Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l31Show(s, ids) { ids.forEach(i => s.show(i)); }
function l31Fill(s, id, color) { s.items[id].g.querySelector('rect').setAttribute('fill', color); }
function l31Red(s, id) { s.items[id].g.style.stroke = '#f87171'; }
/* Graph curve (CPU utilization vs degree of multiprogramming): qualitative shape only, no real numbers */
const L31_P = [[100, 340], [150, 262], [200, 205], [250, 166], [300, 138], [350, 120], [400, 110], [430, 108],
  [460, 114], [490, 135], [520, 175], [550, 230], [580, 285], [610, 318], [650, 333], [700, 338]];
/* GATE 1992 strip: chip i is time i − 2; the window at time t covers times t−3 … t */
const L31_winX = t => 100 + 50 * (t + 2 - 1.5);

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'cause',
  title: 'What is thrashing, and the vicious cycle that causes it',
  build(s) {
    s.tag('title', 400, 22, 'Thrashing: busy moving pages, not running programs', 'title');
    // Part A: the picture
    s.node('cpu', 120, 140, '⚙️', 'CPU');
    s.area('ram', 400, 140, 290, 140, 'RAM (split into frames)', '');
    s.node('disk', 680, 140, '💽', 'Disk (swap space)');
    const F = [[320, 125], [400, 125], [480, 125], [320, 170], [400, 170], [480, 170]];
    ['P1', 'P1', 'P1', 'P1', 'P1', 'P1'].forEach((p, i) => { s.packet('a' + i, p + ' page', L31_COL[p]); s.at('a' + i, F[i]); });
    ['P1', 'P2', 'P3', 'P4', 'P1', 'P2'].forEach((p, i) => { s.packet('q' + i, p + ' page', L31_COL[p]); s.at('q' + i, F[i]); });
    s.packet('load', 'P1 page', L31_COL.P1);
    s.tag('cpuOk', 120, 235, 'CPU: busy running P1 ✔', 'good');
    s.tag('cpuIdle', 120, 235, 'CPU: idle ✖', 'bad');
    s.tag('diskQ', 680, 235, 'Disk: quiet', 'plain');
    s.tag('diskBusy', 680, 235, 'Disk: busy all the time', 'bad');
    s.area('queue', 400, 290, 330, 56, 'WAITING FOR THE DISK', '');
    ['P1', 'P2', 'P3', 'P4'].forEach(p => s.packet('w' + p, p, L31_COL[p]));
    s.tag('n1', 400, 350, 'Page fault: the page is not in RAM → the OS reads it from disk → the process waits', 'note');
    s.tag('n2', 400, 350, 'Enough frames → page faults are rare → the CPU keeps working. Normal.', 'good');
    s.tag('n3', 400, 350, 'Too many processes, too few frames each → fault, wait, fault, wait …', 'bad');
    s.tag('def', 400, 395, 'Thrashing = more time paging than executing', 'big');
    // Part B: the loop
    s.tag('b1', 225, 90, '1. Too many processes in RAM', 'note');
    s.tag('b2', 580, 90, '2. Each gets too few frames', 'note');
    s.tag('b3', 660, 210, '3. Page faults again and again', 'bad');
    s.tag('b4', 580, 330, '4. Processes wait for the disk', 'bad');
    s.tag('b5', 225, 330, '5. CPU utilization drops', 'bad');
    s.tag('b6', 150, 210, '6. Scheduler adds MORE processes', 'note');
    s.link('l12', [345, 90], [462, 90]);
    s.link('l23', [650, 106], [664, 193]);
    s.link('l34', [652, 227], [610, 313]);
    s.link('l45', [455, 330], [330, 330]);
    s.link('l56', [190, 313], [150, 227]);
    s.link('l61', [150, 193], [190, 106]);
    s.tag('mid', 400, 210, '↻ vicious cycle', 'plain');
    s.tag('fix1', 400, 190, 'Break it: run fewer processes,', 'good');
    s.tag('fix2', 400, 228, 'give each one enough frames', 'good');
    s.packet('dot', '⚠', '#f87171');
    s.tag('trap', 400, 395, 'Early schedulers saw low CPU use and admitted MORE processes', 'note');
  },
  steps: [
    { text: 'Quick recall from lessons 29 and 30. RAM is split into <b>frames</b>, and a process keeps only some of its <b>pages</b> in them. If it needs a page that is not in RAM, that is a <b>page fault</b>. The OS reads the page from the disk, and the process waits until it arrives.',
      async run(s, a) {
        l31Show(s, ['title', 'cpu', 'ram', 'disk', 'n1']);
        l31Show(s, ['a0', 'a1', 'a2', 'a3', 'a4']);
        s.at('load', [680, 140]); s.show('load');
        await s.move('load', [[680, 140], [560, 170], [480, 170]], 1000, a);
      } },
    { text: 'When a process has enough frames, page faults are rare. The CPU stays busy running the program, and the disk is mostly quiet. This is normal.',
      run(s) { s.hide('load'); s.show('a5'); s.hide('n1'); l31Show(s, ['n2', 'cpuOk', 'diskQ']); } },
    { text: 'Now load many processes into the same RAM. Each one gets only one or two frames, fewer than it is using right now. P1 faults and waits for the disk. Then P2 faults and waits. Then P3. Then P4.',
      async run(s, a) {
        l31Hide(s, ['a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'n2', 'cpuOk', 'diskQ']);
        l31Show(s, ['q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'queue', 'n3', 'cpuIdle', 'diskBusy']);
        const X = [295, 365, 435, 505];
        for (let i = 0; i < 4; i++) {
          const id = 'wP' + (i + 1);
          s.at(id, [120, 140]); s.show(id);
          await s.move(id, [[120, 140], [X[i], 300]], 600, a);
        }
      } },
    { text: 'This is <b>thrashing</b>. The system spends more time moving pages between RAM and the disk than actually running programs. The CPU is mostly idle, the disk is busy all the time, and everything feels frozen.',
      run(s) { s.show('def'); s.hl('queue'); } },
    { text: 'Why does it keep getting worse? Because it is a loop. Step 1: too many processes are in RAM at the same time. Step 2: so each process gets too few frames.',
      run(s) {
        s.hl('queue', false);
        l31Hide(s, ['cpu', 'ram', 'disk', 'q0', 'q1', 'q2', 'q3', 'q4', 'q5', 'queue', 'wP1', 'wP2', 'wP3', 'wP4', 'n3', 'cpuIdle', 'diskBusy', 'def']);
        l31Show(s, ['b1', 'b2', 'l12']);
      } },
    { text: 'Step 3: page faults happen again and again. Step 4: the processes keep waiting for the disk, so no process is ready to use the CPU.',
      run(s) { l31Show(s, ['l23', 'b3', 'l34', 'b4']); } },
    { text: 'Step 5: CPU utilization, the share of time the CPU is busy, drops. You met this measure in lesson 13.',
      run(s) { l31Show(s, ['l45', 'b5']); } },
    { text: 'Step 6 is the trap. Early operating systems watched CPU utilization. They saw it was low, thought the machine had spare capacity, and admitted <b>even more</b> processes. That means even fewer frames for each one, and the loop spins faster.',
      async run(s, a) {
        l31Show(s, ['l56', 'b6', 'l61', 'mid', 'trap']); s.hl('b6');
        const P = [[225, 90], [580, 90], [660, 210], [580, 330], [225, 330], [150, 210], [225, 90]];
        s.at('dot', P[0]); s.show('dot');
        await s.move('dot', P, 2600, a);
        s.hide('dot');
      } },
    { text: 'To break the loop, do the opposite. Give each process the frames it needs right now, and if memory is short, run <b>fewer</b> processes. The next scenes show how the OS does this.',
      run(s) { s.hl('b6', false); l31Hide(s, ['mid', 'trap', 'dot']); l31Show(s, ['fix1', 'fix2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'graph',
  title: 'The classic graph: CPU utilization vs degree of multiprogramming',
  build(s) {
    s.tag('title', 400, 22, 'CPU utilization vs degree of multiprogramming', 'title');
    s.bar('yax', 100, 205, 3, 270, '', '#94a3b8');
    s.bar('xax', 410, 340, 620, 3, '', '#94a3b8');
    s.tag('ylab', 120, 52, 'CPU utilization ↑', 'plain');
    s.tag('xlab', 410, 368, 'Degree of multiprogramming (number of processes in RAM) →', 'plain');
    for (let i = 0; i < L31_P.length - 1; i++) {
      s.link('c' + i, L31_P[i], L31_P[i + 1]);
      if (i >= 8) l31Red(s, 'c' + i);
    }
    s.packet('sys', 'system', '#fbbf24');
    s.tag('rise', 270, 300, 'More processes → CPU busier', 'note');
    s.tag('peak', 430, 82, 'maximum (best point)', 'good');
    s.tag('thr', 650, 150, 'THRASHING', 'bad');
    s.tag('thr2', 650, 190, 'page faults explode', 'plain');
    s.tag('trap', 400, 400, 'Old scheduler: "CPU idle → add MORE processes" → slides further right and down', 'bad');
    s.tag('fix', 400, 400, 'Fix: move LEFT → fewer processes (suspend / swap out: medium-term scheduler)', 'good');
    s.tag('sum', 400, 400, 'Up → peak → sharp fall. Thrashing is the fall. Fix = fewer processes, not more.', 'good');
  },
  steps: [
    { text: 'This is the classic thrashing graph. Across the bottom is the <b>degree of multiprogramming</b>: how many processes are in memory at once, from lesson 9. Going up is <b>CPU utilization</b>: how busy the CPU is, from lesson 13.',
      run(s) { l31Show(s, ['title', 'yax', 'xax', 'ylab', 'xlab']); } },
    { text: 'At first, adding processes helps. When one process waits for input or output, another one can use the CPU. So CPU utilization rises.',
      async run(s, a) {
        s.show('rise');
        for (let i = 0; i <= 3; i++) { s.show('c' + i); await s.wait(180, a); }
        s.at('sys', [100, 340]); s.show('sys');
        await s.move('sys', L31_P.slice(0, 5), 1000, a);
      } },
    { text: 'The rise slows down and reaches a maximum. This peak is the best degree of multiprogramming for this machine and this much memory.',
      async run(s, a) {
        for (let i = 4; i <= 6; i++) { s.show('c' + i); await s.wait(180, a); }
        await s.move('sys', L31_P.slice(4, 8), 900, a);
        s.show('peak');
      } },
    { text: 'Add even more processes and the frames run out. Each process gets fewer frames than it is actively using, page faults explode, and CPU utilization falls sharply. This falling part is <b>thrashing</b>.',
      async run(s, a) {
        for (let i = 7; i <= 14; i++) { s.show('c' + i); await s.wait(150, a); }
        l31Show(s, ['thr', 'thr2']);
        await s.move('sys', L31_P.slice(7, 13), 1200, a);
      } },
    { text: 'Here is the trap from the last scene. On the right side the CPU looks idle, so an old scheduler adds more processes. That pushes the system even further right, and even further down.',
      async run(s, a) { s.show('trap'); await s.move('sys', L31_P.slice(12, 15), 900, a); } },
    { text: 'The cure is to move left: <b>decrease</b> the degree of multiprogramming. The medium-term scheduler from lesson 9 can suspend a process by swapping it out, which frees its frames for the others.',
      async run(s, a) { s.hide('trap'); s.show('fix'); await s.move('sys', L31_P.slice(7, 15).reverse(), 1400, a); } },
    { text: 'Remember the shape: up, a peak, then a sharp fall. Thrashing is the fall, and the fix is fewer processes, not more.',
      run(s) { s.hide('fix'); s.show('sum'); s.hl('peak'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'working-set',
  title: 'Locality and the working-set model',
  build(s) {
    s.tag('title', 400, 22, 'Locality of reference and the working-set model', 'title');
    s.tag('rlab', 90, 75, 'references', 'plain');
    const X = i => 190 + 60 * i;
    [1, 2, 3, 4, 1, 2, 3, 4].forEach((p, i) => { s.packet('c' + i, String(p), '#cbd5e1'); s.at('c' + i, [X(i), 75]); });
    [1, 2, 3, 1, 4, 2, 3, 5].forEach((p, i) => { s.packet('t' + i, String(p), '#cbd5e1'); s.at('t' + i, [X(i), 75]); });
    s.tag('loc', 400, 120, 'Current locality = pages 1, 2, 3, 4 (one loop)', 'note');
    s.tag('lab4', 90, 170, '4 frames', 'plain');
    s.tag('lab3', 90, 220, '3 frames (LRU)', 'plain');
    for (let i = 0; i < 8; i++) {
      s.tag('r4' + i, X(i), 170, i < 4 ? 'fault' : 'hit', i < 4 ? 'bad' : 'good');
      s.tag('r3' + i, X(i), 220, 'fault', 'bad');
    }
    s.tag('sum4', 720, 170, '4 faults', 'good');
    s.tag('sum3', 720, 220, '8 faults', 'bad');
    s.tag('rule', 400, 275, 'Frames < locality → every reference faults → thrashing (GATE 1991: LRU can thrash)', 'bad');
    s.area('win', 520, 75, 236, 48, '', '');
    s.tag('dlt', 520, 125, 'window Δ = 4 (the last 4 references)', 'note');
    s.tag('d1', 400, 170, 'Working set = the distinct pages used in the last Δ references', 'plain');
    s.tag('d2', 400, 200, 'Working set size (WSS) = how many pages that is', 'plain');
    s.tag('ws', 400, 250, 'Working set = {2, 3, 4, 5}  →  WSS = 4', 'big');
    s.tag('tb', 400, 285, '(Testbook question: 1, 2, 3, 1, 4, 2, 3, 5 with a window of 4)', 'plain');
    s.tag('small', 400, 335, 'Δ too small → misses pages of the current locality', 'note');
    s.tag('large', 400, 375, 'Δ too large → also keeps old pages that are no longer used', 'note');
    s.tag('dm', 400, 75, 'Total demand D = sum of all working set sizes · m = frames in RAM', 'note');
    s.tag('ldem', 95, 150, 'Demand', 'plain');
    s.tag('lram', 95, 210, 'RAM', 'plain');
    s.bar('w1', 230, 150, 120, 40, 'P1: 4', '#0369a1');
    s.bar('w2', 365, 150, 150, 40, 'P2: 5', '#6d28d9');
    s.bar('w3', 485, 150, 90, 40, 'P3: 3', '#15803d');
    s.bar('mbar', 320, 210, 300, 40, 'm = 10 frames', '#334155');
    s.tag('over', 400, 270, 'D = 4 + 5 + 3 = 12 > m = 10 → at least one process thrashes', 'bad');
    s.tag('ok', 400, 320, 'Suspend P2 (swap it out) → D = 4 + 3 = 7 ≤ 10 ✔', 'good');
    s.tag('more', 400, 365, 'If D is well below m, the OS can safely start another process', 'plain');
  },
  steps: [
    { text: 'Why do too few frames cause so many faults? Because of <b>locality of reference</b>. For a while, a program keeps using the same small group of pages, for example the pages of one loop or one function. That group is its current <b>locality</b>.',
      run(s) { l31Show(s, ['title', 'rlab', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'loc']); } },
    { text: 'Give this process <b>4 frames</b>, enough for its locality. Only the first 4 references fault, to load the pages. After that, every reference is a hit.',
      async run(s, a) {
        s.show('lab4');
        for (let i = 0; i < 8; i++) { s.show('r4' + i); await s.wait(150, a); }
        s.show('sum4');
      } },
    { text: 'Now give it only <b>3 frames</b>, with least recently used replacement. Each time, the page thrown out is exactly the one needed next, so all 8 references fault. A gate 1991 question says this: least recently used replacement can cause thrashing for some programs.',
      async run(s, a) {
        s.show('lab3');
        for (let i = 0; i < 8; i++) { s.show('r3' + i); await s.wait(150, a); }
        s.show('sum3'); s.show('rule');
      } },
    { text: 'So, if a process has fewer frames than its current locality, it thrashes. How does the OS know how many pages a process needs right now? With the <b>working-set model</b>. It looks back at the last delta references. Delta is the <b>working-set window</b>.',
      run(s) {
        const old = ['loc', 'lab4', 'lab3', 'sum4', 'sum3', 'rule'];
        for (let i = 0; i < 8; i++) old.push('c' + i, 'r4' + i, 'r3' + i);
        l31Hide(s, old);
        for (let i = 0; i < 8; i++) s.show('t' + i);
        l31Show(s, ['win', 'dlt']);
      } },
    { text: 'The different pages used inside that window form the <b>working set</b>, and how many there are is the <b>working set size</b>.',
      run(s) { l31Show(s, ['d1', 'd2']); s.hl('win'); } },
    { text: 'Example from a Testbook question. The reference string is 1, 2, 3, 1, 4, 2, 3, 5, and delta is 4. The last four references are 4, 2, 3 and 5. So the working set is pages 2, 3, 4 and 5, and the working set size is 4.',
      run(s) { s.hl('win', false); l31Show(s, ['ws', 'tb']); } },
    { text: 'Choosing delta matters. If it is too small, it misses pages of the current locality. If it is too large, it also keeps old pages that the process no longer uses.',
      run(s) { l31Show(s, ['small', 'large']); } },
    { text: 'Now add up the working set sizes of all processes. That total is the demand, <b>D</b>. Compare it with <b>m</b>, the number of frames in RAM. Here the sizes are 4, 5 and 3, so D is 12. But there are only 10 frames. D is bigger than m, so at least one process will thrash.',
      run(s) {
        const old = ['rlab', 'win', 'dlt', 'd1', 'd2', 'ws', 'tb', 'small', 'large'];
        for (let i = 0; i < 8; i++) old.push('t' + i);
        l31Hide(s, old);
        l31Show(s, ['dm', 'ldem', 'lram', 'w1', 'w2', 'w3', 'mbar', 'over']);
      } },
    { text: 'So the OS suspends one process, here P2, by swapping it out, which frees its frames. Now D is 7, which fits in 10 frames, and the others run without thrashing. And when D is well below m, the OS can safely start another process.',
      async run(s, a) {
        s.hide('w2');
        await s.move('w3', [s.p('w3'), [335, 150]], 700, a);
        l31Show(s, ['ok', 'more']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'numerical',
  title: 'Worked numerical: GATE 1992 working set (window 4)',
  build(s) {
    s.tag('title', 400, 20, 'GATE 1992: window Δ = 4, start working set {a, d, e}', 'title');
    const refs = ['e', 'd', 'a', 'c', 'c', 'd', 'b', 'c', 'e', 'c', 'e', 'a', 'd'];
    const X = i => 100 + 50 * i;              // i = 0 is time −2
    refs.forEach((p, i) => {
      s.packet('k' + i, p, i < 3 ? '#94a3b8' : '#fbbf24'); s.at('k' + i, [X(i), 60]);
      s.tag('tm' + i, X(i), 90, String(i - 2).replace('-', '−'), 'plain');
    });
    s.area('win', L31_winX(0), 74, 200, 62, '', '');
    s.tag('rule1', 400, 345, 'Memory holds only the working set (pages used in the last 4 references).', 'plain');
    s.tag('rule2', 400, 375, 'A reference is a page fault if its page is NOT in the working set just before it.', 'note');
    const COLS = [[55, 't'], [105, 'page'], [200, 'working set'], [290, 'size'], [350, 'result']];
    [0, 400].forEach((dx, h) => COLS.forEach(([x, lab], j) => s.tag('h' + h + j, x + dx, 125, lab, 'plain')));
    const rows = [
      ['c', '{a, c, d, e}', 4, 1], ['c', '{a, c, d}', 3, 0], ['d', '{a, c, d}', 3, 0], ['b', '{b, c, d}', 3, 1], ['c', '{b, c, d}', 3, 0],
      ['e', '{b, c, d, e}', 4, 1], ['c', '{b, c, e}', 3, 0], ['e', '{c, e}', 2, 0], ['a', '{a, c, e}', 3, 1], ['d', '{a, c, d, e}', 4, 1],
    ];
    rows.forEach(([p, ws, n, f], i) => {
      const dx = i < 5 ? 0 : 400, y = 160 + 35 * (i % 5);
      s.tag('rt' + i, 55 + dx, y, String(i + 1), 'plain');
      s.tag('rp' + i, 105 + dx, y, p);
      s.tag('rw' + i, 200 + dx, y, ws);
      s.tag('rn' + i, 290 + dx, y, String(n));
      s.tag('rr' + i, 350 + dx, y, f ? 'fault ✖' : 'hit ✔', f ? 'bad' : 'good');
    });
    s.tag('tot', 400, 345, 'Page faults at t = 1, 4, 6, 9, 10  →  total = 5', 'good');
    s.tag('avg', 400, 390, 'Average frames = (4+3+3+3+3+4+3+2+3+4) ÷ 10 = 32 ÷ 10 = 3.2', 'big');
  },
  steps: [
    { text: 'A gate 1992 question. The reference string is c, c, d, b, c, e, c, e, a, d, and the working-set window, delta, is 4. At time 0 the working set is a, d and e: a was used at time 0, d at time minus 1, and e at time minus 2. Find the total page faults and the average number of frames used.',
      run(s) {
        s.show('title');
        for (let i = 0; i < 13; i++) { s.show('k' + i); s.show('tm' + i); }
        s.show('win');
      } },
    { text: 'The rule: memory holds exactly the working set, the pages used in the last 4 references. A reference is a page fault if its page is <b>not</b> in the working set just before it. After each reference, the window slides one step to the right.',
      run(s) {
        l31Show(s, ['rule1', 'rule2']);
        for (let h = 0; h < 2; h++) for (let j = 0; j < 5; j++) s.show('h' + h + j);
      } },
    { text: 'Time 1: page c is not in a, d, e, so it is a <b>fault</b>. The working set becomes a, c, d, e, size 4. Time 2: page c is there: a hit. Now e has left the window, so the set is a, c, d, size 3. Time 3: page d: a hit, size 3.',
      async run(s, a) {
        for (let i = 0; i < 3; i++) {
          await s.move('win', [s.p('win'), [L31_winX(i + 1), 74]], 450, a);
          ['rt', 'rp', 'rw', 'rn', 'rr'].forEach(c => s.show(c + i));
          await s.wait(300, a);
        }
      } },
    { text: 'Time 4: page b is new: a <b>fault</b>. Page a has left the window, so the working set is b, c, d, size 3. Time 5: page c: a hit, still b, c, d.',
      async run(s, a) {
        for (let i = 3; i < 5; i++) {
          await s.move('win', [s.p('win'), [L31_winX(i + 1), 74]], 450, a);
          ['rt', 'rp', 'rw', 'rn', 'rr'].forEach(c => s.show(c + i));
          await s.wait(300, a);
        }
      } },
    { text: 'Time 6: page e: a <b>fault</b>. The working set is b, c, d, e, size 4. Time 7: page c: a hit, size 3. Time 8: page e: a hit. Now only c and e are in the window, size 2.',
      async run(s, a) {
        for (let i = 5; i < 8; i++) {
          await s.move('win', [s.p('win'), [L31_winX(i + 1), 74]], 450, a);
          ['rt', 'rp', 'rw', 'rn', 'rr'].forEach(c => s.show(c + i));
          await s.wait(300, a);
        }
      } },
    { text: 'Time 9: page a: a <b>fault</b>. The working set is a, c, e, size 3. Time 10: page d: another <b>fault</b>. The working set is a, c, d, e, size 4.',
      async run(s, a) {
        for (let i = 8; i < 10; i++) {
          await s.move('win', [s.p('win'), [L31_winX(i + 1), 74]], 450, a);
          ['rt', 'rp', 'rw', 'rn', 'rr'].forEach(c => s.show(c + i));
          await s.wait(300, a);
        }
      } },
    { text: 'Totals. Faults at times 1, 4, 6, 9 and 10: <b>5 page faults</b>. For the average, add the sizes: 4, 3, 3, 3, 3, 4, 3, 2, 3, 4. That is 32. Divide by 10 references: the answer is <b>3.2 frames</b>.',
      run(s) {
        l31Hide(s, ['rule1', 'rule2']);
        l31Show(s, ['tot', 'avg']);
        [0, 3, 5, 8, 9].forEach(i => s.hl('rr' + i));
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fixes',
  title: 'Page-fault frequency, local replacement and the full fix list',
  build(s) {
    s.tag('title', 400, 22, 'How the OS stops thrashing', 'title');
    // Page-fault frequency
    s.tag('gl', 150, 72, 'page-fault rate ↑', 'plain');
    s.bar('gauge', 150, 220, 36, 260, '', '#1e293b');
    s.bar('ub', 150, 150, 120, 4, '', '#f87171');
    s.bar('lb', 150, 290, 120, 4, '', '#4ade80');
    s.tag('ubl', 300, 150, 'upper bound', 'bad');
    s.tag('lbl', 300, 290, 'lower bound', 'good');
    s.packet('pA', 'P1', L31_COL.P1);
    s.packet('pB', 'P2', L31_COL.P2);
    s.tag('pdef', 400, 390, 'Page-fault frequency (PFF): keep each process\'s fault rate between two bounds', 'note');
    s.tag('a1', 590, 115, 'Above upper bound → GIVE it more frames', 'good');
    s.tag('a2', 590, 220, 'Between the bounds → leave it alone', 'plain');
    s.tag('a3', 590, 325, 'Below lower bound → TAKE some frames away', 'note');
    s.tag('a4', 400, 390, 'Needs frames but none are free → SUSPEND a process (swap it out)', 'bad');
    // Global vs local
    s.area('G', 205, 175, 370, 200, 'GLOBAL replacement', '');
    s.area('L', 595, 175, 370, 200, 'LOCAL replacement', '');
    [0, 390].forEach((dx, k) => {
      const g = k ? 'L' : 'G';
      s.tag(g + 'l1', 85 + dx, 130, 'P1 (thrashing)', 'plain');
      s.tag(g + 'l2', 85 + dx, 195, 'P2', 'plain');
      [0, 1].forEach(j => { s.packet(g + 'p1' + j, 'P1', L31_COL.P1); s.at(g + 'p1' + j, [190 + 60 * j + dx, 130]); });
      [0, 1, 2].forEach(j => { s.packet(g + 'p2' + j, 'P2', L31_COL.P2); s.at(g + 'p2' + j, [190 + 60 * j + dx, 195]); });
    });
    s.tag('gbad', 205, 245, 'P2 lost a frame → P2 thrashes too ✖', 'bad');
    s.tag('lgood', 595, 245, 'P1 replaces only its own pages → P2 safe ✔', 'good');
    s.tag('lnote', 400, 320, 'But local replacement does not cure P1: it still keeps the disk queue busy', 'note');
    s.tag('gnote', 400, 360, 'Global replacement is the more common choice: more efficient overall', 'plain');
    // Fix list + real world
    const F = [
      '1. Run fewer processes: suspend / swap one out (medium-term scheduler, Lesson 9)',
      '2. Working-set model: keep each working set in RAM; if D > m, suspend a process',
      '3. Page-fault frequency: keep each fault rate between the two bounds',
      '4. Local replacement: a thrashing process can\'t steal other processes\' frames',
      '5. Add more RAM: more frames → fewer page faults (GATE 2005)',
    ];
    F.forEach((t, i) => s.tag('f' + i, 400, 70 + 45 * i, t, i === 0 ? 'good' : ''));
    s.tag('f5', 400, 295, '✖ Never: admit more processes just because the CPU looks idle', 'bad');
    s.tag('rw1', 400, 350, 'Real world: a laptop with little RAM and many browser tabs → very slow, disk busy all the time', 'note');
    s.tag('rw2', 400, 395, 'Fix as a user: close some tabs and apps (fewer processes), or add RAM', 'good');
  },
  steps: [
    { text: 'One more tool is <b>page-fault frequency</b> control. It is more direct than working sets. The OS measures each process\'s page-fault rate and keeps it between two limits: an <b>upper bound</b> and a <b>lower bound</b>.',
      run(s) { l31Show(s, ['title', 'gl', 'gauge', 'ub', 'lb', 'ubl', 'lbl', 'pdef']); } },
    { text: 'If a process faults more often than the upper bound, it has too few frames. The OS <b>gives it more frames</b>, and its fault rate comes down.',
      async run(s, a) {
        s.at('pA', [150, 110]); s.show('pA'); s.show('a1');
        await s.wait(500, a);
        await s.move('pA', [[150, 110], [150, 205]], 900, a);
      } },
    { text: 'If a process faults less often than the lower bound, it has more frames than it needs. The OS <b>takes some away</b> and gives them to other processes. Between the two bounds, it is left alone.',
      async run(s, a) {
        s.at('pB', [150, 325]); s.show('pB'); s.show('a3');
        await s.wait(500, a);
        await s.move('pB', [[150, 325], [150, 240]], 900, a);
        s.show('a2');
      } },
    { text: 'And if a process needs more frames but none are free, the OS <b>suspends</b> a process, swapping it out, and shares out its frames. That again lowers the degree of multiprogramming.',
      run(s) { s.hide('pdef'); s.show('a4'); } },
    { text: 'Next, where the victim page comes from. With <b>global</b> replacement, a process that faults may take a frame from any process. So a thrashing process steals frames from others, and they start thrashing too.',
      async run(s, a) {
        l31Hide(s, ['gl', 'gauge', 'ub', 'lb', 'ubl', 'lbl', 'pA', 'pB', 'a1', 'a2', 'a3', 'a4']);
        l31Show(s, ['G', 'Gl1', 'Gl2', 'Gp10', 'Gp11', 'Gp20', 'Gp21', 'Gp22']);
        await s.wait(400, a);
        await s.move('Gp22', [[310, 195], [310, 130]], 800, a);
        s.setText('Gp22', 'P1'); l31Fill(s, 'Gp22', L31_COL.P1);
        s.show('gbad');
      } },
    { text: 'With <b>local</b> replacement, a process replaces only its own pages. A thrashing process cannot steal from others, so the problem stays inside it. It does not cure that process, though: it still keeps the disk queue busy. Global replacement is still the more common choice, because overall it is more efficient.',
      run(s) { l31Show(s, ['L', 'Ll1', 'Ll2', 'Lp10', 'Lp11', 'Lp20', 'Lp21', 'Lp22', 'lgood', 'lnote', 'gnote']); } },
    { text: 'So here are all the fixes. Run fewer processes by suspending one. Use the working-set model. Use page-fault frequency. Use local replacement to stop the spread. Or add more RAM, so there are more frames. And never admit more processes just because the CPU looks idle.',
      async run(s, a) {
        l31Hide(s, ['G', 'L', 'Gl1', 'Gl2', 'Ll1', 'Ll2', 'Gp10', 'Gp11', 'Gp20', 'Gp21', 'Gp22', 'Lp10', 'Lp11', 'Lp20', 'Lp21', 'Lp22', 'gbad', 'lgood', 'lnote', 'gnote']);
        for (let i = 0; i <= 5; i++) { s.show('f' + i); await s.wait(250, a); }
      } },
    { text: 'A real-world picture. A laptop with little RAM and many browser tabs open can become very slow, with the disk busy all the time. As a user, the fix is the same idea: close some tabs and apps, so fewer processes compete for memory, or add more RAM.',
      run(s) { l31Show(s, ['rw1', 'rw2']); } },
  ]
},
];
