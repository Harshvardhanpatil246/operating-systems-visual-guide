/* Lesson 13: CPU Scheduling Basics: animated scenes
 * All numbers were checked with a small script (CT, TAT, WT, RT, averages, utilization). */

/* helper: time label under a Gantt chart */
function tick(s, id, x, y, t) { s.tag(id, x, y, String(t), 'plain'); }

const C1 = '#2563eb', C2 = '#7c3aed', C3 = '#059669', CIDLE = '#334155', CBAD = '#b91c1c', CIO = '#b45309';

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-scheduling',
  title: 'Why CPU scheduling? Keep the CPU busy',
  build(s) {
    s.area('rq', 200, 165, 320, 110, 'READY QUEUE (ready, waiting for the CPU)', '');
    s.packet('p1', 'P1', '#38bdf8');
    s.packet('p2', 'P2', '#a78bfa');
    s.packet('p3', 'P3', '#4ade80');
    s.packet('p4', 'P4', '#fbbf24');
    s.node('sched', 440, 165, '🧭', 'Short-term\nscheduler', { w: 84, h: 62, iconSize: 28 });
    s.node('cpu', 660, 165, '🧠', 'CPU (1 core)', { w: 84, h: 62, iconSize: 28 });
    s.node('io', 660, 295, '🗄️', 'Disk (I/O)', { w: 84, h: 62, iconSize: 28 });
    s.tag('one', 400, 50, 'One CPU core runs only ONE process at a time', 'note');
    s.tag('idle', 660, 75, '😴 CPU idle: wasted time!', 'bad');
    s.tag('busy', 660, 75, '✅ CPU busy again', 'good');
    s.tag('algo', 440, 75, 'Which one? → scheduling algorithm', 'note');
    s.tag('disp', 300, 300, 'The dispatcher hands the CPU to P2', 'note');
    s.tag('sum', 400, 395, 'Scheduling: pick the next ready process, keep the CPU busy', 'big');
  },
  steps: [
    { text: 'Four processes are in the <b>ready queue</b>. They are ready to run and only need the CPU. But one CPU core can run <b>only one process at a time</b>.',
      run(s) { s.show('rq'); s.show('cpu'); s.show('one');
        [['p1', 80], ['p2', 140], ['p3', 200], ['p4', 260]].forEach(([p, x]) => { s.at(p, [x, 180]); s.show(p); }); } },
    { text: '<b>P1</b> gets the CPU and starts running.',
      async run(s, a) { s.hide('one'); s.at('p1', [80, 180]); await s.move('p1', [[80, 180], [80, 240], [660, 240], [660, 165]], 1600, a); s.hl('cpu'); } },
    { text: 'Now P1 needs to read a file from the disk. That is slow input or output, so P1 must wait. If the OS did nothing, the CPU would sit <b>idle</b>. Wasted time!',
      async run(s, a) { s.show('io'); s.hl('cpu', false); s.at('p1', [660, 165]); await s.move('p1', [[660, 165], [660, 295]], 1200, a); s.show('idle'); } },
    { text: 'So the OS runs the <b>short-term scheduler</b>. It picks the next process from the ready queue. Which one it picks is decided by a <b>scheduling algorithm</b>.',
      run(s) { s.show('sched'); s.hl('sched'); s.show('algo'); } },
    { text: 'It picks <b>P2</b>. The <b>dispatcher</b> hands the CPU to P2, and the CPU is busy again.',
      async run(s, a) { s.hide('algo'); s.hl('sched', false); s.show('disp'); s.at('p2', [140, 180]);
        await s.move('p2', [[140, 180], [140, 110], [440, 110], [660, 165]], 1600, a); s.hide('idle'); s.show('busy'); s.hl('cpu'); } },
    { text: 'When P1\'s disk read finishes, P1 is ready again. It goes back to the <b>end of the ready queue</b> and waits for its next turn.',
      async run(s, a) { s.hide('disp'); s.at('p1', [660, 295]); await s.move('p1', [[660, 295], [560, 295], [560, 250], [320, 250], [320, 180]], 1600, a); } },
    { text: 'This is <b>CPU scheduling</b>: whenever the CPU becomes free, choose the next ready process, so the CPU never sits idle and processes do not wait too long.',
      run(s) { s.hide('busy'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'burst-cycle',
  title: 'The CPU burst and I/O burst cycle',
  build(s) {
    s.tag('ax', 400, 55, 'Time →', 'plain');
    s.tag('l1', 70, 140, 'P1', 'title');
    s.tag('l2', 70, 240, 'P2', 'title');
    const P1 = [['a1', 120, 240, 'CPU', C1], ['a2', 240, 400, 'I/O', CIO], ['a3', 400, 470, 'CPU', C1], ['a4', 470, 610, 'I/O', CIO], ['a5', 610, 700, 'CPU', C1]];
    P1.forEach(([id, x1, x2, l, c]) => s.bar(id, (x1 + x2) / 2, 140, x2 - x1 - 4, 38, l, c));
    s.bar('b1', 320, 240, 156, 38, 'CPU', C2);
    s.bar('b2', 540, 240, 136, 38, 'CPU', C2);
    s.tag('cpuB', 180, 95, 'CPU burst: calculating', 'note');
    s.tag('ioB', 320, 192, 'I/O burst: waiting for the disk', 'note');
    s.tag('fill', 430, 300, 'While P1 waits for I/O, the CPU runs P2', 'good');
    s.tag('cb', 400, 330, '🎬 CPU-bound: long CPU bursts (video export)', 'note');
    s.tag('ib', 400, 370, '📝 I/O-bound: short CPU bursts, lots of I/O (text editor)', 'note');
    s.tag('bt', 400, 350, 'In numericals: Burst Time = CPU time the process needs', 'big');
  },
  steps: [
    { text: 'A process does not use the CPU all the time. First it calculates for a while. This stretch of CPU work is called a <b>CPU burst</b>.',
      run(s) { s.show('ax'); s.show('l1'); s.show('a1'); s.show('cpuB'); } },
    { text: 'Then it has to wait for input or output, for example reading from the disk. This waiting stretch is called an <b>I/O burst</b>. The process does not need the CPU now.',
      run(s) { s.show('a2'); s.show('ioB'); } },
    { text: 'Then it calculates again, waits again, and so on. Almost every process <b>alternates</b> like this. This is the <b>CPU and I/O burst cycle</b>.',
      async run(s, a) { s.hide('cpuB'); s.hide('ioB'); for (const b of ['a3', 'a4', 'a5']) { s.show(b); await s.wait(400, a); } } },
    { text: 'Here is why scheduling helps. While P1 is waiting for I/O, the scheduler gives the CPU to <b>P2</b>. The CPU never stays idle.',
      async run(s, a) { s.show('l2'); s.hl('a2'); s.show('b1'); await s.wait(500, a); s.hl('a2', false); s.hl('a4'); s.show('b2'); s.show('fill'); } },
    { text: 'A <b>CPU-bound</b> process has long CPU bursts, like a video export. An <b>I/O-bound</b> process has short CPU bursts and lots of waiting, like a text editor.',
      run(s) { s.hl('a4', false); s.hide('fill'); s.show('cb'); s.show('ib'); } },
    { text: 'In scheduling numericals, <b>burst time</b> means the CPU time a process needs. Unless the question says otherwise, we assume no I/O in between.',
      run(s) { s.hide('cb'); s.hide('ib'); s.show('bt'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'preempt-vs-non',
  title: 'Preemptive vs non-preemptive scheduling',
  build(s) {
    const X = t => 120 + t * 70;
    s.tag('tA', 400, 30, 'NON-PREEMPTIVE: P1 keeps the CPU until it is done', 'title');
    s.tag('arr', X(1), 62, '⬇ P2 arrives at time 1', 'plain');
    s.bar('a1', (X(0) + X(6)) / 2, 95, X(6) - X(0) - 3, 40, 'P1 (needs 6)', C1);
    s.bar('a2', (X(6) + X(8)) / 2, 95, X(8) - X(6) - 3, 40, 'P2', C2);
    [[0, 'ta0'], [6, 'ta6'], [8, 'ta8']].forEach(([t, id]) => tick(s, id, X(t), 132, t));
    s.tag('badA', 400, 165, 'P2 waits from 1 to 6, even though it needs only 2 units', 'bad');
    s.tag('tB', 400, 210, 'PREEMPTIVE: the OS can take the CPU away', 'title');
    s.bar('b1', (X(0) + X(2)) / 2, 255, X(2) - X(0) - 3, 40, 'P1', C1);
    s.bar('b2', (X(2) + X(4)) / 2, 255, X(4) - X(2) - 3, 40, 'P2', C2);
    s.bar('b3', (X(4) + X(8)) / 2, 255, X(8) - X(4) - 3, 40, 'P1 (rest)', C1);
    [[0, 'tb0'], [2, 'tb2'], [4, 'tb4'], [8, 'tb8']].forEach(([t, id]) => tick(s, id, X(t), 292, t));
    s.tag('goodB', 400, 325, 'At 2 the OS stops P1 → back to the ready queue', 'good');
    s.tag('cs', 400, 325, 'Each switch = a context switch = extra overhead', 'note');
    s.tag('ex', 400, 375, 'Non-preemptive: FCFS, SJF   ·   Preemptive: Round Robin, SRTF', 'big');
    // the 4 decision moments
    s.tag('mT', 400, 40, 'When can the scheduler run? 4 moments', 'title');
    s.tag('m1', 400, 95, '1. Running → Waiting (process asks for I/O)');
    s.tag('m2', 400, 145, '2. Running → Ready (timer: time slice over)');
    s.tag('m3', 400, 195, '3. Waiting → Ready (its I/O finished)');
    s.tag('m4', 400, 245, '4. Process terminates (finished)');
    s.tag('np', 400, 310, 'Only at 1 and 4 → NON-PREEMPTIVE', 'note');
    s.tag('pp', 400, 360, 'Also at 2 and 3 → PREEMPTIVE', 'good');
  },
  steps: [
    { text: '<b>Non-preemptive</b> first. P1 starts at time 0 and needs 6 units of CPU. P2 arrives at time 1 and needs only 2.',
      run(s) { ['tA', 'arr', 'a1', 'ta0', 'ta6'].forEach(i => s.show(i)); } },
    { text: 'P2 must wait until P1 is completely done at time 6. In non-preemptive scheduling, a process <b>keeps the CPU</b> until it finishes or goes to wait for I/O.',
      run(s) { s.show('a2'); s.show('ta8'); s.show('badA'); } },
    { text: 'Now <b>preemptive</b>, with the same two processes. P1 starts at time 0.',
      run(s) { s.show('tB'); s.show('b1'); s.show('tb0'); s.show('tb2'); } },
    { text: 'At time 2 the OS <b>takes the CPU away</b> from P1, for example because its time slice is over or P2 is more important. P1 goes back to the ready queue, and P2 runs.',
      run(s) { s.show('b2'); s.show('tb4'); s.show('goodB'); } },
    { text: 'Later P1 continues from where it stopped and finishes at 8. Each switch is a <b>context switch</b>, which is extra overhead.',
      run(s) { s.show('b3'); s.show('tb8'); s.hide('goodB'); s.show('cs'); } },
    { text: 'Examples. Non-preemptive: first come first serve, and shortest job first. Preemptive: round robin, and shortest remaining time first. Priority scheduling has both versions.',
      run(s) { s.show('ex'); } },
    { text: 'When can the scheduler make a decision? At four moments: when a process goes to wait for I/O, when its time slice ends, when its I/O finishes, and when it terminates.',
      run(s) { ['tA', 'arr', 'a1', 'a2', 'ta0', 'ta6', 'ta8', 'badA', 'tB', 'b1', 'b2', 'b3', 'tb0', 'tb2', 'tb4', 'tb8', 'cs', 'ex'].forEach(i => s.hide(i));
        ['mT', 'm1', 'm2', 'm3', 'm4'].forEach(i => s.show(i)); } },
    { text: 'If scheduling happens <b>only at moments 1 and 4</b>, it is non-preemptive. If it can also happen at moments 2 and 3, it is <b>preemptive</b>.',
      run(s) { s.show('np'); s.show('pp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'criteria-goals',
  title: 'Scheduling criteria: what makes a scheduler good?',
  build(s) {
    s.tag('t', 400, 35, 'Is a scheduler good? We measure 5 things', 'title');
    const R = [
      ['c1', 90, '⚙️ CPU utilization: % of time the CPU is busy', 'g1', '⬆ MAXIMIZE', 'good'],
      ['c2', 150, '📦 Throughput: processes finished per unit time', 'g2', '⬆ MAXIMIZE', 'good'],
      ['c3', 210, '⏱️ Turnaround time: arrival → completion', 'g3', '⬇ MINIMIZE', 'note'],
      ['c4', 270, '🪑 Waiting time: time spent in the ready queue', 'g4', '⬇ MINIMIZE', 'note'],
      ['c5', 330, '⚡ Response time: arrival → first time on the CPU', 'g5', '⬇ MINIMIZE', 'note'],
    ];
    R.forEach(([id, y, t, gid, g, cls]) => { s.tag(id, 310, y, t); s.tag(gid, 665, y, g, cls); });
    s.tag('sum', 400, 390, 'Work done ⬆ maximize   ·   Time taken ⬇ minimize', 'big');
  },
  steps: [
    { text: 'How do we know if a scheduling algorithm is good? We measure <b>five things</b>, called the scheduling criteria.',
      run(s) { s.show('t'); } },
    { text: '<b>CPU utilization</b>: the percentage of time the CPU is busy doing work. We want it as <b>high</b> as possible.',
      run(s) { s.show('c1'); s.show('g1'); } },
    { text: '<b>Throughput</b>: the number of processes completed per unit of time. More is better, so <b>maximize</b> it.',
      run(s) { s.show('c2'); s.show('g2'); } },
    { text: '<b>Turnaround time</b>: the total time from when a process arrives until it completes. We want it <b>low</b>.',
      run(s) { s.show('c3'); s.show('g3'); } },
    { text: '<b>Waiting time</b>: the total time a process spends waiting in the ready queue. <b>Minimize</b> it.',
      run(s) { s.show('c4'); s.show('g4'); } },
    { text: '<b>Response time</b>: the time from arrival until the process gets the CPU for the first time. Very important for interactive apps. <b>Minimize</b> it.',
      run(s) { s.show('c5'); s.show('g5'); } },
    { text: 'Easy trick: the two <b>work done</b> measures, utilization and throughput, are <b>maximized</b>. The three <b>time</b> measures, turnaround, waiting and response, are <b>minimized</b>.',
      run(s) { s.show('sum'); ['g1', 'g2'].forEach(i => s.hl(i)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'time-terms',
  title: 'The time terms on one timeline: AT, BT, CT, TAT, WT, RT',
  build(s) {
    const X = t => 100 + t * 80;
    s.tag('t', 400, 35, 'Process P2: arrives at time 1, needs 3 units of CPU', 'title');
    s.bar('axis', 420, 232, 650, 4, '', '#64748b');
    for (let t = 0; t <= 8; t++) tick(s, 'k' + t, X(t), 255, t);
    s.tag('atM', X(1), 160, '⬇ Arrival Time (AT) = 1', 'note');
    s.tag('fcM', X(4), 160, '⬇ first gets the CPU = 4', 'note');
    s.tag('ctM', X(7), 160, '⬇ Completion Time (CT) = 7', 'note');
    s.bar('wait', (X(1) + X(4)) / 2, 200, X(4) - X(1) - 3, 36, 'waiting in the ready queue', '#475569');
    s.bar('run', (X(4) + X(7)) / 2, 200, X(7) - X(4) - 3, 36, 'running on the CPU', C1);
    s.tag('btT', (X(4) + X(7)) / 2, 290, 'Burst Time (BT) = 3', 'good');
    s.tag('wtT', (X(1) + X(4)) / 2, 290, 'WT = TAT − BT = 6 − 3 = 3', 'bad');
    s.bar('tatL', (X(1) + X(7)) / 2, 322, X(7) - X(1), 6, '', '#22d3ee');
    s.tag('tatT', (X(1) + X(7)) / 2, 352, 'TAT = CT − AT = 7 − 1 = 6', 'big');
    s.tag('rtT', 400, 395, 'RT = first CPU − AT = 4 − 1 = 3  (= WT here: never stopped)', 'note');
  },
  steps: [
    { text: 'Let\'s learn the six time terms on one timeline. Our process is P2. It arrives at time 1 and needs 3 units of CPU.',
      run(s) { s.show('t'); s.show('axis'); for (let t = 0; t <= 8; t++) s.show('k' + t); } },
    { text: '<b>Arrival time</b>: the moment the process enters the ready queue. Here, time 1.',
      run(s) { s.show('atM'); } },
    { text: 'The CPU is busy with another process, so P2 <b>waits</b> in the ready queue from time 1 to time 4.',
      run(s) { s.show('wait'); } },
    { text: 'At time 4 it gets the CPU for the first time and runs for 3 units. Those 3 units are its <b>burst time</b>: the CPU time it needs.',
      run(s) { s.show('fcM'); s.show('run'); s.show('btT'); } },
    { text: 'It finishes at time 7. That moment is its <b>completion time</b>.',
      run(s) { s.show('ctM'); } },
    { text: '<b>Turnaround time</b> is the whole stay, from arrival to completion. Turnaround time equals completion time minus arrival time: 7 minus 1, which is 6.',
      run(s) { s.show('tatL'); s.show('tatT'); s.hl('tatT'); } },
    { text: '<b>Waiting time</b> equals turnaround time minus burst time: 6 minus 3, which is 3. Check: the grey waiting bar is 3 units long.',
      run(s) { s.show('wtT'); s.hl('wait'); } },
    { text: '<b>Response time</b> equals the time it first gets the CPU minus arrival time: 4 minus 1, which is 3. Here it equals the waiting time, because P2 was never stopped in the middle.',
      run(s) { s.hl('wait', false); s.show('rtT'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'gantt-example',
  title: 'Worked example: draw the Gantt chart, then compute CT, TAT, WT, RT',
  build(s) {
    const X = t => 150 + t * 65;
    s.tag('t', 400, 28, 'P1 (arrives 0, needs 4) · P2 (arrives 1, needs 3) · P3 (arrives 2, needs 1)', 'title');
    s.tag('gt', 75, 95, 'Gantt chart', 'note');
    s.bar('g1', (X(0) + X(4)) / 2, 95, X(4) - X(0) - 3, 42, 'P1', C1);
    s.bar('g2', (X(4) + X(7)) / 2, 95, X(7) - X(4) - 3, 42, 'P2', C2);
    s.bar('g3', (X(7) + X(8)) / 2, 95, X(8) - X(7) - 3, 42, 'P3', C3);
    [[0, 'k0'], [4, 'k4'], [7, 'k7'], [8, 'k8']].forEach(([t, id]) => tick(s, id, X(t), 132, t));
    const COLS = [110, 230, 390, 560, 700];
    ['Process', 'CT', 'TAT = CT − AT', 'WT = TAT − BT', 'RT'].forEach((h, i) => s.tag('h' + i, COLS[i], 180, h, 'title'));
    const ROWS = [['P1', '4', '4 − 0 = 4', '4 − 4 = 0', '0 − 0 = 0'], ['P2', '7', '7 − 1 = 6', '6 − 3 = 3', '4 − 1 = 3'], ['P3', '8', '8 − 2 = 6', '6 − 1 = 5', '7 − 2 = 5']];
    ROWS.forEach((r, j) => r.forEach((v, i) => s.tag(`c${j}${i}`, COLS[i], 220 + j * 38, v, i === 0 ? 'note' : '')));
    s.tag('avg', 400, 345, 'Average TAT = 16 ÷ 3 = 5.33   ·   Average WT = 8 ÷ 3 = 2.67', 'big');
    s.tag('tp', 400, 392, 'Throughput = 3 processes ÷ 8 units = 0.375 per unit · CPU utilization = 100%', 'good');
  },
  steps: [
    { text: 'A full worked example. Three processes get the CPU in the order P1, P2, P3, and each runs to the end without being stopped. A <b>Gantt chart</b> is a time bar showing which process runs when.',
      run(s) { s.show('t'); s.show('gt'); } },
    { text: 'At time 0 only P1 has arrived. It runs for 4 units, from 0 to 4.',
      run(s) { s.show('g1'); s.show('k0'); s.show('k4'); } },
    { text: 'At time 4, P2 is already waiting, since it arrived at time 1. It runs for 3 units, from 4 to 7.',
      run(s) { s.show('g2'); s.show('k7'); } },
    { text: 'Then P3 runs from 7 to 8. The Gantt chart is complete.',
      run(s) { s.show('g3'); s.show('k8'); } },
    { text: '<b>Completion time</b> is where each process\'s last box ends: P1 at 4, P2 at 7, P3 at 8.',
      run(s) { for (let i = 0; i < 5; i++) s.show('h' + i); for (let j = 0; j < 3; j++) { s.show(`c${j}0`); s.show(`c${j}1`); } s.hl('h1'); } },
    { text: '<b>Turnaround time</b> equals completion minus arrival. P1: 4 minus 0 is 4. P2: 7 minus 1 is 6. P3: 8 minus 2 is 6.',
      run(s) { s.hl('h1', false); s.hl('h2'); for (let j = 0; j < 3; j++) s.show(`c${j}2`); } },
    { text: '<b>Waiting time</b> equals turnaround minus burst. P1: 4 minus 4 is 0. P2: 6 minus 3 is 3. P3: 6 minus 1 is 5.',
      run(s) { s.hl('h2', false); s.hl('h3'); for (let j = 0; j < 3; j++) s.show(`c${j}3`); } },
    { text: '<b>Response time</b> equals first time on the CPU minus arrival: 0, 3 and 5. It equals the waiting time, because nobody was stopped in the middle.',
      run(s) { s.hl('h3', false); s.hl('h4'); for (let j = 0; j < 3; j++) s.show(`c${j}4`); } },
    { text: 'Averages: total turnaround 16, divided by 3, is about 5.33. Total waiting 8, divided by 3, is about 2.67. Throughput is 3 processes in 8 units.',
      run(s) { s.hl('h4', false); s.show('avg'); s.show('tp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'idle-cpu',
  title: 'Idle CPU: when no process has arrived yet',
  build(s) {
    const X = t => 120 + t * 80;
    s.tag('t', 400, 40, 'P1 (arrives 0, needs 2) · P2 (arrives 4, needs 3)', 'title');
    s.bar('g1', (X(0) + X(2)) / 2, 140, X(2) - X(0) - 3, 44, 'P1', C1);
    s.bar('wrong', (X(2) + X(5)) / 2, 140, X(5) - X(2) - 3, 44, 'P2 ?', CBAD);
    s.bar('idle', (X(2) + X(4)) / 2, 140, X(4) - X(2) - 3, 44, 'idle', CIDLE);
    s.bar('g2', (X(4) + X(7)) / 2, 140, X(7) - X(4) - 3, 44, 'P2', C2);
    [[0, 'k0'], [2, 'k2'], [4, 'k4'], [7, 'k7']].forEach(([t, id]) => tick(s, id, X(t), 180, t));
    s.tag('k5', X(5), 180, '5 ?', 'plain');
    s.tag('wr', 400, 230, '❌ Wrong! At time 2, P2 has not arrived yet (it arrives at 4)', 'bad');
    s.tag('rule', 400, 230, '✅ Start time = the later of (previous completion, arrival)', 'good');
    s.tag('n1', 400, 285, 'P1: completion 2, turnaround 2, waiting 0');
    s.tag('n2', 400, 325, 'P2: completion 7, turnaround 7 − 4 = 3, waiting 0');
    s.tag('util', 400, 380, 'CPU utilization = busy 5 ÷ total 7 ≈ 71.4%', 'big');
  },
  steps: [
    { text: 'Sometimes the CPU has <b>nothing to run</b>. Here P1 arrives at 0 and needs 2 units. P2 arrives later, at time 4.',
      run(s) { s.show('t'); } },
    { text: 'P1 runs from 0 to 2.',
      run(s) { s.show('g1'); s.show('k0'); s.show('k2'); } },
    { text: 'A common mistake: starting P2 at time 2. That is wrong, because P2 has <b>not arrived yet</b> at time 2.',
      run(s) { s.show('wrong'); s.show('k5'); s.show('wr'); } },
    { text: 'From 2 to 4 the CPU is <b>idle</b>. We draw an idle box. P2 starts at its arrival time, 4, and runs until 7. Rule: a process starts at the later of the previous completion time and its own arrival time.',
      run(s) { s.hide('wrong'); s.hide('k5'); s.hide('wr'); s.show('idle'); s.show('g2'); s.show('k4'); s.show('k7'); s.show('rule'); } },
    { text: 'So P1 has completion 2, turnaround 2, waiting 0. P2 has completion 7, turnaround 7 minus 4, which is 3, and waiting 0.',
      run(s) { s.show('n1'); s.show('n2'); } },
    { text: 'The CPU was busy for 5 of the 7 units, so <b>CPU utilization</b> is 5 divided by 7, about 71 percent. Idle time lowers utilization.',
      run(s) { s.show('util'); s.hl('idle'); } },
  ]
},
];
