/* Lesson 10: Threads, Process vs Thread, Multithreading: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-is-thread',
  title: 'What is a thread? A path of execution inside a process',
  build(s) {
    s.tag('recall', 400, 40, 'Recall: process = a program in execution, with its own memory and PCB', 'note');
    s.tag('def', 400, 40, 'Thread = smallest unit of execution inside a process', 'big');
    s.area('proc', 400, 225, 620, 250, 'PROCESS: MS Word (a running program)', '');
    s.bar('code', 400, 165, 560, 34, 'Code:  line 1 · line 2 · line 3 · line 4 · line 5 · line 6', '#334155');
    s.packet('cur', '▶ next', '#fbbf24');
    s.bar('t1', 400, 222, 430, 34, '🧵 Thread 1 (main thread): handles your typing', '#7c3aed');
    s.bar('t2', 400, 270, 430, 34, '🧵 Thread 2: checks spelling', '#0e7490');
    s.bar('t3', 400, 318, 430, 34, '🧵 Thread 3: auto-saves the file', '#b45309');
    s.tag('single', 400, 390, 'Single-threaded process: one thread, so one job at a time', 'note');
    s.tag('multi', 400, 390, 'Multithreaded process: many threads, all inside the SAME process', 'good');
    s.tag('lwp', 400, 390, 'Also called a LIGHTWEIGHT PROCESS: cheap to create and to switch', 'note');
    s.tag('main', 400, 390, 'Every process has at least one thread: the MAIN thread', 'good');
  },
  steps: [
    { text: 'Quick recall from Lessons 7 to 9. A <b>process</b> is a program in execution. It has its own memory, and the OS keeps its details in a <b>PCB</b>.',
      run(s) { s.show('recall'); s.show('proc'); s.show('code'); } },
    { text: 'But who actually runs the code? The CPU follows the instructions <b>one by one</b>. This one path of execution is called a <b>thread</b>.',
      async run(s, a) { s.at('cur', [150, 165]); s.show('cur'); s.show('t1');
        await s.move('cur', [[150, 165], [650, 165]], 2200, a); } },
    { text: 'If the process has only one thread, it is a <b>single-threaded</b> process. It can do only one job at a time.',
      run(s) { s.hide('cur'); s.show('single'); } },
    { text: 'A process can also have <b>many threads</b>. In Word, one thread handles typing, one checks spelling, and one auto-saves. All of them live inside the same process.',
      run(s) { s.hide('single'); s.show('t2'); s.show('t3'); s.show('multi'); } },
    { text: 'So the definition: a <b>thread</b> is the <b>smallest unit of execution inside a process</b>. It is the unit the OS schedules on the CPU.',
      run(s) { s.hide('recall'); s.show('def'); } },
    { text: 'A thread is also called a <b>lightweight process</b>, because it uses the memory the process already has. So it is cheap to create and quick to switch.',
      run(s) { s.hide('multi'); s.show('lwp'); } },
    { text: 'And remember: <b>every process has at least one thread</b>. The first one is called the <b>main thread</b>.',
      run(s) { s.hide('lwp'); s.show('main'); s.hl('t1'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'why-threads',
  title: 'Why threads? Keeping MS Word smooth',
  build(s) {
    s.tag('sum', 400, 35, 'Threads = many jobs at the same time inside ONE program', 'big');
    s.node('user', 140, 110, '⌨️', 'You, typing', { w: 76, h: 56, iconSize: 28 });
    s.node('word', 660, 110, '📝', 'MS Word', { w: 76, h: 56, iconSize: 28 });
    s.packet('key', 'H e l l o', '#fbbf24');
    s.bar('one', 400, 225, 520, 36, '🧵 One thread:  saving… saving… saving…', '#7c3aed');
    s.tag('freeze', 400, 290, '😖 Window frozen: your keys must wait until saving ends', 'bad');
    s.bar('t1', 400, 215, 480, 34, '🧵 Thread 1: reads your typing', '#7c3aed');
    s.bar('t2', 400, 263, 480, 34, '🧵 Thread 2: checks spelling', '#0e7490');
    s.bar('t3', 400, 311, 480, 34, '🧵 Thread 3: auto-saves in the background', '#b45309');
    s.tag('smooth', 400, 380, '✅ Typing stays smooth while saving happens in the background', 'good');
    s.tag('whynot', 400, 380, '3 processes? 3 copies of the document + IPC to talk = heavy and slow', 'note');
    s.tag('shared', 400, 380, 'Threads share ONE memory, so they all see the same document', 'good');
  },
  steps: [
    { text: 'You are typing in <b>MS Word</b>. At the same time, Word must check spelling and auto-save your file.',
      async run(s, a) { s.show('user'); s.show('word'); s.at('key', 'user'); s.show('key');
        await s.move('key', ['user', 'word'], 1400, a); s.hide('key'); } },
    { text: 'Suppose Word had only <b>one thread</b>. You press save on a big file, and that single thread is busy saving.',
      run(s) { s.hide('key'); s.show('one'); } },
    { text: 'Now your typing must <b>wait</b>. The window freezes until saving finishes. Very annoying!',
      async run(s, a) { s.at('key', 'user'); s.show('key'); await s.move('key', ['user', [400, 110]], 1200, a); s.show('freeze'); } },
    { text: 'With <b>threads</b>, Word splits the work. Thread 1 reads your typing, thread 2 checks spelling, and thread 3 auto-saves.',
      run(s) { s.hide('key'); s.hide('one'); s.hide('freeze'); s.show('t1'); s.show('t2'); s.show('t3'); } },
    { text: 'Now your keys go straight through, even while saving runs. The app stays <b>responsive</b>.',
      async run(s, a) { s.at('key', 'user'); s.show('key'); await s.move('key', ['user', 'word'], 1400, a); s.hl('t1'); s.show('smooth'); } },
    { text: 'Why not use three separate <b>processes</b>? Each process has its own memory, so each needs its own copy of the document, and they must talk through IPC. Heavy and slow.',
      run(s) { s.hide('key'); s.hl('t1', false); s.hide('smooth'); s.show('whynot'); } },
    { text: 'Threads <b>share one memory</b>, so all of them see the same document directly. That is why we use threads: many jobs at once, inside one program.',
      run(s) { s.hide('whynot'); s.show('shared'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'shared-vs-own',
  title: 'What threads share, and what each thread owns',
  build(s) {
    s.tag('top', 400, 28, 'All threads see the same code, globals, heap and files', 'good');
    s.area('shared', 400, 115, 660, 100, 'SHARED by all threads of the process', '');
    s.packet('code', '📜 Code', '#93c5fd'); s.at('code', [150, 128]);
    s.packet('data', '🌐 Data (global variables)', '#93c5fd'); s.at('data', [330, 128]);
    s.packet('heap', '🧱 Heap', '#93c5fd'); s.at('heap', [505, 128]);
    s.packet('files', '📂 Open files', '#93c5fd'); s.at('files', [635, 128]);
    const X = [180, 400, 620];
    X.forEach((x, i) => {
      const n = i + 1;
      s.area('t' + n, x, 288, 200, 166, '🧵 Thread ' + n, '');
      s.packet('id' + n, 'Thread ID: ' + n, '#c4b5fd'); s.at('id' + n, [x, 248]);
      s.packet('pc' + n, 'Program counter', '#c4b5fd'); s.at('pc' + n, [x, 278]);
      s.packet('reg' + n, 'Registers', '#c4b5fd'); s.at('reg' + n, [x, 308]);
      s.packet('st' + n, 'Stack', '#c4b5fd'); s.at('st' + n, [x, 338]);
    });
    s.packet('clash1', '✏️ x = 5', '#f87171');
    s.packet('clash2', '✏️ x = 9', '#f87171');
    s.tag('race', 400, 400, '⚠️ Two threads change the same variable at once: race condition (Module 4)', 'bad');
    s.tag('trick', 400, 400, 'SHARED: code · data · heap · files  |  OWN: ID · PC · registers · stack', 'note');
  },
  steps: [
    { text: 'A process owns memory and resources: the <b>code</b>, which is its instructions; <b>data</b>, its global variables; the <b>heap</b>, memory taken while running; and its <b>open files</b>.',
      run(s) { ['shared', 'code', 'data', 'heap', 'files'].forEach(n => s.show(n)); } },
    { text: 'Now the process creates three threads. All of them <b>share</b> the code, the data, the heap and the open files. Nothing is copied.',
      run(s) { s.show('t1'); s.show('t2'); s.show('t3'); s.hl('shared'); s.show('top'); } },
    { text: 'But each thread does <b>different work</b>, so it needs a few things of its own. First, its own <b>thread ID</b>, a unique number.',
      run(s) { s.hl('shared', false); s.hide('top'); ['id1', 'id2', 'id3'].forEach(n => s.show(n)); } },
    { text: 'Its own <b>program counter</b>: the address of the next instruction. Thread 1 may be on line 10 while thread 2 is on line 50.',
      run(s) { ['pc1', 'pc2', 'pc3'].forEach(n => s.show(n)); } },
    { text: 'Its own <b>registers</b>: the small working slots inside the CPU. They are saved and loaded when the CPU switches between threads.',
      run(s) { ['reg1', 'reg2', 'reg3'].forEach(n => s.show(n)); } },
    { text: 'And its own <b>stack</b>: its local variables and the chain of function calls. Each thread is inside different functions, so one shared stack would mix them up.',
      run(s) { ['st1', 'st2', 'st3'].forEach(n => s.show(n)); } },
    { text: 'Danger! Because data is shared, two threads can change the <b>same variable at the same time</b> and get a wrong result. This is a <b>race condition</b>. We solve it in Module 4.',
      async run(s, a) { s.at('clash1', [180, 210]); s.at('clash2', [620, 210]); s.show('clash1'); s.show('clash2');
        await Promise.all([s.move('clash1', [[180, 210], [278, 160]], 1200, a), s.move('clash2', [[620, 210], [382, 160]], 1200, a)]);
        s.hl('data'); s.show('race'); } },
    { text: 'Remember the rule. <b>Shared</b>: code, data, heap and files. <b>Own</b>: thread ID, program counter, registers and stack.',
      run(s) { s.hide('clash1'); s.hide('clash2'); s.hl('data', false); s.hide('race'); s.show('trick'); s.show('top'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'process-vs-thread',
  title: 'Process vs thread: separate flats vs flatmates',
  build(s) {
    s.tag('lt', 210, 40, 'Two separate PROCESSES', 'title');
    s.tag('rt', 590, 40, 'ONE process with two THREADS', 'title');
    s.area('pa', 210, 140, 300, 110, 'Process 1: own memory', '');
    s.area('pb', 210, 275, 300, 110, 'Process 2: own memory', '');
    s.packet('ma', '📦 memory of P1', '#93c5fd'); s.at('ma', [210, 150]);
    s.packet('mb', '📦 memory of P2', '#93c5fd'); s.at('mb', [210, 277]);
    s.area('pt', 590, 208, 300, 246, 'Process 3', '');
    s.packet('mt', '📦 ONE shared memory', '#93c5fd'); s.at('mt', [590, 160]);
    s.packet('th1', '🧵 Thread 1', '#c4b5fd'); s.at('th1', [525, 250]);
    s.packet('th2', '🧵 Thread 2', '#c4b5fd'); s.at('th2', [655, 250]);
    s.link('lk1', [525, 236], [570, 174], { dashed: true });
    s.link('lk2', [655, 236], [610, 174], { dashed: true });
    s.packet('ipc', '✉️ IPC message', '#fbbf24');
    s.packet('boomA', '💥 crash', '#f87171'); s.at('boomA', [210, 312]);
    s.packet('boomB', '💥 crash', '#f87171'); s.at('boomB', [655, 290]);
    s.tag('cost', 400, 395, 'Create / switch: process = heavy (new memory, new PCB)  ·  thread = light', 'note');
    s.tag('comm', 400, 395, 'Talk: processes need IPC (slower)  ·  threads just use shared memory (fast)', 'note');
    s.tag('isoL', 210, 378, '✅ Process 1 keeps running', 'good');
    s.tag('isoR', 590, 378, '❌ Whole process dies, Thread 1 too', 'bad');
    s.tag('sum', 400, 395, 'Process = heavy and isolated  ·  Thread = light and sharing', 'big');
  },
  steps: [
    { text: 'On the left: two separate <b>processes</b>. Each has its <b>own memory</b>. Think of two separate flats.',
      run(s) { ['lt', 'pa', 'pb', 'ma', 'mb'].forEach(n => s.show(n)); } },
    { text: 'On the right: one process with two <b>threads</b>. Both threads use <b>one shared memory</b>. Think of flatmates in one flat.',
      run(s) { ['rt', 'pt', 'mt', 'th1', 'th2', 'lk1', 'lk2'].forEach(n => s.show(n)); } },
    { text: 'Creating a process is <b>heavy</b>: the OS must set up new memory and a new PCB. Creating a thread is <b>light</b>, and switching between threads is faster too.',
      run(s) { s.show('cost'); } },
    { text: 'To share data, processes need <b>IPC</b>, a message through the OS, which is slower. Threads simply read and write the <b>shared memory</b>.',
      async run(s, a) { s.hide('cost'); s.show('comm'); s.at('ipc', 'ma'); s.show('ipc');
        await s.move('ipc', ['ma', [380, 212], 'mb'], 1600, a); s.hl('mt'); } },
    { text: 'Now process 2 crashes. Process 1 is <b>not affected</b>, because its memory is separate. Processes are <b>isolated</b>.',
      run(s) { s.hide('ipc'); s.hl('mt', false); s.hide('comm'); s.show('boomA'); s.hl('pb'); s.show('isoL'); } },
    { text: 'But if thread 2 does something illegal, like a bad memory access, it can crash the <b>whole process</b>, and thread 1 dies with it. They share everything.',
      run(s) { s.show('boomB'); s.hl('pt'); s.show('isoR'); } },
    { text: 'Summary: a process is <b>heavy and isolated</b>. A thread is <b>light and sharing</b>. That trade-off is the answer to the process versus thread question.',
      run(s) { s.hide('isoL'); s.hide('isoR'); s.hl('pb', false); s.hl('pt', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'concurrency-parallelism',
  title: 'Concurrency vs parallelism',
  build(s) {
    s.tag('h1', 400, 40, 'CONCURRENCY: 1 core, tasks take turns', 'title');
    s.node('core1', 80, 110, '🧠', 'Core 1', { w: 64, h: 44, iconSize: 22 });
    const C1 = '#7c3aed', C2 = '#0e7490';
    for (let i = 0; i < 8; i++) s.bar('a' + i, 194 + i * 72, 110, 68, 34, i % 2 ? 'T2' : 'T1', i % 2 ? C2 : C1);
    s.tag('n1', 400, 172, 'Looks simultaneous, but only ONE task runs at any instant', 'note');
    s.tag('cook', 400, 172, '👨‍🍳 One cook switching between dishes  vs  👨‍🍳👨‍🍳 two cooks cooking together', 'note');
    s.tag('sum', 400, 172, 'Concurrency = taking turns · Parallelism = truly together', 'big');
    s.tag('h2', 400, 222, 'PARALLELISM: 2 cores, tasks run at the same instant', 'title');
    s.node('coreA', 80, 280, '🧠', 'Core 1', { w: 64, h: 44, iconSize: 22 });
    s.node('coreB', 80, 365, '🧠', 'Core 2', { w: 64, h: 44, iconSize: 22 });
    for (let i = 0; i < 8; i++) { s.bar('b' + i, 194 + i * 72, 280, 68, 34, 'T1', C1); s.bar('c' + i, 194 + i * 72, 365, 68, 34, 'T2', C2); }
  },
  steps: [
    { text: '<b>Concurrency</b> means many tasks make progress in the <b>same period of time</b>. On a single core, they do it by <b>taking turns</b>.',
      run(s) { s.show('h1'); s.show('core1'); } },
    { text: 'Thread 1 runs for a moment, then thread 2, then thread 1 again. The OS switches between them very fast.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.show('a' + i); await s.wait(300, a); } } },
    { text: 'To you it looks simultaneous, but at any single instant, <b>only one</b> task is running on that core.',
      run(s) { s.show('n1'); } },
    { text: '<b>Parallelism</b> means tasks run at the <b>exact same instant</b>. For that you need <b>more than one core</b>.',
      run(s) { s.show('h2'); s.show('coreA'); s.show('coreB'); } },
    { text: 'Thread 1 runs on core 1 while thread 2 runs on core 2, truly together.',
      async run(s, a) { for (let i = 0; i < 8; i++) { s.show('b' + i); s.show('c' + i); await s.wait(250, a); } } },
    { text: 'An easy picture: <b>concurrency</b> is one cook switching between two dishes. <b>Parallelism</b> is two cooks, each cooking one dish.',
      run(s) { s.hide('n1'); s.show('cook'); } },
    { text: 'So multithreading gives <b>concurrency</b> on one core, and real <b>parallelism</b> on many cores.',
      run(s) { s.hide('cook'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'user-kernel-threads',
  title: 'User-level vs kernel-level threads and the 3 models',
  build(s) {
    s.area('us', 400, 115, 680, 140, 'USER SPACE: your program and its thread library', '');
    s.area('ks', 400, 310, 680, 120, '', '');
    s.tag('ksT', 160, 268, 'KERNEL SPACE: the OS kernel', 'plain');
    const X = [250, 400, 550];
    X.forEach((x, i) => {
      s.packet('u' + (i + 1), '🧵 User thread ' + (i + 1), '#c4b5fd'); s.at('u' + (i + 1), [x, 140]);
      s.packet('k' + (i + 1), '⚙️ Kernel thread ' + (i + 1), '#93c5fd'); s.at('k' + (i + 1), [x, 325]);
    });
    const L = (id, x1, x2) => s.link(id, [x1, 154], [x2, 311]);
    L('m1', 250, 400); L('m2', 400, 400); L('m3', 550, 400);   // many-to-one
    L('o1', 250, 250); L('o3', 550, 550);                      // one-to-one (with m2 as the middle link)
    L('n2', 400, 250);                                          // many-to-many extra link
    s.tag('blk', 250, 100, '⏳ waiting for disk', 'bad');
    s.tag('ult', 400, 400, 'User-level threads: managed by a library, the kernel sees only ONE thread', 'note');
    s.tag('ultBad', 400, 400, '❌ One thread blocks (waits for I/O), so the whole process waits', 'bad');
    s.tag('klt', 400, 400, 'Kernel-level threads: the kernel knows and schedules each one', 'good');
    s.tag('kltGood', 400, 400, '✅ One waits, others keep running, and they can use many cores', 'good');
    s.tag('m2m', 400, 400, 'Many-to-many: many user threads share a smaller set of kernel threads', 'note');
    s.tag('sum', 400, 400, 'Many-to-one · One-to-one (Linux, Windows) · Many-to-many', 'big');
  },
  steps: [
    { text: 'Who manages the threads? There are two answers: a <b>thread library</b> inside your program, in user space, or the <b>OS kernel</b> itself.',
      run(s) { s.show('us'); s.show('ks'); s.show('ksT'); } },
    { text: '<b>User-level threads</b> are managed by the library. Creating and switching them is very fast, because the kernel is not involved. But the kernel sees only <b>one</b> thread. This mapping is called <b>many-to-one</b>.',
      run(s) { ['u1', 'u2', 'u3', 'k2', 'm1', 'm2', 'm3', 'ult'].forEach(n => s.show(n)); } },
    { text: 'The problem: if one user thread makes a <b>blocking call</b>, like waiting for the disk, the kernel blocks its only thread. So the <b>whole process</b> waits. It also cannot use many cores.',
      run(s) { s.hide('ult'); s.show('blk'); s.hl('m1'); s.hl('m2'); s.hl('m3'); s.show('ultBad'); } },
    { text: '<b>Kernel-level threads</b> are managed by the OS kernel. Each user thread gets its own kernel thread. This is the <b>one-to-one</b> model.',
      run(s) { s.hide('blk'); s.hide('ultBad'); ['m1', 'm2', 'm3'].forEach(n => s.hl(n, false)); s.hide('m1'); s.hide('m3');
        ['k1', 'k3', 'o1', 'o3', 'klt'].forEach(n => s.show(n)); } },
    { text: 'Now if one thread waits for the disk, the others keep running, and they can run on different cores. The cost: creating and switching is slower, since the kernel is involved. Linux and Windows use this model.',
      run(s) { s.hide('klt'); s.show('kltGood'); s.hl('o1'); s.hl('m2'); s.hl('o3'); } },
    { text: 'The third model is <b>many-to-many</b>: many user threads are shared over a smaller or equal number of kernel threads. It balances both, but it is complex to build.',
      run(s) { s.hide('kltGood'); ['o1', 'm2', 'o3'].forEach(n => s.hl(n, false)); s.hide('m2'); s.hide('k2'); s.show('n2'); s.show('m2m'); } },
    { text: 'Remember the three models: <b>many-to-one</b>, <b>one-to-one</b>, and <b>many-to-many</b>. For interviews, the user-level versus kernel-level difference matters most.',
      run(s) { s.hide('m2m'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'web-server',
  title: 'Real-world example: a bank web server with many threads',
  build(s) {
    [['c1', 90], ['c2', 210], ['c3', 330]].forEach(([id, y], i) =>
      s.node(id, 90, y, '📱', 'Customer ' + (i + 1), { w: 64, h: 46, iconSize: 24 }));
    s.area('srv', 500, 210, 440, 330, 'WEB SERVER PROCESS (a bank website)', '');
    s.packet('main', '👂 Main thread: accepts requests', '#fbbf24'); s.at('main', [500, 90]);
    s.packet('w1', '🧵 Worker 1: serves customer 1', '#c4b5fd'); s.at('w1', [500, 150]);
    s.packet('w2', '🧵 Worker 2: serves customer 2', '#c4b5fd'); s.at('w2', [500, 200]);
    s.packet('w3', '🧵 Worker 3: serves customer 3', '#c4b5fd'); s.at('w3', [500, 250]);
    s.bar('sh', 500, 320, 380, 34, '📂 Shared: code, data, open files', '#0e7490');
    s.packet('r1', 'request', '#4ade80'); s.packet('r2', 'request', '#4ade80'); s.packet('r3', 'request', '#4ade80');
    s.tag('wait', 400, 402, '❌ One thread: customers 2 and 3 wait in line', 'bad');
    s.tag('cheap', 400, 402, '✅ New threads are cheap: they share the server\'s memory', 'good');
    s.tag('pool', 400, 402, '🟢 Real servers keep ready threads in a THREAD POOL', 'note');
    s.tag('sum', 400, 402, 'One process, many threads = many customers served together', 'big');
  },
  steps: [
    { text: 'A bank\'s web server receives requests from many customers <b>at the same time</b>. The server is one process, with a <b>main thread</b> that accepts requests.',
      run(s) { ['c1', 'c2', 'c3', 'srv', 'main'].forEach(n => s.show(n)); } },
    { text: 'With only <b>one thread</b>, the server handles customer 1 first. Customers 2 and 3 must wait in line.',
      async run(s, a) { s.at('r1', 'c1'); s.show('r1'); await s.move('r1', ['c1', [340, 90]], 1400, a); s.show('wait'); s.hl('c2'); s.hl('c3'); } },
    { text: 'With <b>multithreading</b>, the main thread gives each request to its own <b>worker thread</b>. All three customers are served together.',
      async run(s, a) { s.hide('wait'); s.hl('c2', false); s.hl('c3', false); s.hide('r1');
        ['w1', 'w2', 'w3'].forEach(n => s.show(n));
        [['r1', 'c1'], ['r2', 'c2'], ['r3', 'c3']].forEach(([r, c]) => { s.at(r, c); s.show(r); });
        await Promise.all([s.move('r1', ['c1', [330, 150]], 1300, a), s.move('r2', ['c2', [330, 200]], 1300, a), s.move('r3', ['c3', [330, 250]], 1300, a)]); } },
    { text: 'All workers <b>share</b> the server\'s code, data and open files. So creating a new thread is cheap, much cheaper than a new process.',
      run(s) { s.show('sh'); s.hl('sh'); s.show('cheap'); } },
    { text: 'Each worker sends its answer back to its own customer.',
      async run(s, a) { s.hl('sh', false); s.hide('cheap'); ['r1', 'r2', 'r3'].forEach(r => s.setText(r, '✅ page'));
        await Promise.all([s.move('r1', [[330, 150], 'c1'], 1300, a), s.move('r2', [[330, 200], 'c2'], 1300, a), s.move('r3', [[330, 250], 'c3'], 1300, a)]); } },
    { text: 'Real servers often keep a ready group of threads, called a <b>thread pool</b>, so they do not create a new thread for every request.',
      run(s) { ['r1', 'r2', 'r3'].forEach(r => s.hide(r)); s.show('pool'); } },
    { text: 'Summary: <b>one process, many threads</b>, so many customers are served together, quickly and cheaply.',
      run(s) { s.hide('pool'); s.show('sum'); } },
  ]
},
];
