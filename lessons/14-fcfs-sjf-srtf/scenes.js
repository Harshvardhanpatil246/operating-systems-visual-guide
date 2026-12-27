/* Lesson 14: FCFS and SJF / SRTF: animated scenes
 * Every number shown here was checked with a small simulator (FCFS, SJF, SRTF with the lesson's tie rules).
 */
const COL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80', P4: '#f472b6', idle: '#475569' };

/* Create one Gantt chart: bars (hidden) + tick labels under each bar end (hidden).
 * segs: [[name, start, end], ...]; ids: prefix+'b'+i for bars, prefix+'t'+time for ticks. */
function gantt(s, prefix, segs, x0, y, unit, h = 44) {
  const tx = t => x0 + t * unit;
  s.tag(prefix + 't0', tx(0), y + h / 2 + 16, '0', 'plain');
  segs.forEach(([n, a, b], i) => {
    s.bar(prefix + 'b' + i, (tx(a) + tx(b)) / 2, y, (b - a) * unit - 3, h, n === 'idle' ? 'idle' : n, COL[n] || COL.idle);
    s.tag(prefix + 't' + b, tx(b), y + h / 2 + 16, String(b), 'plain');
  });
}
const showBar = (s, p, i, end) => { s.show(p + 'b' + i); s.show(p + 't' + end); };

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'fcfs',
  title: 'FCFS: run in arrival order (with an idle gap)',
  build(s) {
    s.tag('title', 400, 26, 'FCFS = First Come First Served (non-preemptive)', 'title');
    const P = [['P1', 0, 4], ['P2', 1, 3], ['P3', 2, 1], ['P4', 10, 2]];
    P.forEach(([n, at, bt], i) => s.tag('p' + i, 115 + i * 190, 70, `${n}: arrives ${at}, needs ${bt}`));
    s.tag('q', 400, 125, 'Ready queue: P1', 'note');
    s.tag('lab', 62, 200, 'CPU', 'plain');
    gantt(s, 'g', [['P1', 0, 4], ['P2', 4, 7], ['P3', 7, 8], ['idle', 8, 10], ['P4', 10, 12]], 110, 200, 50);
    s.tag('ax', 62, 238, 'time (ms)', 'plain');
    const W = ['P1 waits 0', 'P2 waits 3', 'P3 waits 5', 'P4 waits 0'];
    W.forEach((t, i) => s.tag('w' + i, 115 + i * 190, 300, t, i === 2 ? 'bad' : 'good'));
    s.tag('avg', 400, 355, 'Average WT = (0 + 3 + 5 + 0) / 4 = 2 ms', 'big');
    s.tag('tat', 400, 400, 'Average TAT = (4 + 6 + 6 + 2) / 4 = 4.5 ms · RT = WT here', 'note');
  },
  steps: [
    { text: 'First come, first served is the simplest rule. The ready queue is a <b>first in, first out</b> line, like a ticket counter. The process in front gets the CPU and <b>keeps it until it finishes</b>. Here are four processes, with their arrival times and burst times in milliseconds.',
      run(s) { ['title', 'p0', 'p1', 'p2', 'p3', 'lab', 'g' + 't0'].forEach(n => s.show(n)); } },
    { text: 'At time 0, only P1 has arrived. So P1 runs, from 0 to 4.',
      run(s) { s.show('q'); s.setText('q', 'Time 0 · ready queue: P1'); s.hl('p0'); showBar(s, 'g', 0, 4); s.show('ax'); } },
    { text: 'At time 4, P2 and P3 are both waiting. P2 arrived first, at time 1, so P2 runs next, from 4 to 7.',
      run(s) { s.hl('p0', false); s.setText('q', 'Time 4 · ready queue: P2, P3'); s.hl('p1'); showBar(s, 'g', 1, 7); } },
    { text: 'Then P3 runs, from 7 to 8.',
      run(s) { s.hl('p1', false); s.setText('q', 'Time 7 · ready queue: P3'); s.hl('p2'); showBar(s, 'g', 2, 8); } },
    { text: 'At time 8, nobody is waiting. P4 arrives only at time 10. So the CPU sits <b>idle</b> from 8 to 10. Idle time is nobody\'s waiting time.',
      run(s) { s.hl('p2', false); s.setText('q', 'Time 8 · ready queue: empty → CPU idle'); showBar(s, 'g', 3, 10); } },
    { text: 'At time 10, P4 arrives and runs at once, from 10 to 12. The Gantt chart is complete.',
      run(s) { s.setText('q', 'Time 10 · ready queue: P4'); s.hl('p3'); showBar(s, 'g', 4, 12); } },
    { text: 'Waiting time is turnaround time minus burst time. P1 waits 0. P2 waits 3. P3 waits 5. P4 waits 0, because the CPU was free when it came. The average waiting time is <b>2 milliseconds</b>.',
      run(s) { s.hl('p3', false); s.hide('q'); ['w0', 'w1', 'w2', 'w3', 'avg'].forEach(n => s.show(n)); } },
    { text: 'The average turnaround time is 4.5 milliseconds. In a non-preemptive algorithm, a process starts once and never stops, so its <b>response time equals its waiting time</b>.',
      run(s) { s.show('tat'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'convoy',
  title: 'Convoy effect: short jobs stuck behind a long job',
  build(s) {
    s.tag('title', 400, 26, 'All arrive at time 0 · P1 needs 24 · P2 needs 3 · P3 needs 3', 'title');
    s.tag('la', 400, 70, 'Order A: the long job first', 'plain');
    s.tag('ra', 50, 115, 'A', 'plain');
    gantt(s, 'a', [['P1', 0, 24], ['P2', 24, 27], ['P3', 27, 30]], 110, 115, 20, 40);
    s.tag('wa', 400, 175, 'Waits: P1 0 · P2 24 · P3 27 → average 51 / 3 = 17 ms', 'bad');
    s.tag('lb', 400, 225, 'Order B: the short jobs first', 'plain');
    s.tag('rb', 50, 270, 'B', 'plain');
    s.bar('bb0', 110 + 1.5 * 20, 270, 57, 40, 'P2', COL.P2);
    s.bar('bb1', 110 + 4.5 * 20, 270, 57, 40, 'P3', COL.P3);
    s.bar('bb2', 110 + 18 * 20, 270, 477, 40, 'P1', COL.P1);
    [0, 3, 6, 30].forEach(t => s.tag('bt' + t, 110 + t * 20, 306, String(t), 'plain'));
    s.tag('wb', 400, 330, 'Waits: P2 0 · P3 3 · P1 6 → average 9 / 3 = 3 ms', 'good');
    s.tag('truck', 400, 175, '🚚 One slow truck on a one-lane road: all small cars wait behind it', 'note');
    s.tag('sum', 400, 388, 'Same jobs, same 30 ms total · avg WT 17 → 3', 'big');
    s.tag('fix', 400, 388, 'Fix: short jobs first (SJF) or time slices (Round Robin)', 'big');
  },
  steps: [
    { text: 'A famous weakness of first come, first served: the <b>convoy effect</b>. Three processes arrive together at time 0. P1 needs 24 milliseconds. P2 and P3 need only 3 each.',
      run(s) { s.show('title'); } },
    { text: 'Order A. The long job, P1, happens to be first in the queue. It runs from 0 to 24, and nobody can stop it.',
      run(s) { s.show('la'); s.show('ra'); s.show('at0'); showBar(s, 'a', 0, 24); s.hl('ab0'); } },
    { text: 'Only then do the short jobs run. P2 waited 24 milliseconds and P3 waited 27, for jobs of just 3 milliseconds.',
      run(s) { s.hl('ab0', false); showBar(s, 'a', 1, 27); showBar(s, 'a', 2, 30); s.show('truck'); } },
    { text: 'The average waiting time is 0 plus 24 plus 27, divided by 3, which is <b>17 milliseconds</b>. Like small cars stuck behind one slow truck on a one-lane road.',
      run(s) { s.hide('truck'); s.show('wa'); } },
    { text: 'Order B. Now the same jobs arrive with the short ones first: P2, then P3, then P1.',
      run(s) { ['lb', 'rb', 'bb0', 'bb1', 'bb2', 'bt0', 'bt3', 'bt6', 'bt30'].forEach(n => s.show(n)); s.hl('bb0'); s.hl('bb1'); } },
    { text: 'P2 waits 0, P3 waits 3, and P1 waits 6. The average is only <b>3 milliseconds</b>.',
      run(s) { s.hl('bb0', false); s.hl('bb1', false); s.show('wb'); } },
    { text: 'Same jobs, same total of 30 milliseconds, but the average wait fell from 17 to 3. That difference is the <b>convoy effect</b>: short processes stuck behind one long process.',
      run(s) { s.show('sum'); } },
    { text: 'The fix: run short jobs first, which is shortest job first, or use time slices, which is Round Robin, coming in Lesson 16.',
      run(s) { s.hide('sum'); s.show('fix'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sjf',
  title: 'SJF (non-preemptive): shortest burst among the arrived processes',
  build(s) {
    s.tag('title', 400, 26, 'SJF = Shortest Job First (non-preemptive)', 'title');
    const P = [['P1', 0, 7], ['P2', 2, 4], ['P3', 4, 1], ['P4', 5, 4]];
    P.forEach(([n, at, bt], i) => s.tag('p' + i, 115 + i * 190, 70, `${n}: arrives ${at}, needs ${bt}`));
    s.tag('d', 400, 125, '', 'note');
    s.tag('lab', 62, 200, 'CPU', 'plain');
    gantt(s, 'g', [['P1', 0, 7], ['P3', 7, 8], ['P2', 8, 12], ['P4', 12, 16]], 110, 200, 37.5);
    s.tag('ax', 62, 238, 'time (ms)', 'plain');
    const W = ['P1 waits 0', 'P2 waits 6', 'P3 waits 3', 'P4 waits 7'];
    W.forEach((t, i) => s.tag('w' + i, 115 + i * 190, 300, t));
    s.tag('avg', 400, 355, 'Average WT = (0 + 6 + 3 + 7) / 4 = 4 ms · average TAT = 8 ms', 'big');
    s.tag('opt', 400, 300, '✅ Known result: SJF gives the minimum average waiting time', 'good');
    s.tag('prob', 400, 355, '❌ Needs burst times in advance (only predicted) · long jobs can starve', 'bad');
  },
  steps: [
    { text: 'Shortest job first. When the CPU becomes free, pick the process with the <b>smallest burst time</b>, but only among the processes that have <b>already arrived</b>. Once it starts, it runs to the end. Here are four processes.',
      run(s) { ['title', 'p0', 'p1', 'p2', 'p3', 'lab', 'gt0', 'ax'].forEach(n => s.show(n)); } },
    { text: 'At time 0, only P1 has arrived. P3 is the shortest job, but it arrives at time 4, so it cannot run yet. P1 runs from 0 to 7, and no one can stop it, even when shorter jobs arrive.',
      run(s) { s.show('d'); s.setText('d', 'Time 0 · arrived: P1 (7) → run P1'); s.hl('p0'); showBar(s, 'g', 0, 7); } },
    { text: 'At time 7, P2, P3 and P4 are waiting. Their burst times are 4, 1 and 4. The shortest is P3, so P3 runs from 7 to 8.',
      run(s) { s.hl('p0', false); s.setText('d', 'Time 7 · waiting: P2 (4), P3 (1), P4 (4) → shortest = P3'); s.hl('p2'); showBar(s, 'g', 1, 8); } },
    { text: 'At time 8, P2 and P4 both need 4. A <b>tie</b>. Our rule: the earlier arrival goes first, then the lower process number. P2 arrived first, so P2 runs from 8 to 12. Exams usually state their own tie rule, so read the question.',
      run(s) { s.hl('p2', false); s.setText('d', 'Time 8 · P2 (4) and P4 (4) tie → earlier arrival = P2'); s.hl('p1'); showBar(s, 'g', 2, 12); } },
    { text: 'Finally, P4 runs from 12 to 16.',
      run(s) { s.hl('p1', false); s.setText('d', 'Time 12 · waiting: P4 → run P4'); s.hl('p3'); showBar(s, 'g', 3, 16); } },
    { text: 'Waiting times: P1 0, P2 6, P3 3, P4 7. The average waiting time is <b>4 milliseconds</b>, and the average turnaround time is 8.',
      run(s) { s.hl('p3', false); s.hide('d'); ['w0', 'w1', 'w2', 'w3', 'avg'].forEach(n => s.show(n)); } },
    { text: 'A known result: shortest job first gives the <b>minimum average waiting time</b>. A short job first makes fewer processes wait for it.',
      run(s) { ['w0', 'w1', 'w2', 'w3', 'avg'].forEach(n => s.hide(n)); s.show('opt'); } },
    { text: 'But there are two big problems. The OS <b>cannot know</b> burst times in advance, it can only predict them. And long jobs can <b>starve</b>, waiting forever if short jobs keep coming. Lesson 15 shows the fix, called aging.',
      run(s) { s.show('prob'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'srtf',
  title: 'SRTF (preemptive SJF): a shorter arrival takes the CPU',
  build(s) {
    s.tag('title', 400, 26, 'SRTF = Shortest Remaining Time First · same four processes', 'title');
    const P = [['P1', 0, 7], ['P2', 2, 4], ['P3', 4, 1], ['P4', 5, 4]];
    P.forEach(([n, at, bt], i) => s.tag('p' + i, 115 + i * 190, 70, `${n}: arrives ${at}, needs ${bt}`));
    s.tag('d', 400, 125, '', 'note');
    s.tag('lab', 62, 200, 'CPU', 'plain');
    gantt(s, 'g', [['P1', 0, 2], ['P2', 2, 4], ['P3', 4, 5], ['P2', 5, 7], ['P4', 7, 11], ['P1', 11, 16]], 110, 200, 37.5);
    s.tag('ax', 62, 238, 'time (ms)', 'plain');
    s.tag('x1', 185, 160, '⚡', 'bad');
    s.tag('x2', 260, 160, '⚡', 'bad');
    const W = ['P1: WT 9 · RT 0', 'P2: WT 1 · RT 0', 'P3: WT 0 · RT 0', 'P4: WT 2 · RT 2'];
    W.forEach((t, i) => s.tag('w' + i, 115 + i * 190, 300, t, i === 0 ? 'note' : ''));
    s.tag('avg', 400, 355, 'Average WT = (9 + 1 + 0 + 2) / 4 = 3 ms · average TAT = 7 ms', 'big');
    s.tag('rt', 400, 400, 'P1 started at 0 (RT 0) but waited 9 ms in pieces · use WT = CT − AT − BT', 'note');
    s.tag('tie', 400, 400, 'Equal remaining time → no preemption · every preemption = one context switch', 'bad');
  },
  steps: [
    { text: 'Shortest remaining time first is the <b>preemptive</b> version of shortest job first. At every arrival and every completion, the process with the <b>smallest remaining time</b> runs. Same four processes. At time 0, only P1 is here, so P1 starts.',
      run(s) { ['title', 'p0', 'p1', 'p2', 'p3', 'lab', 'gt0', 'ax', 'd'].forEach(n => s.show(n)); s.setText('d', 'Time 0 · remaining: P1 7 → run P1'); s.hl('p0'); } },
    { text: 'At time 2, P2 arrives needing 4. P1 still needs 5. Since 4 is less than 5, P2 <b>preempts</b> P1. P1 goes back to the ready queue.',
      run(s) { s.hl('p0', false); s.setText('d', 'Time 2 · remaining: P1 5, P2 4 → 4 < 5, P2 preempts P1'); showBar(s, 'g', 0, 2); s.show('x1'); s.hl('p1'); } },
    { text: 'At time 4, P3 arrives needing just 1. P2 has 2 left. 1 is less than 2, so P3 preempts P2.',
      run(s) { s.hl('p1', false); s.setText('d', 'Time 4 · remaining: P1 5, P2 2, P3 1 → P3 preempts P2'); showBar(s, 'g', 1, 4); s.show('x2'); s.hl('p2'); } },
    { text: 'At time 5, P3 finishes and P4 arrives, needing 4. Remaining times: P1 5, P2 2, P4 4. The smallest is P2, so P2 resumes.',
      run(s) { s.hl('p2', false); s.setText('d', 'Time 5 · remaining: P1 5, P2 2, P4 4 → P2 resumes'); showBar(s, 'g', 2, 5); s.hl('p1'); } },
    { text: 'At time 7, P2 finishes. P1 needs 5 and P4 needs 4. P4 is smaller, so P4 runs from 7 to 11.',
      run(s) { s.hl('p1', false); s.setText('d', 'Time 7 · remaining: P1 5, P4 4 → run P4'); showBar(s, 'g', 3, 7); showBar(s, 'g', 4, 11); s.hl('p3'); } },
    { text: 'At time 11, only P1 is left. It finishes its last 5 milliseconds, from 11 to 16.',
      run(s) { s.hl('p3', false); s.setText('d', 'Time 11 · remaining: P1 5 → P1 resumes, done at 16'); showBar(s, 'g', 5, 16); s.hl('p0'); } },
    { text: 'Waiting times: P1 9, P2 1, P3 0, P4 2. The average waiting time is <b>3 milliseconds</b>, lower than 4 with shortest job first.',
      run(s) { s.hl('p0', false); s.hide('d'); ['w0', 'w1', 'w2', 'w3', 'avg'].forEach(n => s.show(n)); } },
    { text: 'Look at P1. It got the CPU at time 0, so its <b>response time is 0</b>. But it was preempted and waited 9 milliseconds in pieces, so its <b>waiting time is 9</b>. For preempted processes, use completion time minus arrival time minus burst time.',
      run(s) { s.hl('w0'); s.show('rt'); } },
    { text: 'One more rule. If a new process needs <b>exactly the same</b> time as the running process has left, there is no preemption: the running process continues. The cost of preemption: every switch is a context switch, so of these three algorithms, shortest remaining time first has the most overhead.',
      run(s) { s.hl('w0', false); s.hide('rt'); s.show('tie'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compare',
  title: 'FCFS vs SJF vs SRTF on the same four processes',
  build(s) {
    s.tag('title', 400, 26, 'P1 (0, 7) · P2 (2, 4) · P3 (4, 1) · P4 (5, 4)  →  average waiting time', 'title');
    const R = [['FCFS', 4.75, COL.P1, 'P1 0–7 · P2 7–11 · P3 11–12 · P4 12–16'], ['SJF', 4, COL.P2, 'P1 0–7 · P3 7–8 · P2 8–12 · P4 12–16'], ['SRTF', 3, COL.P3, 'P1 · P2 · P3 · P2 · P4 · P1 (preemptive)']];
    R.forEach(([n, v, c, g], i) => {
      const y = 80 + i * 80, w = v * 100;
      s.tag('n' + i, 70, y, n, 'plain');
      s.bar('b' + i, 120 + w / 2, y, w, 40, v + ' ms', c);
      s.tag('g' + i, 400, y + 34, g, 'plain');
    });
    s.tag('t1', 400, 330, 'FCFS: no starvation · simplest · convoy effect', 'note');
    s.tag('t2', 400, 375, 'SJF / SRTF: need burst times · long jobs can starve · SRTF = most context switches', 'bad');
    s.tag('sum', 400, 330, 'Lowest average WT: SRTF < SJF < FCFS (for this data)', 'big');
  },
  steps: [
    { text: 'Let\'s compare all three on the same four processes, using average waiting time.',
      run(s) { s.show('title'); } },
    { text: 'First come, first served: <b>4.75 milliseconds</b>. P3 needed only 1 millisecond, but waited 7.',
      run(s) { ['n0', 'b0', 'g0'].forEach(n => s.show(n)); } },
    { text: 'Shortest job first: <b>4 milliseconds</b>. Short jobs go first once the CPU is free.',
      run(s) { ['n1', 'b1', 'g1'].forEach(n => s.show(n)); } },
    { text: 'Shortest remaining time first: <b>3 milliseconds</b>, the lowest, because short jobs can even interrupt a long one.',
      run(s) { ['n2', 'b2', 'g2'].forEach(n => s.show(n)); s.hl('b2'); } },
    { text: 'But the winners have costs. Shortest job first and shortest remaining time first need burst times in advance, and they can <b>starve</b> long jobs. Shortest remaining time first also has the most context switches.',
      run(s) { s.hl('b2', false); s.show('t2'); } },
    { text: 'First come, first served is the simplest, and nobody starves, but it suffers from the convoy effect.',
      run(s) { s.show('t1'); } },
    { text: 'Remember the order for average waiting time: shortest remaining time first is lowest, then shortest job first, then first come, first served is usually the highest.',
      run(s) { s.hide('t1'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'real-world',
  title: 'Real-world example: one billing counter in a supermarket',
  build(s) {
    s.node('cpu', 120, 200, '🧾', 'Billing counter = CPU', { w: 92, h: 64, iconSize: 30 });
    s.node('big', 330, 200, '🛒', 'Big cart · 50 items', { w: 84, h: 60, iconSize: 28 });
    s.node('s1', 490, 200, '🧍', '2 items', { w: 70, h: 60, iconSize: 26 });
    s.node('s2', 640, 200, '🧍', '1 item', { w: 70, h: 60, iconSize: 26 });
    s.tag('q', 480, 110, 'Line = ready queue · items = burst time', 'plain');
    s.tag('f', 400, 320, 'FCFS: the big cart first → the small customers wait long (convoy)', 'bad');
    s.tag('j', 400, 320, 'SJF: next customer = fewest items, but never stop a bill midway', 'good');
    s.tag('r', 400, 320, 'SRTF: a 1-item customer arrives → pause the big cart, bill them first', 'note');
    s.tag('st', 400, 370, 'The big cart keeps getting pushed back → starvation', 'bad');
    s.tag('ex', 400, 370, '🏷️ Express counter: short jobs skip the long line', 'big');
  },
  steps: [
    { text: 'A supermarket with one billing counter. The counter is the CPU. The line is the ready queue. The number of items in each cart is the burst time.',
      run(s) { ['cpu', 'big', 's1', 's2', 'q'].forEach(n => s.show(n)); } },
    { text: 'First come, first served: the customer with 50 items reached first, so the person with 1 item waits behind them. That is the convoy effect.',
      run(s) { s.show('f'); s.hl('big'); } },
    { text: 'Shortest job first: when the counter is free, the cashier calls the customer with the fewest items. But a bill that has started is never stopped.',
      run(s) { s.hl('big', false); s.hide('f'); s.show('j'); s.hl('s2'); } },
    { text: 'Shortest remaining time first: a customer with 1 item walks in, and the cashier pauses the big cart to bill them first.',
      run(s) { s.hl('s2', false); s.hide('j'); s.show('r'); s.hl('cpu'); } },
    { text: 'If small customers keep coming, the big cart is pushed back again and again. It may wait for a very long time. That is <b>starvation</b>.',
      run(s) { s.hl('cpu', false); s.show('st'); s.hl('big'); } },
    { text: 'This is why many shops have an express counter for a few items. Short jobs stop waiting behind long ones, and long jobs still get served.',
      run(s) { s.hl('big', false); s.hide('st'); s.show('ex'); } },
  ]
},
];
