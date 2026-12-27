/* Lesson 6: Interrupts, Buffering and Spooling: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'polling-vs-interrupt',
  title: 'Why interrupts? Polling vs interrupts',
  build(s) {
    s.node('kb', 140, 120, '⌨️', 'Keyboard', { w: 84, h: 62, iconSize: 28 });
    s.node('disk', 140, 290, '🗄️', 'Disk', { w: 84, h: 62, iconSize: 28 });
    s.node('cpu', 430, 200, '🧠', 'CPU', { w: 90, h: 66, iconSize: 30 });
    s.tag('work', 660, 200, '⚙️ Running Chrome', 'note');
    s.link('l-kb', 'kb', 'cpu', { dashed: true });
    s.link('l-disk', 'disk', 'cpu', { dashed: true });
    s.tag('poll-title', 400, 35, 'Way 1: POLLING (the CPU keeps asking)', 'title');
    s.tag('int-title', 400, 35, 'Way 2: INTERRUPTS (the device tells the CPU)', 'title');
    s.packet('ask1', 'Any key?', '#fbbf24');
    s.packet('no1', 'No', '#f87171');
    s.packet('ask2', 'Done yet?', '#fbbf24');
    s.packet('no2', 'No', '#f87171');
    s.tag('wasted', 430, 345, '❌ Almost every answer is NO: CPU time wasted on checking', 'bad');
    s.tag('phone', 430, 395, '📱 Like unlocking your phone every minute to check for a message', 'note');
    s.tag('busy', 430, 290, '✅ CPU does real work. It does not ask anyone.', 'good');
    s.packet('irq1', '⚡ interrupt: key!', '#4ade80');
    s.packet('irq2', '⚡ interrupt: done!', '#4ade80');
    s.tag('handled', 430, 345, 'CPU handles the event quickly, then goes back to Chrome', 'good');
    s.tag('notif', 430, 395, '🔔 Like your phone ringing only when a message actually comes', 'note');
    s.tag('sum', 430, 395, 'Interrupt = the device tells the CPU', 'big');
  },
  steps: [
    { text: 'The <b>CPU</b> is running Chrome. Devices like the <b>keyboard</b> and the <b>disk</b> are connected. They are much slower than the CPU. How does the CPU know when a device needs attention?',
      run(s) { ['kb', 'disk', 'cpu', 'work', 'l-kb', 'l-disk'].forEach(n => s.show(n)); } },
    { text: '<b>Way 1: polling.</b> The CPU keeps <b>asking</b> each device again and again. Keyboard, any key pressed? No.',
      async run(s, a) { s.show('poll-title'); s.at('ask1', 'cpu'); s.show('ask1');
        await s.move('ask1', ['cpu', 'kb'], 900, a); s.hide('ask1');
        s.at('no1', 'kb'); s.show('no1'); await s.move('no1', ['kb', 'cpu'], 900, a); s.hide('no1'); } },
    { text: 'Disk, are you done yet? No. Keyboard, any key? No. Most answers are <b>no</b>, so the CPU <b>wastes its time</b> just checking.',
      async run(s, a) {
        s.at('ask2', 'cpu'); s.show('ask2'); await s.move('ask2', ['cpu', 'disk'], 800, a); s.hide('ask2');
        s.at('no2', 'disk'); s.show('no2'); await s.move('no2', ['disk', 'cpu'], 800, a); s.hide('no2');
        s.at('ask1', 'cpu'); s.show('ask1'); await s.move('ask1', ['cpu', 'kb'], 700, a); s.hide('ask1');
        s.at('no1', 'kb'); s.show('no1'); await s.move('no1', ['kb', 'cpu'], 700, a); s.hide('no1');
        s.show('wasted'); } },
    { text: 'It is like unlocking your phone every minute to check if a message has come. Tiring, and usually there is nothing new.',
      run(s) { s.show('phone'); } },
    { text: '<b>Way 2: interrupts.</b> Now the CPU never asks. It just does real work. The device will <b>tell</b> the CPU when something happens.',
      run(s) { ['poll-title', 'wasted', 'phone'].forEach(n => s.hide(n)); s.show('int-title'); s.show('busy'); } },
    { text: 'You press a key. The keyboard sends a signal to the CPU, called an <b>interrupt</b>. It means: stop for a moment, I need attention!',
      async run(s, a) { s.hl('kb'); s.at('irq1', 'kb'); s.show('irq1');
        await s.move('irq1', ['kb', 'cpu'], 1200, a); s.hide('irq1'); s.hl('kb', false); s.hl('cpu'); } },
    { text: 'The CPU pauses Chrome, handles the key, and then goes back to Chrome exactly where it stopped.',
      run(s) { s.hl('cpu', false); s.hide('busy'); s.show('handled'); s.show('notif'); } },
    { text: 'The disk does the same. When it finishes reading a file, it raises an interrupt. No time is wasted on asking.',
      async run(s, a) { s.hide('notif'); s.hl('disk'); s.at('irq2', 'disk'); s.show('irq2');
        await s.move('irq2', ['disk', 'cpu'], 1200, a); s.hide('irq2'); s.hl('disk', false); } },
    { text: 'Remember: in <b>polling</b>, the CPU keeps asking. With an <b>interrupt</b>, the device tells the CPU, only when needed.',
      run(s) { s.hide('handled'); s.show('sum'); s.hl('cpu'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'interrupt-steps',
  title: 'How an interrupt is handled, step by step',
  build(s) {
    s.node('kb', 110, 190, '⌨️', 'Keyboard', { w: 84, h: 62, iconSize: 28 });
    s.node('cpu', 330, 190, '🧠', 'CPU', { w: 90, h: 66, iconSize: 30 });
    s.tag('run', 330, 115, 'Running Chrome: instruction 41, 42, 43…', 'note');
    s.bar('ivt', 645, 110, 250, 44, '📖 Interrupt Vector Table', '#7c3aed');
    s.tag('ivt-row', 645, 160, 'Keyboard → keyboard handler', 'plain');
    s.bar('isr', 645, 260, 250, 44, '🛠️ Keyboard ISR (handler)', '#0e7490');
    s.tag('isr-do', 645, 310, 'Reads the key, stores it for Chrome', 'plain');
    s.bar('saved', 330, 330, 240, 40, '💾 Saved: PC + registers', '#334155');
    s.packet('irq', '⚡ interrupt', '#4ade80');
    s.packet('state', 'PC + registers', '#fbbf24');
    s.packet('look', '🔎 which handler?', '#a78bfa');
    s.tag('st', 400, 395, '', 'note');
    s.tag('sum', 400, 395, 'Signal → finish → save → look up → ISR → resume', 'big');
  },
  steps: [
    { text: 'The CPU runs Chrome one instruction at a time. It uses a tiny storage place inside it, called the <b>program counter</b>, to remember the address of the next instruction.',
      run(s) { s.show('kb'); s.show('cpu'); s.show('run'); } },
    { text: '<b>Step 1.</b> You press a key. The keyboard <b>raises an interrupt</b>: a signal on a wire to the CPU.',
      async run(s, a) { s.setText('st', 'Step 1: the device raises an interrupt'); s.show('st');
        s.hl('kb'); s.at('irq', 'kb'); s.show('irq'); await s.move('irq', ['kb', 'cpu'], 1200, a); s.hide('irq'); s.hl('kb', false); } },
    { text: '<b>Step 2.</b> The CPU does not stop in the middle. It <b>finishes the instruction</b> it is running right now.',
      run(s) { s.setText('st', 'Step 2: the CPU finishes the current instruction'); s.setText('run', 'Finished instruction 43. Pausing Chrome.'); s.hl('cpu'); } },
    { text: '<b>Step 3.</b> It <b>saves the state</b> of Chrome: the program counter and the other registers, which are small storage boxes inside the CPU. Now it can come back later.',
      async run(s, a) { s.hl('cpu', false); s.setText('st', 'Step 3: the CPU saves the current state'); s.show('saved');
        s.at('state', 'cpu'); s.show('state'); await s.move('state', ['cpu', [330, 300]], 1000, a); s.hide('state'); } },
    { text: '<b>Step 4.</b> The CPU looks in the <b>interrupt vector table</b>. This is a list in memory that gives, for each type of interrupt, the address of the code that handles it.',
      async run(s, a) { s.setText('st', 'Step 4: look up the interrupt vector table'); s.show('ivt');
        s.at('look', 'cpu'); s.show('look'); await s.move('look', ['cpu', [645, 110]], 1200, a); s.hide('look'); s.show('ivt-row'); s.hl('ivt'); } },
    { text: '<b>Step 5.</b> The CPU runs that code, the <b>interrupt service routine</b>, or <b>ISR</b>, also called the interrupt handler. It is part of the OS. Here it reads the key and stores it for Chrome.',
      async run(s, a) { s.hl('ivt', false); s.setText('st', 'Step 5: run the interrupt service routine'); s.show('isr');
        s.at('look', [645, 132]); s.show('look'); await s.move('look', [[645, 132], [645, 238]], 900, a); s.hide('look'); s.hl('isr'); s.show('isr-do'); } },
    { text: '<b>Step 6.</b> The CPU <b>restores</b> the saved state and continues Chrome at instruction 44, exactly where it stopped. Chrome never notices.',
      async run(s, a) { s.hl('isr', false); s.setText('st', 'Step 6: restore the state and resume');
        s.at('state', [330, 300]); s.show('state'); await s.move('state', [[330, 300], 'cpu'], 1000, a); s.hide('state');
        s.setText('run', 'Resumed Chrome: instruction 44, 45…'); s.hl('cpu'); } },
    { text: 'Learn the order: <b>signal, finish the instruction, save the state, look up the table, run the handler, restore and resume</b>.',
      run(s) { s.hl('cpu', false); s.hide('st'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'interrupt-types',
  title: 'Types of interrupts: who caused it?',
  build(s) {
    s.area('hw', 140, 250, 240, 250, 'HARDWARE INTERRUPT', '');
    s.area('sw', 400, 250, 240, 250, 'SOFTWARE INTERRUPT (TRAP)', '');
    s.area('ex', 660, 250, 240, 250, 'EXCEPTION (ERROR)', '');
    s.tag('q', 400, 40, 'Who caused the interrupt?', 'title');
    const items = [
      ['key', '⌨️ Key pressed', '#38bdf8', [140, 170]],
      ['dsk', '🗄️ Disk read done', '#38bdf8', [140, 220]],
      ['tmr', '⏱️ Timer tick', '#38bdf8', [140, 270]],
      ['net', '🌐 Network data', '#38bdf8', [140, 320]],
      ['sys', '📞 System call', '#a78bfa', [400, 170]],
      ['rd', '📄 read() a file', '#a78bfa', [400, 220]],
      ['div', '➗ Divide by zero', '#f87171', [660, 170]],
      ['mem', '🚫 Bad memory access', '#f87171', [660, 220]],
      ['pf', '📄 Page fault', '#fbbf24', [660, 270]],
    ];
    items.forEach(([id, label, c]) => s.packet(id, label, c));
    this.items = items;
    s.tag('n-hw', 400, 395, 'From a DEVICE · can come at any moment', 'note');
    s.tag('n-sw', 400, 395, 'From a PROGRAM, on purpose: "OS, please do this for me"', 'note');
    s.tag('n-ex', 400, 395, 'From an ERROR or special case while running an instruction', 'note');
    s.tag('sum', 400, 395, 'Who caused it decides the type', 'big');
  },
  steps: [
    { text: 'Interrupts are grouped by <b>who caused them</b>. Three groups: hardware interrupts, software interrupts, and exceptions.',
      run(s) { s.show('hw'); s.show('sw'); s.show('ex'); s.show('q'); } },
    { text: '<b>Hardware interrupts</b> come from <b>devices</b>. A key is pressed. The disk finishes reading. They can come at any moment, so we call them asynchronous.',
      async run(s, a) { s.show('n-hw'); await dropInto(s, a, ['key', 'dsk']); } },
    { text: 'The <b>timer</b> tick and new <b>network data</b> arriving are hardware interrupts too.',
      async run(s, a) { await dropInto(s, a, ['tmr', 'net']); } },
    { text: '<b>Software interrupts</b>, also called <b>traps</b>, come from a <b>program</b> on purpose. When your code makes a <b>system call</b>, like reading a file, it uses a trap to ask the OS for help.',
      async run(s, a) { s.hide('n-hw'); s.show('n-sw'); await dropInto(s, a, ['sys', 'rd']); } },
    { text: '<b>Exceptions</b> happen when an instruction hits an <b>error</b>: dividing by zero, or touching memory that does not belong to the program. The OS takes control and usually stops that program.',
      async run(s, a) { s.hide('n-sw'); s.show('n-ex'); await dropInto(s, a, ['div', 'mem']); } },
    { text: 'A <b>page fault</b> is also an exception. It means the program needs data that is not in RAM yet. The OS brings it in. Just know the name for now; it comes in the virtual memory lesson.',
      async run(s, a) { await dropInto(s, a, ['pf']); } },
    { text: 'Books use these names a little differently; some call every software one a trap. For interviews: <b>device means hardware interrupt, program means software interrupt or trap, error means exception</b>.',
      run(s) { s.hide('n-ex'); s.hide('q'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'timer-interrupt',
  title: 'The timer interrupt: how the OS takes the CPU back',
  build(s) {
    s.node('chrome', 230, 75, '🌐', 'Chrome', { w: 80, h: 58, iconSize: 26 });
    s.node('spotify', 400, 75, '🎵', 'Spotify', { w: 80, h: 58, iconSize: 26 });
    s.node('code', 570, 75, '🧑‍💻', 'VS Code', { w: 80, h: 58, iconSize: 26 });
    s.node('timer', 110, 215, '⏱️', 'Hardware timer', { w: 84, h: 62, iconSize: 28 });
    s.node('cpu', 400, 215, '🧠', 'CPU (1 core)', { w: 84, h: 62, iconSize: 28 });
    s.node('os', 690, 215, '⚙️', 'OS scheduler', { w: 96, h: 62, iconSize: 28 });
    s.tag('loop', 400, 385, '❌ If Chrome loops forever, nobody else ever gets the CPU', 'bad');
    s.tag('every', 110, 152, 'Rings every few ms', 'note');
    s.tag('axis', 85, 330, 'Time →', 'plain');
    const C = ['#38bdf8', '#a78bfa', '#4ade80'];
    const N = ['Chrome', 'Spotify', 'Code'];
    for (let i = 0; i < 9; i++) s.bar('t' + i, 165 + i * 66, 330, 62, 38, N[i % 3], C[i % 3]);
    s.packet('tick', '⚡ tick', '#fbbf24');
    s.packet('ctl', 'switch!', '#4ade80');
    s.tag('switch', 400, 385, 'OS saves Chrome\'s state and gives the CPU to Spotify', 'good');
    s.tag('sum', 400, 385, 'Timer interrupt = the OS gets the CPU back', 'big');
  },
  steps: [
    { text: 'Remember Lesson 1: the OS gives each app a small <b>time slice</b> on the CPU. But here is a problem. While Chrome is running, the OS itself is <b>not</b> running.',
      run(s) { ['chrome', 'spotify', 'code', 'cpu', 'os'].forEach(n => s.show(n)); s.hl('chrome'); } },
    { text: 'So what if Chrome gets stuck in a loop and never gives the CPU back? Spotify and VS Code would never run.',
      run(s) { s.show('loop'); } },
    { text: 'The fix is a <b>hardware timer</b>. The OS sets it to send an <b>interrupt</b> every few milliseconds, no matter what the running program is doing.',
      run(s) { s.hide('loop'); s.show('timer'); s.show('every'); s.hl('timer'); } },
    { text: 'Chrome runs for its time slice. Then the timer fires: <b>tick</b>. That is a timer interrupt.',
      async run(s, a) { s.hl('timer', false); s.show('axis'); s.show('t0');
        s.at('tick', 'timer'); s.show('tick'); await s.move('tick', ['timer', 'cpu'], 1100, a); s.hide('tick'); s.hl('cpu'); } },
    { text: 'The interrupt handler belongs to the OS, so now <b>the OS is running</b>. Its scheduler saves Chrome\'s state and gives the CPU to Spotify.',
      async run(s, a) { s.hl('cpu', false); s.at('ctl', 'cpu'); s.show('ctl'); await s.move('ctl', ['cpu', 'os'], 900, a); s.hide('ctl');
        s.show('switch'); s.hl('chrome', false); s.hl('spotify'); s.show('t1'); } },
    { text: 'Next tick: the OS switches to VS Code. Then back to Chrome, exactly where it stopped.',
      async run(s, a) { s.hide('switch'); s.at('tick', 'timer'); s.show('tick'); await s.move('tick', ['timer', 'cpu'], 900, a); s.hide('tick');
        s.hl('spotify', false); s.hl('code'); s.show('t2'); } },
    { text: 'This repeats hundreds of times every second. Each switch is started by a timer interrupt.',
      async run(s, a) { s.hl('code', false);
        const apps = ['chrome', 'spotify', 'code'];
        for (let i = 3; i < 9; i++) { s.hl(apps[(i + 2) % 3], false); s.hl(apps[i % 3]); s.show('t' + i); await s.wait(350, a); }
        apps.forEach(x => s.hl(x, false)); } },
    { text: 'So the <b>timer interrupt</b> is what makes multitasking with time slices possible. No program can keep the CPU forever. You will meet this again in CPU scheduling.',
      run(s) { s.show('sum'); s.hl('os'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'buffering',
  title: 'Buffering: why YouTube keeps playing when the network slows',
  build(s) {
    s.node('server', 110, 160, '🌐', 'YouTube server', { w: 84, h: 62, iconSize: 28 });
    s.node('player', 690, 160, '📺', 'Video player', { w: 84, h: 62, iconSize: 28 });
    s.area('box', 400, 165, 280, 74, 'BUFFER (small area in RAM)', '');
    for (let i = 0; i < 5; i++) s.bar('b' + i, 296 + i * 52, 182, 46, 28, '▮', '#38bdf8');
    s.tag('problem', 400, 280, 'Network speed goes up and down. The video needs a steady flow.', 'bad');
    s.packet('chunk', 'video data', '#38bdf8');
    s.packet('out', 'frames', '#4ade80');
    s.tag('playing', 690, 250, '▶ Playing smoothly', 'good');
    s.tag('slow', 110, 250, '📶 Network slow!', 'bad');
    s.tag('spin', 400, 280, 'Buffer empty → you see "buffering…" and the video pauses', 'note');
    s.tag('single', 400, 300, 'Single buffer: one area. Fill it, empty it, fill it again.', 'note');
    s.bar('dA', 290, 345, 200, 36, 'Buffer A: device fills', '#7c3aed');
    s.bar('dB', 510, 345, 200, 36, 'Buffer B: program reads', '#0e7490');
    s.tag('circ', 400, 300, 'Circular buffer: many slots in a ring, reused again and again', 'note');
  },
  steps: [
    { text: 'You watch a YouTube video. Data comes from the <b>server</b> over the Internet, and the <b>video player</b> shows it. But the network speed keeps going up and down.',
      run(s) { s.show('server'); s.show('player'); s.show('problem'); } },
    { text: 'The fix is a <b>buffer</b>: a small, temporary area in RAM between the two. It smooths out the speed difference between the one who sends data and the one who uses it.',
      run(s) { s.hide('problem'); s.show('box'); s.hl('box'); } },
    { text: 'While the network is fast, data arrives quicker than the player needs it. The extra data fills the buffer.',
      async run(s, a) { s.hl('box', false);
        for (let i = 0; i < 4; i++) { s.at('chunk', 'server'); s.show('chunk'); await s.move('chunk', ['server', [296 + i * 52, 182]], 600, a); s.hide('chunk'); s.show('b' + i); } } },
    { text: 'The player takes data from the buffer at a <b>steady</b> speed. The video plays smoothly.',
      async run(s, a) { s.show('playing'); s.at('out', [296, 182]); s.show('out'); await s.move('out', [[296, 182], 'player'], 900, a); s.hide('out'); s.hide('b0'); } },
    { text: 'Now the network slows down. Nothing new arrives. But the player keeps going, using the data already in the buffer.',
      async run(s, a) { s.show('slow');
        for (const i of [1, 2]) { s.at('out', [296 + i * 52, 182]); s.show('out'); await s.move('out', [[296 + i * 52, 182], 'player'], 800, a); s.hide('out'); s.hide('b' + i); } } },
    { text: 'If the buffer runs empty before the network recovers, you see the "buffering" spinner. When the network is back, the buffer fills up again.',
      async run(s, a) { s.show('spin'); await s.wait(900, a); s.hide('slow'); s.hide('spin');
        for (const i of [1, 2, 4]) { s.at('chunk', 'server'); s.show('chunk'); await s.move('chunk', ['server', [296 + i * 52, 182]], 500, a); s.hide('chunk'); s.show('b' + i); } } },
    { text: 'Types of buffers. A <b>single buffer</b> is one area: it is filled, then emptied. A <b>double buffer</b> uses two areas: the device fills one while the program reads the other. Then they swap.',
      async run(s, a) { s.hide('playing'); s.show('single'); s.show('dA'); s.show('dB');
        s.setText('dA', 'Buffer A: device fills'); s.setText('dB', 'Buffer B: program reads');
        await s.wait(1600, a);
        s.setText('dA', 'Buffer A: program reads'); s.setText('dB', 'Buffer B: device fills'); s.hl('dA'); s.hl('dB'); } },
    { text: 'A <b>circular buffer</b> uses many slots arranged in a ring. The writer moves to the next free slot and wraps around to the start, but it must never overwrite data that has not been read yet.',
      run(s) { s.hl('dA', false); s.hl('dB', false); s.hide('single'); s.show('circ'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'print-spooling',
  title: 'Spooling: the print queue',
  build(s) {
    s.node('word', 100, 80, '📝', 'Word', { w: 76, h: 56, iconSize: 26 });
    s.node('chrome', 100, 195, '🌐', 'Chrome', { w: 76, h: 56, iconSize: 26 });
    s.node('excel', 100, 305, '📊', 'Excel', { w: 76, h: 56, iconSize: 26 });
    s.area('spool', 400, 215, 230, 220, 'SPOOL: a queue on the DISK', '');
    s.node('printer', 690, 210, '🖨️', 'Printer (slow)', { w: 90, h: 66, iconSize: 30 });
    s.packet('j1', '📄 Job 1: Word', '#38bdf8');
    s.packet('j2', '📄 Job 2: Chrome', '#a78bfa');
    s.packet('j3', '📄 Job 3: Excel', '#4ade80');
    s.tag('fifo', 400, 70, 'First in, first out', 'note');
    s.tag('wait', 400, 395, '❌ Without spooling, Word is stuck until the printing ends', 'bad');
    s.tag('free', 400, 395, '✅ Each app hands over its job and goes back to work at once', 'good');
    s.tag('printing', 690, 300, 'Printing…', 'plain');
    s.tag('sum', 400, 395, 'SPOOL = Simultaneous Peripheral Operations On-Line', 'big');
  },
  steps: [
    { text: 'A <b>printer</b> is slow, and it can print only <b>one</b> document at a time. Word, Chrome and Excel all want to print.',
      run(s) { ['word', 'chrome', 'excel', 'printer'].forEach(n => s.show(n)); } },
    { text: 'Without help, Word would have to send its pages and <b>wait</b> until the printer finishes, and the others would have to wait their turn.',
      run(s) { s.show('wait'); s.hl('word'); } },
    { text: 'With <b>spooling</b>, the OS keeps a <b>spool</b>: a waiting area on the <b>disk</b>. Word\'s print job is written there at full speed, and Word is free again.',
      async run(s, a) { s.hide('wait'); s.hl('word', false); s.show('spool');
        s.at('j1', 'word'); s.show('j1'); await s.move('j1', ['word', [400, 165]], 1100, a); s.show('free'); } },
    { text: 'Chrome and Excel print too. Their jobs join the same queue on the disk. Nobody waits for the printer.',
      async run(s, a) {
        s.at('j2', 'chrome'); s.show('j2'); s.at('j3', 'excel'); s.show('j3');
        await Promise.all([s.move('j2', ['chrome', [400, 215]], 1100, a), s.move('j3', ['excel', [400, 265]], 1100, a)]); } },
    { text: 'The jobs wait in a <b>queue</b>, usually first in, first out: the job that came first is printed first.',
      run(s) { s.show('fifo'); } },
    { text: 'The printer takes <b>Job 1</b> from the spool and prints it. The other jobs move up the queue.',
      async run(s, a) { s.hide('free'); s.show('printing'); await s.move('j1', [[400, 165], 'printer'], 1000, a); s.hide('j1');
        await Promise.all([s.move('j2', [[400, 215], [400, 165]], 600, a), s.move('j3', [[400, 265], [400, 215]], 600, a)]); s.hl('printer'); } },
    { text: 'Then Job 2, then Job 3. All this time, the apps and the CPU keep doing other work. Slow printing <b>overlaps</b> with other jobs running.',
      async run(s, a) { s.hl('printer', false);
        await s.move('j2', [[400, 165], 'printer'], 900, a); s.hide('j2');
        await s.move('j3', [[400, 215], [400, 165]], 500, a);
        await s.move('j3', [[400, 165], 'printer'], 900, a); s.hide('j3'); s.hide('printing'); s.show('free'); } },
    { text: 'The word spool stands for <b>Simultaneous Peripheral Operations On-Line</b>. A peripheral is a device outside the CPU, like a printer.',
      run(s) { s.hide('free'); s.hide('fifo'); s.show('sum'); s.hl('spool'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'buffer-spool-cache',
  title: 'Buffering vs spooling vs caching',
  build(s) {
    s.area('cb', 140, 230, 240, 300, 'BUFFERING', '');
    s.area('cs', 400, 230, 240, 300, 'SPOOLING', '');
    s.area('cc', 660, 230, 240, 300, 'CACHING', '');
    s.tag('q', 400, 40, 'Three words that freshers mix up', 'title');
    const rows = [
      ['p', 145, ['Smooths a speed gap', 'Queues jobs for a device', 'Reuses data faster']],
      ['w', 205, ['Small area in RAM', 'On the disk', 'Fast memory (and disk)']],
      ['h', 265, ['Data passing through', 'Whole jobs waiting', 'A COPY of data']],
      ['e', 325, ['📺 YouTube video', '🖨️ Print queue', '🌐 Browser cache']],
    ];
    rows.forEach(([r, y, t]) => t.forEach((txt, k) => s.tag(r + k, [140, 400, 660][k], y, txt, 'plain')));
    s.tag('sum', 400, 400, 'Buffer = smooth · Spool = queue · Cache = reuse', 'big');
  },
  steps: [
    { text: 'Buffering, spooling and caching all keep data somewhere for a while. That is why people mix them up. Let\'s compare them row by row.',
      run(s) { s.show('cb'); s.show('cs'); s.show('cc'); s.show('q'); } },
    { text: '<b>Purpose.</b> A buffer smooths a <b>speed difference</b>. A spool <b>queues whole jobs</b> for a slow shared device. A <b>cache</b> is a small, fast memory that keeps often-used data, so it can be <b>reused</b> quickly.',
      run(s) { ['p0', 'p1', 'p2'].forEach(n => s.show(n)); } },
    { text: '<b>Where.</b> A buffer is usually a small area in <b>RAM</b>. A spool lives on the <b>disk</b>. A cache is in fast memory, like the CPU cache or RAM, and some caches, like a browser cache, are on the disk.',
      run(s) { ['w0', 'w1', 'w2'].forEach(n => s.show(n)); } },
    { text: '<b>What it holds.</b> A buffer holds data that is <b>passing through</b>. A spool holds <b>whole jobs</b> waiting their turn. A cache holds a <b>copy</b> of data whose original is somewhere else.',
      run(s) { ['h0', 'h1', 'h2'].forEach(n => s.show(n)); } },
    { text: '<b>Examples.</b> Buffering: a YouTube video. Spooling: the print queue. Caching: your browser keeping images of sites you visit often.',
      run(s) { ['e0', 'e1', 'e2'].forEach(n => s.show(n)); } },
    { text: 'One line to remember: <b>buffer smooths, spool queues, cache reuses</b>.',
      run(s) { s.hide('q'); s.show('sum'); } },
  ]
},
];

/* helper for the interrupt-types scene: drop items from the top into their box */
function dropInto(s, a, ids) {
  const sc = SCENES.find(x => x.id === 'interrupt-types');
  return Promise.all(ids.map(id => {
    const [, , , dest] = sc.items.find(i => i[0] === id);
    s.at(id, [400, 85]); s.show(id);
    return s.move(id, [[400, 85], dest], 1100, a);
  }));
}
