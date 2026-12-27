/* Lesson 15: Priority Scheduling, Starvation, Aging: animated scenes
 * Convention used everywhere: LOWER number = HIGHER priority; equal priority -> FCFS.
 * All Gantt numbers were checked with a small simulator (non-preemptive and preemptive).
 */
const PCOL = { P1: '#38bdf8', P2: '#a78bfa', P3: '#22c55e', P4: '#f472b6', H: '#f59e0b', L: '#22c55e', idle: '#475569' };

/* Gantt helpers: x0 = x of time 0, u = pixels per time unit */
function gBar(s, id, name, t0, t1, y, x0, u, label) {
  s.bar(id, x0 + (t0 + t1) / 2 * u, y, (t1 - t0) * u - 3, 42, label || name, PCOL[name] || '#334155');
}
function gTick(s, id, t, y, x0, u) { s.tag(id, x0 + t * u, y, String(t), 'plain'); }

/* Shared table of the 4 example processes (left, top) */
function procTable(s) {
  s.tag('r1', 165, 30, 'P1 · arrives 0 · burst 5 · priority 3', 'plain');
  s.tag('r2', 165, 58, 'P2 · arrives 1 · burst 3 · priority 1', 'plain');
  s.tag('r3', 165, 86, 'P3 · arrives 2 · burst 1 · priority 4', 'plain');
  s.tag('r4', 165, 114, 'P4 · arrives 3 · burst 2 · priority 2', 'plain');
}
const TABLE = ['r1', 'r2', 'r3', 'r4'];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-priority',
  title: 'What is priority scheduling? The most important goes first',
  build(s) {
    s.tag('t1', 400, 28, '🏥 Emergency room: the most serious patient goes first', 'title');
    s.node('ank', 180, 110, '🦶', 'Sprained ankle', { w: 84, h: 60, iconSize: 28 });
    s.node('fev', 400, 110, '🤒', 'Fever', { w: 84, h: 60, iconSize: 28 });
    s.node('hrt', 620, 110, '🚑', 'Heart attack', { w: 84, h: 60, iconSize: 28 });
    s.tag('a1', 180, 190, 'came 1st', 'plain');
    s.tag('a2', 400, 190, 'came 2nd', 'plain');
    s.tag('a3', 620, 190, 'came 3rd', 'plain');
    s.tag('doc', 620, 235, '👩‍⚕️ Treated FIRST', 'good');

    s.tag('t2', 400, 28, '🖥️ The OS does the same with processes', 'title');
    s.node('bk', 180, 110, '💾', 'Backup job', { w: 84, h: 60, iconSize: 28 });
    s.node('mu', 400, 110, '🎵', 'Music app', { w: 84, h: 60, iconSize: 28 });
    s.node('kb', 620, 110, '⌨️', 'Keyboard input', { w: 84, h: 60, iconSize: 28 });
    s.tag('p5', 180, 190, 'priority 5', 'note');
    s.tag('p3', 400, 190, 'priority 3', 'note');
    s.tag('p1', 620, 190, 'priority 1', 'note');
    s.tag('cpu', 620, 235, '🧠 Gets the CPU first', 'good');

    s.tag('conv', 400, 285, 'In this lesson: LOWER number = HIGHER priority', 'big');
    s.tag('warn', 400, 335, '⚠️ Some books and systems use the opposite (Windows: 31 is highest). Read the question!', 'bad');
    s.tag('tie', 400, 335, 'Same priority? The one that arrived first goes first (FCFS)', 'note');
    s.tag('rule', 400, 385, 'CPU → the highest-priority READY process', 'good');
  },
  steps: [
    { text: 'Think of a hospital emergency room. Patients are <b>not</b> treated just in the order they came. A sprained ankle came first, then a fever, then a heart attack.',
      run(s) { ['t1', 'ank', 'fev', 'hrt', 'a1', 'a2', 'a3'].forEach(n => s.show(n)); } },
    { text: 'The doctor treats the <b>heart attack first</b>, because it is the most serious. Each patient has a <b>priority</b>.',
      run(s) { s.hl('hrt'); s.show('doc'); } },
    { text: 'The operating system does the same with processes. <b>Priority scheduling</b> gives every process a <b>priority number</b>, and the CPU goes to the most important one.',
      run(s) { ['t1', 'ank', 'fev', 'hrt', 'a1', 'a2', 'a3', 'doc'].forEach(n => s.hide(n)); s.hl('hrt', false);
        ['t2', 'bk', 'mu', 'kb', 'p5', 'p3', 'p1'].forEach(n => s.show(n)); } },
    { text: 'In this lesson, a <b>lower number means higher priority</b>. So keyboard input, with priority 1, beats the music app with 3 and the backup with 5. It gets the CPU first.',
      run(s) { s.show('conv'); s.hl('kb'); s.show('cpu'); } },
    { text: 'Careful! Some books and some systems use the <b>opposite</b>. For example, in Windows, 31 is the highest priority. So in an exam, <b>always read which convention the question uses</b>.',
      run(s) { s.show('warn'); } },
    { text: 'What if two processes have the <b>same priority</b>? Then the one that <b>arrived first</b> goes first, just like first come, first served.',
      run(s) { s.hide('warn'); s.show('tie'); } },
    { text: 'So the rule is simple: the CPU always goes to the <b>highest-priority process that is ready</b>. A process that has not arrived yet cannot be picked.',
      run(s) { s.show('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'np-gantt',
  title: 'Non-preemptive priority: solved example with a Gantt chart',
  build(s) {
    const x0 = 100, u = 55, y = 215, ty = 252;
    procTable(s);
    s.tag('title', 575, 30, 'Non-preemptive: runs until it finishes', 'title');
    s.tag('dec', 575, 75, 'Time 0: only P1 has arrived → P1 runs', 'note');
    s.tag('rdy', 575, 120, 'Waiting: P2 (pri 1), P3 (pri 4), P4 (pri 2)', 'plain');
    s.tag('cpuL', 48, y, 'CPU', 'plain');
    gBar(s, 'b1', 'P1', 0, 5, y, x0, u); gBar(s, 'b2', 'P2', 5, 8, y, x0, u);
    gBar(s, 'b4', 'P4', 8, 10, y, x0, u); gBar(s, 'b3', 'P3', 10, 11, y, x0, u);
    [0, 5, 8, 10, 11].forEach(t => gTick(s, 'k' + t, t, ty, x0, u));
    s.tag('wait2', 225, 168, '⏳ P2 has higher priority but must wait', 'bad');
    s.tag('res1', 400, 300, 'Completion: P1 5 · P2 8 · P3 11 · P4 10   |   Turnaround: 5, 7, 9, 7', 'plain');
    s.tag('res2', 400, 340, 'Waiting = turnaround − burst → 0, 4, 8, 5', 'note');
    s.tag('res3', 400, 385, 'Average waiting time = 17 ÷ 4 = 4.25', 'big');
  },
  steps: [
    { text: 'Four processes, each with an arrival time, a burst time and a priority. Lower number means higher priority. <b>Non-preemptive</b> means: once a process gets the CPU, it keeps it until it finishes.',
      run(s) { TABLE.forEach(n => s.show(n)); s.show('title'); } },
    { text: 'At time 0, only P1 has arrived. So P1 gets the CPU, and it runs its <b>full burst of 5</b>, from 0 to 5.',
      run(s) { s.show('dec'); s.show('cpuL'); s.show('b1'); s.show('k0'); s.show('k5'); s.hl('b1'); } },
    { text: 'While P1 runs, P2 arrives at time 1 with priority 1, which is higher than P1. But this is non-preemptive, so P2 <b>must wait</b>. P3 and P4 also arrive and wait.',
      run(s) { s.setText('dec', 'P1 keeps the CPU until time 5'); s.show('rdy'); s.show('wait2'); } },
    { text: 'At time 5, P1 finishes. The scheduler looks at the waiting processes and picks the highest priority: <b>P2</b>, with priority 1. P2 runs from 5 to 8.',
      run(s) { s.hl('b1', false); s.hide('wait2'); s.setText('dec', 'Time 5: P2 has the best priority (1) → P2 runs');
        s.setText('rdy', 'Waiting: P3 (pri 4), P4 (pri 2)'); s.show('b2'); s.show('k8'); s.hl('b2'); } },
    { text: 'At time 8, P4 with priority 2 beats P3 with priority 4. So <b>P4</b> runs from 8 to 10.',
      run(s) { s.hl('b2', false); s.setText('dec', 'Time 8: P4 (pri 2) beats P3 (pri 4)');
        s.setText('rdy', 'Waiting: P3 (pri 4)'); s.show('b4'); s.show('k10'); s.hl('b4'); } },
    { text: 'Finally, <b>P3</b> runs from 10 to 11. The Gantt chart is complete: P1, P2, P4, P3.',
      run(s) { s.hl('b4', false); s.setText('dec', 'Time 10: only P3 is left'); s.hide('rdy'); s.show('b3'); s.show('k11'); s.hl('b3'); } },
    { text: 'Completion times: P1 at 5, P2 at 8, P3 at 11, P4 at 10. Turnaround time is completion minus arrival: 5, 7, 9 and 7. The average turnaround is 7.',
      run(s) { s.hl('b3', false); s.hide('dec'); s.show('res1'); } },
    { text: 'Waiting time is turnaround minus burst: 0, 4, 8 and 5. So the <b>average waiting time is 17 divided by 4, which is 4.25</b>.',
      run(s) { s.show('res2'); s.show('res3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'p-gantt',
  title: 'Preemptive priority: the same example, with preemption',
  build(s) {
    const x0 = 100, u = 55, y = 215, ty = 252;
    procTable(s);
    s.tag('title', 575, 30, 'Preemptive: a higher priority can interrupt', 'title');
    s.tag('dec', 575, 75, 'Time 0: only P1 → P1 starts', 'note');
    s.tag('rdy', 575, 120, '', 'plain');
    s.tag('cpuL', 48, y, 'CPU', 'plain');
    gBar(s, 'b1a', 'P1', 0, 1, y, x0, u); gBar(s, 'b2', 'P2', 1, 4, y, x0, u);
    gBar(s, 'b4', 'P4', 4, 6, y, x0, u); gBar(s, 'b1b', 'P1', 6, 10, y, x0, u, 'P1 (rest)');
    gBar(s, 'b3', 'P3', 10, 11, y, x0, u);
    [0, 1, 4, 6, 10, 11].forEach(t => gTick(s, 'k' + t, t, ty, x0, u));
    s.tag('pre', 205, 168, '⚡ P2 preempts P1 (P1 has 4 left)', 'bad');
    s.tag('twice', 430, 168, 'P1 appears twice = preemption', 'note');
    s.tag('mark', 155, 277, '⚡ preemption at 1', 'plain');
    s.tag('res1', 400, 310, 'Completion: P1 10 · P2 4 · P3 11 · P4 6', 'plain');
    s.tag('res2', 400, 348, 'Waiting: 5, 0, 8, 1 → average 14 ÷ 4 = 3.5', 'big');
    s.tag('res3', 400, 390, 'Response = first CPU time − arrival: 0, 0, 8, 1 → average 2.25', 'note');
  },
  steps: [
    { text: 'Same four processes. But now the scheduling is <b>preemptive</b>: if a process with <b>higher</b> priority arrives, it takes the CPU away from the running process.',
      run(s) { TABLE.forEach(n => s.show(n)); s.show('title'); } },
    { text: 'At time 0, only P1 has arrived, so P1 starts running.',
      run(s) { s.show('dec'); s.show('cpuL'); s.show('b1a'); s.show('k0'); s.show('k1'); s.hl('b1a'); } },
    { text: 'At time 1, P2 arrives with priority 1. That is higher than P1\'s priority 3, so <b>P2 preempts P1</b>. P1 goes back to the ready queue with 4 units still left.',
      run(s) { s.hl('b1a', false); s.setText('dec', 'Time 1: P2 (pri 1) beats P1 (pri 3)'); s.setText('rdy', 'Ready: P1 (pri 3, 4 left)'); s.show('rdy'); s.show('pre'); } },
    { text: 'P3 arrives at 2 with priority 4, and P4 at 3 with priority 2. Neither beats P2\'s priority 1, so P2 keeps running and finishes at 4.',
      run(s) { s.hide('pre'); s.show('mark'); s.setText('dec', 'Time 2 and 3: nobody beats P2'); s.setText('rdy', 'Ready: P1 (pri 3), P3 (pri 4), P4 (pri 2)');
        s.show('b2'); s.show('k4'); s.hl('b2'); } },
    { text: 'At time 4, the ready processes are P1 with 3, P3 with 4 and P4 with 2. <b>P4</b> has the highest priority, so it runs from 4 to 6.',
      run(s) { s.hl('b2', false); s.setText('dec', 'Time 4: P4 (pri 2) is the best'); s.setText('rdy', 'Ready: P1 (pri 3), P3 (pri 4)');
        s.show('b4'); s.show('k6'); s.hl('b4'); } },
    { text: 'At time 6, P1 has a higher priority than P3. So <b>P1 comes back</b> and runs its remaining 4 units, from 6 to 10.',
      run(s) { s.hl('b4', false); s.setText('dec', 'Time 6: P1 (pri 3) beats P3 (pri 4)'); s.setText('rdy', 'Ready: P3 (pri 4)');
        s.show('b1b'); s.show('k10'); s.hl('b1b'); s.show('twice'); } },
    { text: 'P3 runs last, from 10 to 11. Notice that P1 appears <b>twice</b> on the chart. That is what preemption looks like.',
      run(s) { s.hl('b1b', false); s.setText('dec', 'Time 10: only P3 is left'); s.hide('rdy'); s.show('b3'); s.show('k11'); s.hl('b3'); } },
    { text: 'Completion times: P1 at 10, P2 at 4, P3 at 11, P4 at 6. Waiting times are 5, 0, 8 and 1. The <b>average waiting time is 14 divided by 4, which is 3.5</b>.',
      run(s) { s.hl('b3', false); s.hide('twice'); s.hide('dec'); s.show('res1'); s.show('res2'); } },
    { text: 'Response time is the first time on the CPU minus arrival: 0, 0, 8 and 1. The average is 2.25. For this example, preemptive gave a lower average waiting time than non-preemptive, which gave 4.25.',
      run(s) { s.show('res3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'starvation',
  title: 'Starvation: the low-priority process never gets a turn',
  build(s) {
    s.tag('title', 400, 28, 'Starvation = waiting forever (indefinite blocking)', 'title');
    s.node('low', 120, 125, '🐢', 'Low process · priority 5', { w: 84, h: 60, iconSize: 28 });
    s.node('cpu', 430, 125, '🧠', 'CPU', { w: 84, h: 60, iconSize: 28 });
    s.tag('wt', 120, 210, 'waiting: 0', 'note');
    s.packet('job', 'new job · priority 1', '#f59e0b');
    s.tag('cpuL', 50, 265, 'CPU', 'plain');
    for (let i = 0; i < 6; i++) gBar(s, 'h' + i, 'H', i * 2, i * 2 + 2, 265, 100, 50, 'pri 1');
    s.tag('more', 735, 265, '… more', 'plain');
    s.tag('forever', 400, 325, '❌ The low process may wait FOREVER: this is STARVATION', 'bad');
    s.tag('who', 400, 380, 'Can happen in priority scheduling and in SJF / SRTF', 'note');
    s.tag('er', 400, 380, '🏥 Like a small injury waiting while ambulances keep arriving', 'note');
  },
  steps: [
    { text: 'A low-priority process, with priority 5, is waiting for the CPU. It is ready. It only needs a turn.',
      run(s) { ['title', 'low', 'cpu', 'wt'].forEach(n => s.show(n)); s.hl('low'); } },
    { text: 'A new process with <b>priority 1</b> arrives. It has a higher priority, so it gets the CPU first.',
      async run(s, a) { s.hl('low', false); s.at('job', [720, 125]); s.show('job'); await s.move('job', [[720, 125], 'cpu'], 1100, a);
        s.hide('job'); s.show('cpuL'); s.show('h0'); s.hl('cpu'); } },
    { text: 'Before the low process gets a chance, another priority 1 process arrives. Again, it goes first.',
      async run(s, a) { s.at('job', [720, 125]); s.show('job'); await s.move('job', [[720, 125], 'cpu'], 900, a);
        s.hide('job'); s.show('h1'); s.setText('wt', 'waiting: 4'); } },
    { text: 'And another, and another. As long as higher-priority work keeps coming, the low-priority process is <b>always skipped</b>.',
      async run(s, a) { for (let i = 2; i < 6; i++) { s.show('h' + i); s.setText('wt', 'waiting: ' + (i * 2 + 2)); await s.wait(350, a); }
        s.show('more'); s.setText('wt', 'waiting: 12 … still waiting'); } },
    { text: 'It may wait <b>forever</b>. This problem is called <b>starvation</b>, also known as <b>indefinite blocking</b>. Notice the other processes do run. Only this one is stuck.',
      run(s) { s.hl('cpu', false); s.show('forever'); s.hl('low'); } },
    { text: 'Starvation can happen in priority scheduling, and also in shortest job first and shortest remaining time first, where long jobs keep getting skipped. First come, first served and round robin do not starve anyone.',
      run(s) { s.show('who'); } },
    { text: 'Real-world example: in a hospital, a patient with a small injury keeps waiting if serious cases never stop arriving. So how do we fix this? With <b>aging</b>, in the next scene.',
      run(s) { s.hide('who'); s.show('er'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'aging',
  title: 'Aging: raise the priority the longer a process waits',
  build(s) {
    s.tag('title', 400, 26, 'Aging = waiting longer → higher priority', 'title');
    s.tag('rule', 400, 66, 'Example rule (illustration): every 2 units of waiting → priority number − 1', 'note');
    s.node('low', 120, 150, '🐢', 'Low process L', { w: 84, h: 60, iconSize: 28 });
    s.tag('pr', 120, 232, 'priority 5', 'note');
    s.node('cpu', 430, 150, '🧠', 'CPU', { w: 84, h: 60, iconSize: 28 });
    s.tag('nj', 628, 150, 'A new priority 1 job arrives every 2 units', 'plain');
    s.tag('cpuL', 50, 290, 'CPU', 'plain');
    for (let i = 0; i < 4; i++) gBar(s, 'h' + i, 'H', i * 2, i * 2 + 2, 290, 100, 50, 'pri 1');
    gBar(s, 'lb', 'L', 8, 11, 290, 100, 50, 'L runs!');
    [0, 2, 4, 6, 8, 11].forEach(t => gTick(s, 'k' + t, t, 326, 100, 50));
    s.tag('win', 400, 375, '✅ Time 8: L reaches priority 1, ties, and arrived first (FCFS) → L runs', 'good');
    s.tag('sum', 400, 375, 'Aging guarantees every process runs eventually → no starvation', 'big');
  },
  steps: [
    { text: 'The fix for starvation is <b>aging</b>. The idea is simple: the <b>longer a process waits, the higher its priority becomes</b>.',
      run(s) { ['title', 'low', 'pr', 'cpu'].forEach(n => s.show(n)); s.hl('low'); } },
    { text: 'Here is an example rule, just for illustration: for every 2 units of waiting, the priority number goes <b>down by 1</b>. Remember, a lower number means higher priority.',
      run(s) { s.hl('low', false); s.show('rule'); s.show('nj'); } },
    { text: 'At time 0, a priority 1 job runs from 0 to 2. Our low process L has priority 5, so it waits.',
      run(s) { s.show('cpuL'); s.show('h0'); s.show('k0'); s.show('k2'); s.hl('cpu'); } },
    { text: 'At time 2, L has waited 2 units, so its priority improves to <b>4</b>. Another priority 1 job runs, from 2 to 4.',
      run(s) { s.setText('pr', 'priority 4 ⬆'); s.show('h1'); s.show('k4'); } },
    { text: 'At time 4, L becomes priority 3. At time 6, priority 2. New jobs still win, but the gap is closing.',
      async run(s, a) { s.setText('pr', 'priority 3 ⬆'); s.show('h2'); s.show('k6'); await s.wait(700, a);
        s.setText('pr', 'priority 2 ⬆'); s.show('h3'); s.show('k8'); } },
    { text: 'At time 8, L reaches <b>priority 1</b>, equal to the newest job. A tie goes to the process that arrived first, and L has waited the longest. So L <b>finally gets the CPU</b>, from 8 to 11.',
      run(s) { s.setText('pr', 'priority 1 ⬆⬆'); s.hl('cpu', false); s.show('lb'); s.show('k11'); s.hl('lb'); s.hl('low'); s.show('win'); } },
    { text: 'Without aging, L could wait forever. With aging, every waiting process eventually reaches the top. That is how <b>aging solves starvation</b>.',
      run(s) { s.hl('lb', false); s.hide('win'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'inversion',
  title: 'Priority inversion and priority inheritance',
  build(s) {
    s.tag('title', 400, 26, 'Priority inversion: high waits for low, while medium runs', 'title');
    s.node('L', 140, 100, '🟢', 'Low priority', { w: 80, h: 54, iconSize: 26 });
    s.node('M', 400, 100, '🟡', 'Medium priority', { w: 80, h: 54, iconSize: 26 });
    s.node('H', 660, 100, '🔴', 'High priority', { w: 80, h: 54, iconSize: 26 });
    s.tag('sL', 140, 185, '', '');
    s.tag('sM', 400, 185, '', '');
    s.tag('sH', 660, 185, '', '');
    s.tag('res', 400, 250, '🔒 Shared resource lock: free', 'note');
    s.tag('inv', 400, 315, '❌ High is stuck behind lower-priority work = PRIORITY INVERSION', 'bad');
    s.tag('fix', 400, 315, '✅ Fix: priority inheritance (low borrows high\'s priority)', 'good');
    s.tag('mars', 400, 375, '🚀 Real case: Mars Pathfinder (1997), fixed by turning on priority inheritance', 'note');
  },
  steps: [
    { text: 'Three tasks: low, medium and high priority. Low and high share a resource protected by a <b>lock</b>. Only one task can hold the lock at a time.',
      run(s) { ['title', 'L', 'M', 'H', 'res'].forEach(n => s.show(n)); } },
    { text: 'The <b>low</b>-priority task takes the lock first and starts using the resource.',
      run(s) { s.setText('res', '🔒 Lock held by: LOW'); s.setText('sL', '▶ Running, holds the lock'); s.show('sL'); s.hl('L'); } },
    { text: 'Now the <b>high</b>-priority task needs the same resource. The lock is taken, so high must <b>wait</b> until low releases it.',
      run(s) { s.setText('sH', '⛔ Blocked, needs the lock'); s.show('sH'); s.hl('H'); } },
    { text: 'Then a <b>medium</b>-priority task becomes ready. It does not need the lock, and its priority is higher than low\'s, so it <b>preempts low</b>.',
      run(s) { s.hl('L', false); s.hl('H', false); s.setText('sL', '⏸ Preempted, still holds lock'); s.setText('sM', '▶ Running (no lock needed)'); s.show('sM'); s.hl('M'); } },
    { text: 'Low cannot run, so it cannot release the lock, so high keeps waiting. The high-priority task is effectively waiting for the medium one. This is <b>priority inversion</b>.',
      run(s) { s.show('inv'); } },
    { text: 'The usual fix is <b>priority inheritance</b>. While low holds a lock that high needs, low <b>temporarily gets high\'s priority</b>. Now medium cannot preempt it.',
      run(s) { s.hide('inv'); s.show('fix'); s.hl('M', false); s.setText('sM', '⏸ Must wait now'); s.setText('sL', '▶ Runs with HIGH priority'); s.hl('L'); } },
    { text: 'Low finishes its work, releases the lock, and drops back to its normal priority. High gets the lock and runs.',
      run(s) { s.hl('L', false); s.setText('sL', '✔ Lock released'); s.setText('res', '🔒 Lock held by: HIGH'); s.setText('sH', '▶ Running'); s.hl('H'); } },
    { text: 'A famous real case: in 1997, the Mars Pathfinder lander kept resetting its computer because of priority inversion. Engineers on Earth fixed it by turning on priority inheritance for that lock.',
      run(s) { s.show('mars'); } },
  ]
},

];
