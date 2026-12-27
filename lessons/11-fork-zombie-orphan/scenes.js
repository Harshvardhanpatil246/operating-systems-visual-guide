/* Lesson 11: fork(), Zombie and Orphan Processes: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'process-tree',
  title: 'Parent and child processes: the process tree',
  build(s) {
    s.node('sysd', 250, 50, '⚙️', '', { w: 84, h: 48, iconSize: 24 });
    s.tag('sysdL', 115, 50, 'systemd (init) · ID 1', 'plain');
    s.node('term', 250, 150, '🖥️', '', { w: 84, h: 48, iconSize: 24 });
    s.tag('termL', 140, 150, 'Terminal app', 'plain');
    s.node('svc', 480, 150, '🧩', '', { w: 84, h: 48, iconSize: 24 });
    s.tag('svcL', 480, 192, 'Other services', 'plain');
    s.node('bash', 250, 250, '🐚', '', { w: 84, h: 48, iconSize: 24 });
    s.tag('bashL', 140, 250, 'bash shell', 'plain');
    s.node('prog', 250, 350, '📄', '', { w: 84, h: 48, iconSize: 24 });
    s.tag('progL', 140, 350, 'Your program', 'plain');
    s.link('l1', [250, 74], [250, 126]);
    s.link('l2', [270, 74], [460, 126]);
    s.link('l3', [250, 174], [250, 226]);
    s.link('l4', [250, 274], [250, 326]);
    s.tag('first', 560, 50, 'First process, started by the kernel at boot', 'note');
    s.tag('idB', 395, 250, 'ID 500 · parent: the terminal', 'plain');
    s.tag('idP', 400, 350, 'ID 501 · parent ID: 500', 'good');
    s.tag('par', 630, 250, '👨 Parent = the process that creates', 'note');
    s.tag('chi', 630, 300, '👶 Child = the new process', 'note');
    s.tag('sum', 610, 395, 'Parent → child = process tree', 'big');
  },
  steps: [
    { text: 'Every process is <b>created by another process</b>. At boot, the kernel starts the very first one, called <b>init</b>. On most modern Linux systems, init is <b>systemd</b>, and it gets <b>process ID 1</b>.',
      run(s) { ['sysd', 'sysdL', 'first'].forEach(n => s.show(n)); s.hl('sysd'); } },
    { text: 'Systemd then starts other processes: background services, the login screen, and apps like your terminal.',
      run(s) { s.hl('sysd', false); s.hide('first'); ['term', 'termL', 'svc', 'svcL', 'l1', 'l2'].forEach(n => s.show(n)); } },
    { text: 'You open the terminal, and it starts the <b>shell</b>, bash. The process that creates is called the <b>parent</b>. The new process is called the <b>child</b>.',
      run(s) { ['bash', 'bashL', 'l3', 'par', 'chi'].forEach(n => s.show(n)); s.hl('term'); s.hl('bash'); } },
    { text: 'Now you run your program from bash. Bash is the <b>parent</b>, and your program is its <b>child</b>.',
      run(s) { s.hl('term', false); ['prog', 'progL', 'l4'].forEach(n => s.show(n)); s.hl('prog'); } },
    { text: 'Every process has its <b>own process ID</b>, and it also remembers its <b>parent\'s ID</b>. Here bash has ID 500, and your program has ID 501, with parent 500.',
      run(s) { s.show('idB'); s.show('idP'); } },
    { text: 'All these parent and child links form a family tree, called the <b>process tree</b>, with systemd at the top. On Linux, the pstree command draws it.',
      run(s) { s.hl('bash', false); s.hl('prog', false); s.hide('par'); s.hide('chi'); s.show('sum'); s.hl('sysd'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fork-basics',
  title: 'fork(): copy the process, two return values',
  build(s) {
    s.tag('title', 400, 30, 'fork = make a copy of the calling process', 'title');
    s.node('par', 200, 120, '📄', 'Parent · ID 1234', { w: 90, h: 60, iconSize: 28 });
    s.node('chi', 600, 120, '📄', 'Child · ID 1235', { w: 90, h: 60, iconSize: 28 });
    s.tag('pv', 200, 200, 'memory: x = 5');
    s.tag('cv', 600, 200, 'memory: x = 5');
    s.packet('copy', '📋 copy', '#fbbf24');
    s.tag('pr', 200, 250, 'fork returned 1235 (child\'s ID)', 'good');
    s.tag('cr', 600, 250, 'fork returned 0', 'note');
    s.tag('own', 600, 250, 'own ID · own separate memory', 'plain');
    s.tag('cont', 400, 310, '▶ Both continue from the line after fork', 'note');
    s.tag('sep', 400, 310, 'Child changed x. Parent still has x = 5', 'note');
    s.tag('fail', 400, 375, '❌ If fork fails: returns −1, no child is created', 'bad');
  },
  steps: [
    { text: 'A process is running, with process ID 1234. In its memory, a variable x is 5. Now it calls the <b>fork</b> system call.',
      run(s) { s.show('par'); s.show('pv'); s.hl('par'); } },
    { text: 'Fork <b>creates a new process by copying</b> the calling process. The caller is the <b>parent</b>. The copy is the <b>child</b>.',
      async run(s, a) { s.hl('par', false); s.show('title'); s.at('copy', 'par'); s.show('copy');
        await s.move('copy', ['par', 'chi'], 1300, a); s.hide('copy'); s.show('chi'); s.show('cv'); s.hl('chi'); } },
    { text: 'The child has the same code, and the same values, so x is 5 there too. But it gets its <b>own process ID</b>, 1235, and its <b>own separate memory</b>.',
      run(s) { s.show('own'); } },
    { text: 'Fork is called once, but it <b>returns twice</b>. In the <b>parent</b>, fork returns the <b>child\'s process ID</b>, here 1235.',
      run(s) { s.hl('chi', false); s.show('pr'); s.hl('par'); } },
    { text: 'In the <b>child</b>, fork returns <b>zero</b>. Remember: zero means "you are the child".',
      run(s) { s.hl('par', false); s.hide('own'); s.show('cr'); s.hl('chi'); } },
    { text: 'Both processes continue from the <b>line right after fork</b>, not from the start. The program checks the return value, so the parent and child can do different jobs.',
      run(s) { s.hl('chi', false); s.show('cont'); } },
    { text: 'Their memory is separate. If the child changes x to 6, the parent\'s x is <b>still 5</b>. A change in one never affects the other.',
      run(s) { s.hide('cont'); s.setText('cv', 'memory: x = 6'); s.show('sep'); s.hl('chi'); } },
    { text: 'And if fork <b>fails</b>, for example because there are too many processes, it returns <b>minus one</b> in the parent, and no child is created.',
      run(s) { s.hl('chi', false); s.show('fail'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fork-tree',
  title: 'Numerical: three forks in a row, how many times is hello printed?',
  build(s) {
    s.tag('code', 400, 24, 'fork();   fork();   fork();   printf("hello");', 'title');
    const L0 = [[400, 'P']];
    const L1 = [[200, 'P'], [600, 'C1']];
    const L2 = [[100, 'P'], [300, 'C2'], [500, 'C1'], [700, 'C3']];
    const L3 = [[50, 'P'], [150, 'C4'], [250, 'C2'], [350, 'C5'], [450, 'C1'], [550, 'C6'], [650, 'C3'], [750, 'C7']];
    const Y = [72, 160, 245, 325];
    const lv = [L0, L1, L2, L3];
    lv.forEach((L, d) => L.forEach(([x, n], i) => {
      if (d > 0) { const px = lv[d - 1][Math.floor(i / 2)][0]; s.link(`k${d}${i}`, [px, Y[d - 1] + 13], [x, Y[d] - 13]); }
      s.tag(`n${d}${i}`, x, Y[d], n, i % 2 === 1 ? 'note' : '');
    }));
    for (let i = 0; i < 8; i++) s.tag('h' + i, 50 + 100 * i, 358, 'hello', 'good');
    s.tag('cnt', 400, 397, 'Processes: 1', 'plain');
    s.tag('sum', 400, 399, 'n forks → 2ⁿ processes, 2ⁿ − 1 children', 'big');
  },
  steps: [
    { text: 'A classic test question. A program calls fork three times in a row, and then prints hello. <b>How many times is hello printed?</b> We start with one process, P.',
      run(s) { s.show('code'); s.show('n00'); s.show('cnt'); } },
    { text: '<b>Fork 1.</b> Only P exists, so only P runs it. P continues on the left, and its new child C1 appears on the right. Now there are <b>2</b> processes.',
      run(s) { ['k10', 'k11', 'n10', 'n11'].forEach(n => s.show(n)); s.setText('cnt', 'After fork 1: 2 processes'); } },
    { text: '<b>Fork 2.</b> Now <b>both</b> P and C1 run the second fork. Each one makes one new child. 2 becomes <b>4</b>.',
      run(s) { for (let i = 0; i < 4; i++) { s.show('k2' + i); s.show('n2' + i); } s.setText('cnt', 'After fork 2: 4 processes'); } },
    { text: '<b>Fork 3.</b> All four processes run the third fork, and each makes one child. 4 becomes <b>8</b>. Each fork <b>doubles</b> the number of processes.',
      run(s) { for (let i = 0; i < 8; i++) { s.show('k3' + i); s.show('n3' + i); } s.setText('cnt', 'After fork 3: 8 processes'); } },
    { text: 'Now every one of the 8 processes runs the print line. So hello is printed <b>8 times</b>.',
      run(s) { for (let i = 0; i < 8; i++) s.show('h' + i); s.setText('cnt', '8 processes → hello printed 8 times'); } },
    { text: 'How many of them are <b>children</b>? All except the original P. So 8 minus 1, which is <b>7 child processes</b>. The GATE 2012 exam asked exactly this.',
      run(s) { s.setText('cnt', 'Total = 2 × 2 × 2 = 8  ·  children = 8 − 1 = 7'); } },
    { text: 'The rule: with <b>n forks in a row</b>, you get <b>2 to the power n</b> processes, and <b>2 to the power n, minus 1</b> children. One fork gives 2, two give 4, three give 8, four give 16.',
      run(s) { s.hide('cnt'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fork-exec-wait',
  title: 'fork + exec + wait: how the shell runs a command',
  build(s) {
    s.tag('term', 400, 30, 'Terminal:  $ ls', 'title');
    s.node('bash', 170, 135, '🐚', 'bash · ID 500', { w: 90, h: 60, iconSize: 28 });
    s.node('copy', 600, 135, '🐚', 'copy of bash · ID 501', { w: 90, h: 60, iconSize: 28 });
    s.node('ls', 600, 135, '📂', 'ls program · ID 501', { w: 90, h: 60, iconSize: 28 });
    s.packet('fk', '📋 fork', '#fbbf24');
    s.packet('st', '✅ exit status 0', '#4ade80');
    s.tag('wt', 170, 225, '⏳ wait: waiting for the child', 'note');
    s.tag('out', 600, 225, 'prints: Desktop  notes.txt', 'good');
    const S = [
      '1. fork: make a copy of the shell (new process)',
      '2. exec: replace the copy\'s program with ls (same ID)',
      '3. wait: the parent waits for the child',
      '4. exit: the child ends, its status goes to the parent',
    ];
    S.forEach((t, i) => s.tag('s' + (i + 1), 400, 295, t, 'plain'));
    s.tag('sum', 400, 345, 'fork = new process · exec = new program · wait = collect result', 'big');
    s.tag('win', 400, 395, 'Windows: one call, CreateProcess, does both jobs', 'note');
  },
  steps: [
    { text: 'A real example. You type the list command, ls, in a Linux terminal. The <b>shell</b>, bash, reads your command. Bash is a process too, with ID 500.',
      run(s) { s.show('term'); s.show('bash'); s.hl('bash'); } },
    { text: '<b>Step 1: fork.</b> Bash calls fork and makes a <b>copy of itself</b>. The child is a new process, with ID 501.',
      async run(s, a) { s.hl('bash', false); s.show('s1'); s.at('fk', 'bash'); s.show('fk');
        await s.move('fk', ['bash', 'copy'], 1200, a); s.hide('fk'); s.show('copy'); } },
    { text: '<b>Step 2: exec.</b> The child calls exec. Exec <b>replaces the program</b> inside the process with the ls program. The process ID stays the same, 501. Exec does not create a new process.',
      run(s) { s.hide('s1'); s.show('s2'); s.hide('copy'); s.show('ls'); s.hl('ls'); } },
    { text: '<b>Step 3: wait.</b> Meanwhile, the parent calls <b>wait</b>. It pauses until its child has finished.',
      run(s) { s.hl('ls', false); s.hide('s2'); s.show('s3'); s.show('wt'); s.hl('bash'); } },
    { text: 'The ls program runs and prints the list of files on the screen.',
      run(s) { s.hl('bash', false); s.show('out'); s.hl('ls'); } },
    { text: '<b>Step 4: exit.</b> Ls finishes with exit status zero, which means success. The parent\'s wait returns, and it <b>collects the child\'s exit status</b>.',
      async run(s, a) { s.hl('ls', false); s.hide('s3'); s.show('s4'); s.at('st', 'ls'); s.show('st');
        await s.move('st', ['ls', 'bash'], 1300, a); s.hide('ls'); s.hide('out'); s.hide('wt'); s.hl('bash'); } },
    { text: 'Bash shows the prompt again, ready for your next command. Fork gives a <b>new process</b>, exec gives it a <b>new program</b>, and wait <b>collects the result</b>. The shell itself stays alive.',
      run(s) { s.hide('st'); s.hide('s4'); s.setText('term', 'Terminal:  $ _'); s.show('sum'); } },
    { text: 'Windows works differently. It has no fork. One call, <b>CreateProcess</b>, creates the new process and loads the program together.',
      run(s) { s.hl('bash', false); s.show('win'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'zombie',
  title: 'Zombie process: the child is dead, the parent has not called wait',
  build(s) {
    s.node('par', 150, 105, '📄', 'Parent · ID 1234', { w: 86, h: 56, iconSize: 26 });
    s.node('chi', 150, 275, '📄', 'Child · ID 1235', { w: 86, h: 56, iconSize: 26 });
    s.node('zom', 150, 275, '🧟', 'Zombie · ID 1235', { w: 86, h: 56, iconSize: 26 });
    s.link('pc', [150, 160], [150, 247]);
    s.tag('busy', 290, 105, '😴 busy: no wait', 'note');
    s.tag('ex', 290, 275, '✖ exit(0)', 'bad');
    s.area('tbl', 565, 200, 370, 270, 'PROCESS TABLE (the kernel\'s list)', '');
    s.tag('r1', 565, 120, '1234  parent   running');
    s.tag('r2', 565, 160, '1235  child    running');
    s.tag('r2z', 565, 160, '1235  child    Z  <defunct>', 'bad');
    s.tag('keep', 565, 215, 'Kept: ID · exit status · CPU time used', 'note');
    s.tag('ps', 565, 260, 'The ps command shows:  Z  <defunct>', 'plain');
    s.tag('kill', 565, 305, 'kill does nothing: it is already dead', 'bad');
    s.packet('st', '📨 exit status', '#4ade80');
    s.tag('reap', 565, 160, '✅ entry removed (reaped)', 'good');
    s.tag('many', 565, 270, 'Many zombies → table full → no new process', 'bad');
    s.tag('sum', 400, 385, 'Avoid zombies: the parent must call wait', 'big');
  },
  steps: [
    { text: 'A parent process has created a child. Both are running. The kernel\'s <b>process table</b>, its list of all processes, has one entry for each.',
      run(s) { ['par', 'chi', 'pc', 'tbl', 'r1', 'r2'].forEach(n => s.show(n)); } },
    { text: 'The child finishes its work and exits. Its memory and code are freed.',
      run(s) { s.show('ex'); s.hide('chi'); s.show('zom'); s.hl('zom'); } },
    { text: 'But the parent is busy, and it has <b>not called wait</b>. So the child\'s entry <b>stays in the process table</b>. A finished child like this is called a <b>zombie</b>, or defunct process.',
      run(s) { s.hl('zom', false); s.show('busy'); s.hide('r2'); s.show('r2z'); } },
    { text: 'Why keep the entry? The kernel keeps a small record: the child\'s ID, its <b>exit status</b>, and how much CPU time it used. The parent may still want to read it.',
      run(s) { s.show('keep'); } },
    { text: 'On Linux, the ps command shows a zombie with the state <b>Z</b>, and the word <b>defunct</b>.',
      run(s) { s.show('ps'); } },
    { text: 'You <b>cannot kill</b> a zombie. It is already dead. The kill command does nothing to it.',
      run(s) { s.show('kill'); } },
    { text: 'The fix: the parent calls <b>wait</b>. It reads the child\'s exit status, and the kernel removes the entry. Removing a zombie like this is called <b>reaping</b>.',
      async run(s, a) { s.hide('busy'); s.hide('keep'); s.hide('ps'); s.hide('kill'); s.hide('ex');
        s.at('st', 'zom'); s.show('st'); await s.move('st', ['zom', 'par'], 1300, a); s.hide('st');
        s.hide('zom'); s.hide('pc'); s.hide('r2z'); s.show('reap'); s.hl('par'); } },
    { text: 'A few zombies are harmless. But <b>many</b> zombies fill the process table, and then <b>no new process can be created</b>. So a parent should always <b>wait</b> for its children.',
      run(s) { s.hl('par', false); s.show('many'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'orphan',
  title: 'Orphan process: the parent dies first, init adopts the child',
  build(s) {
    s.node('sysd', 130, 90, '⚙️', 'systemd (init) · ID 1', { w: 90, h: 56, iconSize: 26 });
    s.node('par', 440, 90, '📄', 'Parent · ID 1234', { w: 90, h: 56, iconSize: 26 });
    s.tag('dead', 440, 90, '✖ parent finished', 'bad');
    s.node('chi', 440, 255, '📄', 'Child · ID 1235 (running)', { w: 90, h: 56, iconSize: 26 });
    s.link('pc', [440, 146], [440, 227]);
    s.link('ad', [176, 92], [395, 240], { dashed: true });
    s.tag('pid', 660, 255, 'parent ID: 1234', 'plain');
    s.tag('orph', 660, 175, '👶 Orphan: alive, parent gone', 'note');
    s.tag('sub', 660, 175, 'or: the nearest subreaper process', 'plain');
    s.packet('st', '📨 exit status', '#4ade80');
    s.tag('reap', 440, 255, '✅ reaped by init', 'good');
    s.tag('sum', 400, 385, 'Orphan = living child, dead parent → adopted by init', 'big');
  },
  steps: [
    { text: 'Now the opposite case. A parent with ID 1234 has a running child. The child\'s parent ID is 1234. Systemd, the init process with ID 1, is always running too.',
      run(s) { ['sysd', 'par', 'chi', 'pc', 'pid'].forEach(n => s.show(n)); } },
    { text: 'The parent <b>finishes first</b>, while the child is <b>still running</b>.',
      run(s) { s.hide('par'); s.hide('pc'); s.show('dead'); } },
    { text: 'The child is now an <b>orphan</b>: it is alive, but its parent is gone.',
      run(s) { s.show('orph'); s.hl('chi'); } },
    { text: 'The kernel does not leave it alone. It is <b>adopted</b> automatically by <b>init</b>, process ID 1, which is systemd on most modern Linux. Its parent ID becomes 1. This is called re-parenting.',
      run(s) { s.hide('dead'); s.show('ad'); s.setText('pid', 'parent ID: 1'); s.hl('sysd'); } },
    { text: 'On newer Linux, a process can also be marked as a <b>subreaper</b>. Then the nearest subreaper adopts the orphan instead of init.',
      run(s) { s.hide('orph'); s.show('sub'); } },
    { text: 'The orphan keeps running normally. When it finishes, its new parent, init, <b>calls wait</b> and reaps it. So an orphan does not stay a zombie.',
      async run(s, a) { s.hide('sub'); s.hl('chi', false); s.at('st', 'chi'); s.show('st');
        await s.move('st', ['chi', 'sysd'], 1400, a); s.hide('st'); s.hide('chi'); s.hide('ad'); s.hide('pid'); s.show('reap'); } },
    { text: 'Orphans are not always bad. Background services, called <b>daemons</b>, are often made on purpose this way. Remember: <b>orphan means a living child with a dead parent</b>.',
      run(s) { s.hl('sysd', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'zombie-vs-orphan',
  title: 'Zombie vs Orphan: side by side',
  build(s) {
    s.tag('tz', 205, 32, '🧟 ZOMBIE', 'title');
    s.tag('to', 595, 32, '👶 ORPHAN', 'title');
    const Z = ['Child: finished (dead)', 'Parent: alive, has not called wait', 'Fix: the parent calls wait (reaping)', 'Uses only a process table entry', 'kill cannot remove it'];
    const O = ['Child: still running (alive)', 'Parent: finished first (dead)', 'Fix: init / systemd adopts it', 'Uses CPU and memory like any process', 'kill works normally'];
    Z.forEach((t, i) => s.tag('z' + i, 205, 85 + i * 52, t, 'bad'));
    O.forEach((t, i) => s.tag('o' + i, 595, 85 + i * 52, t, 'note'));
    s.tag('sum', 400, 380, 'Zombie = dead child  ·  Orphan = dead parent', 'big');
  },
  steps: [
    { text: 'Interviewers love this question: what is the difference between a zombie and an orphan process? Let\'s compare them side by side.',
      run(s) { s.show('tz'); s.show('to'); } },
    { text: '<b>The child.</b> A zombie child has <b>finished</b>. An orphan child is <b>still running</b>.',
      run(s) { s.show('z0'); s.show('o0'); } },
    { text: '<b>The parent.</b> A zombie\'s parent is <b>alive</b>, but has not called wait. An orphan\'s parent has <b>finished first</b>.',
      run(s) { s.show('z1'); s.show('o1'); } },
    { text: '<b>The fix.</b> A zombie is removed when its parent calls wait. An orphan is adopted by init, or systemd, automatically.',
      run(s) { s.show('z2'); s.show('o2'); } },
    { text: '<b>Resources.</b> A zombie uses only an entry in the process table, and kill cannot remove it. An orphan is a normal running process, so it uses CPU and memory, and kill works on it.',
      run(s) { s.show('z3'); s.show('o3'); s.show('z4'); s.show('o4'); } },
    { text: 'The memory trick: a <b>zombie</b> is a dead child with a living parent. An <b>orphan</b> is a living child with a dead parent.',
      run(s) { s.show('sum'); } },
  ]
},
];
