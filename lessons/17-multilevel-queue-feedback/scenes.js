/* Lesson 17: Multilevel Queue (MLQ) & Multilevel Feedback Queue (MLFQ): animated scenes
 * The solved trace (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS; P1 0/30, P2 0/6, P3 32/4) was checked
 * with a small MLFQ simulator and by hand; the result is the same under every convention for
 * where a preempted lower-queue process waits.
 */
const MQ_COL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80',
  ED: '#38bdf8', EX: '#fbbf24', CH: '#38bdf8', BK: '#fbbf24',
  F1: '#38bdf8', F2: '#38bdf8', F3: '#38bdf8', B1: '#fbbf24',
  A: '#fbbf24', B: '#a78bfa', E: '#38bdf8' };

function mqIsOn(s, id) { return s.items[id].g.classList.contains('on'); }

/* Move packets 'k'+name to the CPU, a queue slot, or an extra spot.
 * L = { procs:[...], cpu:[x,y], slots:[[ [x,y],... ] per queue], spots:{name:[x,y]}, entry:{name:[x,y]} }
 * st = { cpu:'P1'|null, queues:[[...],[...]], spot:{name:'io'}, text:{P1:'P1 (22)'}, clock, note, notes, bars, ticks } */
async function mqGo(s, a, L, st, ms = 900) {
  if (st.clock) s.setText('clock', st.clock);
  if (st.notes) { st.notes.forEach(n => s.hide(n)); if (st.note) s.show(st.note); }
  const moves = [];
  for (const p of L.procs) {
    const id = 'k' + p;
    if (st.text && st.text[p]) s.setText(id, st.text[p]);
    let target = null;
    if (st.cpu === p) target = L.cpu;
    else if (st.spot && st.spot[p]) target = L.spots[st.spot[p]];
    else (st.queues || []).forEach((q, qi) => { const i = q.indexOf(p); if (i >= 0) target = L.slots[qi][i]; });
    if (!target) { s.hide(id); continue; }
    if (!mqIsOn(s, id)) {
      const from = (L.entry && L.entry[p]) || target;
      s.at(id, from); s.show(id);
      if (from !== target) moves.push(s.move(id, [from, target], ms, a));
      continue;
    }
    moves.push(s.move(id, [s.p(id), target], ms, a));
  }
  await Promise.all(moves);
  (st.bars || []).forEach(b => s.show(b));
  (st.ticks || []).forEach(t => s.show(t));
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'mlq-why',
  title: 'Why one ready queue is not enough',
  build(s) {
    s.tag('title', 400, 24, 'One ready queue and one rule for every kind of process?', 'title');
    s.area('one', 400, 112, 580, 76, 'ONE READY QUEUE (front → back)', '');
    s.area('fg', 400, 100, 580, 64, 'FOREGROUND QUEUE · interactive · needs a quick response', '');
    s.area('bg', 400, 190, 580, 64, 'BACKGROUND QUEUE · batch · just needs to finish', '');
    s.tag('rr', 610, 112, 'Round Robin', 'good');
    s.tag('fc', 610, 202, 'FCFS', 'note');
    [['ED', '⌨ Editor'], ['EX', '🎬 Export'], ['CH', '💬 Chat'], ['BK', '💾 Backup']].forEach(([k, t]) => s.packet('k' + k, t, MQ_COL[k]));
    s.tag('recall', 400, 190, 'Lessons 13–16: FCFS, SJF/SRTF, Priority, Round Robin each use ONE queue and ONE rule', 'plain');
    s.tag('t1', 400, 240, 'Blue = interactive (short bursts) · Yellow = batch (long bursts)', 'plain');
    s.tag('fcfs', 400, 280, 'FCFS for all: the editor waits behind a long export. Typing freezes (convoy effect)', 'bad');
    s.tag('rrall', 400, 280, 'Round Robin for all: the long export is cut into tiny slices = many context switches', 'note');
    s.tag('res', 400, 290, 'Separate queues, each with its own algorithm = MULTILEVEL QUEUE', 'big');
    s.tag('unk', 400, 350, 'But how does the OS know if a NEW process is interactive? → feedback queue (later)', 'plain');
  },
  steps: [
    { text: 'So far, every algorithm had <b>one ready queue</b> and <b>one rule</b> for all processes: first come first served, shortest job first, priority, or Round Robin. But a computer runs very different processes at the same time.',
      async run(s, a) {
        ['title', 'one', 'recall'].forEach(n => s.show(n));
        await mqGo(s, a, WHY_L1, { queues: [['EX', 'ED', 'CH', 'BK']] });
      } },
    { text: 'The blue ones are <b>interactive</b>: you are typing in the editor or chatting. They use the CPU in short bursts and need a quick response. The yellow ones are <b>batch</b> jobs, like a video export or a backup. They have long bursts and just need to finish.',
      run(s) { s.hide('recall'); s.show('t1'); } },
    { text: 'With first come, first served for everyone, the editor waits behind the long export. Your typing freezes. That is the convoy effect.',
      run(s) { s.show('fcfs'); s.hl('kEX'); } },
    { text: 'With Round Robin for everyone, the editor is happy. But the long export is cut into many tiny slices, which only adds context switches. One rule does not suit both kinds.',
      run(s) { s.hl('kEX', false); s.hide('fcfs'); s.show('rrall'); } },
    { text: 'The idea: <b>split</b> the ready queue. Interactive processes go to a <b>foreground</b> queue. Batch processes go to a <b>background</b> queue.',
      async run(s, a) {
        s.hide('rrall'); s.hide('one'); s.hide('t1'); s.show('fg'); s.show('bg');
        await mqGo(s, a, WHY_L2, { queues: [['ED', 'CH'], ['EX', 'BK']] });
      } },
    { text: 'Now each queue gets the algorithm that suits it. A common textbook choice: <b>Round Robin</b> for the foreground queue, and <b>first come, first served</b> for the background queue.',
      run(s) { s.show('rr'); s.show('fc'); } },
    { text: 'Several queues, each with its own algorithm. This is called a <b>multilevel queue</b>, or MLQ.',
      run(s) { s.show('res'); } },
    { text: 'One question remains. When a new process starts, how does the OS know whether it is interactive or batch? We will come back to this with the multilevel <b>feedback</b> queue.',
      run(s) { s.show('unk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mlq',
  title: 'Multilevel queue: fixed queues and scheduling between them',
  build(s) {
    s.tag('title', 400, 22, 'Multilevel queue (MLQ): fixed queues, fixed priority', 'title');
    s.tag('l0', 120, 100, 'Queue 0 · HIGH · RR');
    s.tag('l1', 120, 190, 'Queue 1 · LOW · FCFS');
    s.area('q0', 400, 100, 300, 60, '', '');
    s.area('q1', 400, 190, 300, 60, '', '');
    s.node('cpu', 680, 145, '', '', { w: 120, h: 64 });
    s.tag('cpuL', 680, 98, 'CPU', 'plain');
    [['F1', '⌨ F1'], ['F2', '💬 F2'], ['F3', '🌐 F3'], ['B1', '💾 B1']].forEach(([k, t]) => s.packet('k' + k, t, MQ_COL[k]));
    s.tag('lock', 400, 262, '🔒 A process stays in its queue forever (permanent assignment)', 'note');
    s.tag('rule', 400, 262, 'Fixed priority: Queue 1 runs ONLY when Queue 0 is empty', 'note');
    s.tag('pre', 400, 262, '🆕 F3 arrives in Queue 0 → it PREEMPTS the background job B1', 'note');
    s.tag('starve', 400, 305, 'If foreground work never stops, B1 waits forever = STARVATION', 'bad');
    s.tag('slice', 400, 262, 'Option 2: give each queue a share of CPU time (textbook example: 80% and 20%)', 'good');
    s.bar('b80', 344, 310, 444, 34, 'Queue 0: 80% of CPU time (RR)', '#0284c7');
    s.bar('b20', 624, 310, 108, 34, '20% FCFS', '#b45309');
    s.tag('inflex', 400, 380, 'Weak point: a process can never change its queue → inflexible', 'big');
  },
  steps: [
    { text: 'In a multilevel queue, each process is put into <b>one</b> queue when it starts, based on its type, and it <b>stays there forever</b>. Here, Queue 0 is foreground with Round Robin, and Queue 1 is background with first come, first served.',
      async run(s, a) {
        ['title', 'l0', 'l1', 'q0', 'q1', 'cpu', 'cpuL', 'lock'].forEach(n => s.show(n));
        await mqGo(s, a, MLQ_L, { queues: [['F1', 'F2'], ['B1']] });
      } },
    { text: 'Now, which queue gets the CPU? The first way is <b>fixed priority</b>. Queue 0 is always served first. The background queue runs <b>only when the foreground queue is empty</b>.',
      async run(s, a) {
        s.hide('lock'); s.show('rule');
        await mqGo(s, a, MLQ_L, { cpu: 'F1', queues: [['F2'], ['B1']] });
      } },
    { text: 'The foreground processes finish. Queue 0 is now empty, so finally the background job B1 gets the CPU.',
      async run(s, a) {
        await mqGo(s, a, MLQ_L, { cpu: 'F2', queues: [[], ['B1']] });
        await s.wait(300, a);
        await mqGo(s, a, MLQ_L, { cpu: 'B1', queues: [[], []] });
      } },
    { text: 'But a new foreground process, F3, arrives. Its queue has higher priority, so it <b>preempts</b> B1. B1 goes back to wait in its own queue.',
      async run(s, a) {
        s.hide('rule'); s.show('pre');
        await mqGo(s, a, MLQ_L, { cpu: 'B1', queues: [['F3'], []] });
        await mqGo(s, a, MLQ_L, { cpu: 'F3', queues: [[], ['B1']] });
      } },
    { text: 'If foreground processes keep coming all day, B1 never runs. This is <b>starvation</b>, the same problem you saw with priority scheduling in Lesson 15.',
      run(s) { s.show('starve'); s.hl('kB1'); } },
    { text: 'The second way is a <b>time slice between queues</b>. Each queue gets a fixed share of CPU time. The textbook example gives 80 percent to the foreground queue, using Round Robin, and 20 percent to the background queue, using first come, first served. Now no queue starves completely.',
      run(s) { s.hl('kB1', false); s.hide('starve'); s.hide('pre'); s.show('slice'); s.show('b80'); s.show('b20'); } },
    { text: 'The weak point of a multilevel queue: a process can <b>never change</b> its queue, even if it was put in the wrong one or its behaviour changes. It is inflexible.',
      run(s) { s.show('inflex'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mlfq',
  title: 'Multilevel feedback queue: the classic 3-queue example',
  build(s) {
    s.tag('title', 400, 22, 'Multilevel FEEDBACK queue (MLFQ): jobs can move between queues', 'title');
    s.tag('l0', 100, 80, 'Q0 · RR, q = 8 ms');
    s.tag('l1', 100, 155, 'Q1 · RR, q = 16 ms');
    s.tag('l2', 100, 230, 'Q2 · FCFS');
    s.area('q0', 330, 80, 260, 56, '', '');
    s.area('q1', 330, 155, 260, 56, '', '');
    s.area('q2', 330, 230, 260, 56, '', '');
    s.node('cpu', 620, 130, '', '', { w: 120, h: 64 });
    s.tag('cpuL', 620, 84, 'CPU', 'plain');
    s.tag('io', 620, 205, '⌛ waiting for a key press (I/O)', 'plain');
    [['A', '🎬 A (long)'], ['B', '📄 B (5 ms)'], ['E', '⌨ E']].forEach(([k, t]) => s.packet('k' + k, t, MQ_COL[k]));
    const N = [
      ['n1', 'Rule 1: every NEW job enters the top queue, Q0', 'note'],
      ['n2', 'A used its full 8 ms and is not finished → moved DOWN to Q1', 'bad'],
      ['n3', 'B needs only 5 ms → finishes in Q0. Short jobs finish at the top', 'good'],
      ['n4', 'E gives up the CPU before 8 ms end (waits for I/O) → stays in Q0', 'good'],
      ['n5', 'Q0 empty → Q1 runs. A used its full 16 ms → moved DOWN to Q2', 'bad'],
      ['n6', 'E is back in Q0 → runs first. Q2 runs only when Q0 and Q1 are empty', 'note'],
      ['n7', '⬆ AGING: A waited too long in Q2 → moved UP to Q1', 'good'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 312, t, c));
    s.tag('sum', 400, 372, 'Short jobs stay up · CPU-hungry jobs sink · aging lifts the waiting', 'big');
  },
  steps: [
    { text: 'The multilevel feedback queue fixes that weak point: jobs <b>can move</b> between queues. Here is the classic textbook example. Q0 uses Round Robin with an 8 millisecond quantum, Q1 uses Round Robin with 16 milliseconds, and Q2 uses first come, first served. Every <b>new job enters the top queue</b>, Q0.',
      async run(s, a) {
        ['title', 'l0', 'l1', 'l2', 'q0', 'q1', 'q2', 'cpu', 'cpuL'].forEach(n => s.show(n));
        await mqGo(s, a, FB_L, { queues: [['A', 'B', 'E'], [], []], note: 'n1', notes: FB_N });
      } },
    { text: 'Job A runs for its full 8 milliseconds, and it is still not finished. So the OS decides: this looks like a CPU hungry job. A is <b>moved down</b> to Q1.',
      async run(s, a) {
        await mqGo(s, a, FB_L, { cpu: 'A', queues: [['B', 'E'], [], []], note: 'n2', notes: FB_N });
        await s.wait(300, a);
        await mqGo(s, a, FB_L, { queues: [['B', 'E'], ['A'], []] });
      } },
    { text: 'Job B needs only 5 milliseconds. It finishes inside its first quantum, right in the top queue. Short jobs finish fast, almost like shortest job first.',
      async run(s, a) {
        await mqGo(s, a, FB_L, { cpu: 'B', queues: [['E'], ['A'], []], note: 'n3', notes: FB_N });
        await s.wait(300, a);
        await mqGo(s, a, FB_L, { queues: [[], ['A'], []] });
      } },
    { text: 'Job E is the editor. It runs for a moment, then gives up the CPU to wait for your next key press, before its 8 milliseconds end. It did not use its full quantum, so it <b>stays in the top queue</b>. Interactive jobs stay high.',
      async run(s, a) {
        await mqGo(s, a, FB_L, { cpu: 'E', queues: [[], ['A'], []], note: 'n4', notes: FB_N });
        s.show('io');
        await mqGo(s, a, FB_L, { spot: { E: 'io' }, queues: [[], ['A'], []] });
      } },
    { text: 'Now Q0 is empty, so Q1 gets the CPU. A runs for its full 16 milliseconds, and it is still not done. It is moved down again, to Q2, the first come, first served queue.',
      async run(s, a) {
        await mqGo(s, a, FB_L, { cpu: 'A', spot: { E: 'io' }, queues: [[], [], []], note: 'n5', notes: FB_N });
        await s.wait(300, a);
        await mqGo(s, a, FB_L, { spot: { E: 'io' }, queues: [[], [], ['A']] });
      } },
    { text: 'The key press arrives, and E returns to Q0. E runs first, because a lower queue runs <b>only when all higher queues are empty</b>. A job arriving in a higher queue even preempts a lower one.',
      async run(s, a) {
        s.hide('io');
        await mqGo(s, a, FB_L, { queues: [['E'], [], ['A']], note: 'n6', notes: FB_N });
        await mqGo(s, a, FB_L, { cpu: 'E', queues: [[], [], ['A']] });
      } },
    { text: 'If short jobs keep coming, A could wait in Q2 for a very long time. So the OS uses <b>aging</b>, from Lesson 15. A job that waits too long in a low queue is <b>moved up</b>.',
      async run(s, a) {
        await mqGo(s, a, FB_L, { cpu: 'E', queues: [[], ['A'], []], note: 'n7', notes: FB_N });
      } },
    { text: 'So in a multilevel feedback queue, short and interactive jobs stay at the top, CPU hungry jobs sink down, and aging lifts jobs that wait too long. The OS learns from behaviour, so it does not need to know the job type in advance.',
      run(s) { FB_N.forEach(n => s.hide(n)); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mlfq-trace',
  title: 'Solved trace: three processes in the 8 / 16 / FCFS feedback queue',
  build(s) {
    s.tag('title', 400, 20, 'Solved trace · Q0 = RR 8 · Q1 = RR 16 · Q2 = FCFS', 'title');
    s.tag('f1', 190, 52, 'P1: arrives 0, needs 30');
    s.tag('f2', 400, 52, 'P2: arrives 0, needs 6');
    s.tag('f3', 610, 52, 'P3: arrives 32, needs 4');
    s.tag('l0', 70, 96, 'Q0 · RR 8');
    s.tag('l1', 70, 152, 'Q1 · RR 16');
    s.tag('l2', 70, 208, 'Q2 · FCFS');
    s.area('q0', 310, 96, 320, 48, '', '');
    s.area('q1', 310, 152, 320, 48, '', '');
    s.area('q2', 310, 208, 320, 48, '', '');
    s.node('cpu', 620, 152, '', '', { w: 120, h: 60 });
    s.tag('cpuL', 620, 108, 'CPU', 'plain');
    s.tag('clock', 620, 202, 'Time 0', 'plain');
    ['P1', 'P2', 'P3'].forEach(p => s.packet('k' + p, p, MQ_COL[p]));
    const N = [
      ['n1', 'P1 used its full 8 → 22 left → moved DOWN to Q1', 'bad'],
      ['n2', 'P2 needs only 6 → done at 14, still in Q0', 'good'],
      ['n3', 'Q0 empty → Q1 runs. P1 used its full 16 → 6 left → DOWN to Q2', 'bad'],
      ['n4', 'Q0 and Q1 empty → P1 runs in Q2 (FCFS)', 'note'],
      ['n5', 'Time 32: P3 arrives in Q0 → PREEMPTS P1 (4 left). P3 done at 36', 'note'],
      ['n6', 'Nobody in Q0 or Q1 → P1 finishes in Q2 at 40', 'good'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 262, t, c));
    s.tag('gl', 400, 286, 'Gantt chart (queue shown on each block)', 'plain');
    const X0 = 40, SC = 18, Y = 312;
    [['P1 · Q0', 'P1', 0, 8], ['P2 · Q0', 'P2', 8, 14], ['P1 · Q1', 'P1', 14, 30], ['P1', 'P1', 30, 32], ['P3 · Q0', 'P3', 32, 36], ['P1 · Q2', 'P1', 36, 40]]
      .forEach(([lab, p, a, b], i) => s.bar('g' + i, X0 + ((a + b) / 2) * SC, Y, (b - a) * SC - 2, 32, lab, MQ_COL[p]));
    [0, 8, 14, 30, 32, 36, 40].forEach(t => s.tag('t' + t, X0 + t * SC, Y + 31, String(t), 'plain'));
    s.tag('ct', 400, 374, 'Completion: P1 40 · P2 14 · P3 36  →  waiting = CT − AT − BT: 10, 8, 0');
    s.tag('avg', 400, 404, 'Average waiting 18 ÷ 3 = 6 · average turnaround 58 ÷ 3 = 19.33', 'good');
  },
  steps: [
    { text: 'Let\'s trace the classic queues with three processes. P1 needs 30 milliseconds, P2 needs 6, and both arrive at time 0. P3 needs 4 and arrives later, at time 32. New jobs enter Q0.',
      async run(s, a) {
        ['title', 'f1', 'f2', 'f3', 'l0', 'l1', 'l2', 'q0', 'q1', 'q2', 'cpu', 'cpuL', 'clock', 'gl'].forEach(n => s.show(n));
        await mqGo(s, a, TR_L, { queues: [['P1', 'P2'], [], []], text: { P1: 'P1 (30)', P2: 'P2 (6)', P3: 'P3 (4)' } });
      } },
    { text: 'Time 0 to 8. P1 runs in Q0 for its full quantum of 8. It still needs 22, so it is <b>moved down to Q1</b>.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P1', queues: [['P2'], [], []], text: { P1: 'P1 (22)' }, clock: 'Time 0 → 8', bars: ['g0'], ticks: ['t0', 't8'], note: 'n1', notes: TR_N });
        await s.wait(250, a);
        await mqGo(s, a, TR_L, { queues: [['P2'], ['P1'], []] });
      } },
    { text: 'Time 8 to 14. P2 runs in Q0. It needs only 6, so it <b>finishes at 14</b>, without ever leaving the top queue.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P2', queues: [[], ['P1'], []], text: { P2: 'P2 (0)' }, clock: 'Time 8 → 14', bars: ['g1'], ticks: ['t14'], note: 'n2', notes: TR_N });
        await s.wait(250, a);
        await mqGo(s, a, TR_L, { queues: [[], ['P1'], []] });
      } },
    { text: 'Time 14 to 30. Q0 is empty, so Q1 runs. P1 gets its quantum of 16. It still needs 6, so it is <b>moved down to Q2</b>.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P1', queues: [[], [], []], text: { P1: 'P1 (6)' }, clock: 'Time 14 → 30', bars: ['g2'], ticks: ['t30'], note: 'n3', notes: TR_N });
        await s.wait(250, a);
        await mqGo(s, a, TR_L, { queues: [[], [], ['P1']] });
      } },
    { text: 'Time 30. Q0 and Q1 are empty, so P1 runs from Q2, first come, first served, with no quantum limit.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P1', queues: [[], [], []], text: { P1: 'P1 (4)' }, clock: 'Time 30 → 32', bars: ['g3'], ticks: ['t32'], note: 'n4', notes: TR_N });
      } },
    { text: 'Time 32. P3 arrives in Q0. A higher queue always wins, so P3 <b>preempts</b> P1. P1 waits in Q2 with 4 units left. P3 runs from 32 to 36 and finishes.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P1', queues: [['P3'], [], []], clock: 'Time 32', note: 'n5', notes: TR_N });
        await mqGo(s, a, TR_L, { cpu: 'P3', queues: [[], [], ['P1']] });
        await mqGo(s, a, TR_L, { cpu: 'P3', queues: [[], [], ['P1']], text: { P3: 'P3 (0)' }, clock: 'Time 32 → 36', bars: ['g4'], ticks: ['t36'] });
        await s.wait(250, a);
        await mqGo(s, a, TR_L, { queues: [[], [], ['P1']] });
      } },
    { text: 'Time 36 to 40. Nobody is waiting in Q0 or Q1, so P1 continues in Q2 and <b>finishes at 40</b>.',
      async run(s, a) {
        await mqGo(s, a, TR_L, { cpu: 'P1', queues: [[], [], []], text: { P1: 'P1 (0)' }, clock: 'Time 36 → 40', bars: ['g5'], ticks: ['t40'], note: 'n6', notes: TR_N });
        await s.wait(250, a);
        await mqGo(s, a, TR_L, { queues: [[], [], []] });
        s.setText('clock', 'All done');
      } },
    { text: 'Waiting time is completion minus arrival minus burst. P1: 40 minus 0 minus 30 is 10. P2 waited 8, and P3 waited 0. The average waiting time is 18 divided by 3, which is <b>6</b>. Notice how the two short jobs finished quickly, while the long job sank to the bottom queue.',
      run(s) { TR_N.forEach(n => s.hide(n)); s.show('ct'); s.show('avg'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mlq-vs-mlfq',
  title: 'MLQ vs MLFQ: the comparison interviewers ask for',
  build(s) {
    s.tag('title', 400, 22, 'Multilevel queue vs multilevel feedback queue', 'title');
    s.bar('h1', 340, 60, 220, 36, 'MLQ', '#b45309');
    s.bar('h2', 620, 60, 260, 36, 'MLFQ', '#0284c7');
    const R = [
      ['Change queue?', 'No, permanent', 'Yes, moves up and down'],
      ['Queue decided by', 'Process type', 'Behaviour (CPU used)'],
      ['Priority', 'Fixed', 'Dynamic'],
      ['Starvation', 'Possible', 'Prevented by aging'],
      ['Overhead', 'Low, simple', 'Higher, complex to tune'],
    ];
    R.forEach(([k, m, f], i) => {
      const y = 108 + i * 44;
      s.tag('k' + i, 120, y, k, 'plain');
      s.tag('m' + i, 340, y, m, i === 3 ? 'bad' : '');
      s.tag('f' + i, 620, y, f, i === 3 ? 'good' : '');
    });
    s.tag('real', 400, 340, 'OSTEP: BSD UNIX family, Solaris and Windows NT family use a form of MLFQ', 'plain');
    s.tag('lin', 400, 370, 'Linux\'s default for normal threads is CFS (sched(7)), so don\'t call Linux MLFQ', 'plain');
    s.tag('sum', 400, 355, 'MLQ = fixed queues  ·  MLFQ = queues + movement + aging', 'big');
    s.tag('next', 400, 400, 'Module 3 done. Next: race condition and critical section (Lesson 18)', 'plain');
  },
  steps: [
    { text: 'This comparison is the most likely interview question on this topic. First: can a process change its queue? In a multilevel queue, <b>no</b>, the assignment is permanent. In a multilevel feedback queue, <b>yes</b>, it moves up and down.',
      run(s) { ['title', 'h1', 'h2', 'k0', 'm0', 'f0'].forEach(n => s.show(n)); } },
    { text: 'Second: what decides the queue? In a multilevel queue, the process <b>type</b>, like foreground or background. In a feedback queue, its <b>behaviour</b>: how much CPU time it actually uses.',
      run(s) { ['k1', 'm1', 'f1'].forEach(n => s.show(n)); } },
    { text: 'Third: priority. Fixed in a multilevel queue. Dynamic in a feedback queue, because the queue keeps changing.',
      run(s) { ['k2', 'm2', 'f2'].forEach(n => s.show(n)); } },
    { text: 'Fourth: starvation. With fixed priority, low queues in a multilevel queue <b>can starve</b>. A feedback queue <b>prevents</b> it with aging, by moving long waiting jobs up.',
      run(s) { ['k3', 'm3', 'f3'].forEach(n => s.show(n)); } },
    { text: 'Fifth: overhead. A multilevel queue is simple, with low overhead, but inflexible. A feedback queue is flexible, but has more overhead and many settings to tune.',
      run(s) { ['k4', 'm4', 'f4'].forEach(n => s.show(n)); } },
    { text: 'Real systems: the OSTEP textbook says BSD UNIX systems, Solaris, and the Windows NT family use a form of multilevel feedback queue. Linux uses a different default scheduler, so do not call Linux a multilevel feedback queue.',
      run(s) { s.show('real'); s.show('lin'); } },
    { text: 'Remember it in one line. Multilevel queue: fixed queues. Multilevel feedback queue: queues, plus movement, plus aging. That completes CPU scheduling. Next, we start process synchronization, with race conditions and the critical section.',
      run(s) { s.hide('real'); s.hide('lin'); s.show('sum'); s.show('next'); } },
  ]
},
];

/* Layouts */
const WHY_L1 = { procs: ['ED', 'EX', 'CH', 'BK'], cpu: [-100, -100], slots: [[[205, 122], [335, 122], [465, 122], [595, 122]]] };
const WHY_L2 = { procs: ['ED', 'EX', 'CH', 'BK'], cpu: [-100, -100], slots: [[[205, 112], [335, 112]], [[205, 202], [335, 202]]] };
const MLQ_L = { procs: ['F1', 'F2', 'F3', 'B1'], cpu: [680, 145], slots: [[[310, 100], [400, 100], [490, 100]], [[310, 190], [400, 190], [490, 190]]],
  entry: { F3: [400, 50] } };
const FB_N = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'];
const FB_L = { procs: ['A', 'B', 'E'], cpu: [620, 130], spots: { io: [620, 238] },
  slots: [[[250, 80], [345, 80], [440, 80]], [[250, 155], [345, 155], [440, 155]], [[250, 230], [345, 230], [440, 230]]],
  entry: { A: [250, 40], B: [345, 40], E: [440, 40] } };
const TR_N = ['n1', 'n2', 'n3', 'n4', 'n5', 'n6'];
const TR_L = { procs: ['P1', 'P2', 'P3'], cpu: [620, 152], slots: [[[220, 96], [310, 96], [400, 96]], [[220, 152], [310, 152], [400, 152]], [[220, 208], [310, 208], [400, 208]]],
  entry: { P3: [610, 76] } };
