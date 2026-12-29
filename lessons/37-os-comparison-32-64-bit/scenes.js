/* Lesson 37: Windows vs Linux vs macOS, 32-bit vs 64-bit: animated scenes
 * Every number on the stage was checked with a small BigInt script (scratch check.mjs) and by hand:
 * 2^32 = 4,294,967,296 bytes = 4 GiB; 2^64 bytes = 16 EiB; 2^64 / 2^32 = 2^32; Microsoft's "128 TB" = 2^47 bytes.
 * Real limits are Microsoft Learn's "Memory Limits for Windows and Windows Server Releases".
 * The uname -m output (x86_64) was produced on a real Ubuntu under WSL 2.
 */
const L37_C = { win: '#0369a1', lin: '#15803d', mac: '#6d28d9', bit0: '#334155', bit1: '#b45309', cell: '#1e3a8a', ok: '#15803d', bad: '#b91c1c', wow: '#b45309' };

function l37Show(s, ids) { ids.forEach(i => s.show(i)); }
function l37Hide(s, ids) { ids.forEach(i => s.hide(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'compare',
  title: 'Windows vs Linux vs macOS, row by row',
  build(s) {
    s.tag('title', 400, 22, 'Windows vs Linux vs macOS', 'title');
    const X = [280, 480, 680];
    s.bar('hw', X[0], 62, 180, 34, '🪟 Windows', L37_C.win);
    s.bar('hl', X[1], 62, 180, 34, '🐧 Linux', L37_C.lin);
    s.bar('hm', X[2], 62, 180, 34, '🍎 macOS', L37_C.mac);
    const rows = [
      ['Made by', 'Microsoft', 'Linus Torvalds, 1991', 'Apple'],
      ['Source code', 'Closed (proprietary)', 'Open source (GPL v2)', 'Closed (proprietary)'],
      ['Cost / licence', 'Paid licence', 'Free', 'Only on Apple computers'],
      ['Kernel (Lesson 3)', 'Hybrid (Windows NT)', 'Monolithic', 'Hybrid (XNU)'],
      ['File system', 'NTFS', 'ext4 (depends on distro)', 'APFS'],
      ['Shell', 'cmd, PowerShell', 'bash', 'zsh'],
      ['Typical use', 'Most desktops, laptops', 'Servers, cloud, devs', 'Apple laptops, desktops'],
    ];
    rows.forEach(([lb, a, b, c], i) => {
      const y = 105 + i * 40;
      s.tag('lb' + i, 92, y, lb, 'plain');
      s.tag('a' + i, X[0], y, a); s.tag('b' + i, X[1], y, b); s.tag('c' + i, X[2], y, c);
    });
    s.tag('mob', 400, 398, 'Mobile (Lesson 2): Android (Google) is built on the Linux kernel · iOS is Apple\'s', 'note');
    s.tag('daily', 400, 398, 'Linux: File.txt ≠ file.txt, paths like /home/user · Windows: not case-sensitive, C:\\Users', 'good');
  },
  steps: [
    { text: 'Three desktop operating systems you must know. <b>Windows</b> is made by Microsoft. <b>macOS</b> is made by Apple. <b>Linux</b>: its kernel was created by Linus Torvalds in 1991, and a worldwide community works on it.',
      run(s) { l37Show(s, ['title', 'hw', 'hl', 'hm', 'lb0', 'a0', 'b0', 'c0']); } },
    { text: 'Source code and cost. Windows and macOS are <b>closed source</b>: the code is secret, and you only get a licence. Windows needs a paid licence, and macOS is licensed only for Apple computers. Linux is <b>free and open source</b>, under the G P L version 2 licence.',
      run(s) { l37Show(s, ['lb1', 'a1', 'b1', 'c1', 'lb2', 'a2', 'b2', 'c2']); } },
    { text: 'Kernels, from Lesson 3. Windows uses the hybrid Windows NT kernel. Linux is monolithic. macOS uses a hybrid kernel called X N U.',
      run(s) { l37Show(s, ['lb3', 'a3', 'b3', 'c3']); } },
    { text: 'File systems. Windows uses the New Technology File System. Linux depends on the distribution: ext 4 is the classic default. macOS uses the Apple File System.',
      run(s) { l37Show(s, ['lb4', 'a4', 'b4', 'c4']); } },
    { text: 'Shells. On Windows you have Command Prompt and PowerShell. Linux usually gives you bash. macOS uses the Z shell by default, since version 10.15.',
      run(s) { l37Show(s, ['lb5', 'a5', 'b5', 'c5']); } },
    { text: 'Typical use. Windows is on most desktops and laptops. Linux runs servers and the cloud, and many developers use it. macOS runs on Apple laptops and desktops. On phones, Android, from Google, is built on the Linux kernel, and iOS is Apple\'s.',
      run(s) { l37Show(s, ['lb6', 'a6', 'b6', 'c6', 'mob']); } },
    { text: 'Two everyday differences. Linux file names are <b>case-sensitive</b>, so File dot txt and file dot txt are two different files, and paths use a forward slash. Windows file names are not case-sensitive, and paths use a backslash.',
      run(s) { s.hide('mob'); s.show('daily'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bits',
  title: 'What do 32-bit and 64-bit mean?',
  build(s) {
    s.tag('title', 400, 22, 'What does "32-bit" or "64-bit" mean?', 'title');
    s.tag('def', 400, 62, 'bit = one 0 or 1 · register = a tiny, very fast box inside the CPU', 'note');
    s.tag('t32', 400, 112, 'A 32-bit register: 32 boxes (data and addresses are 32 bits wide)', 'plain');
    const B32 = '10110010011100011010110001011101';
    for (let i = 0; i < 32; i++) s.bar('r' + i, 90 + i * 20, 150, 18, 32, B32[i], B32[i] === '1' ? L37_C.bit1 : L37_C.bit0);
    s.tag('t64', 400, 212, 'A 64-bit register: 64 boxes, twice as wide', 'plain');
    for (let i = 0; i < 64; i++) s.bar('q' + i, 85 + i * 10, 250, 9, 32, '', (i * 7) % 3 === 0 ? L37_C.bit1 : L37_C.bit0);
    s.tag('os1', 400, 310, 'A 64-bit OS needs a 64-bit CPU', 'note');
    s.tag('os2', 400, 348, 'A 32-bit OS runs on a 64-bit CPU too, but not at its full capability', 'plain');
    s.tag('next', 400, 396, 'Address width decides how much memory can be reached', 'big');
  },
  steps: [
    { text: 'A <b>bit</b> is a single 0 or 1. Inside the CPU are <b>registers</b>: tiny, very fast storage boxes that hold the data and the memory address the CPU is working on right now.',
      run(s) { l37Show(s, ['title', 'def']); } },
    { text: 'A <b>32-bit</b> CPU has registers that are 32 bits wide. It works on 32 bits at a time, and a memory address is also 32 bits long.',
      run(s) { s.show('t32'); for (let i = 0; i < 32; i++) s.show('r' + i); } },
    { text: 'A <b>64-bit</b> CPU has registers that are 64 bits wide: twice as many boxes in one register.',
      run(s) { s.show('t64'); for (let i = 0; i < 64; i++) s.show('q' + i); } },
    { text: 'A 32-bit or 64-bit operating system is built for that width. A 64-bit OS needs a 64-bit CPU. A 32-bit OS can also run on a 64-bit CPU, but then the CPU does not work at its full capability.',
      run(s) { s.show('os1'); s.show('os2'); } },
    { text: 'The most important result is the <b>address width</b>: how many different memory addresses the CPU can name. That decides how much memory can be used. Let us calculate it in the next scene.',
      run(s) { s.show('next'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'numerical',
  title: 'Worked numerical: n address bits reach 2 to the power n bytes',
  build(s) {
    s.tag('title', 400, 22, 'How much memory can n address bits reach?', 'title');
    s.tag('mem', 400, 62, 'Memory = a row of bytes. Each byte has an address (a number), like a house number', 'plain');
    for (let i = 0; i < 8; i++) { s.bar('c' + i, 120 + i * 80, 120, 70, 40, 'byte', L37_C.cell); s.items['c' + i].g.querySelector('rect').dataset.minw = 70; }
    s.tag('r1', 400, 180, '1 bit → 2 addresses (0, 1)', 'note');
    s.tag('r2', 400, 180, '2 bits → 4 addresses (00, 01, 10, 11)', 'note');
    s.tag('r3', 400, 180, '3 bits → 8 addresses (000 … 111)', 'note');
    s.tag('rule', 400, 225, 'Rule: n bits → 2ⁿ addresses → 2ⁿ bytes', 'big');
    s.tag('n1', 400, 120, 'n = 32:   2³² = 2² × 2³⁰   (because 32 = 2 + 30)', 'note');
    s.tag('n2', 400, 165, '= 4 × 1 GiB   (2³⁰ bytes = 1 GiB, a gibibyte)', 'note');
    s.tag('n3', 400, 210, '= 4 GiB = 4,294,967,296 bytes   (exams write "4 GB")', 'good');
    s.tag('n4', 400, 270, 'n = 64:   2⁶⁴ = 18,446,744,073,709,551,616 bytes = 16 EiB (theory)', 'note');
    s.tag('n5', 400, 310, '2⁶⁴ ÷ 2³² = 2³² → 4,294,967,296 times bigger', 'plain');
    s.tag('real', 400, 350, 'Real limits (Microsoft): 32-bit Windows 10 → 4 GB RAM · Windows 11 Home → 128 GB', 'bad');
    s.tag('exam', 400, 396, 'Exam (Chhattisgarh SETE 2019): 32-bit program counter → 4GB memory locations', 'good');
  },
  steps: [
    { text: 'Memory is a long row of bytes. Every byte has an <b>address</b>, a number, just like a house number on a street. How many addresses can we write with n bits?',
      run(s) { l37Show(s, ['title', 'mem']); for (let i = 0; i < 8; i++) s.show('c' + i); } },
    { text: 'With <b>1 bit</b>, we can write only two numbers: 0 and 1. So 1 bit gives 2 addresses.',
      run(s) {
        for (let i = 2; i < 8; i++) s.hide('c' + i);
        s.setText('c0', '0'); s.setText('c1', '1'); s.hl('c0'); s.hl('c1'); s.show('r1');
      } },
    { text: 'With <b>2 bits</b>: 0 0, 0 1, 1 0 and 1 1. That is 4 addresses.',
      run(s) {
        s.hide('r1'); s.show('r2');
        ['00', '01', '10', '11'].forEach((t, i) => { s.setText('c' + i, t); s.show('c' + i); s.hl('c' + i); });
      } },
    { text: 'With <b>3 bits</b>, 8 addresses. Every extra bit doubles the count. So the rule is: n bits give 2 to the power n addresses, and since each address names one byte, 2 to the power n bytes.',
      run(s) {
        s.hide('r2'); s.show('r3');
        ['000', '001', '010', '011', '100', '101', '110', '111'].forEach((t, i) => { s.setText('c' + i, t); s.show('c' + i); s.hl('c' + i); });
        s.show('rule');
      } },
    { text: 'Now put n equal to 32. 2 to the power 32 is 2 to the power 2, times 2 to the power 30. 2 to the power 30 bytes is 1 gibibyte, so the answer is 4 gibibytes: exactly 4,294,967,296 bytes. Exams simply write 4 G B.',
      run(s) {
        for (let i = 0; i < 8; i++) { s.hl('c' + i, false); s.hide('c' + i); }
        l37Hide(s, ['r3', 'rule', 'mem']);
        l37Show(s, ['n1', 'n2', 'n3']);
      } },
    { text: 'With n equal to 64, the space is 2 to the power 64 bytes, which is 16 exbibytes in theory. That is 2 to the power 32 times bigger than the 32-bit space.',
      run(s) { s.show('n4'); s.show('n5'); } },
    { text: 'But real limits come from the OS. Microsoft says 32-bit Windows 10 can use at most 4 G B of RAM, while 64-bit Windows 11 Home supports 128 G B. So 64-bit does not mean 16 exbibytes of real memory.',
      run(s) { s.show('real'); } },
    { text: 'A real exam question: a CPU has a 32-bit program counter, so it can address 4 G B memory locations. This was asked in the Chhattisgarh teacher exam in 2019.',
      run(s) { s.show('exam'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compat',
  title: '32-bit apps on 64-bit Windows (WOW64), but not the reverse',
  build(s) {
    s.tag('title', 400, 22, 'Which apps run on which OS?', 'title');
    s.area('L', 200, 190, 370, 260, '64-BIT WINDOWS', '');
    s.area('R', 600, 190, 370, 260, '32-BIT WINDOWS', '');
    s.bar('l64', 200, 110, 300, 38, '64-bit app ✔ runs natively', L37_C.ok);
    s.bar('l32', 200, 175, 300, 38, '32-bit app ✔', L37_C.ok);
    s.bar('lwow', 200, 225, 300, 34, 'through WOW64 (built in)', L37_C.wow);
    s.tag('f64', 200, 270, '64-bit apps → C:\\Program Files', 'plain');
    s.tag('f32', 200, 298, '32-bit apps → C:\\Program Files (x86)', 'plain');
    s.bar('r32', 600, 110, 300, 38, '32-bit app ✔', L37_C.ok);
    s.bar('r64', 600, 175, 300, 38, '64-bit app ✖ cannot run', L37_C.bad);
    s.tag('off', 600, 225, 'e.g. "64-bit Office only works on 64-bit Windows"', 'plain');
    s.tag('wowq', 400, 355, 'Microsoft: WOW64 is "the x86 emulator that allows 32-bit Windows-based applications to run"', 'note');
    s.tag('rule', 400, 352, '64-bit OS: 64-bit + 32-bit apps · 32-bit OS: 32-bit only', 'big');
    s.tag('mac', 400, 396, 'macOS 10.15 and later: 32-bit apps no longer run at all (Apple)', 'plain');
  },
  steps: [
    { text: 'Which apps run on which OS? Start with <b>64-bit Windows</b>. It runs 64-bit apps natively.',
      run(s) { l37Show(s, ['title', 'L', 'l64']); } },
    { text: 'It also runs <b>32-bit apps</b>, through a built-in layer called <b>WOW64</b>: Windows 32-bit on Windows 64-bit. Microsoft calls it an x86 emulator that lets 32-bit apps run seamlessly, and you don\'t have to switch it on.',
      run(s) { l37Show(s, ['l32', 'lwow', 'wowq']); } },
    { text: 'You can see this on your own laptop. 64-bit apps are installed in Program Files, and 32-bit apps in Program Files, x86.',
      run(s) { s.show('f64'); s.show('f32'); } },
    { text: 'Now <b>32-bit Windows</b>. It runs 32-bit apps, but it <b>cannot run 64-bit apps at all</b>: they need 64-bit registers and addresses. For example, Microsoft says 64-bit Office only works on 64-bit Windows.',
      run(s) { s.hide('wowq'); l37Show(s, ['R', 'r32', 'r64', 'off']); } },
    { text: 'So the rule is: a 64-bit OS runs both 64-bit and 32-bit apps; a 32-bit OS runs only 32-bit apps. And Apple went further: since macOS 10.15, 32-bit apps no longer run on a Mac.',
      run(s) { s.show('rule'); s.show('mac'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'check',
  title: 'x86, x64, ARM64, and how to check your own system',
  build(s) {
    s.tag('title', 400, 22, 'x86, x64, ARM64 and how to check your system', 'title');
    s.bar('n86', 130, 75, 150, 36, 'x86', L37_C.win);
    s.tag('d86', 480, 75, '32-bit Intel/AMD family (name from Intel\'s 8086 … 80386 chips)');
    s.bar('n64', 130, 125, 150, 36, 'x64', L37_C.lin);
    s.tag('d64', 480, 125, '64-bit x86, also called x86-64 or AMD64 (AMD created it)');
    s.bar('narm', 130, 175, 150, 36, 'ARM64', L37_C.mac);
    s.tag('darm', 480, 175, '64-bit Arm (AArch64): power-frugal, x86/x64 apps run under emulation');
    s.area('win', 200, 305, 370, 130, 'WINDOWS: SETTINGS › SYSTEM › ABOUT', '');
    s.tag('wst', 200, 305, 'Device specifications → System type', 'note');
    s.tag('wst2', 200, 340, 'shows 32-bit or 64-bit', 'plain');
    s.area('lin', 600, 305, 370, 130, 'LINUX TERMINAL', '');
    s.tag('l1', 600, 285, '$ uname -m      →   x86_64', 'note');
    s.tag('l2', 600, 320, '$ getconf LONG_BIT   →   64', 'note');
    s.tag('l3', 600, 350, 'on a 64-bit Arm board: aarch64', 'plain');
    s.tag('story', 400, 300, 'Real case: 32-bit Windows 10 on an 8 GB laptop can use only 4 GB of it', 'bad');
    s.tag('fix', 400, 345, 'Fix: install a 64-bit OS (Windows 11 is 64-bit only)', 'good');
  },
  steps: [
    { text: 'Every download page asks you to choose. <b>x86</b> is the 32-bit Intel and AMD family. The name comes from Intel\'s chips: 8086, and later 80386 and 80486.',
      run(s) { l37Show(s, ['title', 'n86', 'd86']); } },
    { text: '<b>x64</b>, also called x86-64 or AMD64, is the 64-bit version of x86. AMD created it, which is why Windows names this architecture AMD64.',
      run(s) { s.show('n64'); s.show('d64'); } },
    { text: '<b>ARM64</b>, also called AArch64, is the 64-bit Arm architecture. Microsoft says Arm chips are power-frugal, which gives longer battery life, and Windows on Arm runs x86 and x64 apps under emulation.',
      run(s) { s.show('narm'); s.show('darm'); } },
    { text: 'How do you check your own system? On Windows, open Settings, then System, then About. Under Device specifications, look at <b>System type</b>.',
      run(s) { l37Show(s, ['win', 'wst', 'wst2']); } },
    { text: 'On Linux, type uname dash m. On a 64-bit Intel or AMD machine it prints x86_64, and getconf LONG_BIT prints 64. We ran this on Ubuntu under WSL 2. On a 64-bit Arm board, like a Raspberry Pi 4, you see aarch64.',
      run(s) { l37Show(s, ['lin', 'l1', 'l2', 'l3']); } },
    { text: 'A real case: someone installs 32-bit Windows 10 on a laptop with 8 G B of RAM. Windows can use only 4 G B of it. The fix is a 64-bit OS, and Windows 11 is 64-bit only.',
      run(s) { l37Hide(s, ['win', 'wst', 'wst2', 'lin', 'l1', 'l2', 'l3']); s.show('story'); s.show('fix'); } },
  ]
},
];
