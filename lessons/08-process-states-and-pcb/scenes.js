/* Lesson 8: Process States and PCB: animated scenes */

/* Shared positions of the 5 state boxes (used by the first two scenes) */
const ST = {
  new:  [85, 150], ready: [300, 150], run: [530, 150], term: [715, 150], wait: [415, 330],
};
function stateBars(s) {
  s.bar('new', ST.new[0], ST.new[1], 130, 46, '🆕 NEW', '#475569');
  s.bar('ready', ST.ready[0], ST.ready[1], 130, 46, '⏳ READY', '#b45309');
  s.bar('run', ST.run[0], ST.run[1], 130, 46, '⚙️ RUNNING', '#15803d');
  s.bar('term', ST.term[0], ST.term[1], 130, 46, '🏁 TERMINATED', '#b91c1c');
  s.bar('wait', ST.wait[0], ST.wait[1], 150, 46, '💤 WAITING', '#7c3aed');
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'five-states',
  title: 'The 5 states of a process',
  build(s) {
    s.tag('t', 400, 30, 'Process = a program that is running (Lesson 7)', 'title');
    stateBars(s);
    s.tag('recall', 400, 395, '📄 Program = file on disk   ·   ⚙️ Process = that program running in RAM', 'note');
    s.tag('d1', 400, 395, 'NEW: the OS is creating the process (memory + its record)', 'note');
    s.tag('d2', 400, 395, 'READY: in RAM, can run, waiting for its turn on the CPU', 'note');
    s.tag('d3', 400, 395, 'RUNNING: the CPU is executing its instructions right now', 'note');
    s.tag('one', ST.run[0], 205, 'only ONE per CPU core', 'good');
    s.tag('d4', 400, 395, 'WAITING (Blocked): stuck until an I/O or event finishes', 'note');
    s.tag('d5', 400, 395, 'TERMINATED (Exit): finished; the OS cleans it up', 'note');
    s.tag('names', 400, 255, 'Other names:  New = Created  ·  Waiting = Blocked  ·  Terminated = Exit', 'plain');
    s.tag('sum', 400, 395, 'New → Ready → Running → Waiting → Terminated', 'big');
  },
  steps: [
    { text: 'Quick recall from Lesson 7: a <b>program</b> is a file on the disk. A <b>process</b> is that program while it is running in RAM. Today we ask: what is a process doing at each moment?',
      run(s) { s.show('t'); s.show('recall'); } },
    { text: 'A process does not just run from start to end. It goes through different conditions called <b>states</b>. The first one is <b>New</b>: the OS is creating the process and setting up its memory.',
      run(s) { s.hide('recall'); s.show('new'); s.hl('new'); s.show('d1'); } },
    { text: 'Next is <b>Ready</b>. The process is in RAM and can run, but the CPU is busy with someone else. So it waits for its turn, like a patient in a waiting room.',
      run(s) { s.hl('new', false); s.hide('d1'); s.show('ready'); s.hl('ready'); s.show('d2'); } },
    { text: '<b>Running</b> means the CPU is executing this process\'s instructions right now. On one CPU core, only <b>one</b> process can be running at a time.',
      run(s) { s.hl('ready', false); s.hide('d2'); s.show('run'); s.hl('run'); s.show('d3'); s.show('one'); } },
    { text: '<b>Waiting</b>, also called <b>Blocked</b>, means the process cannot continue until something happens. For example, a file must finish loading from the disk, or you must press a key.',
      run(s) { s.hl('run', false); s.hide('d3'); s.hide('one'); s.show('wait'); s.hl('wait'); s.show('d4'); } },
    { text: '<b>Terminated</b>, also called <b>Exit</b>, means the process has finished its work, or it was closed or killed. The OS takes back its memory and cleans up.',
      run(s) { s.hl('wait', false); s.hide('d4'); s.show('term'); s.hl('term'); s.show('d5'); } },
    { text: 'Books sometimes use other names. <b>New</b> is also called Created, <b>Waiting</b> is also called Blocked, and <b>Terminated</b> is also called Exit. In interviews, the five-state model is the standard answer.',
      run(s) { s.hl('term', false); s.hide('d5'); s.show('names'); } },
    { text: 'Remember the five states in order: <b>New, Ready, Running, Waiting, and Terminated</b>. Next, let\'s see what moves a process from one state to another.',
      run(s) { s.hide('t'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'transitions',
  title: 'The state diagram: every transition and its cause',
  build(s) {
    s.tag('t', 400, 30, 'Watch one process (a Chrome tab) move through the states', 'title');
    stateBars(s);
    s.link('ladm', [150, 150], [235, 150]);
    s.link('ldis', [365, 140], [465, 140]);
    s.link('lint', [465, 162], [365, 162]);
    s.link('lio', [545, 173], [470, 307]);
    s.link('ldone', [360, 307], [285, 173]);
    s.link('lexit', [595, 150], [650, 150]);
    s.tag('tadm', 192, 178, 'admitted ➜', 'plain');
    s.tag('tdis', 415, 118, 'dispatch ➜', 'plain');
    s.tag('tint', 415, 188, '⬅ interrupt (time slice over)', 'plain');
    s.tag('tio', 605, 245, '↙ I/O or event wait', 'plain');
    s.tag('tdone', 225, 245, '↖ I/O or event done', 'plain');
    s.tag('texit', 622, 178, 'exit ➜', 'plain');
    s.packet('p', '🌐 Chrome', '#38bdf8');
    s.at('p', [85, 105]);
    s.tag('d1', 400, 395, 'New → Ready: the OS ADMITS the process into memory', 'note');
    s.tag('d2', 400, 395, 'Ready → Running: the scheduler picks it, the OS DISPATCHES it', 'note');
    s.tag('d3', 400, 395, 'Running → Ready: timer INTERRUPT, time slice over (preempted)', 'note');
    s.tag('d4', 400, 395, 'Ready → Running again: its turn comes back', 'note');
    s.tag('d5', 400, 395, 'Running → Waiting: it asked for I/O (downloading the page)', 'note');
    s.tag('d6', 400, 395, 'Waiting → Ready: I/O done. Back in the line, NOT straight to Running', 'good');
    s.tag('d7', 400, 395, 'Running → Terminated: it finished or you closed it', 'note');
    s.tag('rules', 400, 395, '❌ Never Ready → Waiting    ·    ❌ Never Waiting → Running directly', 'bad');
  },
  steps: [
    { text: 'Here are the five states. Now we follow one process, a <b>Chrome tab</b>, as it moves between them. Every arrow has a clear cause.',
      run(s) { s.show('t'); ['new', 'ready', 'run', 'term', 'wait'].forEach(n => s.show(n)); s.show('p'); s.hl('new'); } },
    { text: '<b>New to Ready.</b> The OS finishes creating the process, loads it into RAM and <b>admits</b> it. Now it waits in the ready queue for the CPU.',
      async run(s, a) { s.hl('new', false); s.show('ladm'); s.show('tadm'); s.hl('ladm'); s.show('d1');
        await s.move('p', [[85, 105], [150, 150], [235, 150], [300, 105]], 1500, a); s.hl('ready'); } },
    { text: '<b>Ready to Running.</b> The <b>scheduler</b>, the part of the OS that picks who runs next, chooses Chrome. The OS then <b>dispatches</b> it, which means it gives Chrome the CPU.',
      async run(s, a) { s.hl('ladm', false); s.hl('ready', false); s.hide('d1'); s.show('ldis'); s.show('tdis'); s.hl('ldis'); s.show('d2');
        await s.move('p', [[300, 105], [365, 140], [465, 140], [530, 105]], 1500, a); s.hl('run'); } },
    { text: '<b>Running to Ready.</b> Chrome\'s time slice is over. The <b>timer interrupt</b> lets the OS take the CPU away, so another app gets a turn. Chrome can still run, so it goes back to <b>Ready</b>. This is called <b>preemption</b>.',
      async run(s, a) { s.hl('ldis', false); s.hl('run', false); s.hide('d2'); s.show('lint'); s.show('tint'); s.hl('lint'); s.show('d3');
        await s.move('p', [[530, 105], [465, 162], [365, 162], [300, 105]], 1500, a); s.hl('ready'); } },
    { text: 'After a few milliseconds, Chrome\'s turn comes again. It is dispatched once more, from Ready to <b>Running</b>.',
      async run(s, a) { s.hl('lint', false); s.hl('ready', false); s.hide('d3'); s.hl('ldis'); s.show('d4');
        await s.move('p', [[300, 105], [365, 140], [465, 140], [530, 105]], 1300, a); s.hl('run'); } },
    { text: '<b>Running to Waiting.</b> Chrome asks for data, for example a web page from the network. It cannot continue until the data arrives, so it gives up the CPU and moves to <b>Waiting</b>.',
      async run(s, a) { s.hl('ldis', false); s.hl('run', false); s.hide('d4'); s.show('lio'); s.show('tio'); s.hl('lio'); s.show('d5');
        await s.move('p', [[530, 105], [545, 173], [470, 307], [415, 285]], 1500, a); s.hl('wait'); } },
    { text: '<b>Waiting to Ready.</b> The data has arrived, so the event is complete. Chrome goes back to <b>Ready</b>, not straight to Running. It must wait for its turn like everyone else.',
      async run(s, a) { s.hl('lio', false); s.hl('wait', false); s.hide('d5'); s.show('ldone'); s.show('tdone'); s.hl('ldone'); s.show('d6');
        await s.move('p', [[415, 285], [360, 307], [285, 173], [300, 105]], 1500, a); s.hl('ready'); } },
    { text: '<b>Running to Terminated.</b> Chrome is dispatched again, and later you close the tab. The process finishes, or <b>exits</b>, and moves to <b>Terminated</b>.',
      async run(s, a) { s.hl('ldone', false); s.hl('ready', false); s.hide('d6'); s.show('lexit'); s.show('texit'); s.hl('lexit'); s.show('d7');
        await s.move('p', [[300, 105], [365, 140], [465, 140], [530, 105]], 1000, a);
        await s.move('p', [[530, 105], [595, 150], [650, 150], [715, 105]], 1000, a); s.hl('term'); } },
    { text: 'Two rules interviewers test. <b>Ready to Waiting is impossible</b>, because only a running process can ask for I/O. And <b>Waiting never goes straight to Running</b>; it always goes to Ready first.',
      run(s) { s.hl('lexit', false); s.hl('term', false); s.hide('d7'); s.show('rules'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'queues',
  title: 'Ready queue vs waiting (device) queues',
  build(s) {
    const Y = { r: 95, d: 215, n: 310 };
    s.tag('tr', 280, Y.r - 40, 'READY QUEUE: waiting for the CPU', 'title');
    s.bar('lr', 280, Y.r, 420, 48, '', '#1e293b');
    s.bar('cpu', 680, Y.r, 150, 48, '🧠 CPU', '#0e7490');
    s.tag('runlbl', 680, Y.r + 50, 'running:', 'plain');
    s.tag('td', 280, Y.d - 40, 'DISK QUEUE: waiting for the disk', 'title');
    s.bar('ld', 280, Y.d, 420, 48, '', '#1e293b');
    s.bar('disk', 680, Y.d, 150, 48, '💽 Disk', '#7c3aed');
    s.tag('tn', 280, Y.n - 40, 'NETWORK QUEUE: waiting for network data', 'title');
    s.bar('ln', 280, Y.n, 420, 48, '', '#1e293b');
    s.bar('net', 680, Y.n, 150, 48, '🌐 Network', '#7c3aed');
    s.packet('p1', 'P1 Chrome', '#38bdf8'); s.at('p1', [680, Y.r + 78]);
    s.packet('p2', 'P2 Spotify', '#4ade80'); s.at('p2', [120, Y.r]);
    s.packet('p3', 'P3 VS Code', '#fbbf24'); s.at('p3', [220, Y.r]);
    s.packet('p4', 'P4 Player', '#f472b6'); s.at('p4', [120, Y.d]);
    s.packet('p5', 'P5 Zoom', '#a78bfa'); s.at('p5', [120, Y.n]);
    s.tag('d3', 400, 395, 'Chrome: Running → Waiting (joins the disk queue)', 'note');
    s.tag('d4', 400, 395, 'Front of the ready queue gets the CPU', 'note');
    s.tag('d5', 400, 395, 'Player: Waiting → Ready (joins the BACK of the ready queue)', 'good');
    s.tag('d6', 400, 395, '💡 The queues really hold PCBs, linked one after another', 'note');
    s.tag('sum', 400, 395, 'Ready queue → waits for CPU   ·   Device queue → waits for I/O', 'big');
    this.Y = Y;
  },
  steps: [
    { text: 'All <b>Ready</b> processes wait in a line called the <b>ready queue</b>. A queue works like a ticket line: first in, first out. Right now <b>Chrome</b> is running on the CPU.',
      run(s) { ['tr', 'lr', 'cpu', 'runlbl', 'p1', 'p2', 'p3'].forEach(n => s.show(n)); s.hl('cpu'); } },
    { text: 'Processes in the <b>Waiting</b> state are kept in other lines, called <b>device queues</b> or waiting queues. Usually each device has its own queue: one for the disk, one for the network, and so on.',
      run(s) { s.hl('cpu', false); ['td', 'ld', 'disk', 'tn', 'ln', 'net', 'p4', 'p5'].forEach(n => s.show(n)); } },
    { text: 'Chrome asks to read a file. It cannot continue until the disk answers, so it leaves the CPU and joins the back of the <b>disk queue</b>. Its state is now Waiting.',
      async run(s, a) { s.show('d3'); s.hl('disk');
        await s.move('p1', [[680, 173], [560, 173], [560, 215], [220, 215]], 1600, a); } },
    { text: 'The CPU is free, so it should not sit idle. The OS dispatches the process at the <b>front of the ready queue</b>, which is Spotify. Everyone behind moves up one place.',
      async run(s, a) { s.hide('d3'); s.hl('disk', false); s.show('d4'); s.hl('cpu');
        await Promise.all([s.move('p2', [[120, 95], [120, 55], [560, 55], [680, 173]], 1600, a), s.move('p3', [[220, 95], [120, 95]], 1200, a)]); } },
    { text: 'The disk finishes the video player\'s request. The player moves from the disk queue to the <b>back of the ready queue</b>, not straight to the CPU. Chrome moves up in the disk queue.',
      async run(s, a) { s.hide('d4'); s.hl('cpu', false); s.show('d5'); s.hl('lr');
        await Promise.all([s.move('p4', [[120, 215], [40, 215], [40, 155], [220, 155], [220, 95]], 1700, a), s.move('p1', [[220, 215], [120, 215]], 1200, a)]); } },
    { text: 'A small secret: the queues do not hold whole programs. They hold each process\'s <b>PCB</b>, its record inside the OS, linked one after another like a chain. Moving a process means moving its PCB. We meet the PCB next.',
      run(s) { s.hide('d5'); s.hl('lr', false); s.show('d6'); } },
    { text: 'So: the <b>ready queue</b> holds processes waiting for the <b>CPU</b>. A <b>device queue</b> holds processes waiting for <b>I/O</b>. When the I/O is done, a process goes back to the ready queue.',
      run(s) { s.hide('d6'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pcb',
  title: 'What is inside a PCB (Process Control Block)?',
  build(s) {
    s.area('card', 210, 205, 400, 330, '🪪 PCB of Chrome (one PCB per process)', '');
    const R = [
      ['🆔 Process ID (PID)', '4120: unique number'],
      ['🚦 Process state', 'Running'],
      ['📍 Program counter', 'address of the next instruction'],
      ['🧮 CPU registers', 'saved values, e.g. R1 = 25'],
      ['⏱️ CPU scheduling info', 'priority 5, queue links'],
      ['🧠 Memory-management info', 'where its code, data, stack are'],
      ['📂 I/O info / open files', 'open file: notes.txt'],
      ['📊 Accounting info', 'CPU time used: 2 seconds'],
    ];
    R.forEach(([f, v], i) => {
      s.bar('f' + i, 210, 90 + i * 34, 360, 28, f, '#334155');
      s.tag('v' + i, 590, 90 + i * 34, v, '');
    });
    s.tag('intro', 400, 392, 'PCB = a data structure in the OS kernel that stores ALL info about ONE process', 'note');
    s.tag('sum', 400, 392, 'PCB = the OS\'s ID card + file for each process', 'big');
  },
  steps: [
    { text: 'The OS must remember everything about every process. It keeps this in a <b>Process Control Block</b>, or <b>PCB</b>. It is a data structure, an organised record, created when the process is created and deleted when it ends.',
      run(s) { s.show('card'); s.show('intro'); } },
    { text: 'First, the <b>process ID</b>: a unique number for the process, like 4120. Then the <b>process state</b>: New, Ready, Running, Waiting or Terminated.',
      run(s) { s.hide('intro'); ['f0', 'v0', 'f1', 'v1'].forEach(n => s.show(n)); s.hl('f0'); s.hl('f1'); } },
    { text: 'The <b>program counter</b> stores the address of the <b>next instruction</b> to run. When the process gets the CPU back, it continues from exactly here.',
      run(s) { s.hl('f0', false); s.hl('f1', false); s.show('f2'); s.show('v2'); s.hl('f2'); } },
    { text: 'The <b>CPU registers</b> are tiny storage boxes inside the CPU. When the process is paused, their values are saved here, so its work in progress is not lost.',
      run(s) { s.hl('f2', false); s.show('f3'); s.show('v3'); s.hl('f3'); } },
    { text: '<b>CPU scheduling information</b>: the process\'s <b>priority</b>, and links to the queue it is in. The scheduler uses this to decide when it runs.',
      run(s) { s.hl('f3', false); s.show('f4'); s.show('v4'); s.hl('f4'); } },
    { text: '<b>Memory-management information</b>: where this process\'s code, data and stack are in RAM. The OS uses it to find and protect the process\'s memory.',
      run(s) { s.hl('f4', false); s.show('f5'); s.show('v5'); s.hl('f5'); } },
    { text: '<b>I/O information</b>: the files it has open and the devices given to it. <b>Accounting information</b>: how much CPU time it has used, and its time limits.',
      run(s) { s.hl('f5', false); ['f6', 'v6', 'f7', 'v7'].forEach(n => s.show(n)); s.hl('f6'); s.hl('f7'); } },
    { text: 'So the PCB is like the process\'s <b>ID card and file</b>, kept by the OS. A memory trick for the eight parts: I Saw People Running So Many Indian Apps. ID, state, program counter, registers, scheduling, memory, I/O and accounting.',
      run(s) { s.hl('f6', false); s.hl('f7', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pcb-where',
  title: 'Where is the PCB kept? Kernel memory and the process table',
  build(s) {
    s.area('kern', 330, 110, 600, 130, '🔒 KERNEL MEMORY (protected): the process table', '');
    s.area('user', 330, 285, 600, 130, '', '');
    s.tag('ut', 330, 336, 'USER MEMORY: the processes themselves', 'title');
    const X = [150, 330, 510];
    [['Chrome', 101], ['Spotify', 102], ['Word', 103]].forEach(([n, id], i) => {
      s.bar('pr' + i, X[i], 295, 150, 44, `${n} (${id})`, '#0e7490');
      s.bar('pcb' + i, X[i], 120, 150, 44, `PCB ${id}`, '#b45309');
      s.link('lk' + i, [X[i], 273], [X[i], 142], { dashed: true });
    });
    s.bar('cpu', 710, 200, 130, 56, '🧠 CPU', '#15803d');
    s.packet('hack', '✏️ set my priority = top!', '#f87171');
    s.packet('save', "Chrome's state", '#38bdf8');
    s.packet('load', "Spotify's state", '#4ade80');
    s.tag('d1', 330, 395, 'One PCB per process, made when the process is created', 'note');
    s.tag('d2', 330, 395, 'Process table = the kernel\'s list of all PCBs, found by process ID', 'note');
    s.tag('d3', 330, 395, '❌ Apps cannot read or change kernel memory', 'bad');
    s.tag('d4', 400, 395, 'Save old state into its PCB → load new state from its PCB (Lesson 9)', 'note');
    s.tag('d5', 330, 395, 'Process ends → OS frees its memory and removes its PCB', 'note');
    s.tag('sum', 400, 395, 'PCB lives in kernel memory  ·  all PCBs = process table', 'big');
  },
  steps: [
    { text: 'Three processes are running: Chrome, Spotify and Word. The numbers are their process IDs. Each process lives in its own part of <b>user memory</b>, where normal apps run.',
      run(s) { s.show('user'); s.show('ut'); [0, 1, 2].forEach(i => s.show('pr' + i)); } },
    { text: 'When each process was created, the OS also created its <b>PCB</b>. The PCBs are not kept with the apps. They are kept in <b>kernel memory</b>, the protected part used only by the OS core.',
      run(s) { s.show('kern'); [0, 1, 2].forEach(i => { s.show('pcb' + i); s.show('lk' + i); }); s.show('d1'); } },
    { text: 'The kernel keeps all the PCBs together in the <b>process table</b>: one entry for every process, found by its process ID.',
      run(s) { s.hide('d1'); s.hl('kern'); s.show('d2'); } },
    { text: 'Why protected? Imagine Chrome tries to edit its own PCB to give itself top priority. The OS <b>blocks</b> it. Apps cannot read or change kernel memory, so no app can cheat or touch another app\'s record.',
      async run(s, a) { s.hide('d2'); s.hl('kern', false); s.at('hack', [150, 295]); s.show('hack');
        await s.move('hack', [[150, 295], [150, 190]], 1200, a); s.setText('hack', '❌ blocked'); s.show('d3'); } },
    { text: 'The PCB is what makes switching possible. To switch from Chrome to Spotify, the OS saves Chrome\'s program counter and registers into <b>Chrome\'s PCB</b>, then loads Spotify\'s values from <b>Spotify\'s PCB</b>. This is a context switch, the topic of Lesson 9.',
      async run(s, a) { s.hide('hack'); s.hide('d3'); s.show('cpu'); s.hl('cpu'); s.show('d4');
        s.at('save', [710, 160]); s.show('save');
        await s.move('save', [[710, 160], [710, 30], [150, 30], [150, 95]], 1700, a); s.hide('save'); s.hl('pcb0');
        s.at('load', [330, 95]); s.show('load');
        await s.move('load', [[330, 95], [330, 190], [710, 190], [710, 262]], 1700, a); s.hl('pcb1'); } },
    { text: 'When a process ends, for example you close Word, the OS frees its memory, closes its files and <b>removes its PCB</b> from the process table.',
      run(s) { s.hide('load'); s.hl('cpu', false); s.hl('pcb0', false); s.hl('pcb1', false); s.hide('d4');
        ['pr2', 'pcb2', 'lk2'].forEach(n => s.hide(n)); s.show('d5'); } },
    { text: 'Remember: every process has one PCB. It lives in protected <b>kernel memory</b>, and all PCBs together form the <b>process table</b>.',
      run(s) { s.hide('d5'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'example',
  title: 'Real-world example: a video player and a Chrome tab sharing one CPU core',
  build(s) {
    const C = { new: 90, ready: 245, run: 400, wait: 555, term: 710 };
    [['new', '🆕 New', '#475569'], ['ready', '⏳ Ready', '#b45309'], ['run', '⚙️ Running', '#15803d'], ['wait', '💤 Waiting', '#7c3aed'], ['term', '🏁 Terminated', '#b91c1c']]
      .forEach(([k, l, c]) => s.bar('c' + k, C[k], 60, 140, 44, l, c));
    s.packet('pl', '🎬 Player', '#f472b6'); s.at('pl', [C.new, 130]);
    s.packet('ch', '🌐 Chrome', '#38bdf8'); s.at('ch', [C.run, 190]);
    s.tag('cpu', 400, 255, '🧠 CPU is running: Chrome', 'good');
    const E = [
      'You open the video player: OS creates the process and its PCB',
      'Setup done: Player joins the ready queue',
      '⏰ Timer interrupt: Chrome → Ready, Player dispatched',
      '💽 Player needs the next part of the movie file → Waiting',
      '✅ Disk read done → Player: Waiting → Ready (not Running!)',
      '⏰ Chrome\'s slice over → Chrome: Ready, Player: Running',
      '❎ You close the player → Terminated, PCB removed',
    ];
    E.forEach((t, i) => s.tag('e' + i, 400, 320, t, 'note'));
    s.tag('sum', 400, 385, 'One Running process per core · others Ready or Waiting', 'big');
    this.C = C;
  },
  steps: [
    { text: 'You are browsing in a <b>Chrome</b> tab, and Chrome is running. Now you open a <b>video player</b> to watch a movie. The OS creates the new process and its PCB. The player is in the <b>New</b> state.',
      run(s) { ['cnew', 'cready', 'crun', 'cwait', 'cterm', 'pl', 'ch', 'cpu', 'e0'].forEach(n => s.show(n)); s.hl('cnew'); } },
    { text: 'Setup is done and the player is loaded in RAM. It moves to <b>Ready</b> and waits in the ready queue, because Chrome is using the CPU.',
      async run(s, a) { s.hl('cnew', false); s.hide('e0'); s.show('e1'); await s.move('pl', [[90, 130], [245, 130]], 1100, a); } },
    { text: 'Chrome\'s time slice is over. The <b>timer interrupt</b> sends Chrome back to Ready, and the scheduler dispatches the player. Now the player is <b>Running</b>, decoding video frames.',
      async run(s, a) { s.hide('e1'); s.show('e2');
        await Promise.all([s.move('ch', [[400, 190], [245, 190]], 1200, a), s.move('pl', [[245, 130], [400, 130]], 1200, a)]); s.setText('cpu', '🧠 CPU is running: Player'); } },
    { text: 'The player needs the next part of the movie file from the disk. It cannot continue without it, so it moves to <b>Waiting</b>. The CPU is not wasted: Chrome is dispatched and runs meanwhile.',
      async run(s, a) { s.hide('e2'); s.show('e3');
        await Promise.all([s.move('pl', [[400, 130], [555, 130]], 1200, a), s.move('ch', [[245, 190], [400, 190]], 1200, a)]); s.setText('cpu', '🧠 CPU is running: Chrome'); } },
    { text: 'The disk read finishes. An interrupt tells the OS, and the player moves from Waiting to <b>Ready</b>. Not straight to Running, because Chrome still has the CPU.',
      async run(s, a) { s.hide('e3'); s.show('e4'); s.hl('cready'); await s.move('pl', [[555, 130], [245, 130]], 1300, a); } },
    { text: 'Chrome\'s time slice ends again. Chrome goes back to Ready, and the player is dispatched and <b>Running</b> again. The movie keeps playing smoothly.',
      async run(s, a) { s.hl('cready', false); s.hide('e4'); s.show('e5');
        await Promise.all([s.move('ch', [[400, 190], [245, 190]], 1200, a), s.move('pl', [[245, 130], [400, 130]], 1200, a)]); s.setText('cpu', '🧠 CPU is running: Player'); } },
    { text: 'The movie ends and you close the player. It moves to <b>Terminated</b>, and the OS frees its memory and removes its PCB. Chrome gets the CPU again.',
      async run(s, a) { s.hide('e5'); s.show('e6'); s.hl('cterm');
        await s.move('pl', [[400, 130], [710, 130]], 1300, a); await s.move('ch', [[245, 190], [400, 190]], 900, a); s.setText('cpu', '🧠 CPU is running: Chrome'); } },
    { text: 'This switching happens many times every second. At any moment, only <b>one</b> process per CPU core is Running. The others are Ready or Waiting. That is why both apps look like they run together.',
      run(s) { s.hl('cterm', false); s.show('sum'); } },
  ]
},
];
