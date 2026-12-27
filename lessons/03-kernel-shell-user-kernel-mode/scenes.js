/* Lesson 3: Kernel, Shell, User mode vs Kernel mode: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-is-kernel',
  title: 'What is a kernel? The core of the OS',
  build(s) {
    s.tag('os', 400, 30, 'OS = KERNEL + shell + utilities + user interface', 'big');
    s.bar('apps', 400, 110, 600, 44, '🌐 Chrome      🧑‍💻 VS Code      🎵 Spotify      💬 WhatsApp', '#7c3aed');
    s.tag('ask', 400, 160, 'Apps never touch the hardware. They ask the kernel.', 'note');
    s.packet('j1', '⚙️ Processes', '#38bdf8');
    s.packet('j2', '💾 Memory', '#a78bfa');
    s.packet('j3', '🖨️ Devices', '#fbbf24');
    s.packet('j4', '📁 Files', '#4ade80');
    s.bar('kernel', 400, 265, 600, 50, '⚙️  KERNEL: the core (heart) of the operating system', '#0e7490');
    s.tag('core', 400, 320, 'Directly controls the CPU, memory and devices', 'good');
    s.tag('ram', 400, 320, '💾 Loaded into RAM at boot. Stays there until shutdown.', 'note');
    s.bar('hw', 400, 370, 600, 44, '🧠 CPU      💾 RAM      🗄️ Disk      ⌨️ Keyboard      🖥️ Screen', '#334155');
    s.packet('req', '📄 open file', '#fbbf24');
    s.packet('ok', '✅ here is the file', '#4ade80');
  },
  steps: [
    { text: 'At the bottom is the <b>hardware</b>: the CPU, RAM, disk, keyboard and screen. Something must control all of it.',
      run(s) { s.show('hw'); } },
    { text: 'That something is the <b>kernel</b>. It is the <b>core</b>, or heart, of the operating system. It directly controls the CPU, the memory and the devices.',
      run(s) { s.show('kernel'); s.hl('kernel'); s.show('core'); } },
    { text: 'When the computer starts, the kernel is loaded into <b>RAM</b>, and it <b>stays in RAM</b> the whole time, until you shut down.',
      run(s) { s.hl('kernel', false); s.hide('core'); s.show('ram'); } },
    { text: 'The kernel has four big jobs. It manages <b>processes</b>, which are running programs. It manages <b>memory</b>, <b>devices</b> through drivers, and <b>files</b> on the disk.',
      run(s) { s.hide('ram'); [['j1', 160], ['j2', 320], ['j3', 480], ['j4', 640]].forEach(([j, x]) => { s.at(j, [x, 210]); s.show(j); }); } },
    { text: 'On top run the <b>applications</b>. They never touch the hardware themselves. They <b>ask the kernel</b> for help.',
      run(s) { s.show('apps'); s.show('ask'); } },
    { text: 'Chrome wants to open a file. It sends a request to the kernel. This request is called a <b>system call</b>, and you will learn it fully in Lesson 4.',
      async run(s, a) { s.at('req', [250, 110]); s.show('req'); await s.move('req', [[250, 110], [250, 265]], 1300, a); s.hl('kernel'); } },
    { text: 'The kernel reads the file from the <b>disk</b> and hands the data back to Chrome.',
      async run(s, a) { s.hl('kernel', false); await s.move('req', [[250, 265], [470, 370]], 1100, a); s.hide('req');
        s.at('ok', [470, 370]); s.show('ok'); await s.move('ok', [[470, 370], [560, 265], [560, 110]], 1500, a); } },
    { text: 'Remember from Lesson 1: the kernel is the <b>core part</b>. The full operating system is the kernel plus the shell, utilities and user interface.',
      run(s) { s.hide('ok'); s.hide('ask'); s.show('os'); s.hl('kernel'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'shell',
  title: 'What is a shell? Your way to talk to the kernel',
  build(s) {
    s.node('user', 90, 200, '👤', 'You', { w: 84, h: 64, iconSize: 30 });
    s.node('shell', 290, 200, '🐚', 'Shell', { w: 84, h: 64, iconSize: 30 });
    s.node('kernel', 500, 200, '⚙️', 'Kernel', { w: 84, h: 64, iconSize: 30 });
    s.node('disk', 700, 200, '🗄️', 'Disk', { w: 84, h: 64, iconSize: 30 });
    s.tag('noscreen', 400, 60, 'The kernel has no screen or buttons of its own', 'note');
    s.tag('shelldef', 400, 60, 'SHELL = your interface to the OS (the outer layer)', 'good');
    s.tag('syscall', 400, 60, 'The shell sends a request (a system call, Lesson 4)', 'note');
    s.tag('done', 400, 60, '✅ Folder created. The shell shows the prompt again.', 'good');
    s.bar('cli', 400, 330, 520, 40, '$ mkdir projects', '#1e293b');
    s.tag('cli-ex', 400, 385, 'CLI shells: bash · zsh · PowerShell · Command Prompt', 'note');
    s.bar('gui', 400, 330, 520, 40, '🪟 Desktop · Taskbar · Start menu · File Explorer', '#1e3a8a');
    s.tag('gui-ex', 400, 385, 'GUI shell: you click instead of typing (Windows shell)', 'note');
    s.packet('cmd', 'mkdir projects', '#fbbf24');
    s.packet('req', 'create folder', '#38bdf8');
    s.packet('fold', '📁 projects', '#4ade80');
    s.tag('sum', 400, 60, 'Shell = outer layer. Kernel = core.', 'big');
  },
  steps: [
    { text: 'Here is you, and here is the <b>kernel</b>. But the kernel has no screen and no buttons of its own. How do you give it a command?',
      run(s) { s.show('user'); s.show('kernel'); s.show('disk'); s.show('noscreen'); } },
    { text: 'You use a <b>shell</b>. A shell is your interface to the operating system. It is called a shell because it is the outer layer around the kernel.',
      run(s) { s.hide('noscreen'); s.show('shell'); s.hl('shell'); s.show('shelldef'); } },
    { text: 'One kind is a <b>command line shell</b>, where you type commands. Examples: <b>bash</b> on Linux, and <b>PowerShell</b> or <b>Command Prompt</b> on Windows.',
      run(s) { s.hl('shell', false); s.show('cli'); s.show('cli-ex'); } },
    { text: 'You type: <b>mkdir projects</b>. It means "make a folder called projects". The command goes to the shell.',
      async run(s, a) { s.hide('shelldef'); s.at('cmd', 'user'); s.show('cmd'); await s.move('cmd', ['user', 'shell'], 1200, a); s.hl('shell'); } },
    { text: 'The shell understands the command, but it cannot touch the disk. So it <b>asks the kernel</b>: please create this folder.',
      async run(s, a) { s.hide('cmd'); s.hl('shell', false); s.show('syscall'); s.at('req', 'shell'); s.show('req');
        await s.move('req', ['shell', 'kernel'], 1200, a); s.hl('kernel'); } },
    { text: 'The <b>kernel</b> does the real work. It creates the folder on the disk. Then the shell shows the prompt again, ready for your next command.',
      async run(s, a) { s.hide('req'); s.hide('syscall'); s.hl('kernel', false); s.at('fold', 'kernel'); s.show('fold');
        await s.move('fold', ['kernel', 'disk'], 1200, a); s.hl('disk'); s.show('done'); } },
    { text: 'The other kind is a <b>graphical shell</b>. You click instead of typing. On Windows, the desktop, taskbar, Start menu and File Explorer form the Windows shell.',
      run(s) { s.hide('fold'); s.hl('disk', false); s.hide('done'); s.hide('cli'); s.hide('cli-ex'); s.show('gui'); s.show('gui-ex'); } },
    { text: 'Key point: the shell is <b>not</b> the kernel. It is a normal program that runs in user mode and asks the kernel to do the work.',
      run(s) { s.show('sum'); s.hl('kernel'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dual-mode',
  title: 'User mode vs kernel mode: the mode bit',
  build(s) {
    s.area('um', 340, 110, 600, 150, 'USER MODE  ·  limited power', '');
    s.area('km', 340, 300, 600, 150, 'KERNEL MODE  ·  full power', '');
    s.node('chrome', 130, 118, '🌐', 'Chrome', { w: 70, h: 50, iconSize: 24 });
    s.node('game', 250, 118, '🎮', 'Game', { w: 70, h: 50, iconSize: 24 });
    s.node('shell', 370, 118, '🐚', 'Shell', { w: 70, h: 50, iconSize: 24 });
    s.node('kernel', 220, 300, '⚙️', 'Kernel', { w: 70, h: 50, iconSize: 24 });
    s.node('hw', 470, 300, '🗄️', 'Disk & devices', { w: 70, h: 50, iconSize: 24 });
    s.tag('bitlbl', 720, 170, 'CPU mode bit', 'plain');
    s.packet('bit', 'bit = 1', '#fbbf24');
    s.packet('evil', '⛔ turn off interrupts', '#f87171');
    s.tag('refuse', 500, 205, 'CPU refuses → trap → game stopped', 'bad');
    s.packet('sc', '📄 save file', '#38bdf8');
    s.packet('done', '✅ done', '#4ade80');
    s.tag('doors', 400, 402, 'Ways into kernel mode: system call · interrupt · error', 'note');
  },
  steps: [
    { text: 'The CPU itself has <b>two modes</b>. <b>User mode</b> has limited power. <b>Kernel mode</b> has full power over the whole machine.',
      run(s) { s.show('um'); s.show('km'); } },
    { text: 'Apps like Chrome, games, and even the shell run in <b>user mode</b>. A single bit inside the CPU, the <b>mode bit</b>, shows the current mode. In the textbook, <b>1 means user mode</b>.',
      run(s) { ['chrome', 'game', 'shell', 'bitlbl'].forEach(n => s.show(n)); s.at('bit', [720, 205]); s.setText('bit', 'bit = 1'); s.show('bit'); } },
    { text: 'The <b>kernel</b> runs in <b>kernel mode</b>, where the mode bit is <b>0</b>. Only here can code touch the disk, the devices and all of memory.',
      run(s) { s.show('kernel'); s.show('hw'); s.hl('kernel'); } },
    { text: 'Some instructions are <b>privileged</b>: they can run only in kernel mode. The game tries one: turn off interrupts. The CPU <b>refuses</b>, jumps to the kernel with a <b>trap</b>, and the kernel stops the game.',
      async run(s, a) { s.hl('kernel', false); s.at('evil', 'game'); s.show('evil'); await s.move('evil', ['game', [200, 205]], 1200, a); s.show('refuse'); s.hl('game'); } },
    { text: 'Now the legal way. Chrome needs to save a file. It makes a <b>system call</b>, the door from user mode to kernel mode. The mode bit becomes <b>0</b>.',
      async run(s, a) { s.hide('evil'); s.hide('refuse'); s.hl('game', false); s.at('sc', 'chrome'); s.show('sc');
        await s.move('sc', ['chrome', [130, 205]], 800, a); s.setText('bit', 'bit = 0'); s.hl('bit');
        await s.move('sc', [[130, 205], 'kernel'], 800, a); s.hl('kernel'); } },
    { text: 'In kernel mode, the kernel has full power. It safely writes the file to the disk for Chrome.',
      async run(s, a) { s.hl('kernel', false); await s.move('sc', ['kernel', 'hw'], 1100, a); s.hl('hw'); } },
    { text: 'When it is done, the kernel sets the mode bit back to <b>1</b> and returns to Chrome, in user mode again.',
      async run(s, a) { s.hide('sc'); s.hl('hw', false); s.setText('bit', 'bit = 1'); s.hl('bit', false);
        s.at('done', 'kernel'); s.show('done'); await s.move('done', ['kernel', [130, 205], 'chrome'], 1400, a); } },
    { text: 'So the CPU enters kernel mode in only three ways: a <b>system call</b>, an <b>interrupt</b> from hardware, or an <b>error</b> in the program. This keeps the system safe.',
      run(s) { s.hide('done'); s.show('doors'); s.hl('km'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'crash',
  title: 'A crash in user mode vs a crash in kernel mode',
  build(s) {
    s.area('ua', 205, 200, 370, 330, 'Crash in USER mode', '');
    s.area('ka', 595, 200, 370, 330, 'Crash in KERNEL mode', '');
    s.bar('g', 205, 90, 300, 34, '🎮 Game  (own private memory)', '#7c3aed');
    s.bar('c', 205, 135, 300, 34, '🌐 Chrome  (own private memory)', '#7c3aed');
    s.bar('sp', 205, 180, 300, 34, '🎵 Spotify  (own private memory)', '#7c3aed');
    s.bar('lk', 205, 250, 300, 40, '⚙️ Kernel', '#0e7490');
    s.tag('gx', 205, 90, '💥 Game crashed and closed', 'bad');
    s.tag('lres', 205, 320, 'Only the game closed. The rest is fine.', 'good');
    s.bar('r1', 595, 90, 300, 34, '🌐 Chrome', '#7c3aed');
    s.bar('r2', 595, 135, 300, 34, '🎵 Spotify', '#7c3aed');
    s.bar('rk', 595, 205, 300, 40, '⚙️ Kernel', '#0e7490');
    s.bar('rd', 595, 255, 300, 40, '🖥️ Graphics driver (kernel mode)', '#b45309');
    s.tag('share', 595, 300, 'Kernel and driver share ONE memory area', 'note');
    s.packet('bug', '💥 bad write', '#f87171');
    s.bar('bsod', 595, 180, 320, 190, ':(   The whole system crashed', '#1d4ed8');
    s.tag('rres', 595, 320, 'Everything stopped. Restart needed.', 'bad');
    s.tag('why', 400, 393, 'Kernel-mode code must be tested very carefully', 'big');
  },
  steps: [
    { text: 'Why do two modes matter so much? Let us compare a crash in <b>user mode</b> with a crash in <b>kernel mode</b>.',
      run(s) { s.show('ua'); s.show('ka'); } },
    { text: 'On the left, a game, Chrome and Spotify run in user mode. Each one has its <b>own private memory</b>, so none of them can touch the others.',
      run(s) { ['g', 'c', 'sp', 'lk'].forEach(n => s.show(n)); } },
    { text: 'The game has a bug and <b>crashes</b>. The kernel simply closes the game.',
      run(s) { s.hide('g'); s.show('gx'); } },
    { text: 'Chrome, Spotify and the kernel keep running. A user-mode crash hurts <b>only that one app</b>.',
      run(s) { s.show('lres'); s.hl('c'); s.hl('sp'); s.hl('lk'); } },
    { text: 'On the right, a <b>graphics driver</b> runs in kernel mode. All kernel-mode code shares <b>one memory area</b>, so nothing separates the driver from the kernel.',
      run(s) { ['c', 'sp', 'lk'].forEach(n => s.hl(n, false)); ['r1', 'r2', 'rk', 'rd', 'share'].forEach(n => s.show(n)); } },
    { text: 'The driver has a bug and writes into the <b>kernel\'s memory</b>. The kernel itself is now broken.',
      async run(s, a) { s.hide('share'); s.at('bug', [595, 255]); s.show('bug'); await s.move('bug', [[595, 255], [595, 205]], 1000, a); s.hl('rk'); } },
    { text: 'The <b>whole operating system crashes</b>. On Windows you see the blue screen. On Linux it is called a kernel panic. You must restart.',
      run(s) { s.hide('bug'); s.hl('rk', false); ['r1', 'r2', 'rk', 'rd'].forEach(n => s.hide(n)); s.show('bsod'); s.show('rres'); } },
    { text: 'That is why kernel-mode code, like drivers, must be tested very carefully. In 2024, one faulty kernel-mode security driver update crashed millions of Windows computers.',
      run(s) { s.show('why'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'kernel-types',
  title: 'Monolithic kernel vs microkernel',
  build(s) {
    s.area('mono', 205, 215, 370, 320, 'MONOLITHIC  (e.g. Linux)', '');
    s.area('micro', 595, 215, 370, 320, 'MICROKERNEL  (e.g. QNX, MINIX 3)', '');
    s.link('ml', [25, 155], [385, 155], { dashed: true });
    s.link('rl', [415, 155], [775, 155], { dashed: true });
    s.tag('mu', 205, 96, 'user mode ↑', 'plain');
    s.tag('ru', 595, 96, 'user mode ↑', 'plain');
    s.tag('mkm', 205, 170, 'kernel mode ↓', 'plain');
    s.tag('rkm', 595, 170, 'kernel mode ↓', 'plain');
    // monolithic side
    s.bar('mapps', 205, 125, 220, 30, '🌐 Apps', '#7c3aed');
    s.bar('mk', 205, 275, 330, 150, '', '#0e7490');
    s.tag('mkt', 205, 218, 'ONE BIG KERNEL', 'title');
    s.packet('m1', 'Scheduling', '#38bdf8');
    s.packet('m2', 'Memory', '#a78bfa');
    s.packet('m3', 'File system', '#4ade80');
    s.packet('m4', 'Drivers', '#fbbf24');
    s.packet('m5', 'Networking', '#f472b6');
    // microkernel side
    s.packet('u1', 'Apps', '#c4b5fd');
    s.packet('u2', 'Drivers', '#fbbf24');
    s.packet('u3', 'File sys', '#4ade80');
    s.packet('u4', 'Network', '#f472b6');
    s.tag('mct', 595, 240, 'tiny kernel', 'title');
    s.bar('rk', 595, 285, 280, 48, 'Scheduling · Memory · IPC', '#0e7490');
    s.packet('call', 'direct call', '#fde68a');
    s.packet('msg', 'message', '#fde68a');
    s.tag('mfast', 205, 397, '⚡ Fast: direct function calls', 'good');
    s.tag('mbad', 205, 397, '💥 One driver bug can crash the OS', 'bad');
    s.tag('mslow', 595, 397, '🐢 Slower: messages + mode switches', 'note');
    s.tag('mgood', 595, 397, '✅ Driver crash: kernel keeps running', 'good');
    s.tag('sum', 400, 30, 'Monolithic = fast   ·   Microkernel = safe', 'big');
  },
  steps: [
    { text: 'Kernel designers must answer one question: which services go <b>inside the kernel</b>, in kernel mode, and which run <b>outside</b>, in user mode?',
      run(s) { ['mono', 'micro', 'ml', 'rl', 'mu', 'ru', 'mkm', 'rkm'].forEach(n => s.show(n)); } },
    { text: 'A <b>monolithic kernel</b> puts <b>everything</b> inside: scheduling, memory, file system, drivers and networking. It is one big program in kernel mode. Linux works like this.',
      run(s) { s.show('mapps'); s.show('mk'); s.show('mkt');
        [['m1', 135, 252], ['m2', 275, 252], ['m3', 135, 295], ['m4', 275, 295], ['m5', 205, 330]].forEach(([p, x, y]) => { s.at(p, [x, y]); s.show(p); }); } },
    { text: 'Because all parts live together, they call each other <b>directly</b>. So a monolithic kernel is <b>fast</b>.',
      async run(s, a) { s.at('call', [205, 125]); s.show('call'); await s.move('call', [[205, 125], [135, 295]], 1200, a); s.hide('call'); s.hl('m3'); s.show('mfast'); } },
    { text: 'The problem: if one part, say a <b>driver</b>, has a bug, it can crash the <b>whole operating system</b>.',
      run(s) { s.hl('m3', false); s.hide('mfast'); s.setText('m4', '💥 Drivers'); s.hl('m4'); s.show('mbad'); } },
    { text: 'A <b>microkernel</b> keeps only the bare minimum inside: basic scheduling, memory, and <b>IPC</b>, which means programs sending messages to each other. Drivers, file system and networking run <b>outside</b>, in user mode.',
      run(s) { [['u1', 450], ['u2', 535], ['u3', 630], ['u4', 720]].forEach(([p, x]) => { s.at(p, [x, 125]); s.show(p); }); s.show('mct'); s.show('rk'); } },
    { text: 'To save a file, the app sends a <b>message</b> through the kernel to the file system. That means extra steps and mode switches, so a microkernel is <b>slower</b>.',
      async run(s, a) { s.at('msg', [450, 125]); s.show('msg'); await s.move('msg', [[450, 125], [540, 285], [630, 125]], 1700, a); s.hide('msg'); s.hl('u3'); s.show('mslow'); } },
    { text: 'But if a driver crashes, only that driver stops. The kernel keeps running, and the driver can be restarted. So a microkernel is <b>more reliable and secure</b>.',
      run(s) { s.hl('u3', false); s.hide('mslow'); s.setText('u2', '💥 Drivers'); s.hl('u2'); s.show('mgood'); s.hl('rk'); } },
    { text: 'Remember the trade-off: <b>monolithic is fast</b>, like Linux. <b>Microkernel is safe</b>, like QNX and MINIX 3.',
      run(s) { s.show('sum'); s.hl('mk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'kernel-family',
  title: 'Which kernel does each OS use? Monolithic, hybrid, microkernel',
  build(s) {
    s.area('a1', 140, 225, 240, 260, 'MONOLITHIC', '');
    s.area('a2', 400, 225, 240, 260, 'HYBRID', '');
    s.area('a3', 660, 225, 240, 260, 'MICROKERNEL', '');
    s.tag('q', 400, 45, 'Which kernel does each OS use?', 'title');
    const items = [
      ['linux', '🐧 Linux', '#4ade80', [140, 170]],
      ['android', '🤖 Android (Linux kernel)', '#4ade80', [140, 220]],
      ['minix', 'MINIX 3', '#fbbf24', [660, 170]],
      ['qnx', 'QNX', '#fbbf24', [660, 220]],
      ['win', '🪟 Windows (NT kernel)', '#38bdf8', [400, 170]],
      ['mac', '🍎 macOS · iOS (XNU)', '#38bdf8', [400, 220]],
    ];
    items.forEach(([id, label, c]) => s.packet(id, label, c));
    this.items = items;
    s.tag('mod', 140, 285, 'modular: loadable modules', 'plain');
    s.tag('hd', 400, 390, 'Hybrid = microkernel-style design, but more services kept in kernel mode for speed', 'note');
    s.tag('hn', 400, 390, 'Honest note: some experts, like Linus Torvalds, call "hybrid" just a marketing name', 'plain');
    s.tag('sum', 400, 390, 'Linux = monolithic · Windows = hybrid · QNX = micro', 'big');
  },
  steps: [
    { text: 'Real operating systems use different kernel designs. Let us sort them into three groups.',
      run(s) { s.show('a1'); s.show('a2'); s.show('a3'); s.show('q'); } },
    { text: '<b>Linux</b> uses a <b>monolithic</b> kernel. <b>Android</b> is built on the Linux kernel, so it is monolithic too. Linux is also modular: drivers can be loaded while it runs, but they still run in kernel mode.',
      async run(s, a) { await dropIn(s, a, ['linux', 'android']); s.show('mod'); } },
    { text: '<b>MINIX 3</b> and <b>QNX</b> are well-known <b>microkernel</b> systems. QNX is used in embedded devices.',
      async run(s, a) { await dropIn(s, a, ['minix', 'qnx']); } },
    { text: 'The middle group is the <b>hybrid kernel</b>. It is designed like a microkernel, but keeps more services inside kernel mode to run faster.',
      run(s) { s.hl('a2'); s.show('hd'); } },
    { text: '<b>Windows</b> uses the Windows NT kernel, a hybrid. Apple\'s <b>macOS</b> and <b>iOS</b> use XNU, also called a hybrid.',
      async run(s, a) { s.hl('a2', false); await dropIn(s, a, ['win', 'mac']); } },
    { text: 'Honest note: some experts, including Linus Torvalds, the creator of Linux, say hybrid is just a marketing name for a monolithic kernel. For tests, use the standard answer.',
      run(s) { s.hide('hd'); s.show('hn'); } },
    { text: 'The standard answer to remember: <b>Linux is monolithic</b>, <b>Windows is hybrid</b>, and <b>QNX and MINIX are microkernels</b>.',
      run(s) { s.hide('hn'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'save-file',
  title: 'Real-world example: pressing Ctrl+S in Notepad',
  build(s) {
    s.area('um', 400, 95, 740, 120, 'USER MODE', '');
    s.area('km', 400, 265, 740, 120, 'KERNEL MODE', '');
    s.bar('hw', 400, 385, 740, 36, '🗄️ Disk        🧠 CPU        💾 RAM', '#334155');
    s.node('np', 150, 92, '📝', 'Notepad', { w: 70, h: 50, iconSize: 24 });
    s.node('kernel', 300, 262, '⚙️', 'Kernel', { w: 70, h: 50, iconSize: 24 });
    s.node('drv', 480, 262, '🔌', 'Disk driver', { w: 70, h: 50, iconSize: 24 });
    s.packet('bit', 'CPU mode bit = 1', '#fbbf24');
    s.tag('cant', 520, 92, '❌ Notepad cannot touch the disk itself', 'bad');
    s.packet('req', '📄 write notes.txt', '#38bdf8');
    s.tag('chk', 650, 240, '✅ Allowed to write here?', 'good');
    s.packet('ok', '✅ saved', '#4ade80');
    s.tag('cont', 520, 92, 'Notepad continues in USER mode', 'good');
    s.tag('sum', 400, 180, 'One save = user → kernel → user', 'big');
  },
  steps: [
    { text: 'Let us watch one everyday action: you press <b>Control S</b> in Notepad. Notepad is an app, so it runs in <b>user mode</b>. The mode bit is 1.',
      run(s) { ['um', 'km', 'hw', 'np'].forEach(n => s.show(n)); s.at('bit', [400, 180]); s.setText('bit', 'CPU mode bit = 1'); s.show('bit'); s.hl('np'); } },
    { text: 'Notepad <b>cannot</b> write to the disk itself. Direct disk access needs privileged instructions, and user mode is not allowed to run them.',
      run(s) { s.hl('np', false); s.show('cant'); } },
    { text: 'So Notepad makes a <b>system call</b>: write this file. The CPU switches to <b>kernel mode</b>, and the mode bit becomes 0.',
      async run(s, a) { s.hide('cant'); s.at('req', 'np'); s.show('req'); await s.move('req', ['np', [150, 150]], 700, a);
        s.setText('bit', 'CPU mode bit = 0'); s.hl('bit'); s.show('kernel'); s.show('drv');
        await s.move('req', [[150, 150], [150, 220], 'kernel'], 900, a); s.hl('kernel'); } },
    { text: 'The kernel first <b>checks permission</b>. Is Notepad allowed to write in this folder? Yes.',
      run(s) { s.show('chk'); } },
    { text: 'The kernel tells the <b>disk driver</b>, and the driver writes the data to the <b>disk</b>.',
      async run(s, a) { s.hl('kernel', false); s.hide('chk'); await s.move('req', ['kernel', 'drv', [480, 385]], 1500, a); s.hl('hw'); } },
    { text: 'Done. The kernel sets the mode bit back to <b>1</b> and returns "saved" to Notepad.',
      async run(s, a) { s.hide('req'); s.hl('hw', false); s.setText('bit', 'CPU mode bit = 1'); s.hl('bit', false);
        s.at('ok', 'kernel'); s.show('ok'); await s.move('ok', ['kernel', [150, 220], [150, 150], 'np'], 1500, a); } },
    { text: 'Notepad continues in <b>user mode</b>. All of this happened in a tiny fraction of a second.',
      run(s) { s.hide('ok'); s.show('cont'); s.hl('np'); } },
    { text: 'Every file save, every download, every key press follows this path: <b>user mode, to kernel mode, and back to user mode</b>.',
      run(s) { s.hide('bit'); s.show('sum'); } },
  ]
},
];

/* helper for the kernel-family scene: drop items from the top into their box */
function dropIn(s, a, ids) {
  const sc = SCENES.find(x => x.id === 'kernel-family');
  return Promise.all(ids.map(id => {
    const [, , , dest] = sc.items.find(i => i[0] === id);
    s.at(id, [400, 80]); s.show(id);
    return s.move(id, [[400, 80], dest], 1200, a);
  }));
}
