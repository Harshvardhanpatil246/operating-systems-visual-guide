/* Lesson 5: Booting Process (BIOS / UEFI, Bootloader): animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-boot',
  title: 'What is booting? Why does a computer need it?',
  build(s) {
    s.tag('off', 400, 30, '🔌 Laptop is switched OFF', 'title');
    s.node('cpu', 130, 110, '🧠', 'CPU', { w: 90, h: 64, iconSize: 28 });
    s.node('ram', 400, 110, '💾', 'RAM', { w: 90, h: 64, iconSize: 28 });
    s.node('disk', 670, 110, '🗄️', 'Disk (SSD)', { w: 90, h: 64, iconSize: 28 });
    s.tag('empty', 400, 200, '❌ RAM is EMPTY at power-on (it forgets everything)', 'bad');
    s.tag('osdisk', 670, 240, '📦 The OS is stored here', 'note');
    s.tag('q', 400, 280, '❓ The CPU runs only what is in memory. Who loads the OS?', 'bad');
    s.node('rom', 130, 285, '🔌', 'Firmware chip\n(ROM / flash)', { w: 90, h: 64, iconSize: 28 });
    s.tag('fw', 450, 282, '✅ Firmware lives in a chip, so it survives power-off', 'good');
    s.tag('strap', 450, 330, 'Small program loads a bigger one = "bootstrapping"', 'note');
    s.packet('first', 'first instructions', '#fbbf24');
    s.packet('kern', 'OS kernel', '#4ade80');
    s.tag('sum', 400, 390, 'BOOTING = load the OS from disk into RAM', 'big');
  },
  steps: [
    { text: 'Your laptop is switched off. Look at three parts: the <b>CPU</b>, which runs instructions, the <b>RAM</b>, which is fast working memory, and the <b>disk</b>, which stores files permanently.',
      run(s) { ['off', 'cpu', 'ram', 'disk'].forEach(n => s.show(n)); } },
    { text: 'You press the power button. RAM is <b>volatile</b>, which means it loses everything when power goes off. So right now, RAM is completely <b>empty</b>.',
      run(s) { s.hide('off'); s.hl('ram'); s.show('empty'); } },
    { text: 'The operating system, like Windows or Linux, is stored on the <b>disk</b>. The disk keeps its data even without power.',
      run(s) { s.hl('ram', false); s.hl('disk'); s.show('osdisk'); } },
    { text: 'But the CPU can only run instructions that are in memory, and memory is empty. So <b>who loads the OS?</b> It is a chicken and egg problem.',
      run(s) { s.hl('disk', false); s.hl('cpu'); s.show('q'); } },
    { text: 'The answer is <b>firmware</b>: a small program stored permanently in a chip on the motherboard. At power-on, the CPU always starts by running the code in this chip.',
      async run(s, a) { s.hide('q'); s.hide('empty'); s.hl('cpu', false); s.show('rom'); s.hl('rom'); s.show('fw');
        s.at('first', 'rom'); s.show('first'); await s.move('first', ['rom', 'cpu'], 1400, a); } },
    { text: 'The firmware starts a small program called the <b>bootloader</b>, and the bootloader loads the OS <b>kernel</b>, the core of the OS, from the disk into RAM. A small program loading a bigger one is called <b>bootstrapping</b>.',
      async run(s, a) { s.hide('first'); s.hl('rom', false); s.hide('osdisk'); s.show('strap');
        s.at('kern', 'disk'); s.show('kern'); await s.move('kern', ['disk', 'ram'], 1500, a); s.hl('ram'); } },
    { text: 'So, <b>booting</b> means starting the computer and loading the operating system from the disk into RAM, so that the OS can take control.',
      run(s) { s.hide('fw'); s.hide('strap'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'boot-steps',
  title: 'The boot process, step by step: from power button to login screen',
  build(s) {
    const o = { w: 100, h: 64, iconSize: 26 };
    s.node('power', 80, 95, '⏻', 'Power on', o);
    s.node('fw', 235, 95, '🔌', 'Firmware\n(BIOS / UEFI)', o);
    s.node('post', 390, 95, '🩺', 'POST\n(self-test)', o);
    s.node('dev', 545, 95, '💽', 'Boot device\n(boot order)', o);
    s.node('loader', 700, 95, '🚀', 'Bootloader\n(GRUB, Windows)', o);
    s.node('kernel', 700, 275, '⚙️', 'Kernel\nloaded in RAM', o);
    s.node('init', 470, 275, '🌱', 'init / systemd\n(first process)', o);
    s.node('login', 240, 275, '🔐', 'Login screen', o);
    [[157, 95, 'a1'], [312, 95, 'a2'], [467, 95, 'a3'], [622, 95, 'a4']].forEach(([x, y, id]) => s.tag(id, x, y, '➜', 'plain'));
    s.tag('a5', 700, 207, '⬇', 'plain');
    s.tag('a6', 585, 275, '⬅', 'plain');
    s.tag('a7', 355, 275, '⬅', 'plain');
    const D = [
      'Power supply gives stable power. The CPU wakes up and runs the firmware chip.',
      'Firmware = BIOS (older PCs) or UEFI (newer PCs), stored in ROM / flash',
      'POST = Power-On Self-Test: checks CPU, RAM, keyboard, disk. Problem = beep / error',
      'Firmware follows the boot order (SSD, USB, network...) and picks a bootable device',
      'BIOS: bootloader code is in the MBR.  UEFI: a file in the EFI System Partition',
      'The bootloader loads the OS kernel into RAM and hands over control',
      'Kernel sets up memory and drivers, then starts the first process (init / systemd)',
      'Background services start, then the login screen appears',
    ];
    D.forEach((t, i) => s.tag('d' + i, 400, 385, t, 'note'));
    s.tag('sum', 400, 385, 'Power → Firmware → POST → Bootloader → Kernel → init → Login', 'big');
    this.order = ['power', 'fw', 'post', 'dev', 'loader', 'kernel', 'init', 'login'];
    this.arrows = [null, 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7'];
  },
  steps: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({
    text: [
      'You press the power button. The power supply sends stable power to the motherboard, and the CPU wakes up. Its first job is fixed: run the code in the firmware chip.',
      'The <b>firmware</b> starts. On older PCs it is called <b>BIOS</b>, Basic Input Output System. On newer PCs it is <b>UEFI</b>. It is stored in a ROM or flash chip, so it is there even after power-off.',
      'The firmware runs <b>POST</b>, the Power-On Self-Test. It quickly checks the CPU, RAM, keyboard and disk. If something is badly wrong, you hear beeps or see an error.',
      'Next the firmware looks at the <b>boot order</b>, a saved list like SSD first, then USB, then network. It picks the first device that has a bootable OS on it.',
      'The firmware starts the <b>bootloader</b>. On BIOS systems its code sits in the MBR, the first sector of the disk. On UEFI systems it is a file in a special EFI System Partition. Examples: GRUB on Linux, Windows Boot Manager on Windows.',
      'The bootloader loads the <b>kernel</b>, the core of the OS, from the disk into RAM, and hands control to it. From now on, the OS is in charge.',
      'The kernel sets up memory, devices and drivers. Then it starts the <b>first user process</b>. On Linux this is <b>init</b>, usually <b>systemd</b> today. It starts all other services.',
      'Background services like networking and sound start. Finally you see the <b>login screen</b>. The computer has finished booting.',
    ][i],
    run(s) {
      const sc = SCENES.find(x => x.id === 'boot-steps');
      if (i > 0) { s.hl(sc.order[i - 1], false); s.hide('d' + (i - 1)); s.show(sc.arrows[i]); }
      s.show(sc.order[i]); s.hl(sc.order[i]); s.show('d' + i);
    },
  })).concat([
    { text: 'Remember the chain: <b>power on, firmware, POST, boot device, bootloader, kernel, init, and login</b>. Interviewers love asking you to explain this in order.',
      run(s) { const sc = SCENES.find(x => x.id === 'boot-steps'); s.hide('d7'); sc.order.forEach(n => s.hl(n)); s.show('sum'); } },
  ])
},

/* ---------------------------------------------------------------- */
{
  id: 'bios-uefi',
  title: 'BIOS vs UEFI: the old and the new firmware',
  build(s) {
    s.tag('t', 400, 40, 'Both are FIRMWARE: the first code that runs at power-on', 'title');
    s.area('bios', 210, 240, 360, 300, 'BIOS: the older firmware', '');
    s.area('uefi', 590, 240, 360, 300, 'UEFI: the newer firmware', '');
    const R = [
      ['Old standard, from early PCs', 'Modern replacement for BIOS'],
      ['Boots from MBR disks', 'Boots from GPT disks (EFI partition)'],
      ['Boot disk up to about 2 TB', 'Boot disks bigger than 2 TB'],
      ['Text-only setup, keyboard only', 'Graphical setup, mouse support'],
      ['16-bit mode, starts devices slowly', '32/64-bit mode, faster start-up'],
      ['❌ No Secure Boot', '✅ Secure Boot (checks signatures)'],
    ];
    R.forEach(([b, u], i) => {
      s.tag('b' + i, 210, 140 + i * 40, b, i === 5 ? 'bad' : '');
      s.tag('u' + i, 590, 140 + i * 40, u, i === 5 ? 'good' : '');
    });
    s.tag('sum', 400, 40, 'UEFI = modern BIOS: faster, safer, bigger disks', 'big');
  },
  steps: [
    { text: 'The first code that runs at power-on is <b>firmware</b>. There are two kinds: the old <b>BIOS</b>, Basic Input Output System, and the new <b>UEFI</b>, Unified Extensible Firmware Interface.',
      run(s) { s.show('t'); s.show('bios'); s.show('uefi'); } },
    { text: '<b>BIOS</b> comes from the early days of PCs. <b>UEFI</b> is the modern standard that replaced it. Most new laptops use UEFI.',
      run(s) { s.show('b0'); s.show('u0'); } },
    { text: 'BIOS finds the bootloader in the <b>MBR</b>, the first sector of the disk. UEFI reads disks that use <b>GPT</b>, and loads the bootloader as a file from the <b>EFI System Partition</b>.',
      run(s) { s.show('b1'); s.show('u1'); } },
    { text: 'Because of MBR, BIOS cannot boot from disk space beyond about <b>2 TB</b>. UEFI with GPT has no such problem.',
      run(s) { s.show('b2'); s.show('u2'); } },
    { text: 'BIOS setup screens are <b>text only</b> and use the keyboard. UEFI setup screens can be <b>graphical</b> and can support a mouse.',
      run(s) { s.show('b3'); s.show('u3'); } },
    { text: 'BIOS runs in an old <b>16-bit</b> processor mode and starts devices slowly. UEFI runs in <b>32 or 64-bit</b> mode and can start hardware faster.',
      run(s) { s.show('b4'); s.show('u4'); } },
    { text: 'UEFI has <b>Secure Boot</b>. It only lets a bootloader run if it has a trusted <b>digital signature</b>. This blocks malware that tries to start before the OS. BIOS has no such feature.',
      run(s) { s.show('b5'); s.show('u5'); s.hl('uefi'); } },
    { text: 'In one line: <b>UEFI is the modern replacement for BIOS</b>. It boots faster, supports big GPT disks, and adds Secure Boot.',
      run(s) { s.hide('t'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mbr-gpt',
  title: 'MBR vs GPT: two ways to divide a disk',
  build(s) {
    s.tag('mt', 400, 70, 'MBR disk (older style, used with BIOS)', 'title');
    s.bar('mbr', 100, 120, 80, 46, 'MBR', '#dc2626');
    ['Partition 1', 'Partition 2', 'Partition 3', 'Partition 4'].forEach((t, i) => s.bar('p' + i, 215 + i * 150, 120, 150, 46, t, '#475569'));
    s.tag('md', 400, 172, 'First sector, 512 bytes: boot code + table of 4 partitions + signature', 'note');
    s.packet('p5', 'Partition 5?', '#f87171');
    s.tag('ml', 400, 214, '❌ Only 4 primary partitions      ❌ Disk up to 2 TB only', 'bad');
    s.tag('gt', 400, 256, 'GPT disk (newer style, used with UEFI)', 'title');
    s.bar('pm', 105, 302, 90, 46, 'Prot.MBR', '#7c3aed');
    s.bar('gh', 200, 302, 100, 46, 'GPT table', '#0e7490');
    s.bar('esp', 290, 302, 80, 46, 'ESP', '#15803d');
    [['g1', 375, 'P1'], ['g2', 455, 'P2'], ['g3', 535, 'P3'], ['g4', 615, 'P4 …']].forEach(([id, x, t]) => s.bar(id, x, 302, 80, 46, t, '#475569'));
    s.bar('bk', 695, 302, 90, 46, 'Backup', '#0e7490');
    s.tag('gd', 400, 352, '✅ Windows: up to 128 partitions     ✅ Disks far bigger than 2 TB', 'good');
    s.tag('gb', 400, 392, '✅ Backup copy of the partition table at the end of the disk', 'good');
    s.tag('sum', 400, 372, 'Usually: BIOS + MBR (old)  ·  UEFI + GPT (new)', 'big');
  },
  steps: [
    { text: 'A <b>partition</b> is a separate section of a disk that acts like its own drive, like C drive and D drive in Windows. The disk needs a table that remembers where each partition starts and ends. There are two styles: <b>MBR</b> and <b>GPT</b>.',
      run(s) { ['mt', 'mbr', 'p0', 'p1', 'p2', 'p3'].forEach(n => s.show(n)); } },
    { text: '<b>MBR</b> means Master Boot Record. It is the very first sector of the disk, just <b>512 bytes</b>. It holds the first bootloader code, a small partition table, and a signature that marks the disk as bootable.',
      run(s) { s.hl('mbr'); s.show('md'); } },
    { text: 'The MBR table has room for only <b>four</b> primary partitions, and it cannot use disk space beyond about <b>2 TB</b>. More partitions need a workaround called an extended partition.',
      async run(s, a) { s.hl('mbr', false); s.at('p5', [400, 30]); s.show('p5');
        await s.move('p5', [[400, 30], [665, 30], [665, 70]], 1300, a); s.setText('p5', '❌ no room'); s.show('ml'); } },
    { text: '<b>GPT</b> means GUID Partition Table. A GUID is a globally unique ID. GPT is the newer style that came with the <b>UEFI</b> standard.',
      run(s) { s.hide('p5'); ['gt', 'pm', 'gh', 'esp', 'g1', 'g2', 'g3', 'g4', 'bk'].forEach(n => s.show(n)); s.hl('gh'); } },
    { text: 'GPT allows many partitions, up to <b>128 on Windows</b>, and works with disks much bigger than 2 TB. On UEFI computers, one partition is the <b>EFI System Partition</b>, which holds the bootloader files.',
      run(s) { s.hl('gh', false); s.hl('esp'); s.show('gd'); } },
    { text: 'GPT also keeps a <b>backup copy</b> of its table at the end of the disk, so it can recover if the main copy is damaged. At the start it keeps a <b>protective MBR</b>, so old tools do not think the disk is empty.',
      run(s) { s.hl('esp', false); s.hl('bk'); s.hl('pm'); s.show('gb'); } },
    { text: 'Remember the usual pairs: old PCs use <b>BIOS with MBR</b>. Modern PCs use <b>UEFI with GPT</b>.',
      run(s) { s.hl('bk', false); s.hl('pm', false); s.hide('gd'); s.hide('gb'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'laptop-boot',
  title: 'Real-world example: switching on a Windows laptop until the login screen',
  build(s) {
    const o = { w: 90, h: 64, iconSize: 28 };
    s.node('power', 90, 90, '⏻', 'Power button', o);
    s.node('fw', 280, 90, '🔌', 'UEFI firmware chip', o);
    s.node('cpu', 480, 90, '🧠', 'CPU', o);
    s.node('screen', 690, 90, '🖥️', 'Screen', o);
    s.tag('scr', 690, 175, 'black', 'note');
    s.tag('ssd', 205, 245, 'SSD (GPT disk)', 'title');
    s.bar('esp', 115, 295, 110, 44, 'ESP', '#15803d');
    s.bar('cdr', 270, 295, 190, 44, 'C: Windows', '#0e7490');
    s.node('ram', 560, 295, '💾', 'RAM', o);
    s.packet('bm', 'Windows Boot Manager', '#fbbf24');
    s.packet('kn', 'Windows kernel', '#4ade80');
    s.tag('d1', 400, 390, '🩺 POST: CPU, RAM, SSD, keyboard all OK ✅', 'good');
    s.tag('d2', 400, 390, 'Boot order entry 1: Windows Boot Manager (on the ESP)', 'note');
    s.tag('d3', 400, 390, '🔒 Secure Boot: digital signature is trusted ✅', 'good');
    s.tag('d4', 400, 390, 'Control passes: firmware → bootloader → kernel', 'note');
    s.tag('d5', 400, 390, 'Kernel starts drivers and background services', 'note');
    s.tag('sum', 400, 390, 'Power → UEFI + POST → Boot Manager → Kernel → Login', 'big');
  },
  steps: [
    { text: 'You press the power button on your Windows laptop. Power reaches the motherboard and the CPU wakes up. RAM is empty, and Windows is sitting on the SSD.',
      run(s) { ['power', 'fw', 'cpu', 'screen', 'scr', 'ssd', 'esp', 'cdr', 'ram'].forEach(n => s.show(n)); s.hl('power'); } },
    { text: 'The CPU runs the <b>UEFI firmware</b> from its chip. UEFI runs <b>POST</b>, a quick hardware check. On the screen you see the laptop maker\'s logo.',
      run(s) { s.hl('power', false); s.hl('fw'); s.setText('scr', 'Laptop maker logo'); s.show('d1'); } },
    { text: 'UEFI reads its <b>boot order</b>. The first entry is <b>Windows Boot Manager</b>, a file stored in the EFI System Partition on the SSD.',
      run(s) { s.hide('d1'); s.hl('fw', false); s.hl('esp'); s.show('d2'); } },
    { text: 'With <b>Secure Boot</b> on, UEFI checks the file\'s digital signature. It is trusted, so UEFI loads Windows Boot Manager into RAM and runs it.',
      async run(s, a) { s.hide('d2'); s.show('d3'); s.at('bm', 'esp'); s.show('bm');
        await s.move('bm', ['esp', [115, 360], [560, 360], 'ram'], 1600, a); s.hl('esp', false); s.hl('ram'); } },
    { text: 'The boot manager, with the Windows loader, loads the Windows <b>kernel</b> from the C drive into RAM and hands control to it.',
      async run(s, a) { s.hide('d3'); s.hide('bm'); s.hl('ram', false); s.hl('cdr'); s.show('d4'); s.at('kn', 'cdr'); s.show('kn');
        await s.move('kn', ['cdr', [430, 295], 'ram'], 1500, a); s.hl('cdr', false); s.hl('ram'); } },
    { text: 'The kernel takes charge. It starts drivers for the screen, keyboard and Wi-Fi, and starts background services. You see the spinning Windows logo.',
      run(s) { s.hide('d4'); s.show('d5'); s.hl('cpu'); s.setText('scr', 'Windows logo ⟳'); } },
    { text: 'Finally, the <b>login screen</b> appears. Booting is complete, and the operating system is now in full control of the laptop.',
      run(s) { s.hide('d5'); s.hl('cpu', false); s.hl('ram', false); s.hl('screen'); s.setText('scr', '🔐 Login screen'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'boot-types',
  title: 'Cold boot, warm boot, dual boot and safe mode',
  build(s) {
    s.tag('t', 400, 30, 'Different ways a computer can start', 'title');
    s.area('cold', 210, 150, 360, 180, 'COLD BOOT (hard boot)', '🔌');
    s.area('warm', 590, 150, 360, 180, 'WARM BOOT (soft boot / restart)', '🔄');
    s.area('dual', 210, 330, 360, 150, 'DUAL BOOT', '🪟  🐧');
    s.area('safe', 590, 330, 360, 150, 'SAFE MODE (Windows)', '🛟');
    s.tag('ct', 210, 205, 'Start from power OFF: full start-up', '');
    s.tag('wt', 590, 205, 'Restart without cutting the power', '');
    s.tag('dt', 210, 380, 'Bootloader menu: pick Windows or Linux', '');
    s.tag('st', 590, 380, 'Basic drivers only: for fixing problems', '');
    s.tag('sum', 400, 30, 'Cold = start from OFF   ·   Warm = restart', 'big');
  },
  steps: [
    { text: 'There are a few different ways a computer can start. First, a <b>cold boot</b>, also called a hard boot: you switch the computer on when it was completely <b>off</b>.',
      run(s) { s.show('t'); s.show('cold'); s.show('ct'); s.hl('cold'); } },
    { text: 'A <b>warm boot</b>, also called a soft boot, is a <b>restart</b>. The computer reboots without the power being cut, for example when you click Restart.',
      run(s) { s.hl('cold', false); s.show('warm'); s.show('wt'); s.hl('warm'); } },
    { text: 'A warm boot is usually quicker, because power is never cut and some hardware checks can be skipped. A cold boot gives a completely fresh start, because RAM loses everything when power goes off.',
      run(s) { s.hl('cold'); } },
    { text: '<b>Dual boot</b> means two operating systems are installed on the same computer, like Windows and Linux. At start-up, the bootloader, for example GRUB, shows a menu so you can pick one.',
      run(s) { s.hl('cold', false); s.hl('warm', false); s.show('dual'); s.show('dt'); s.hl('dual'); } },
    { text: '<b>Safe mode</b> in Windows starts the OS in a basic state, with only a limited set of files and drivers. If a bad driver or app stops Windows from starting, safe mode helps you find and fix it.',
      run(s) { s.hl('dual', false); s.show('safe'); s.show('st'); s.hl('safe'); } },
    { text: 'Remember: <b>cold boot</b> starts from power off, <b>warm boot</b> is a restart, <b>dual boot</b> gives a choice of OS, and <b>safe mode</b> is for troubleshooting.',
      run(s) { s.hl('safe', false); s.hide('t'); s.show('sum'); } },
  ]
},
];
