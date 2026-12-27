/* Lesson 16: Round Robin (RR) Scheduling: animated scenes
 * All numbers were checked with a small Round Robin simulator
 * (tie rule: a new arrival joins the ready queue before the preempted process;
 *  context switches: every change to a different process, not the first dispatch).
 */
const RR_COL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80', P4: '#fbbf24' };

/* Gantt bars: slices = [[name, start, end], ...] */
function rrGantt(s, prefix, slices, x0, scale, y, h = 34) {
  slices.forEach(([n, a, b], i) => s.bar(prefix + i, x0 + ((a + b) / 2) * scale, y, (b - a) * scale - 2, h, n, RR_COL[n]));
}
function rrTicks(s, prefix, times, x0, scale, y) {
  times.forEach(t => s.tag(prefix + t, x0 + t * scale, y, String(t), 'plain'));
}
function rrIsOn(s, id) { return s.items[id].g.classList.contains('on'); }

/* Move process packets to the CPU / ready-queue slots.
 * L = layout { cpu:[x,y], slots:[[x,y]...], routeY, entry:{P1:[x,y]} }
 * st = { cpu:'P1'|null, queue:['P2',...], text:{P1:'P1 (3)'}, clock, note, notes:[ids], bars:[ids], ticks:[ids], done:[ids] } */
async function rrGo(s, a, L, st, ms = 950) {
  if (st.clock) s.setText('clock', st.clock);
  if (st.notes) { st.notes.forEach(n => s.hide(n)); if (st.note) s.show(st.note); }
  const moves = [];
  for (const p of L.procs) {
    const id = 'k' + p;
    if (st.text && st.text[p]) s.setText(id, st.text[p]);
    let target = null;
    if (st.cpu === p) target = L.cpu;
    else { const i = (st.queue || []).indexOf(p); if (i >= 0) target = L.slots[i]; }
    if (!target) { s.hide(id); continue; }
    if (!rrIsOn(s, id)) {
      const from = (L.entry && L.entry[p]) || target;
      s.at(id, from); s.show(id);
      if (from !== target) moves.push(s.move(id, [from, target], ms, a));
      continue;
    }
    const cur = s.p(id);
    const atCpu = Math.abs(cur[0] - L.cpu[0]) < 1 && Math.abs(cur[1] - L.cpu[1]) < 1;
    if (atCpu && target !== L.cpu) moves.push(s.move(id, [cur, [L.cpu[0] + 80, L.routeY], [target[0], L.routeY], target], ms * 1.3, a));
    else moves.push(s.move(id, [cur, target], ms, a));
  }
  await Promise.all(moves);
  (st.bars || []).forEach(b => s.show(b));
  (st.ticks || []).forEach(t => s.show(t));
  (st.done || []).forEach(d => s.show(d));
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'rr-idea',
  title: 'The idea: friends sharing one game controller',
  build(s) {
    s.tag('title', 400, 24, 'Many friends, one game controller', 'title');
    s.node('pad', 400, 112, '🎮', 'Controller = the CPU', { w: 110, h: 76, iconSize: 34 });
    s.area('line', 400, 292, 460, 70, 'WAITING LINE = READY QUEUE (front → back)', '');
    ['P1', 'P2', 'P3'].forEach(p => s.packet('k' + p, '🧑 ' + p, RR_COL[p]));
    s.tag('timer', 650, 112, '⏱ 2-minute turn', 'note');
    s.tag('fcfs', 400, 372, 'First come, first served: P1 plays a 60-minute game. The others just wait!', 'bad');
    s.tag('back', 400, 372, 'Time up → stop and go to the BACK of the line', 'note');
    s.tag('round', 400, 372, '🔁 The line goes round and round = ROUND ROBIN', 'good');
    s.tag('map1', 400, 365, 'Controller = CPU  ·  friends = processes  ·  line = ready queue', 'plain');
    s.tag('map2', 400, 395, '2-minute turn = time quantum (time slice), about 10 to 100 ms in a real OS', 'plain');
    s.tag('tmr', 400, 372, 'Who says "time up"? The hardware timer interrupt → context switch (Lesson 9)', 'note');
    s.tag('res', 400, 380, 'Everyone gets a turn soon: no starvation, good response time', 'big');
  },
  steps: [
    { text: 'Three friends share <b>one game controller</b>. If they go <b>first come, first served</b>, and P1 starts a 60-minute game, the others just wait and wait. This is the convoy effect you saw with first come, first served.',
      async run(s, a) {
        s.show('title'); s.show('pad'); s.show('line'); s.show('fcfs');
        await rrGo(s, a, IDEA_L, { cpu: 'P1', queue: ['P2', 'P3'] });
      } },
    { text: 'A fairer rule: each friend plays for only <b>2 minutes</b>. This fixed turn length is called the <b>time quantum</b>, or <b>time slice</b>.',
      run(s) { s.hide('fcfs'); s.show('timer'); s.hl('pad'); } },
    { text: 'When P1\'s 2 minutes are up, P1 must stop, even if the game is not finished, and go to the <b>back of the line</b>. P2, who was at the front, takes the controller.',
      async run(s, a) {
        s.hl('pad', false); s.show('back');
        await rrGo(s, a, IDEA_L, { cpu: 'P2', queue: ['P3', 'P1'] });
      } },
    { text: 'Then P2\'s time is up. P2 goes to the back, and P3 plays. The line goes <b>round and round</b>. That is why this method is called <b>Round Robin</b>.',
      async run(s, a) {
        s.hide('back');
        await rrGo(s, a, IDEA_L, { cpu: 'P3', queue: ['P1', 'P2'] });
        s.show('round');
      } },
    { text: 'In the operating system, the controller is the <b>CPU</b>, the friends are <b>processes</b>, and the line is the <b>ready queue</b>. A real time quantum is tiny, usually about 10 to 100 milliseconds.',
      run(s) { s.hide('round'); s.show('map1'); s.show('map2'); } },
    { text: 'Who says "time up"? A hardware <b>timer interrupt</b>. When the quantum ends, the OS saves the running process and gives the CPU to the next one. That is a <b>context switch</b>, from Lesson 9. Because the OS can take the CPU away, Round Robin is <b>preemptive</b>.',
      run(s) { s.hide('map1'); s.hide('map2'); s.show('tmr'); s.hl('pad'); } },
    { text: 'The result: nobody keeps the CPU for long, and every process gets a turn again soon. So there is <b>no starvation</b>, and the <b>response time is good</b>.',
      run(s) { s.hl('pad', false); s.hide('tmr'); s.hide('timer'); s.show('res'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tie-rule',
  title: 'The queue rule: a new arrival and an ending quantum at the same moment',
  build(s) {
    s.tag('title', 400, 24, 'Time 4: two things happen at the same instant', 'title');
    s.node('cpu', 110, 170, '', '', { w: 120, h: 64 });
    s.tag('cpuL', 110, 122, 'CPU', 'plain');
    s.tag('clock', 110, 230, 'Time 3 → 4', 'plain');
    s.area('rq', 480, 170, 470, 76, 'READY QUEUE (front → back)', '');
    ['P1', 'P2', 'P3'].forEach(p => s.packet('k' + p, p, RR_COL[p]));
    s.tag('arr', 480, 70, '🆕 P3 arrives at time 4', 'note');
    s.tag('end', 110, 264, '⏱ P1\'s quantum ends at time 4', 'note');
    s.tag('q', 480, 298, 'Who joins the queue first: P3 or P1?', 'plain');
    s.tag('rule', 480, 298, '✔ This course: the NEW arrival joins first, then the preempted process', 'good');
    s.tag('next', 480, 298, 'P2 is at the front, so P2 gets the CPU next', 'plain');
    s.tag('other', 400, 340, 'Some exams state the other order (P1, then P3). Then the answer changes.', 'bad');
    s.tag('read', 400, 378, 'If the question gives a rule, follow the question', 'big');
    s.tag('empty', 400, 340, 'Queue empty when a quantum ends? The same process just continues: no switch', 'note');
  },
  steps: [
    { text: 'P1 is running. Its quantum will end at time 4. P2 is waiting in the ready queue.',
      async run(s, a) {
        ['title', 'cpu', 'cpuL', 'clock', 'rq'].forEach(n => s.show(n));
        await rrGo(s, a, TIE_L, { cpu: 'P1', queue: ['P2'], text: { P1: 'P1 (2)', P2: 'P2 (3)' } });
      } },
    { text: 'At exactly time 4, two things happen together. P1\'s quantum ends, and a <b>new process, P3, arrives</b>. Both must join the ready queue. Who goes first?',
      async run(s, a) {
        s.setText('clock', 'Time 4');
        s.show('arr'); s.show('end'); s.show('q');
        await rrGo(s, a, TIE_L, { cpu: 'P1', queue: ['P2'], text: { P3: 'P3 (2)' } });
        s.at('kP3', [480, 112]); s.show('kP3');
      } },
    { text: 'The common convention, and the one used in this course: the <b>new arrival joins first</b>, then the <b>preempted</b> process goes behind it. So the queue becomes P2, P3, P1. The GeeksforGeeks and Testbook solved examples follow this order.',
      async run(s, a) {
        s.hide('q'); s.show('rule');
        await s.move('kP3', [s.p('kP3'), TIE_L.slots[1]], 900, a);
        await rrGo(s, a, TIE_L, { cpu: null, queue: ['P2', 'P3', 'P1'] });
      } },
    { text: 'Now the CPU takes the process at the <b>front</b> of the queue. That is P2.',
      async run(s, a) {
        s.hide('rule'); s.hide('arr'); s.hide('end'); s.show('next');
        s.setText('clock', 'Time 4 → …');
        await rrGo(s, a, TIE_L, { cpu: 'P2', queue: ['P3', 'P1'] });
      } },
    { text: 'Careful: not every exam uses this rule. Some questions say the preempted process goes first. Then the Gantt chart and the answer change. <b>If the question gives a rule, follow the question.</b>',
      run(s) { s.hide('next'); s.show('other'); s.show('read'); } },
    { text: 'One more case. If the queue is <b>empty</b> when a quantum ends, the same process simply <b>continues</b> running. There is nobody to switch to, so it is not a context switch.',
      run(s) { s.hide('other'); s.show('empty'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rr-example1',
  title: 'Solved example 1: all arrive at time 0 (quantum 4)',
  build(s) {
    s.tag('title', 400, 20, 'Example 1 · quantum = 4 · all processes arrive at time 0', 'title');
    s.tag('b1', 150, 52, 'P1 needs 24'); s.tag('b2', 330, 52, 'P2 needs 3'); s.tag('b3', 510, 52, 'P3 needs 3');
    s.tag('d2', 330, 52, 'P2 ✔ done at 7', 'good'); s.tag('d3', 510, 52, 'P3 ✔ done at 10', 'good'); s.tag('d1', 150, 52, 'P1 ✔ done at 30', 'good');
    s.tag('qt', 690, 52, 'Quantum = 4', 'note');
    s.node('cpu', 100, 150, '', '', { w: 120, h: 64 });
    s.tag('cpuL', 100, 104, 'CPU', 'plain');
    s.tag('clock', 100, 205, 'Time 0', 'plain');
    s.area('rq', 465, 150, 490, 76, 'READY QUEUE (front → back) · (n) = time still needed', '');
    ['P1', 'P2', 'P3'].forEach(p => s.packet('k' + p, p, RR_COL[p]));
    s.tag('n1', 470, 240, 'P2 needs only 3 → done at 7. No waiting for the rest of the quantum', 'note');
    s.tag('n2', 470, 240, 'Only P1 is left: it runs again and again. No other process, so no switch.', 'note');
    s.tag('gl', 400, 272, 'Gantt chart', 'plain');
    rrGantt(s, 'g', [['P1', 0, 4], ['P2', 4, 7], ['P3', 7, 10], ['P1', 10, 14], ['P1', 14, 18], ['P1', 18, 22], ['P1', 22, 26], ['P1', 26, 30]], 70, 22, 305);
    rrTicks(s, 't', [0, 4, 7, 10, 14, 18, 22, 26, 30], 70, 22, 338);
    s.tag('wt', 400, 372, 'Waiting: P1 = 30 − 24 = 6 · P2 = 7 − 3 = 4 · P3 = 10 − 3 = 7 → average 17 ÷ 3 = 5.67');
    s.tag('rt', 400, 402, 'Response: 0, 4, 7 → average 3.67 · Turnaround: 30, 7, 10 → average 15.67', 'plain');
    s.tag('cs', 400, 402, 'Context switches = 3:  P1 → P2,  P2 → P3,  P3 → P1', 'good');
  },
  steps: [
    { text: 'Example 1, a classic textbook question. Three processes arrive at time 0. P1 needs 24 units, P2 needs 3, and P3 needs 3. The quantum is 4. They wait in the ready queue in order: P1, P2, P3.',
      async run(s, a) {
        ['title', 'b1', 'b2', 'b3', 'qt', 'cpu', 'cpuL', 'clock', 'rq'].forEach(n => s.show(n));
        await rrGo(s, a, EX1_L, { cpu: null, queue: ['P1', 'P2', 'P3'], text: { P1: 'P1 (24)', P2: 'P2 (3)', P3: 'P3 (3)' } });
      } },
    { text: 'P1 is at the front. It runs from 0 to 4, one full quantum. It still needs 20 more units.',
      async run(s, a) {
        await rrGo(s, a, EX1_L, { cpu: 'P1', queue: ['P2', 'P3'], text: { P1: 'P1 (20)' }, clock: 'Time 0 → 4', bars: ['g0'], ticks: ['t0', 't4'] });
        s.show('gl');
      } },
    { text: 'At time 4, P1\'s quantum ends. P1 goes to the <b>back</b> of the queue, and P2 runs. P2 needs only 3 units, so it <b>finishes at 7</b>. The next process starts at once. The CPU never waits for the rest of a quantum.',
      async run(s, a) {
        s.show('n1');
        await rrGo(s, a, EX1_L, { cpu: 'P2', queue: ['P3', 'P1'], text: { P2: 'P2 (0)' }, clock: 'Time 4 → 7', bars: ['g1'], ticks: ['t7'] });
        await rrGo(s, a, EX1_L, { cpu: null, queue: ['P3', 'P1'], done: ['d2'] });
        s.hide('b2');
      } },
    { text: 'P3 runs from 7 to 10, and it also finishes, at 10.',
      async run(s, a) {
        s.hide('n1');
        await rrGo(s, a, EX1_L, { cpu: 'P3', queue: ['P1'], text: { P3: 'P3 (0)' }, clock: 'Time 7 → 10', bars: ['g2'], ticks: ['t10'] });
        await rrGo(s, a, EX1_L, { cpu: null, queue: ['P1'], done: ['d3'] });
        s.hide('b3');
      } },
    { text: 'Now only P1 is left. It runs one quantum after another, 10 to 14, 14 to 18, and so on, until it finishes at 30. Since no other process is waiting, there is <b>no context switch</b> here.',
      async run(s, a) {
        s.show('n2');
        await rrGo(s, a, EX1_L, { cpu: 'P1', queue: [], clock: 'Time 10 → 30' });
        const left = [16, 12, 8, 4, 0];
        for (let i = 0; i < 5; i++) { s.setText('kP1', 'P1 (' + left[i] + ')'); s.show('g' + (3 + i)); s.show('t' + (14 + 4 * i)); await s.wait(350, a); }
        await rrGo(s, a, EX1_L, { cpu: null, queue: [], done: ['d1'] });
        s.hide('b1');
      } },
    { text: 'Waiting time is turnaround time minus burst time. Here all arrived at 0, so turnaround equals completion time. P1 waited 30 minus 24, which is 6. P2 waited 4. P3 waited 7. The average waiting time is 17 divided by 3, which is <b>5.67</b>.',
      run(s) { s.hide('n2'); s.show('wt'); } },
    { text: 'Response time is when a process first got the CPU, minus its arrival: 0, 4 and 7, so the average is 3.67. The average turnaround time is 15.67. With first come, first served, the average waiting time would be 17, so Round Robin helped the short jobs a lot.',
      run(s) { s.show('rt'); } },
    { text: 'Context switches: count each change to a <b>different</b> process. P1 to P2, P2 to P3, and P3 to P1. That is <b>3</b>. The first start at time 0 is not counted, and P1 continuing alone is not a switch.',
      run(s) { s.hide('rt'); s.show('cs'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rr-example2',
  title: 'Solved example 2: different arrival times (quantum 2), queue at every step',
  build(s) {
    s.tag('title', 400, 20, 'Example 2 · quantum = 2 · different arrival times', 'title');
    const A = [['P1', 0, 5], ['P2', 1, 4], ['P3', 2, 2], ['P4', 4, 1]];
    const X = [105, 300, 495, 690];
    const D = { P1: 12, P2: 11, P3: 6, P4: 9 };
    A.forEach(([p, at, bt], i) => {
      s.tag('a' + p, X[i], 52, `${p}: arrives ${at}, needs ${bt}`);
      s.tag('d' + p, X[i], 52, `${p} ✔ done at ${D[p]}`, 'good');
    });
    s.node('cpu', 100, 150, '', '', { w: 120, h: 64 });
    s.tag('cpuL', 100, 104, 'CPU', 'plain');
    s.tag('clock', 100, 205, 'Time 0', 'plain');
    s.area('rq', 465, 150, 490, 76, 'READY QUEUE (front → back) · (n) = time still needed', '');
    ['P1', 'P2', 'P3', 'P4'].forEach(p => s.packet('k' + p, p, RR_COL[p]));
    s.tag('tie1', 470, 240, 'Time 2: P3 arrives AND P1\'s quantum ends → P3 joins first, then P1', 'note');
    s.tag('tie2', 470, 240, 'Time 4: P4 arrives AND P2\'s quantum ends → P4 first, then P2', 'note');
    s.tag('fin', 470, 240, 'A process that finishes early leaves at once. The next one starts immediately.', 'note');
    s.tag('gl', 400, 272, 'Gantt chart', 'plain');
    rrGantt(s, 'g', [['P1', 0, 2], ['P2', 2, 4], ['P3', 4, 6], ['P1', 6, 8], ['P4', 8, 9], ['P2', 9, 11], ['P1', 11, 12]], 70, 55, 305);
    rrTicks(s, 't', [0, 2, 4, 6, 8, 9, 11, 12], 70, 55, 338);
    s.tag('ct', 400, 372, 'Completion: P1 12 · P2 11 · P3 6 · P4 9  |  Waiting = CT − AT − BT: 7, 6, 2, 4');
    s.tag('avg', 400, 402, 'Avg turnaround 31 ÷ 4 = 7.75 · Avg waiting 19 ÷ 4 = 4.75 · 6 context switches', 'good');
  },
  steps: [
    { text: 'Example 2. Four processes arrive at different times, and the quantum is 2. At time 0, only P1 has arrived, so P1 runs from 0 to 2. Meanwhile, P2 arrives at time 1 and waits in the ready queue.',
      async run(s, a) {
        ['title', 'aP1', 'aP2', 'aP3', 'aP4', 'cpu', 'cpuL', 'clock', 'rq', 'gl'].forEach(n => s.show(n));
        await rrGo(s, a, EX2_L, { cpu: 'P1', queue: [], text: { P1: 'P1 (3)' }, clock: 'Time 0 → 2', bars: ['g0'], ticks: ['t0', 't2'] });
        await rrGo(s, a, EX2_L, { cpu: 'P1', queue: ['P2'], text: { P2: 'P2 (4)' } });
      } },
    { text: 'Time 2. Two things happen at once: P3 arrives, and P1\'s quantum ends. By our rule, the <b>new arrival joins first</b>. So the queue is P2, then P3, then P1 at the back.',
      async run(s, a) {
        s.setText('clock', 'Time 2');
        await rrGo(s, a, EX2_L, { cpu: null, queue: ['P2', 'P3', 'P1'], text: { P3: 'P3 (2)' }, note: 'tie1', notes: ['tie1', 'tie2', 'fin'] });
      } },
    { text: 'P2 is at the front. It runs from 2 to 4, and still needs 2 more.',
      async run(s, a) {
        await rrGo(s, a, EX2_L, { cpu: 'P2', queue: ['P3', 'P1'], text: { P2: 'P2 (2)' }, clock: 'Time 2 → 4', bars: ['g1'], ticks: ['t4'], note: null, notes: ['tie1', 'tie2', 'fin'] });
      } },
    { text: 'Time 4. Again a tie: P4 arrives, and P2\'s quantum ends. P4 joins first, then P2. The queue is now P3, P1, P4, P2.',
      async run(s, a) {
        s.setText('clock', 'Time 4');
        await rrGo(s, a, EX2_L, { cpu: null, queue: ['P3', 'P1', 'P4', 'P2'], text: { P4: 'P4 (1)' }, note: 'tie2', notes: ['tie1', 'tie2', 'fin'] });
      } },
    { text: 'P3 runs from 4 to 6. It needs only 2, so it <b>finishes at 6</b>.',
      async run(s, a) {
        await rrGo(s, a, EX2_L, { cpu: 'P3', queue: ['P1', 'P4', 'P2'], text: { P3: 'P3 (0)' }, clock: 'Time 4 → 6', bars: ['g2'], ticks: ['t6'], note: null, notes: ['tie1', 'tie2', 'fin'] });
        await rrGo(s, a, EX2_L, { cpu: null, queue: ['P1', 'P4', 'P2'], done: ['dP3'] });
        s.hide('aP3');
      } },
    { text: 'P1 runs from 6 to 8. It still needs 1, so it goes to the back again. Then P4 runs. P4 needs only 1 unit, so it <b>finishes at 9</b>.',
      async run(s, a) {
        await rrGo(s, a, EX2_L, { cpu: 'P1', queue: ['P4', 'P2'], text: { P1: 'P1 (1)' }, clock: 'Time 6 → 8', bars: ['g3'], ticks: ['t8'] });
        await s.wait(300, a);
        await rrGo(s, a, EX2_L, { cpu: 'P4', queue: ['P2', 'P1'], text: { P4: 'P4 (0)' }, clock: 'Time 8 → 9', bars: ['g4'], ticks: ['t9'], note: 'fin', notes: ['tie1', 'tie2', 'fin'] });
        await rrGo(s, a, EX2_L, { cpu: null, queue: ['P2', 'P1'], done: ['dP4'] });
        s.hide('aP4');
      } },
    { text: 'The next process starts at once, at time 9, not at 10. P2 runs from 9 to 11 and <b>finishes at 11</b>.',
      async run(s, a) {
        await rrGo(s, a, EX2_L, { cpu: 'P2', queue: ['P1'], text: { P2: 'P2 (0)' }, clock: 'Time 9 → 11', bars: ['g5'], ticks: ['t11'], note: null, notes: ['tie1', 'tie2', 'fin'] });
        await rrGo(s, a, EX2_L, { cpu: null, queue: ['P1'], done: ['dP2'] });
        s.hide('aP2');
      } },
    { text: 'Finally P1 runs from 11 to 12 and <b>finishes at 12</b>. The Gantt chart is complete: P1, P2, P3, P1, P4, P2, P1.',
      async run(s, a) {
        await rrGo(s, a, EX2_L, { cpu: 'P1', queue: [], text: { P1: 'P1 (0)' }, clock: 'Time 11 → 12', bars: ['g6'], ticks: ['t12'] });
        await rrGo(s, a, EX2_L, { cpu: null, queue: [], done: ['dP1'] });
        s.hide('aP1'); s.setText('clock', 'All done');
      } },
    { text: 'Now the table. Waiting time is completion minus arrival minus burst. P1: 12 minus 0 minus 5 is 7. P2 waited 6, P3 waited 2, P4 waited 4. The average waiting time is 19 divided by 4, which is <b>4.75</b>. The average turnaround is 7.75. The Gantt chart has 7 blocks, so there are <b>6 context switches</b>.',
      run(s) { s.show('ct'); s.show('avg'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rr-quantum',
  title: 'Quantum too small vs too large',
  build(s) {
    s.tag('title', 400, 22, 'Same processes (P1 = 24, P2 = 3, P3 = 3), three quantum sizes · time 0 → 30', 'title');
    const X0 = 40, SC = 24;
    s.tag('l4', 400, 195, 'Quantum 4 → 3 context switches · average waiting 5.67');
    rrGantt(s, 'm', [['P1', 0, 4], ['P2', 4, 7], ['P3', 7, 10], ['P1', 10, 30]], X0, SC, 230);
    s.tag('l1', 400, 90, 'Quantum 1 → 9 context switches · average waiting 5.67', 'bad');
    rrGantt(s, 's', [['P1', 0, 1], ['P2', 1, 2], ['P3', 2, 3], ['P1', 3, 4], ['P2', 4, 5], ['P3', 5, 6], ['P1', 6, 7], ['P2', 7, 8], ['P3', 8, 9], ['P1', 9, 30]], X0, SC, 125);
    s.tag('l24', 400, 300, 'Quantum 24 (≥ longest burst) → same as first come, first served · average waiting 17', 'note');
    rrGantt(s, 'b', [['P1', 0, 24], ['P2', 24, 27], ['P3', 27, 30]], X0, SC, 335);
    s.tag('ostep', 400, 393, 'OSTEP: slice 10 ms + 1 ms switch ≈ 10% wasted · slice 100 ms → under 1%', 'plain');
    s.tag('conv', 400, 393, 'Short P2 and P3 wait behind the long P1 again (convoy effect)', 'plain');
    s.tag('thumb', 400, 393, 'Rule of thumb: about 80% of CPU bursts shorter than the quantum · typical 10–100 ms', 'good');
    s.tag('sum', 400, 393, 'Too small → too much switching · too big → becomes FCFS', 'big');
  },
  steps: [
    { text: 'The size of the quantum is the most important choice in Round Robin. Let\'s take the same three processes as example 1, and try three different quantum sizes.',
      run(s) { s.show('title'); } },
    { text: 'With quantum 4, as we solved: 3 context switches, and an average waiting time of 5.67.',
      run(s) { s.show('l4'); for (let i = 0; i < 4; i++) s.show('m' + i); } },
    { text: 'Now a <b>very small</b> quantum, 1 unit. The processes take turns every single unit. That is <b>9 context switches</b>, three times as many. Each switch is pure overhead, so in a real system, the CPU wastes more time switching than doing useful work.',
      run(s) { s.show('l1'); for (let i = 0; i < 10; i++) s.show('s' + i); } },
    { text: 'The OSTEP textbook gives an example. If the slice is 10 milliseconds and a switch costs 1 millisecond, about 10 percent of the time is wasted. With a 100 millisecond slice, it is less than 1 percent.',
      run(s) { s.show('ostep'); } },
    { text: 'Now a <b>very large</b> quantum, 24, as big as the longest burst. Every process finishes in its first turn. That is exactly <b>first come, first served</b>. The average waiting time jumps to 17.',
      run(s) { s.hide('ostep'); s.show('l24'); for (let i = 0; i < 3; i++) s.show('b' + i); } },
    { text: 'The short jobs, P2 and P3, wait behind the long P1 again. That is the convoy effect, and the good response time of Round Robin is gone.',
      run(s) { s.show('conv'); s.hl('b0'); } },
    { text: 'So the textbook rule of thumb: the quantum should be much larger than the context switch time, and about <b>80 percent of CPU bursts</b> should be shorter than the quantum. Typical values are 10 to 100 milliseconds.',
      run(s) { s.hl('b0', false); s.hide('conv'); s.show('thumb'); } },
    { text: 'Remember it like this. <b>Too small</b> a quantum means too many context switches. <b>Too big</b> a quantum turns Round Robin into first come, first served.',
      run(s) { s.hide('thumb'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rr-compare',
  title: 'All five scheduling algorithms side by side',
  build(s) {
    s.tag('title', 400, 24, 'The five CPU scheduling algorithms you have learned', 'title');
    const R = [
      ['FCFS', '#64748b', 'Order of arrival · not preemptive · convoy effect'],
      ['SJF', '#0ea5e9', 'Shortest burst first · lowest average waiting · long jobs can starve'],
      ['SRTF', '#6366f1', 'Preemptive SJF · a shorter arrival takes the CPU · starvation possible'],
      ['Priority', '#d946ef', 'Most important first · starvation → fixed by aging'],
      ['Round Robin', '#16a34a', 'Turns of one quantum · preemptive · no starvation · good response for all'],
    ];
    R.forEach(([n, c, d], i) => {
      s.bar('n' + i, 105, 75 + i * 55, 150, 40, n, c);
      s.tag('d' + i, 480, 75 + i * 55, d, i === 4 ? 'good' : '');
    });
    s.tag('cost', 480, 345, 'Price of Round Robin: more context switches; average waiting usually higher than SJF', 'note');
    s.tag('use', 400, 345, 'Round Robin is the classic choice for time-sharing systems', 'big');
    s.tag('linux', 400, 385, 'Linux offers a real-time policy called SCHED_RR (manual page sched(7))', 'plain');
    s.tag('next', 400, 385, 'Next: real systems combine several queues: multilevel queues (Lesson 17)', 'plain');
  },
  steps: [
    { text: 'This lesson completes the basic scheduling algorithms. First come, first served runs processes in order of arrival. It is not preemptive, and it suffers from the convoy effect.',
      run(s) { s.show('title'); s.show('n0'); s.show('d0'); } },
    { text: 'Shortest job first runs the smallest burst first. It gives the lowest average waiting time, but long jobs can starve.',
      run(s) { s.show('n1'); s.show('d1'); } },
    { text: 'Shortest remaining time first is the preemptive version: a newly arrived shorter job takes the CPU. Starvation is possible here too.',
      run(s) { s.show('n2'); s.show('d2'); } },
    { text: 'Priority scheduling runs the most important process first. Low priority processes can starve, and aging fixes that.',
      run(s) { s.show('n3'); s.show('d3'); } },
    { text: '<b>Round Robin</b> gives turns of one quantum each. It is preemptive, has <b>no starvation</b>, and gives <b>good response time</b> to every process. The price: more context switches, and the average waiting time is usually higher than shortest job first.',
      run(s) { s.show('n4'); s.show('d4'); s.hl('n4'); s.show('cost'); } },
    { text: 'That is why Round Robin is the classic choice for <b>time-sharing systems</b>, where many users and apps expect quick replies. Linux, for example, offers a real-time Round Robin policy.',
      run(s) { s.hl('n4', false); s.hide('cost'); s.show('use'); s.show('linux'); } },
    { text: 'Real operating systems often combine these ideas, with several queues for different kinds of processes. That is the multilevel queue, in the next lesson.',
      run(s) { s.hide('linux'); s.show('next'); } },
  ]
},
];

/* Layouts (positions of the CPU, queue slots and entry points) */
const IDEA_L = { procs: ['P1', 'P2', 'P3'], cpu: [400, 218], slots: [[290, 302], [400, 302], [510, 302]], routeY: 250, entry: null };
const TIE_L = { procs: ['P1', 'P2', 'P3'], cpu: [110, 170], slots: [[300, 180], [390, 180], [480, 180], [570, 180]], routeY: 228, entry: null };
const EX1_L = { procs: ['P1', 'P2', 'P3'], cpu: [100, 150], slots: [[285, 160], [375, 160], [465, 160], [555, 160], [645, 160]], routeY: 205, entry: null };
const EX2_L = { procs: ['P1', 'P2', 'P3', 'P4'], cpu: [100, 150], slots: [[285, 160], [375, 160], [465, 160], [555, 160], [645, 160]], routeY: 205,
  entry: { P1: [105, 75], P2: [300, 75], P3: [495, 75], P4: [690, 75] } };
