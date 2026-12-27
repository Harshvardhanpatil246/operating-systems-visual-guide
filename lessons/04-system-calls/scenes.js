/* Lesson 4: System Calls: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-is-syscall',
  title: 'What is a system call? The app knocks on the kernel\'s door',
  build(s) {
    s.area('user', 400, 112, 740, 170, 'USER MODE: limited power (apps live here)', '');
    s.area('kern', 400, 285, 740, 120, 'KERNEL MODE: full power (the kernel lives here)', '');
    s.bar('hw', 400, 387, 740, 40, 'HARDWARE:  🗄️ Disk  ·  💾 RAM  ·  🖨️ Printer  ·  🌐 Network card', '#334155');
    s.node('app', 190, 120, '📝', 'Notepad', { w: 80, h: 60, iconSize: 28 });
    s.node('kernel', 400, 292, '⚙️', 'Kernel', { w: 90, h: 54, iconSize: 26 });
    s.tag('recall', 540, 120, 'Recall (Lesson 3): kernel = core of the OS', 'note');
    s.packet('direct', '💾 save (directly)', '#f87171');
    s.tag('blocked', 540, 120, '❌ Blocked! User mode cannot touch hardware', 'bad');
    s.packet('req', '📨 system call: save file', '#fbbf24');
    s.tag('def', 540, 120, 'System call = a program\'s request to the kernel', 'note');
    s.packet('work', '💾 writing file', '#38bdf8');
    s.packet('ok', '✅ done: saved', '#4ade80');
    s.tag('sum', 505, 120, 'System call = the app\'s door into the kernel', 'big');
  },
  steps: [
    { text: 'Quick recall from Lesson 3. The <b>kernel</b> is the core of the operating system. It runs in <b>kernel mode</b>, with full power over the hardware.',
      run(s) { ['kern', 'kernel', 'hw', 'recall'].forEach(n => s.show(n)); s.hl('kernel'); } },
    { text: 'Apps like Notepad run in <b>user mode</b>, with limited power. In user mode, a program is <b>not allowed</b> to touch the hardware.',
      run(s) { s.hl('kernel', false); s.hide('recall'); s.show('user'); s.show('app'); } },
    { text: 'Notepad wants to save a file on the disk. What if it tries to reach the disk <b>directly</b>?',
      async run(s, a) { s.at('direct', [190, 160]); s.show('direct'); await s.move('direct', [[190, 160], [190, 205]], 1000, a); } },
    { text: 'The CPU <b>blocks</b> it. Touching hardware is not allowed in user mode. This keeps the system safe.',
      run(s) { s.show('blocked'); } },
    { text: 'So Notepad does the right thing: it makes a <b>system call</b>. A system call is a program\'s <b>request to the kernel</b>: please do this job for me.',
      async run(s, a) { s.hide('direct'); s.hide('blocked'); s.show('def');
        s.at('req', 'app'); s.show('req'); await s.move('req', ['app', [190, 292], 'kernel'], 1500, a); s.hl('kernel'); } },
    { text: 'The kernel runs in kernel mode, so it <b>is</b> allowed to use the disk. It checks the request, and writes the file.',
      async run(s, a) { s.hide('req'); s.at('work', 'kernel'); s.show('work'); await s.move('work', ['kernel', [520, 292], [520, 352]], 1100, a); s.hl('hw'); } },
    { text: 'The kernel sends the result back: <b>done, file saved</b>. Notepad continues its work in user mode.',
      async run(s, a) { s.hide('work'); s.hl('hw', false); s.hl('kernel', false); s.at('ok', 'kernel'); s.show('ok');
        await s.move('ok', ['kernel', [190, 292], 'app'], 1400, a); } },
    { text: 'Remember the picture: a system call is the <b>only official door</b> from an app into the kernel. The app cannot walk in. It can only knock and ask.',
      run(s) { s.hide('ok'); s.hide('def'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'why-syscall',
  title: 'Why do we need system calls? One checked gate',
  build(s) {
    s.node('game', 170, 85, '🎮', 'Buggy game', { w: 80, h: 56, iconSize: 26 });
    s.node('bank', 630, 85, '🏦', 'Bank app', { w: 80, h: 56, iconSize: 26 });
    s.node('kernel', 400, 255, '⚙️', 'Kernel (checks every request)', { w: 96, h: 58, iconSize: 28 });
    s.node('disk', 170, 355, '🗄️', 'Disk: game files', { w: 76, h: 48, iconSize: 24 });
    s.node('mem', 630, 355, '🔐', 'Bank app\'s memory', { w: 76, h: 48, iconSize: 24 });
    s.packet('evil', '👀 read secrets', '#f87171');
    s.tag('steal', 400, 180, '💥 The game reads the bank app\'s password!', 'bad');
    s.tag('modes', 400, 180, 'Apps: USER mode   ·   Kernel: KERNEL mode', 'note');
    s.packet('req', '❓ read bank memory', '#fbbf24');
    s.tag('deny', 605, 255, '⛔ Permission denied', 'bad');
    s.packet('ok', '💾 save my score', '#4ade80');
    s.tag('allow', 190, 255, '✅ Allowed: own file', 'good');
    s.tag('sum', 400, 180, 'One checked gate = protection + convenience', 'big');
  },
  steps: [
    { text: 'Why do we need system calls? Imagine a computer where every app could touch the hardware and memory <b>directly</b>.',
      run(s) { ['game', 'bank', 'disk', 'mem'].forEach(n => s.show(n)); } },
    { text: 'A buggy or harmful game could read the bank app\'s memory and steal your password. Or wipe your files. <b>Nothing would stop it.</b>',
      async run(s, a) { s.at('evil', 'game'); s.show('evil'); await s.move('evil', ['game', [400, 225], 'mem'], 1600, a); s.hl('mem'); s.show('steal'); } },
    { text: 'So apps run in <b>user mode</b>, where hardware and other apps\' memory are off limits. Only the <b>kernel</b> runs in kernel mode.',
      run(s) { s.hide('evil'); s.hide('steal'); s.hl('mem', false); s.show('kernel'); s.show('modes'); } },
    { text: 'Now the game must <b>ask the kernel</b>, using a system call. The kernel looks at every request and asks: is this allowed?',
      async run(s, a) { s.hide('modes'); s.at('req', 'game'); s.show('req'); await s.move('req', ['game', 'kernel'], 1400, a); s.hl('kernel'); } },
    { text: 'Reading another app\'s memory is <b>not allowed</b>. The kernel refuses: <b>permission denied</b>. The bank app is safe.',
      run(s) { s.show('deny'); s.hl('bank'); } },
    { text: 'A normal request, like saving the game\'s own score file, is checked and <b>allowed</b>. The kernel writes it to the disk.',
      async run(s, a) { s.hide('req'); s.hl('bank', false); s.hl('kernel', false);
        s.at('ok', 'game'); s.show('ok'); await s.move('ok', ['game', 'kernel', 'disk'], 1800, a); s.show('allow'); s.hl('disk'); } },
    { text: 'So system calls give <b>one checked gate</b>. Every request is checked, which gives <b>protection</b>. And apps never need hardware code, which gives <b>convenience</b>.',
      run(s) { s.hide('ok'); s.hl('disk', false); s.show('sum'); s.hl('kernel'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'syscall-steps',
  title: 'How a system call works, step by step',
  build(s) {
    s.area('user', 400, 95, 760, 150, 'USER MODE', '');
    s.area('kern', 400, 285, 760, 150, 'KERNEL MODE', '');
    s.node('prog', 130, 105, '📄', 'Your program', { w: 76, h: 52, iconSize: 26 });
    s.node('lib', 400, 105, '📚', 'C library: read', { w: 76, h: 52, iconSize: 26 });
    s.tag('trap', 655, 105, '⚡ trap instruction', 'note');
    s.node('entry', 655, 290, '🚪', 'Kernel entry point', { w: 76, h: 52, iconSize: 26 });
    s.node('table', 400, 290, '📋', 'System call table', { w: 76, h: 52, iconSize: 26 });
    s.node('func', 130, 290, '⚙️', 'Kernel code for read', { w: 76, h: 52, iconSize: 26 });
    s.tag('mUser', 400, 395, '🟢 The CPU is in USER MODE', 'good');
    s.tag('mKern', 400, 395, '🟠 The CPU is in KERNEL MODE', 'note');
    s.packet('p', 'read the file', '#fbbf24');
    s.packet('res', '✅ data', '#4ade80');
    const S = [
      '1. The program calls a library function',
      '2. Call number + details go into CPU registers',
      '3. Trap: jump into the kernel, switch to kernel mode',
      '4. Look up the number in the system call table',
      '5. Check the request, then do the real work',
      '6. Return the result, switch back to user mode',
    ];
    S.forEach((t, i) => s.tag('s' + (i + 1), 400, 190, t, 'plain'));
    s.tag('cost', 400, 190, '⏱️ Two mode switches = extra time', 'big');
  },
  steps: [
    { text: 'Let\'s see exactly how a system call works. Your program wants to <b>read data from a file</b>.',
      run(s) { ['user', 'kern', 'prog', 'mUser'].forEach(n => s.show(n)); } },
    { text: '<b>Step 1.</b> The program calls a <b>library function</b>, for example read, from the C library. This is a normal function call, so we are still in user mode.',
      async run(s, a) { s.show('lib'); s.show('s1'); s.at('p', 'prog'); s.show('p'); await s.move('p', ['prog', 'lib'], 1200, a); } },
    { text: '<b>Step 2.</b> The library puts the <b>system call number</b> and the details, like which file and how many bytes, into <b>registers</b>. Registers are tiny, super fast storage boxes inside the CPU.',
      run(s) { s.hide('s1'); s.show('s2'); s.setText('p', 'number + details'); s.hl('lib'); } },
    { text: '<b>Step 3.</b> The library runs a special <b>trap</b> instruction. A trap is a software interrupt: it stops the program and jumps into the kernel. The CPU switches to <b>kernel mode</b>.',
      async run(s, a) { s.hl('lib', false); s.hide('s2'); s.show('s3'); s.show('trap'); s.show('entry');
        await s.move('p', ['lib', [655, 140], 'entry'], 1600, a); s.hide('mUser'); s.show('mKern'); s.hl('entry'); } },
    { text: '<b>Step 4.</b> The kernel looks up the number in the <b>system call table</b>, to find the right kernel code for this request.',
      async run(s, a) { s.hl('entry', false); s.hide('s3'); s.show('s4'); s.show('table'); await s.move('p', ['entry', 'table'], 1100, a); s.hl('table'); } },
    { text: '<b>Step 5.</b> The kernel <b>checks</b> that the request is valid and allowed. Then it does the real work: reading the data from the disk.',
      async run(s, a) { s.hl('table', false); s.hide('s4'); s.show('s5'); s.show('func'); await s.move('p', ['table', 'func'], 1100, a); s.hl('func'); } },
    { text: '<b>Step 6.</b> The kernel puts the result in a register, switches the CPU back to <b>user mode</b>, and returns. The program continues from its next line.',
      async run(s, a) { s.hide('p'); s.hl('func', false); s.hide('s5'); s.show('s6');
        s.at('res', 'func'); s.show('res'); await s.move('res', ['func', 'prog'], 1300, a); s.hide('mKern'); s.show('mUser'); s.hl('prog'); } },
    { text: 'Every trip into the kernel and back needs <b>two mode switches</b> and some checks. So a system call takes <b>more time</b> than a normal function call.',
      run(s) { s.hide('res'); s.hl('prog', false); s.hide('s6'); s.show('cost'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'types',
  title: 'The 5 types of system calls',
  build(s) {
    s.node('k', 400, 195, '⚙️', 'Kernel', { w: 100, h: 70, iconSize: 32 });
    const C = [
      ['c1', 400, 42, '⚙️ 1. Process control'],
      ['c2', 655, 130, '📁 2. File management'],
      ['c3', 655, 285, '🖨️ 3. Device management'],
      ['c4', 145, 285, 'ℹ️ 4. Information maintenance'],
      ['c5', 145, 130, '📨 5. Communication'],
    ];
    C.forEach(([id, x, y, t]) => { s.link('l' + id, 'k', [x, y]); s.tag(id, x, y, t, 'note'); });
    const D = [
      ['Create, run, end and wait for processes', 'Unix: fork · exec · exit · wait    |    Windows: CreateProcess · ExitProcess'],
      ['Create, open, read, write and close files', 'Unix: open · read · write · close    |    Windows: CreateFile · ReadFile · WriteFile'],
      ['Ask for a device, use it, control it, release it', 'Unix: ioctl · read · write    |    Windows: SetConsoleMode · ReadConsole'],
      ['Get or set system data: time, process number', 'Unix: getpid · alarm · sleep    |    Windows: GetCurrentProcessId · Sleep'],
      ['Let processes talk: pipes, shared memory', 'Unix: pipe · shmget · mmap    |    Windows: CreatePipe · MapViewOfFile'],
    ];
    D.forEach(([d, e], i) => { s.tag('d' + (i + 1), 400, 350, d); s.tag('e' + (i + 1), 400, 395, e, 'plain'); });
    s.tag('sum', 400, 370, 'Process · File · Device · Info · Communication', 'big');
  },
  steps: [
    { text: 'System calls are grouped into <b>five types</b>. Interviewers often ask: name the types of system calls, with examples.',
      run(s) { s.show('k'); s.hl('k'); } },
    { text: '<b>1. Process control.</b> Create, run, end, and wait for processes. Examples: fork, exec, exit and wait. Fork makes a copy of a running process; you will learn it fully in Lesson 11.',
      run(s) { s.hl('k', false); s.show('lc1'); s.show('c1'); s.show('d1'); s.show('e1'); } },
    { text: '<b>2. File management.</b> Create, open, read, write and close files. Examples: open, read, write and close.',
      run(s) { s.hide('d1'); s.hide('e1'); s.show('lc2'); s.show('c2'); s.show('d2'); s.show('e2'); } },
    { text: '<b>3. Device management.</b> Ask for a device, use it, send it control commands, and release it. Unix has a special device control call for this.',
      run(s) { s.hide('d2'); s.hide('e2'); s.show('lc3'); s.show('c3'); s.show('d3'); s.show('e3'); } },
    { text: '<b>4. Information maintenance.</b> Get or set system information: the time, the date, or your own process number. Also setting an alarm, or sleeping for some seconds.',
      run(s) { s.hide('d3'); s.hide('e3'); s.show('lc4'); s.show('c4'); s.show('d4'); s.show('e4'); } },
    { text: '<b>5. Communication.</b> Let processes talk to each other, using pipes, shared memory, or network connections. A pipe is a one way channel: one process writes, the other reads.',
      run(s) { s.hide('d4'); s.hide('e4'); s.show('lc5'); s.show('c5'); s.show('d5'); s.show('e5'); } },
    { text: 'Remember all five: <b>Process, File, Device, Information, Communication</b>. Some books add a sixth type, <b>protection</b>, for things like setting file permissions.',
      run(s) { s.hide('d5'); s.hide('e5'); ['lc1', 'lc2', 'lc3', 'lc4', 'lc5'].forEach(l => s.hl(l)); s.hl('k'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'api-vs-syscall',
  title: 'API (library function) vs system call: printf and Python open()',
  build(s) {
    s.bar('code', 400, 52, 680, 46, '🧑‍💻 YOUR CODE (C and Python)', '#7c3aed');
    s.bar('lib', 400, 160, 680, 46, '📚 LIBRARY / API (C library, Python runtime)', '#0e7490');
    s.bar('sc', 400, 268, 680, 46, '🚪 SYSTEM CALL (write, open)', '#b45309');
    s.bar('k', 400, 368, 680, 46, '⚙️ KERNEL (kernel mode) does the real work', '#334155');
    s.tag('api', 400, 106, 'API = ready-made functions you call in your code', 'note');
    s.packet('p', 'printf("Hi")', '#fbbf24');
    s.tag('pw', 150, 214, 'printf → write system call', 'good');
    s.packet('o', 'open("notes.txt")', '#f472b6');
    s.tag('oo', 620, 214, 'Python open() → open system call', 'good');
    s.tag('why', 400, 318, 'Library = easier + works on many OSes', 'note');
    s.tag('sum', 400, 318, 'API = what you call  ·  system call = the kernel door', 'big');
  },
  steps: [
    { text: 'Programmers almost never make system calls by hand. They call ready-made functions from a library. Such a set of functions is called an <b>API</b>, an application programming interface.',
      run(s) { s.show('code'); s.show('lib'); s.show('api'); } },
    { text: 'In C, you write printf to print Hi. Printf is a <b>library function</b>. It is <b>not</b> a system call.',
      async run(s, a) { s.at('p', [140, 52]); s.show('p'); await s.move('p', [[140, 52], [140, 160]], 1200, a); s.hl('lib'); } },
    { text: 'Printf formats your text, and then calls the <b>write system call</b> to send it out.',
      async run(s, a) { s.hl('lib', false); s.hide('api'); s.show('sc');
        await s.move('p', [[140, 160], [140, 268]], 1100, a); s.setText('p', 'write'); s.show('pw'); } },
    { text: 'The write system call enters the <b>kernel</b>, in kernel mode. The kernel sends the text to the screen.',
      async run(s, a) { s.show('k'); await s.move('p', [[140, 268], [140, 368]], 1100, a); s.hl('k'); } },
    { text: 'Python works the same way. When you call open on a file, Python\'s runtime makes the <b>open system call</b> for you.',
      async run(s, a) { s.hl('k', false); s.at('o', [660, 52]); s.show('o');
        await s.move('o', [[660, 52], [660, 160], [660, 268]], 1500, a); s.setText('o', 'open'); s.show('oo');
        await s.move('o', [[660, 268], [660, 368]], 900, a); } },
    { text: 'Why use a library? It is <b>easier</b>: no registers or traps. And it is <b>portable</b>: the same printf works on Linux, Windows and macOS. The library makes the right system call for each one.',
      run(s) { s.hide('p'); s.hide('o'); s.show('why'); } },
    { text: 'So: the <b>API</b> or library function is what <b>you</b> call. The <b>system call</b> is the real request into the kernel. One library function can make zero, one, or many system calls.',
      run(s) { s.hide('why'); s.show('sum'); s.hl('sc'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'python-read',
  title: 'Real-world example: the system calls behind a 3-line Python script',
  build(s) {
    s.area('user', 400, 105, 760, 160, 'USER MODE: your Python script', '');
    s.area('kern', 400, 300, 760, 150, 'KERNEL MODE: the kernel controls the disk and screen', '');
    s.node('py', 110, 100, '🐍', 'Python script', { w: 70, h: 52, iconSize: 26 });
    s.tag('c1', 470, 68, 'with open("notes.txt") as f:');
    s.tag('c2', 470, 104, 'text = f.read()');
    s.tag('c3', 470, 140, 'print(text)');
    s.packet('ptr', '▶', '#fbbf24');
    s.node('kernel', 130, 305, '⚙️', 'Kernel', { w: 80, h: 54, iconSize: 26 });
    s.node('disk', 450, 305, '🗄️', 'Disk: notes.txt', { w: 76, h: 50, iconSize: 24 });
    s.node('screen', 680, 305, '🖥️', 'Screen', { w: 76, h: 50, iconSize: 24 });
    s.tag('count', 400, 400, 'System calls so far: 0', 'plain');
    s.packet('sc', 'open', '#fbbf24');
    s.packet('back', '🎟️ file descriptor', '#4ade80');
    s.tag('sum', 400, 205, 'open → read → close → write', 'big');
  },
  steps: [
    { text: 'A real example. This small Python script opens the notes file, reads it, and prints it. Let\'s count the system calls it makes.',
      run(s) { ['user', 'kern', 'py', 'c1', 'c2', 'c3', 'kernel', 'disk', 'screen', 'count'].forEach(n => s.show(n)); } },
    { text: '<b>Line one: open.</b> Python asks the kernel to open the file, using the <b>open</b> system call. The kernel checks that the file exists and that you may read it.',
      async run(s, a) { s.at('ptr', [300, 68]); s.show('ptr'); s.setText('sc', 'open'); s.at('sc', 'py'); s.show('sc');
        await s.move('sc', ['py', [110, 205], 'kernel'], 1300, a); s.hl('kernel'); s.setText('count', 'System calls so far: 1  (open)'); } },
    { text: 'The kernel gives back a small number called a <b>file descriptor</b>. It works like a token number: the script uses it to name this open file.',
      async run(s, a) { s.hide('sc'); s.hl('kernel', false); s.setText('back', '🎟️ file descriptor'); s.at('back', 'kernel'); s.show('back');
        await s.move('back', ['kernel', [110, 205], 'py'], 1300, a); } },
    { text: '<b>Line two: read.</b> The <b>read</b> system call asks for the file\'s contents. The kernel reads the data from the disk and copies it to the script.',
      async run(s, a) { s.hide('back'); s.at('ptr', [360, 104]); s.setText('sc', 'read'); s.at('sc', 'py'); s.show('sc');
        await s.move('sc', ['py', [110, 205], 'kernel', 'disk'], 1500, a); s.hl('disk'); s.hide('sc');
        s.setText('back', '📄 file text'); s.at('back', 'disk'); s.show('back');
        await s.move('back', ['disk', 'kernel', [110, 205], 'py'], 1600, a); s.hl('disk', false);
        s.setText('count', 'System calls so far: 2  (open, read)'); } },
    { text: 'The with block ends here, so Python <b>closes</b> the file, using the <b>close</b> system call. The token is given back to the kernel.',
      async run(s, a) { s.hide('back'); s.setText('sc', 'close'); s.at('sc', 'py'); s.show('sc');
        await s.move('sc', ['py', [110, 205], 'kernel'], 1200, a); s.hide('sc');
        s.setText('count', 'System calls so far: 3  (open, read, close)'); } },
    { text: '<b>Line three: print.</b> Python\'s print uses the <b>write</b> system call. The kernel sends the text to the screen.',
      async run(s, a) { s.at('ptr', [390, 140]); s.setText('sc', 'write'); s.at('sc', 'py'); s.show('sc');
        await s.move('sc', ['py', [110, 205], 'kernel', 'screen'], 1700, a); s.hl('screen');
        s.setText('count', 'System calls so far: 4  (open, read, close, write)'); } },
    { text: 'So three simple lines needed at least <b>four system calls</b>: open, read, close and write. In reality Python makes a few more. On Linux, a tool called <b>strace</b> lists every system call a program makes.',
      run(s) { s.hide('sc'); s.hide('ptr'); s.hl('screen', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'vs-function',
  title: 'System call vs normal function call: a timeline',
  build(s) {
    s.tag('tf', 460, 70, 'Normal function call: stays in user mode', 'title');
    s.tag('lf', 75, 120, 'user mode', 'plain');
    s.bar('fa', 250, 120, 180, 38, 'your code', '#7c3aed');
    s.bar('fb', 390, 120, 90, 38, 'add()', '#a855f7');
    s.bar('fc', 530, 120, 180, 38, 'your code', '#7c3aed');
    s.tag('fast', 690, 120, '⚡ fast', 'good');
    s.tag('ts', 460, 200, 'System call: into the kernel and back', 'title');
    s.tag('lu', 75, 250, 'user mode', 'plain');
    s.tag('lk', 75, 320, 'kernel mode', 'plain');
    s.bar('s1', 250, 250, 180, 38, 'your code', '#7c3aed');
    s.bar('s2', 385, 320, 80, 38, 'switch', '#b45309');
    s.bar('s3', 505, 320, 150, 38, 'kernel work', '#334155');
    s.bar('s4', 625, 320, 80, 38, 'switch', '#b45309');
    s.bar('s5', 715, 250, 90, 38, 'your code', '#7c3aed');
    s.tag('axis', 460, 365, 'time →', 'plain');
    s.tag('sum', 430, 400, 'Slower, but it can do protected work', 'big');
  },
  steps: [
    { text: 'How is a system call different from a normal function call? Let\'s compare them on a timeline.',
      run(s) { s.show('tf'); s.show('lf'); s.show('axis'); } },
    { text: 'A normal function call, like your own add function, just jumps to other code inside your program. It stays in <b>user mode</b> the whole time. Fast and cheap.',
      async run(s, a) { s.show('fa'); await s.wait(400, a); s.show('fb'); await s.wait(400, a); s.show('fc'); s.show('fast'); } },
    { text: 'Now a system call. Your code runs in user mode, and then it needs the kernel, for example to read a file.',
      run(s) { s.show('ts'); s.show('lu'); s.show('lk'); s.show('s1'); } },
    { text: 'A <b>trap</b> switches the CPU into <b>kernel mode</b>. The program\'s state is saved, so it can continue later from the same place.',
      run(s) { s.show('s2'); s.hl('s2'); } },
    { text: 'The kernel <b>checks</b> the request and does the protected work, like reading the disk.',
      run(s) { s.hl('s2', false); s.show('s3'); s.hl('s3'); } },
    { text: 'Then the CPU switches back to <b>user mode</b>, and your code continues.',
      run(s) { s.hl('s3', false); s.show('s4'); s.show('s5'); s.hl('s4'); } },
    { text: 'So a system call takes <b>more time</b> than a function call, because of the mode switches and checks. But it can do what a normal function never can: use hardware and protected data.',
      run(s) { s.hl('s4', false); s.show('sum'); } },
  ]
},
];
