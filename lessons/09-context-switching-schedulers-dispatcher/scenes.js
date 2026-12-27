/* Lesson 9: Context Switching, Schedulers and Dispatcher: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'context-switch',
  title: 'Context switch, step by step: save, pick, load, resume',
  build(s) {
    s.node('p1', 130, 70, '🌐', 'P1: Chrome', { w: 80, h: 56, iconSize: 26 });
    s.node('p2', 670, 70, '🎵', 'P2: Spotify', { w: 80, h: 56, iconSize: 26 });
    s.node('cpu', 400, 90, '🧠', 'CPU', { w: 90, h: 60, iconSize: 28 });
    s.tag('cpuctx', 400, 178, 'Running P1 · PC = 105 · registers = P1\'s values', 'note');
    s.tag('p1run', 130, 152, '▶ Running', 'good');
    s.tag('p1wait', 130, 152, '⏸ Paused (Ready)', 'note');
    s.tag('p2run', 670, 152, '▶ Running', 'good');
    s.tag('p2wait', 670, 152, '⏸ Paused (Ready)', 'note');
    s.area('pcb1', 130, 300, 210, 120, 'PCB 1  (record of P1)', '');
    s.area('pcb2', 670, 300, 210, 120, 'PCB 2  (record of P2)', '');
    s.tag('pcb1txt', 130, 308, '(nothing saved yet)', 'plain');
    s.tag('pcb2txt', 670, 308, 'PC = 230 · registers saved', 'plain');
    s.tag('def', 400, 395, 'Context = program counter + registers + more, kept in the PCB', 'note');
    s.tag('irq', 400, 240, '⚡ Timer interrupt! The OS takes control', 'bad');
    s.packet('save', 'P1\'s state', '#38bdf8');
    s.tag('pick', 400, 240, '🧮 Scheduler picks the next process: P2', 'note');
    s.packet('load', 'P2\'s state', '#a78bfa');
    s.tag('sum', 400, 395, 'Save → Pick → Load → Resume', 'big');
  },
  steps: [
    { text: 'Process <b>P1</b>, Chrome, is running on the CPU. Inside the CPU, the <b>program counter</b> says which instruction comes next, and the <b>registers</b> hold P1\'s current values.',
      run(s) { ['p1', 'p2', 'cpu', 'cpuctx', 'p1run', 'p2wait'].forEach(n => s.show(n)); s.hl('p1'); } },
    { text: 'This saved state is called the <b>context</b>. Recall from Lesson 8: every process has a <b>PCB</b>, a Process Control Block. The context is stored there.',
      run(s) { ['pcb1', 'pcb2', 'pcb1txt', 'pcb2txt', 'def'].forEach(n => s.show(n)); } },
    { text: 'P1\'s time slice is over. A <b>timer interrupt</b> fires, and the operating system takes control of the CPU, in kernel mode.',
      run(s) { s.hide('def'); s.show('irq'); s.hl('cpu'); } },
    { text: '<b>Step 1, save.</b> The OS copies P1\'s program counter and registers into <b>PCB 1</b>. P1 is now paused, and waits in the ready queue.',
      async run(s, a) { s.setText('cpuctx', 'OS running (kernel mode): switching…'); s.at('save', 'cpu'); s.show('save');
        await s.move('save', ['cpu', [400, 240], [130, 240], [130, 300]], 1600, a);
        s.hide('save'); s.setText('pcb1txt', 'PC = 105 · registers saved'); s.hl('p1', false); s.hide('p1run'); s.show('p1wait'); } },
    { text: '<b>Step 2, pick.</b> The <b>scheduler</b> chooses which process runs next. Here it picks <b>P2</b>, Spotify.',
      run(s) { s.hide('irq'); s.show('pick'); s.hl('p2'); } },
    { text: '<b>Step 3, load.</b> The OS loads P2\'s saved program counter and registers from <b>PCB 2</b> into the CPU.',
      async run(s, a) { s.at('load', [670, 300]); s.show('load');
        await s.move('load', [[670, 300], [670, 240], [400, 240], 'cpu'], 1600, a); } },
    { text: '<b>Step 4, resume.</b> P2 continues <b>exactly</b> where it had stopped last time, as if it was never paused.',
      run(s) { s.hide('load'); s.hide('pick'); s.hl('cpu', false); s.setText('cpuctx', 'Running P2 · PC = 230 · registers = P2\'s values');
        s.hide('p2wait'); s.show('p2run'); } },
    { text: 'Later, the same thing happens in reverse: save P2 into PCB 2, load P1 from PCB 1. Remember four words: <b>save, pick, load, resume</b>.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'overhead',
  title: 'Context switching is pure overhead: why too many switches hurt',
  build(s) {
    s.tag('title', 400, 40, 'One CPU core, three processes taking turns', 'title');
    s.tag('lab1', 70, 130, 'Normal', 'plain');
    s.tag('lab2', 70, 260, 'Tiny slices', 'plain');
    const C = { P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80' };
    const N = ['P1', 'P2', 'P3'];
    // row 1: slices of 130, switches of 20
    this.r1 = []; this.sw1 = [];
    for (let i = 0; i < 4; i++) {
      const x = 130 + i * 154;
      s.bar('a' + i, x + 65, 130, 130, 36, N[i % 3], C[N[i % 3]]); this.r1.push('a' + i);
      if (i < 3) { s.bar('sa' + i, x + 142, 130, 18, 36, '', '#ef4444'); this.sw1.push('sa' + i); }
    }
    // row 2: slices of 40, switches of 18
    this.r2 = [];
    for (let i = 0; i < 10; i++) {
      const x = 130 + i * 60;
      s.bar('b' + i, x + 20, 260, 40, 36, N[i % 3], C[N[i % 3]]); this.r2.push('b' + i);
      if (i < 9) { s.bar('sb' + i, x + 50, 260, 16, 36, '', '#ef4444'); this.r2.push('sb' + i); }
    }
    s.tag('waste1', 400, 185, 'Red gap = context switch: no program runs, only save and load', 'note');
    s.tag('waste2', 400, 312, '❌ Too many switches: a big share of CPU time is wasted', 'bad');
    s.tag('large', 400, 352, 'Very large slices: other processes wait long, apps feel slow', 'note');
    s.tag('sum', 400, 397, 'Time slice size matters (Round Robin: Lesson 16)', 'big');
  },
  steps: [
    { text: 'One CPU core runs three processes in turns. Each one gets a <b>time slice</b>. Between every two slices, there is a <b>context switch</b>, shown in red.',
      run(s) { const sc = SCENES.find(x => x.id === 'overhead'); s.show('title'); s.show('lab1'); sc.r1.concat(sc.sw1).forEach(n => s.show(n)); } },
    { text: 'During a context switch, <b>no program does any useful work</b>. The CPU is only saving and loading states. That is why we call it <b>pure overhead</b>.',
      run(s) { const sc = SCENES.find(x => x.id === 'overhead'); sc.sw1.forEach(n => s.hl(n)); s.show('waste1'); } },
    { text: 'How long one switch takes depends on the hardware and the OS, for example how many registers must be saved. There is no fixed number to memorise.',
      run(s) { const sc = SCENES.find(x => x.id === 'overhead'); sc.sw1.forEach(n => s.hl(n, false)); } },
    { text: 'Now make the slices <b>very small</b>. The number of switches shoots up, and a big part of the CPU\'s time is wasted on switching instead of real work.',
      async run(s, a) { const sc = SCENES.find(x => x.id === 'overhead'); s.show('lab2');
        for (const n of sc.r2) { s.show(n); await s.wait(70, a); }
        s.show('waste2'); } },
    { text: 'But very <b>large</b> slices are also bad: every other process waits a long time for its turn, so apps feel slow to respond.',
      run(s) { s.show('large'); } },
    { text: 'So the size of the time slice matters: not too small, not too large. You will see this again in <b>Round Robin</b> scheduling, in Lesson 16.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'triggers',
  title: 'When does a context switch happen? Four triggers',
  build(s) {
    s.node('cpu', 400, 200, '🧠', 'CPU running P1', { w: 90, h: 62, iconSize: 28 });
    const T = [
      ['t1', 190, 85, '⏰ 1. Timer interrupt: time slice over'],
      ['t2', 610, 85, '⌛ 2. Process waits for I/O'],
      ['t3', 190, 315, '⭐ 3. Higher-priority process is ready'],
      ['t4', 610, 315, '🏁 4. Process finishes'],
    ];
    T.forEach(([id, x, y, t]) => { s.link('l' + id, 'cpu', [x, y]); s.tag(id, x, y, t, 'note'); });
    s.tag('d1', 400, 395, 'P1 used its few milliseconds. The OS takes the CPU back.');
    s.tag('d2', 400, 395, 'P1 asked to read the disk. It cannot continue, so it waits.');
    s.tag('d3', 400, 395, 'A more important process became ready. The OS preempts P1.');
    s.tag('d4', 400, 395, 'P1 ended. The CPU goes to the next ready process.');
    s.tag('ms', 400, 395, 'System call in the SAME process = mode switch, not a context switch', 'bad');
    s.tag('sum', 400, 30, 'Context switch = the CPU moves to a DIFFERENT process', 'big');
  },
  steps: [
    { text: 'P1 is running on the CPU. What can make the OS switch to another process? There are <b>four common triggers</b>.',
      run(s) { s.show('cpu'); s.hl('cpu'); } },
    { text: '<b>One, the timer interrupt.</b> P1\'s time slice is over, so the timer fires and the OS takes the CPU back for the next process.',
      run(s) { s.hl('cpu', false); s.show('lt1'); s.show('t1'); s.show('d1'); } },
    { text: '<b>Two, waiting for I/O.</b> P1 asks for something slow, like reading the disk. It cannot continue until the data arrives, so it moves to waiting, and another process gets the CPU.',
      run(s) { s.hide('d1'); s.show('lt2'); s.show('t2'); s.show('d2'); } },
    { text: '<b>Three, a higher-priority process becomes ready.</b> With <b>preemptive</b> scheduling, the OS may take the CPU away from P1 and give it to the more important process.',
      run(s) { s.hide('d2'); s.show('lt3'); s.show('t3'); s.show('d3'); } },
    { text: '<b>Four, the process finishes.</b> P1 terminates, so the CPU is given to the next ready process.',
      run(s) { s.hide('d3'); s.show('lt4'); s.show('t4'); s.show('d4'); } },
    { text: 'Careful: a <b>system call</b> is a <b>mode switch</b>, from user mode to kernel mode, in the <b>same</b> process. It becomes a context switch only if the process has to wait.',
      run(s) { s.hide('d4'); s.show('ms'); } },
    { text: 'So remember: a context switch means the CPU moves to a <b>different process</b>. Timer, I/O wait, higher priority, or finish.',
      run(s) { s.hide('ms'); s.show('sum'); ['lt1', 'lt2', 'lt3', 'lt4'].forEach(l => s.hl(l)); s.hl('cpu'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'schedulers',
  title: 'The three schedulers: long-term, short-term, medium-term',
  build(s) {
    s.tag('recall', 400, 22, 'Recall states: New → Ready → Running → Waiting → Terminated', 'note');
    s.node('pool', 90, 120, '🗄️', 'Job pool (disk)\nnew programs', { w: 80, h: 60, iconSize: 28 });
    s.area('ram', 400, 120, 300, 120, 'RAM: READY QUEUE', '');
    s.node('cpu', 710, 120, '🧠', 'CPU (Running)', { w: 84, h: 60, iconSize: 28 });
    s.area('swap', 400, 320, 300, 96, 'SWAP SPACE ON DISK (suspended)', '');
    s.link('a1', [132, 120], [250, 120]);
    s.link('a2', [550, 120], [668, 120]);
    s.link('a3', [400, 180], [400, 272], { dashed: true });
    s.packet('P1', 'P1', '#38bdf8'); s.packet('P2', 'P2', '#a78bfa'); s.packet('P3', 'P3', '#4ade80'); s.packet('P4', 'P4', '#fbbf24');
    s.tag('lt', 150, 232, 'LONG-TERM (job scheduler)', 'note');
    s.tag('st', 655, 232, 'SHORT-TERM (CPU scheduler)', 'note');
    s.tag('mt', 655, 320, 'MEDIUM-TERM (swapper)', 'note');
    s.tag('dl', 400, 395, 'Admits new jobs from the disk into memory: New → Ready');
    s.tag('dl2', 400, 395, 'Controls how many processes are in memory (degree of multiprogramming). Runs rarely.');
    s.tag('ds', 400, 395, 'Picks ONE ready process for the CPU: Ready → Running. Runs every few milliseconds.');
    s.tag('dm', 400, 395, 'Memory is full: swaps a process out to the disk. It is now suspended.');
    s.tag('dm2', 400, 395, 'Later swaps it back in. It continues where it stopped.');
    s.tag('sum', 400, 395, 'Long: New → Ready · Short: Ready → Running · Medium: swap', 'big');
  },
  steps: [
    { text: 'Recall the process states from Lesson 8: new, ready, running, waiting and terminated. Who moves processes from one place to the next? <b>Three schedulers</b>.',
      run(s) { ['recall', 'pool', 'ram', 'cpu', 'swap'].forEach(n => s.show(n));
        [['P1', 310], ['P2', 370], ['P3', 430]].forEach(([p, x]) => { s.at(p, [x, 128]); s.show(p); }); } },
    { text: 'The <b>long-term scheduler</b>, also called the <b>job scheduler</b>, picks new jobs waiting on the disk and loads them into memory. New becomes ready.',
      async run(s, a) { s.hide('recall'); s.show('a1'); s.show('lt'); s.show('dl'); s.at('P4', 'pool'); s.show('P4');
        await s.move('P4', ['pool', [250, 128], [490, 128]], 1400, a); } },
    { text: 'By deciding how many processes come into memory, it controls the <b>degree of multiprogramming</b>. It runs <b>rarely</b>, every few seconds or minutes.',
      run(s) { s.hide('dl'); s.show('dl2'); s.hl('a1'); } },
    { text: 'The <b>short-term scheduler</b>, also called the <b>CPU scheduler</b>, picks <b>one</b> process from the ready queue and gives it the CPU. It runs <b>very often</b>, every few milliseconds, so it must be very fast.',
      async run(s, a) { s.hl('a1', false); s.hide('dl2'); s.show('a2'); s.show('st'); s.show('ds');
        await s.move('P1', [[310, 128], [550, 128], [710, 70]], 1300, a); s.hl('cpu'); } },
    { text: 'Now memory is getting full. The <b>medium-term scheduler</b>, the <b>swapper</b>, moves a process out of RAM to the swap space on the disk. That process is <b>suspended</b>.',
      async run(s, a) { s.hl('cpu', false); s.hide('ds'); s.show('a3'); s.show('mt'); s.show('dm');
        await s.move('P3', [[430, 128], [400, 200], [400, 330]], 1300, a); } },
    { text: 'Later, when memory is free again, it <b>swaps the process back in</b>, and the process continues where it stopped. Swapping out <b>reduces</b> the degree of multiprogramming.',
      async run(s, a) { s.hide('dm'); s.show('dm2'); await s.move('P3', [[400, 330], [400, 200], [430, 128]], 1300, a); } },
    { text: 'Summary: <b>long-term</b> moves new to ready. <b>Short-term</b> moves ready to running. <b>Medium-term</b> swaps processes out and back in.',
      run(s) { s.hide('dm2'); s.show('sum'); ['a1', 'a2', 'a3'].forEach(l => s.hl(l)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cpu-io-mix',
  title: 'CPU-bound vs I/O-bound processes: why a good mix matters',
  build(s) {
    s.node('cb', 120, 90, '🎬', 'CPU-bound\n(video export)', { w: 80, h: 56, iconSize: 26 });
    s.node('ib', 120, 265, '⌨️', 'I/O-bound\n(text editor)', { w: 80, h: 56, iconSize: 26 });
    const G = '#4ade80', O = '#fb923c';
    this.cbars = [['c1', 360, 220, 'CPU', G], ['c2', 499, 50, 'I/O', O], ['c3', 638, 220, 'CPU', G]];
    this.ibars = [['i1', 270, 40, 'CPU', G], ['i2', 374, 160, 'waiting for I/O', O], ['i3', 478, 40, 'CPU', G],
      ['i4', 582, 160, 'waiting for I/O', O], ['i5', 686, 40, 'CPU', G], ['i6', 730, 40, 'I/O', O]];
    this.cbars.forEach(([id, x, w, t, c]) => s.bar(id, x, 90, w, 32, t, c));
    this.ibars.forEach(([id, x, w, t, c]) => s.bar(id, x, 265, w, 32, t, c));
    s.tag('def1', 500, 140, 'Long CPU bursts, rare I/O', 'note');
    s.tag('def2', 500, 315, 'Short CPU bursts, lots of waiting for I/O', 'note');
    s.node('cpuN', 250, 200, '🧠', 'CPU', { w: 90, h: 66, iconSize: 30 });
    s.node('diskN', 550, 200, '🗄️', 'Disk and devices', { w: 90, h: 66, iconSize: 30 });
    s.tag('cpuIdle', 250, 300, '😴 Idle: ready queue is empty', 'bad');
    s.tag('cpuBusy', 250, 300, '✅ Busy', 'good');
    s.tag('diskIdle', 550, 300, '😴 Idle: nobody asks for I/O', 'bad');
    s.tag('diskBusy', 550, 300, '✅ Busy', 'good');
    s.tag('scen1', 400, 60, 'Case 1: ALL processes are I/O-bound', 'title');
    s.tag('scen2', 400, 60, 'Case 2: ALL processes are CPU-bound', 'title');
    s.tag('scen3', 400, 60, 'Case 3: a MIX of both', 'title');
    s.tag('sum', 400, 385, 'Long-term scheduler tries to pick a good mix', 'big');
  },
  steps: [
    { text: 'A <b>CPU-bound</b> process spends most of its time <b>computing</b>, like exporting a video. It uses the CPU in long bursts and asks for I/O rarely.',
      run(s) { const sc = SCENES.find(x => x.id === 'cpu-io-mix'); s.show('cb'); sc.cbars.forEach(b => s.show(b[0])); s.show('def1'); } },
    { text: 'An <b>I/O-bound</b> process spends most of its time <b>waiting for I/O</b>, like a text editor waiting for your keys. It uses the CPU only in short bursts.',
      run(s) { const sc = SCENES.find(x => x.id === 'cpu-io-mix'); s.show('ib'); sc.ibars.forEach(b => s.show(b[0])); s.show('def2'); } },
    { text: 'What if <b>all</b> processes are I/O-bound? They are all waiting for devices. The ready queue is almost empty, so the <b>CPU sits idle</b>.',
      run(s) { const sc = SCENES.find(x => x.id === 'cpu-io-mix');
        ['cb', 'ib', 'def1', 'def2'].concat(sc.cbars.map(b => b[0]), sc.ibars.map(b => b[0])).forEach(n => s.hide(n));
        ['cpuN', 'diskN', 'scen1', 'cpuIdle', 'diskBusy'].forEach(n => s.show(n)); s.hl('diskN'); } },
    { text: 'What if <b>all</b> processes are CPU-bound? They all fight for the CPU and rarely use devices. Now the <b>devices sit idle</b>, and processes wait long for the CPU.',
      run(s) { ['scen1', 'cpuIdle', 'diskBusy'].forEach(n => s.hide(n)); s.hl('diskN', false);
        ['scen2', 'cpuBusy', 'diskIdle'].forEach(n => s.show(n)); s.hl('cpuN'); } },
    { text: 'With a <b>mix</b> of both, while CPU-bound processes compute, I/O-bound ones use the devices. <b>Both</b> the CPU and the devices stay busy.',
      run(s) { ['scen2', 'diskIdle'].forEach(n => s.hide(n));
        ['scen3', 'cpuBusy', 'diskBusy'].forEach(n => s.show(n)); s.hl('cpuN'); s.hl('diskN'); } },
    { text: 'That is why the <b>long-term scheduler</b> tries to admit a <b>good mix</b> of CPU-bound and I/O-bound processes.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dispatcher',
  title: 'The dispatcher: the scheduler decides, the dispatcher does',
  build(s) {
    s.node('sched', 150, 85, '🧮', 'Short-term scheduler', { w: 84, h: 58, iconSize: 28 });
    s.node('disp', 400, 85, '🤝', 'Dispatcher', { w: 84, h: 58, iconSize: 28 });
    s.node('cpu', 650, 85, '🧠', 'CPU', { w: 84, h: 58, iconSize: 28 });
    s.tag('now', 650, 162, 'P1 running', 'note');
    s.packet('dec', 'Run P2 next', '#fbbf24');
    s.tag('decides', 150, 162, 'Only DECIDES', 'plain');
    s.tag('j1', 400, 205, '1️⃣  Context switch: save P1 into PCB 1, load P2 from PCB 2', 'note');
    s.tag('j2', 400, 245, '2️⃣  Switch to user mode', 'note');
    s.tag('j3', 400, 285, '3️⃣  Jump to the right place (P2\'s saved program counter)', 'note');
    s.bar('tp1', 230, 340, 200, 30, 'P1 running', '#38bdf8');
    s.bar('tlat', 414, 340, 160, 30, 'dispatch latency', '#ef4444');
    s.bar('tp2', 598, 340, 200, 30, 'P2 running', '#a78bfa');
    s.tag('lat', 400, 392, 'Pure overhead: keep it as small as possible', 'note');
    s.tag('sum', 400, 392, 'Scheduler DECIDES · Dispatcher DOES', 'big');
  },
  steps: [
    { text: 'P1 is running. The <b>short-term scheduler</b> uses its algorithm and <b>decides</b> which process should run next.',
      run(s) { ['sched', 'disp', 'cpu', 'now'].forEach(n => s.show(n)); s.hl('sched'); } },
    { text: 'Its answer: <b>run P2 next</b>. But the scheduler only <b>decides</b>. Someone has to actually hand over the CPU. That is the <b>dispatcher</b>.',
      async run(s, a) { s.show('decides'); s.at('dec', 'sched'); s.show('dec'); await s.move('dec', ['sched', 'disp'], 1200, a);
        s.hl('sched', false); s.hl('disp'); } },
    { text: '<b>Job one: context switch.</b> The dispatcher saves P1\'s state into PCB 1 and loads P2\'s state from PCB 2.',
      run(s) { s.hide('dec'); s.show('j1'); } },
    { text: '<b>Job two: switch to user mode.</b> The OS was running in kernel mode. The program must run in user mode, with limited power.',
      run(s) { s.show('j2'); } },
    { text: '<b>Job three: jump to the right place.</b> The CPU goes to P2\'s saved program counter, so P2 continues exactly where it stopped.',
      run(s) { s.show('j3'); s.setText('now', 'P2 running'); s.hl('cpu'); } },
    { text: 'The time the dispatcher takes to stop one process and start another is called <b>dispatch latency</b>. It is wasted time, and the dispatcher runs on every switch, so it must be <b>very fast</b>.',
      run(s) { s.hl('cpu', false); ['tp1', 'tlat', 'tp2', 'lat'].forEach(n => s.show(n)); s.hl('tlat'); } },
    { text: 'Remember: the <b>scheduler decides</b> who goes next. The <b>dispatcher does</b> the hand-over.',
      run(s) { s.hide('lat'); s.show('sum'); s.hl('disp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'laptop-example',
  title: 'Real-world example: VS Code, Spotify and Chrome on one core',
  build(s) {
    s.node('code', 170, 70, '🧑‍💻', 'VS Code', { w: 80, h: 56, iconSize: 26 });
    s.node('spot', 400, 70, '🎵', 'Spotify', { w: 80, h: 56, iconSize: 26 });
    s.node('chrome', 630, 70, '🌐', 'Chrome', { w: 80, h: 56, iconSize: 26 });
    s.node('cpu', 400, 235, '🧠', 'CPU (1 core)', { w: 90, h: 60, iconSize: 28 });
    s.packet('pc', '▶ VS Code', '#38bdf8');
    s.packet('ps', '▶ Spotify', '#a78bfa');
    s.packet('pch', '▶ Chrome', '#4ade80');
    s.tag('wait', 170, 160, '⌛ Waiting for keys', 'note');
    s.tag('ready', 170, 160, '✅ Ready again', 'good');
    s.packet('key', '⌨️ key press', '#fbbf24');
    s.tag('e1', 400, 330, 'Trigger: waits for I/O → save VS Code, load Spotify');
    s.tag('e2', 400, 330, 'Trigger: timer interrupt → scheduler picks Chrome → dispatcher switches');
    s.tag('e3', 400, 330, 'Keyboard interrupt: VS Code becomes READY (Chrome keeps running)');
    s.tag('e4', 400, 330, 'Scheduler picks VS Code → dispatcher loads its saved state');
    s.tag('types', 400, 330, 'VS Code = I/O-bound  ·  a big video export = CPU-bound', 'note');
    s.tag('sum', 400, 388, 'Many switches every second → looks "together"', 'big');
  },
  steps: [
    { text: 'You are coding in <b>VS Code</b>, <b>Spotify</b> is playing music, and <b>Chrome</b> is open. One CPU core. Right now, VS Code is running.',
      run(s) { ['code', 'spot', 'chrome', 'cpu'].forEach(n => s.show(n)); s.at('pc', [400, 175]); s.show('pc'); s.hl('code'); } },
    { text: 'You stop typing to think. VS Code now <b>waits for the keyboard</b>. It cannot use the CPU, so the OS saves its state in its PCB and loads <b>Spotify</b>.',
      async run(s, a) { s.show('wait'); s.show('e1'); s.hl('code', false);
        await s.move('pc', [[400, 175], [170, 122]], 900, a); s.hide('pc');
        s.at('ps', 'spot'); s.show('ps'); s.hl('spot'); await s.move('ps', ['spot', [400, 175]], 900, a); } },
    { text: 'Spotify decodes a bit of music. Its time slice ends, a <b>timer interrupt</b> fires, the scheduler picks <b>Chrome</b>, and the dispatcher switches to it.',
      async run(s, a) { s.hide('e1'); s.show('e2'); s.hl('spot', false);
        await s.move('ps', [[400, 175], 'spot'], 900, a); s.hide('ps');
        s.at('pch', 'chrome'); s.show('pch'); s.hl('chrome'); await s.move('pch', ['chrome', [400, 175]], 900, a); } },
    { text: 'You press a key. The keyboard sends an interrupt, and VS Code becomes <b>ready</b> again. It joins the ready queue.',
      async run(s, a) { s.hide('e2'); s.show('e3'); s.at('key', [60, 150]); s.show('key');
        await s.move('key', [[60, 150], [60, 70], 'code'], 1000, a); s.hide('key'); s.hide('wait'); s.show('ready'); } },
    { text: 'Soon the scheduler picks VS Code. The dispatcher loads its saved program counter and registers. VS Code continues exactly where it stopped, and your letter appears.',
      async run(s, a) { s.hide('e3'); s.show('e4'); s.hl('chrome', false);
        await s.move('pch', [[400, 175], 'chrome'], 900, a); s.hide('pch');
        s.hide('ready'); s.at('pc', 'code'); s.show('pc'); s.hl('code'); await s.move('pc', ['code', [400, 175]], 900, a); } },
    { text: 'Notice: VS Code mostly waits for your keys, so it is <b>I/O-bound</b>. A big video export would be <b>CPU-bound</b>.',
      run(s) { s.hide('e4'); s.show('types'); } },
    { text: 'All of this happens many times every second, so to you, every app seems to run <b>together</b>. That is context switching at work.',
      run(s) { s.show('sum'); s.hl('cpu'); } },
  ]
},
];
