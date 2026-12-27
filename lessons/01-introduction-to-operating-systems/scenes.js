/* Lesson 1: Introduction to Operating Systems: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what-is-os',
  title: 'What is an operating system? The middle layer',
  build(s) {
    s.tag('user', 400, 40, '👤  USER  (you)', 'title');
    s.bar('apps', 400, 120, 600, 52, '🌐 Chrome     🎵 Spotify     🧑‍💻 VS Code     💬 WhatsApp', '#7c3aed');
    s.bar('os', 400, 225, 600, 52, '🖥️  OPERATING SYSTEM   (Windows · Linux · macOS · Android)', '#0e7490');
    s.bar('hw', 400, 330, 600, 52, '🧠 CPU     💾 RAM     🗄️ Disk     ⌨️ Keyboard     🖥️ Screen', '#334155');
    s.tag('hw-tag', 400, 390, 'HARDWARE: the physical parts you can touch', 'note');
    s.tag('apps-tag', 400, 172, 'APPLICATION SOFTWARE: programs that do tasks for you', 'note');
    s.packet('direct', '💾 save!', '#f87171');
    s.tag('mess', 400, 225, '❌ Every app would need its own code for every device', 'bad');
    s.packet('req', '📄 save file', '#fbbf24');
    s.packet('ok', '✅ saved', '#4ade80');
    s.tag('os-tag', 400, 275, 'The OS talks to the hardware for every app', 'good');
    s.tag('sum', 400, 395, 'Apps → ask the OS → OS controls the hardware', 'big');
  },
  steps: [
    { text: 'At the bottom is the <b>hardware</b>: the physical parts. The <b>CPU</b> runs instructions, <b>RAM</b> is fast working memory, and the <b>disk</b> stores files permanently.',
      run(s) { s.show('hw'); s.show('hw-tag'); } },
    { text: 'On top are the <b>applications</b>: Chrome, Spotify, VS Code. These are programs that do a task for you.',
      run(s) { s.hide('hw-tag'); s.show('apps'); s.show('apps-tag'); } },
    { text: 'What if an app talked to the hardware <b>directly</b>? Then every app would need its own code to control the disk, screen and keyboard, for every hardware model. Messy and unsafe!',
      async run(s, a) { s.hide('apps-tag'); s.at('direct', [220, 120]); s.show('direct');
        await s.move('direct', [[220, 120], [220, 330]], 1500, a); s.show('mess'); } },
    { text: 'So we put the <b>operating system</b> in the middle. It is <b>system software</b> that manages all the hardware and serves every app.',
      run(s) { s.hide('direct'); s.hide('mess'); s.show('os'); s.hl('os'); } },
    { text: 'Now Chrome wants to save a file. It does not touch the disk. It simply <b>asks the OS</b>: "please save this file".',
      async run(s, a) { s.hl('os', false); s.at('req', [250, 120]); s.show('req');
        await s.move('req', [[250, 120], [250, 225]], 1200, a); } },
    { text: 'The OS knows how to control the disk, so <b>the OS writes the file</b> to the disk for Chrome.',
      async run(s, a) { s.show('os-tag'); await s.move('req', [[250, 225], [470, 330]], 1300, a); } },
    { text: 'The OS tells Chrome: <b>done, file saved</b>. Chrome never needed to know how the disk works.',
      async run(s, a) { s.hide('req'); s.hide('os-tag'); s.at('ok', [470, 330]); s.show('ok');
        await s.move('ok', [[470, 330], [470, 225], [250, 120]], 1600, a); } },
    { text: 'And you, the <b>user</b>, sit on top and use the apps. Remember the picture: <b>apps ask the OS, and the OS controls the hardware</b>.',
      run(s) { s.hide('ok'); s.show('user'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'without-os',
  title: 'Why do we need an OS? Life without a manager',
  build(s) {
    s.node('chrome', 100, 80, '🌐', 'Chrome', { w: 80, h: 60, iconSize: 28 });
    s.node('spotify', 100, 210, '🎵', 'Spotify', { w: 80, h: 60, iconSize: 28 });
    s.node('game', 100, 340, '🎮', 'Game', { w: 80, h: 60, iconSize: 28 });
    s.node('cpu', 700, 80, '🧠', 'CPU', { w: 80, h: 60, iconSize: 28 });
    s.node('ram', 700, 210, '💾', 'RAM', { w: 80, h: 60, iconSize: 28 });
    s.node('printer', 700, 340, '🖨️', 'Printer', { w: 80, h: 60, iconSize: 28 });
    s.node('os', 400, 210, '🖥️', 'Operating System', { w: 110, h: 80, iconSize: 36 });
    s.packet('c1', 'need CPU', '#38bdf8');
    s.packet('s1', 'need CPU', '#a78bfa');
    s.packet('g1', 'need CPU', '#fb923c');
    s.tag('clash', 400, 40, '💥 Conflict! Who uses the CPU first?', 'bad');
    s.packet('g2', 'game data', '#fb923c');
    s.tag('overwrite', 400, 395, '💥 The game wrote over Spotify\'s memory. Spotify crashes!', 'bad');
    s.tag('turns', 400, 40, '✅ The OS gives each app a turn: Chrome, then Spotify, then Game', 'good');
    s.tag('mem', 400, 395, '✅ Each app gets its OWN memory area. No one can touch another\'s', 'good');
    s.tag('jobs', 400, 40, 'Job 1: RESOURCE MANAGER   ·   Job 2: CONVENIENCE', 'big');
  },
  steps: [
    { text: 'Three apps are running: Chrome, Spotify and a game. They all need the same hardware: the <b>CPU</b>, the <b>RAM</b> and the <b>printer</b>.',
      run(s) { ['chrome', 'spotify', 'game', 'cpu', 'ram', 'printer'].forEach(n => s.show(n)); } },
    { text: 'Without an OS, all three grab the CPU <b>at the same time</b>. There is no one to decide who goes first. Conflict!',
      async run(s, a) {
        s.at('c1', 'chrome'); s.at('s1', 'spotify'); s.at('g1', 'game'); ['c1', 's1', 'g1'].forEach(p => s.show(p));
        await Promise.all([s.move('c1', ['chrome', [640, 80]], 1300, a), s.move('s1', ['spotify', [640, 95]], 1300, a), s.move('g1', ['game', [640, 110]], 1300, a)]);
        s.hl('cpu'); s.show('clash'); } },
    { text: 'Worse: a buggy game writes its data into memory that <b>belongs to Spotify</b>. Spotify crashes. Nothing protected it.',
      async run(s, a) { ['c1', 's1', 'g1', 'clash'].forEach(p => s.hide(p)); s.hl('cpu', false);
        s.at('g2', 'game'); s.show('g2'); await s.move('g2', ['game', 'ram'], 1500, a); s.hl('spotify'); s.show('overwrite'); } },
    { text: 'Now add the <b>operating system</b> in the middle. Every request goes to the OS first. The OS is the <b>manager</b> of all hardware.',
      run(s) { s.hide('g2'); s.hide('overwrite'); s.hl('spotify', false); s.show('os'); s.hl('os'); } },
    { text: 'The OS gives the CPU to <b>one app at a time</b>, in turns. Chrome, then Spotify, then the game. Fair and orderly.',
      async run(s, a) { s.hl('os', false);
        for (const [p, from] of [['c1', 'chrome'], ['s1', 'spotify'], ['g1', 'game']]) {
          s.at(p, from); s.show(p); await s.move(p, [from, 'os', 'cpu'], 1100, a); s.hide(p);
        }
        s.show('turns'); } },
    { text: 'The OS also gives each app its <b>own memory area</b> and protects it. The game can no longer damage Spotify.',
      run(s) { s.hl('ram'); s.show('mem'); } },
    { text: 'So the OS has two big jobs. One: <b>resource manager</b>, sharing CPU, memory and devices fairly. Two: <b>convenience</b>, an easy way for apps and users to use the hardware.',
      run(s) { s.hl('ram', false); s.hide('turns'); s.hide('mem'); s.show('jobs'); s.hl('os'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'functions',
  title: 'The 6 main functions of an operating system',
  build(s) {
    s.node('os', 400, 200, '🖥️', 'OS', { w: 100, h: 76, iconSize: 36 });
    const F = [
      ['f1', 400, 45, '⚙️ 1. Process management'],
      ['f2', 650, 110, '💾 2. Memory management'],
      ['f3', 650, 300, '📁 3. File management'],
      ['f4', 400, 385, '🖨️ 4. Device (I/O) management'],
      ['f5', 150, 300, '🔒 5. Security & protection'],
      ['f6', 150, 110, '🖱️ 6. User interface'],
    ];
    F.forEach(([id, x, y, t]) => { s.link('l' + id, 'os', [x, y]); s.tag(id, x, y, t, 'note'); });
    s.tag('d1', 400, 290, 'Starts / stops running programs. Decides who gets the CPU.');
    s.tag('d2', 400, 290, 'Gives RAM to apps, takes it back, keeps each app\'s memory safe.');
    s.tag('d3', 400, 290, 'Creates, reads, saves, deletes files and folders on the disk.');
    s.tag('d4', 400, 290, 'Controls keyboard, printer, camera, USB through drivers.');
    s.tag('d5', 400, 290, 'Passwords, user accounts, file permissions, app isolation.');
    s.tag('d6', 400, 290, 'GUI (icons, windows, touch) or CLI (typed commands).');
  },
  steps: [
    { text: 'The OS does many jobs. Interviewers love asking: <b>what are the functions of an operating system?</b> Let\'s learn the main six.',
      run(s) { s.show('os'); s.hl('os'); } },
    { text: '<b>1. Process management.</b> A <b>process</b> is a program that is running. The OS starts and stops processes and decides which one gets the CPU, and for how long.',
      run(s) { s.hl('os', false); s.show('lf1'); s.show('f1'); s.show('d1'); } },
    { text: '<b>2. Memory management.</b> The OS gives RAM to a program when it opens, takes it back when it closes, and stops one program from touching another\'s memory.',
      run(s) { s.hide('d1'); s.show('lf2'); s.show('f2'); s.show('d2'); } },
    { text: '<b>3. File management.</b> The OS organises data on the disk into <b>files and folders</b>. It creates, reads, saves and deletes them, and remembers where each file is.',
      run(s) { s.hide('d2'); s.show('lf3'); s.show('f3'); s.show('d3'); } },
    { text: '<b>4. Device management.</b> Also called I/O management. The OS controls input and output devices like the keyboard, printer and camera, using small programs called <b>device drivers</b>.',
      run(s) { s.hide('d3'); s.show('lf4'); s.show('f4'); s.show('d4'); } },
    { text: '<b>5. Security and protection.</b> Login passwords, user accounts, file permissions, and keeping apps separate so one cannot spy on or break another.',
      run(s) { s.hide('d4'); s.show('lf5'); s.show('f5'); s.show('d5'); } },
    { text: '<b>6. User interface.</b> The OS gives you a way to use the computer: a <b>GUI</b>, with icons, windows and touch, or a <b>CLI</b>, where you type commands in a terminal.',
      run(s) { s.hide('d5'); s.show('lf6'); s.show('f6'); s.show('d6'); } },
    { text: 'Remember all six: <b>Process, Memory, File, Device, Security, User interface</b>. Freshers often forget security and user interface!',
      run(s) { s.hide('d6'); ['lf1', 'lf2', 'lf3', 'lf4', 'lf5', 'lf6'].forEach(l => s.hl(l)); s.hl('os'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'multitasking',
  title: 'How can many apps run on one CPU? Time slices',
  build(s) {
    s.node('chrome', 230, 80, '🌐', 'Chrome', { w: 80, h: 60, iconSize: 28 });
    s.node('spotify', 400, 80, '🎵', 'Spotify', { w: 80, h: 60, iconSize: 28 });
    s.node('code', 570, 80, '🧑‍💻', 'VS Code', { w: 80, h: 60, iconSize: 28 });
    s.node('cpu', 400, 215, '🧠', 'CPU (1 core)', { w: 84, h: 62, iconSize: 28 });
    s.tag('one', 640, 215, 'Runs only ONE thing at a time', 'note');
    s.tag('axis', 85, 330, 'Time →', 'plain');
    const C = ['#38bdf8', '#a78bfa', '#4ade80'];
    const N = ['Chrome', 'Spotify', 'Code'];
    for (let i = 0; i < 9; i++) s.bar('t' + i, 165 + i * 66, 330, 62, 38, N[i % 3], C[i % 3]);
    s.tag('ms', 400, 380, 'Each slice is only a few milliseconds long', 'note');
    s.tag('illusion', 400, 380, '👀 Switching is so fast that it looks like all run together', 'good');
    s.tag('sched', 400, 380, 'This is CPU SCHEDULING (Module 3)', 'big');
  },
  steps: [
    { text: 'You are coding in VS Code, Chrome is open, and Spotify is playing music. But a single CPU core can run <b>only one thing at a time</b>. So how?',
      run(s) { ['chrome', 'spotify', 'code', 'cpu', 'one'].forEach(n => s.show(n)); } },
    { text: 'The OS gives <b>Chrome</b> the CPU for a tiny <b>time slice</b>, just a few milliseconds.',
      run(s) { s.hide('one'); s.show('axis'); s.hl('chrome'); s.show('t0'); s.show('ms'); } },
    { text: 'Then the OS pauses Chrome, remembers where it stopped, and gives the CPU to <b>Spotify</b>.',
      run(s) { s.hl('chrome', false); s.hl('spotify'); s.show('t1'); } },
    { text: 'Then to <b>VS Code</b>. Then back to Chrome, exactly where it left off.',
      run(s) { s.hl('spotify', false); s.hl('code'); s.show('t2'); } },
    { text: 'This repeats again and again, hundreds of times every second.',
      async run(s, a) { s.hl('code', false); s.hide('ms');
        const apps = ['chrome', 'spotify', 'code'];
        for (let i = 3; i < 9; i++) { s.hl(apps[(i + 2) % 3], false); s.hl(apps[i % 3]); s.show('t' + i); await s.wait(380, a); }
        s.hl('spotify', false); s.hl('chrome', false); s.hl('code', false); } },
    { text: 'The switching is so fast that, to you, all three apps seem to run <b>at the same time</b>. This is called <b>multitasking</b>.',
      run(s) { s.show('illusion'); } },
    { text: 'Deciding <b>who gets the CPU next, and for how long</b>, is called <b>CPU scheduling</b>. It is part of process management, and you will master it in Module 3.',
      run(s) { s.hide('illusion'); s.show('sched'); s.hl('cpu'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'open-chrome',
  title: 'Real-world example: what the OS does when you double-click Chrome',
  build(s) {
    s.node('input', 110, 80, '⌨️', 'Keyboard & mouse', { w: 84, h: 62, iconSize: 28 });
    s.node('screen', 690, 80, '🖥️', 'Screen', { w: 84, h: 62, iconSize: 28 });
    s.node('os', 400, 175, '⚙️', 'Operating System', { w: 110, h: 76, iconSize: 34 });
    s.node('disk', 110, 320, '🗄️', 'Disk', { w: 84, h: 62, iconSize: 28 });
    s.node('ram', 400, 320, '💾', 'RAM', { w: 84, h: 62, iconSize: 28 });
    s.node('cpu', 690, 320, '🧠', 'CPU', { w: 84, h: 62, iconSize: 28 });
    s.packet('click', '🖱️ double-click', '#fbbf24');
    s.packet('exe', 'chrome.exe', '#38bdf8');
    s.tag('found', 110, 220, '📁 File mgmt: found it', 'good');
    s.tag('loaded', 400, 395, '💾 Memory mgmt: loaded into RAM', 'good');
    s.tag('proc', 690, 250, '⚙️ Process created', 'good');
    s.packet('win', '🪟 Chrome window', '#4ade80');
    s.packet('key', 'youtube.com', '#fbbf24');
    s.packet('file', '📥 notes.pdf', '#f472b6');
    s.tag('saved', 110, 395, '✅ Saved to disk', 'good');
    s.tag('sum', 400, 30, 'Chrome never touched the hardware. The OS did everything.', 'big');
  },
  steps: [
    { text: 'Let\'s see the OS at work. Here is the hardware: keyboard and mouse, screen, disk, RAM and CPU. The OS sits in the middle.',
      run(s) { ['input', 'screen', 'os', 'disk', 'ram', 'cpu'].forEach(n => s.show(n)); } },
    { text: 'You <b>double-click</b> the Chrome icon. The mouse click goes to the <b>OS</b>, not directly to Chrome.',
      async run(s, a) { s.at('click', 'input'); s.show('click'); await s.move('click', ['input', 'os'], 1300, a); s.hl('os'); } },
    { text: '<b>File management:</b> the OS finds the program file, chrome dot exe, on the <b>disk</b>.',
      run(s) { s.hide('click'); s.hl('os', false); s.hl('disk'); s.at('exe', [110, 258]); s.show('exe'); s.show('found'); } },
    { text: '<b>Memory management:</b> a program must be in RAM to run, so the OS <b>loads Chrome from the disk into RAM</b>.',
      async run(s, a) { s.hl('disk', false); s.hide('found'); await s.move('exe', [[110, 258], [400, 258]], 1500, a); s.hl('ram'); s.show('loaded'); } },
    { text: '<b>Process management:</b> the OS creates a <b>process</b>, which means Chrome is now running, and gives it time on the <b>CPU</b>.',
      run(s) { s.hl('ram', false); s.hide('loaded'); s.setText('exe', 'Chrome process'); s.hl('cpu'); s.show('proc'); } },
    { text: '<b>Device management:</b> the OS uses the display driver to draw the Chrome window on the <b>screen</b>.',
      async run(s, a) { s.hl('cpu', false); s.hide('proc'); s.at('win', 'os'); s.show('win'); await s.move('win', ['os', 'screen'], 1300, a); s.hl('screen'); } },
    { text: 'You type a website name. The keys go from the keyboard to the <b>OS</b>, and the OS passes them to Chrome.',
      async run(s, a) { s.hl('screen', false); s.at('key', 'input'); s.show('key'); await s.move('key', ['input', 'os', [400, 258]], 1700, a); s.hide('key'); } },
    { text: 'You download a PDF. Chrome cannot write to the disk itself. It <b>asks the OS</b>, and the OS saves the file.',
      async run(s, a) { s.at('file', [400, 258]); s.show('file'); await s.move('file', [[400, 258], 'os', 'disk'], 1800, a); s.hl('disk'); s.show('saved'); } },
    { text: 'Notice: Chrome never touched the disk, RAM, screen or keyboard directly. <b>The OS did all of it.</b>',
      run(s) { s.hl('disk', false); s.hide('file'); s.show('sum'); s.hl('os'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'software-types',
  title: 'System software vs application software',
  build(s) {
    s.area('sys', 210, 245, 340, 270, 'SYSTEM SOFTWARE: runs the computer', '');
    s.area('app', 590, 245, 340, 270, 'APPLICATION SOFTWARE: does a task for you', '');
    s.tag('q', 400, 45, 'Where does each one belong?', 'title');
    const items = [
      ['win', '🪟 Windows (OS)', '#22d3ee', [210, 160]],
      ['chrome', '🌐 Chrome', '#a78bfa', [590, 160]],
      ['drv', '🖨️ Printer driver', '#22d3ee', [210, 215]],
      ['wa', '💬 WhatsApp', '#a78bfa', [590, 215]],
      ['bios', '🔌 BIOS (firmware)', '#22d3ee', [210, 270]],
      ['word', '📝 MS Word', '#a78bfa', [590, 270]],
      ['linux', '🐧 Linux / Android (OS)', '#22d3ee', [210, 325]],
      ['game', '🎮 Games', '#a78bfa', [590, 325]],
    ];
    items.forEach(([id, label, c]) => s.packet(id, label, c));
    this.items = items;
    s.tag('sum', 400, 400, 'The OS is SYSTEM software. Apps run ON TOP of it.', 'big');
  },
  steps: [
    { text: 'All software falls into two groups. <b>System software</b> runs and manages the computer itself. <b>Application software</b> does a specific task for you.',
      run(s) { s.show('sys'); s.show('app'); s.show('q'); } },
    { text: '<b>Windows</b> is an operating system, so it is <b>system software</b>. <b>Chrome</b> helps you browse the web, so it is <b>application software</b>.',
      async run(s, a) { await place(s, a, ['win', 'chrome']); } },
    { text: 'A <b>printer driver</b> helps the OS control the printer: system software. <b>WhatsApp</b> is for chatting: application software.',
      async run(s, a) { await place(s, a, ['drv', 'wa']); } },
    { text: 'The <b>BIOS</b> is firmware, software stored in a chip on the motherboard that starts the computer: system software. <b>MS Word</b> is an application.',
      async run(s, a) { await place(s, a, ['bios', 'word']); } },
    { text: '<b>Linux</b> and <b>Android</b> are operating systems too: system software. Games are applications.',
      async run(s, a) { await place(s, a, ['linux', 'game']); } },
    { text: 'Key point: <b>the OS is system software</b>, and application software <b>runs on top of the OS</b>. Chrome is not an operating system!',
      run(s) { s.hide('q'); s.show('sum'); s.hl('sys'); } },
  ]
},
];

/* helper for the software-types scene: drop items from the top into their box */
function place(s, a, ids) {
  const sc = SCENES.find(x => x.id === 'software-types');
  return Promise.all(ids.map(id => {
    const [, , , dest] = sc.items.find(i => i[0] === id);
    s.at(id, [400, 90]); s.show(id);
    return s.move(id, [[400, 90], dest], 1200, a);
  }));
}
