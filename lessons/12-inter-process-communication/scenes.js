/* Lesson 12: Inter-Process Communication (IPC): animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-ipc',
  title: 'Why IPC? Every process has its own memory',
  build(s) {
    s.tag('coop', 400, 28, 'Cooperating processes need IPC', 'title');
    s.area('pA', 200, 150, 260, 150, 'PROCESS A · own memory', '');
    s.area('pB', 600, 150, 260, 150, 'PROCESS B · own memory', '');
    s.tag('dA', 200, 160, 'data: "hello"');
    s.tag('dB', 600, 160, 'needs that data', 'plain');
    s.tag('wall', 400, 150, '✖ cannot read', 'bad');
    s.bar('kern', 400, 290, 620, 44, 'Kernel (the OS)', '#334155');
    s.packet('msg', '📨 hello', '#fbbf24');
    s.link('chA', [200, 180], [200, 268], { dashed: true });
    s.link('chB', [600, 268], [600, 180], { dashed: true });
    s.tag('ipc', 400, 350, 'IPC = OS-provided ways to exchange data', 'note');
    s.tag('ex1', 170, 350, 'Shell: ls | grep', 'plain');
    s.tag('ex2', 400, 350, 'Chrome: browser ↔ tabs', 'plain');
    s.tag('ex3', 630, 350, 'Client ↔ server', 'plain');
    s.tag('sum', 400, 397, 'Threads share memory · processes need IPC', 'big');
  },
  steps: [
    { text: 'Remember Lesson 7. Every process gets its <b>own memory</b>. Here, process A has some data, the word hello. Process B needs that data.',
      run(s) { ['pA', 'pB', 'dA', 'dB'].forEach(n => s.show(n)); s.setText('dB', 'needs that data'); } },
    { text: 'But B <b>cannot read</b> A\'s memory. The OS blocks it. This protection keeps processes safe: one buggy process cannot damage another.',
      run(s) { s.show('wall'); s.hl('pB'); } },
    { text: 'So the OS gives processes safe channels, through the kernel, to send data to each other. This is called <b>Inter-Process Communication</b>, or IPC.',
      async run(s, a) { s.hl('pB', false); s.show('kern'); s.show('ipc'); s.show('chA'); s.show('chB'); s.at('msg', 'dA'); s.show('msg');
        await s.move('msg', ['dA', [200, 290], [600, 290], 'dB'], 1800, a); s.hide('msg'); s.setText('dB', 'got: "hello" ✅'); } },
    { text: 'IPC lets processes <b>exchange data</b> and <b>coordinate</b> their work. A process that shares data with others is called a <b>cooperating process</b>. A process that shares nothing is an independent process.',
      run(s) { s.show('coop'); } },
    { text: 'Examples are everywhere. A shell pipeline, like ls into grep. Chrome\'s main process talking to its tab processes. And a client talking to a server.',
      run(s) { s.hide('ipc'); ['ex1', 'ex2', 'ex3'].forEach(n => s.show(n)); } },
    { text: 'Compare with Lesson 10. <b>Threads</b> of one process share memory, so they talk directly. Separate <b>processes</b> don\'t share memory, so they need IPC.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'shared-memory',
  title: 'Model 1: Shared memory',
  build(s) {
    s.node('pA', 120, 120, '📄', 'Process A', { w: 90, h: 56, iconSize: 26 });
    s.node('pB', 680, 120, '📄', 'Process B', { w: 90, h: 56, iconSize: 26 });
    s.area('shm', 400, 120, 250, 110, 'SHARED MEMORY REGION', '');
    s.tag('val', 400, 135, 'x = (empty)');
    s.link('lA', [165, 120], [275, 120]);
    s.link('lB', [525, 120], [635, 120]);
    s.bar('kern', 400, 300, 640, 40, 'Kernel', '#334155');
    s.tag('setup', 400, 245, 'Kernel only sets up the region (system call)', 'note');
    s.tag('fast', 400, 245, '⚡ No kernel in each read or write → fastest', 'good');
    s.tag('clash', 400, 245, '⚠️ Both write at the same time → data mixed up', 'bad');
    s.packet('wA', '✏️ write 5', '#fbbf24');
    s.packet('rB', '👀 read 5', '#4ade80');
    s.tag('sync', 400, 350, 'Fix: synchronization (semaphore, mutex): Module 4', 'note');
    s.tag('sum', 400, 397, 'Shared memory = fastest, but must synchronize', 'big');
  },
  steps: [
    { text: 'The first model of IPC is <b>shared memory</b>. Two processes want to share a lot of data.',
      run(s) { s.show('pA'); s.show('pB'); } },
    { text: 'Process A asks the kernel, with a system call, to <b>create a shared region</b> of memory. Process B <b>attaches</b> the same region. The kernel helps <b>only at this setup</b>.',
      run(s) { ['kern', 'setup', 'shm', 'val', 'lA', 'lB'].forEach(n => s.show(n)); s.setText('val', 'x = (empty)'); s.hl('shm'); } },
    { text: 'Now A simply <b>writes</b> into the region, like writing a normal variable. Here it writes 5.',
      async run(s, a) { s.hl('shm', false); s.at('wA', 'pA'); s.show('wA'); await s.move('wA', ['pA', 'val'], 1200, a); s.hide('wA'); s.setText('val', 'x = 5'); } },
    { text: 'And B <b>reads</b> it directly. No system call, and no copying through the kernel.',
      async run(s, a) { s.at('rB', 'val'); s.show('rB'); await s.move('rB', ['val', 'pB'], 1200, a); } },
    { text: 'Because the kernel is not involved in each read and write, shared memory is the <b>fastest</b> IPC method. It is good for large data, like an image or a video frame.',
      run(s) { s.hide('rB'); s.hide('setup'); s.show('fast'); } },
    { text: 'But there is a danger. If A and B <b>write at the same time</b>, the data can get mixed up. Nobody controls who goes first.',
      run(s) { s.hide('fast'); s.show('clash'); s.setText('val', 'x = 5? 7? mixed up'); s.hl('pA'); s.hl('pB'); } },
    { text: 'So the processes must <b>take turns</b>. This is called <b>synchronization</b>, done with tools like semaphores and mutex locks. We learn them in Module 4. Remember: shared memory is fastest, but you must synchronize.',
      run(s) { s.hl('pA', false); s.hl('pB', false); s.show('sync'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'message-passing',
  title: 'Model 2: Message passing (send and receive through the kernel)',
  build(s) {
    s.node('pA', 110, 110, '📄', 'Process A', { w: 90, h: 56, iconSize: 26 });
    s.node('pB', 690, 110, '📄', 'Process B', { w: 90, h: 56, iconSize: 26 });
    s.area('kq', 400, 110, 270, 110, 'KERNEL: MESSAGE BUFFER', '');
    s.tag('q1', 345, 125, 'message 1');
    s.tag('q2', 455, 125, 'message 2');
    s.packet('m1', '📨 message 1', '#fbbf24');
    s.packet('m2', '📨 message 2', '#fbbf24');
    s.packet('m3', '📨 message 1', '#4ade80');
    s.tag('ops', 400, 210, 'send(message)   ·   receive(message)', 'title');
    s.tag('copy', 400, 255, 'Each message = a system call + a copy → slower', 'note');
    s.tag('safe', 400, 300, '✅ Kernel handles the order and the waiting → simpler', 'good');
    s.tag('net', 400, 345, '🌐 Works across computers too · pipes, queues, sockets', 'plain');
    s.tag('sum', 400, 397, 'Message passing = slower, simpler, works over a network', 'big');
  },
  steps: [
    { text: 'The second model is <b>message passing</b>. Here the processes share <b>no memory</b>. They use just two operations: <b>send</b> a message, and <b>receive</b> a message.',
      run(s) { ['pA', 'pB', 'ops'].forEach(n => s.show(n)); } },
    { text: 'Process A calls <b>send</b>. This is a system call. The kernel <b>copies</b> the message into its own buffer.',
      async run(s, a) { s.show('kq'); s.at('m1', 'pA'); s.show('m1'); await s.move('m1', ['pA', 'q1'], 1200, a); s.hide('m1'); s.show('q1'); } },
    { text: 'A sends a second message. The kernel keeps the messages <b>in order</b>.',
      async run(s, a) { s.at('m2', 'pA'); s.show('m2'); await s.move('m2', ['pA', [270, 160], 'q2'], 1200, a); s.hide('m2'); s.show('q2'); } },
    { text: 'Process B calls <b>receive</b>. The kernel copies the first message into B\'s memory.',
      async run(s, a) { s.hide('q1'); s.at('m3', 'q1'); s.show('m3'); await s.move('m3', ['q1', [560, 165], 'pB'], 1300, a); s.hl('pB'); } },
    { text: 'Every message goes <b>through the kernel</b>: one system call and one copy each time. So message passing is <b>slower</b> than shared memory.',
      run(s) { s.hide('m3'); s.hl('pB', false); s.show('copy'); s.hl('kq'); } },
    { text: 'But it is <b>simpler and safer</b>. The kernel keeps the order, and makes a receiver wait when there is no message. The programmer does not manage shared data.',
      run(s) { s.hl('kq', false); s.show('safe'); } },
    { text: 'And it works even between <b>different computers</b>, over a network, where shared memory is impossible. Pipes, message queues and sockets are all message passing.',
      run(s) { s.show('net'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pipe-shell',
  title: 'Pipe: how the shell runs  ls | grep txt',
  build(s) {
    s.tag('cmd', 400, 28, 'Terminal:  $ ls | grep txt', 'title');
    s.node('ls', 110, 135, '📂', 'ls process', { w: 90, h: 56, iconSize: 26 });
    s.node('gr', 690, 135, '🔎', 'grep process', { w: 90, h: 56, iconSize: 26 });
    s.area('pipe', 400, 135, 300, 90, 'PIPE (a buffer inside the kernel)', '');
    s.tag('b1', 325, 148, 'a.txt');
    s.tag('b2', 400, 148, 'notes');
    s.tag('b3', 475, 148, 'b.txt');
    s.tag('wEnd', 290, 198, '← write end', 'plain');
    s.tag('rEnd', 510, 198, 'read end →', 'plain');
    s.packet('p1', '📄 file names', '#fbbf24');
    s.packet('p2', '📄 lines', '#4ade80');
    s.tag('out', 690, 232, 'prints: a.txt  b.txt', 'good');
    s.tag('fork', 400, 275, 'Shell: makes a pipe, then forks two children', 'plain');
    s.tag('dir', 400, 240, 'One-way: left → right only', 'note');
    s.tag('full', 230, 290, 'Pipe full → ls waits', 'bad');
    s.tag('empty', 570, 290, 'Pipe empty → grep waits', 'note');
    s.tag('fifo', 400, 340, 'Named pipe (FIFO): has a file name → unrelated processes', 'plain');
    s.tag('sum', 400, 395, 'Pipe = one-way channel · two-way needs two pipes', 'big');
  },
  steps: [
    { text: 'A real example. You type ls, then the pipe symbol, then grep txt. The ls program lists the files. Grep keeps only the lines that contain txt. These are <b>two separate processes</b>.',
      run(s) { ['cmd', 'ls', 'gr'].forEach(n => s.show(n)); } },
    { text: 'The shell creates a <b>pipe</b>, a small buffer inside the kernel. Then it forks two children, as in Lesson 11. One runs ls, the other runs grep. A pipe has a <b>write end</b> and a <b>read end</b>.',
      run(s) { ['pipe', 'wEnd', 'rEnd', 'fork'].forEach(n => s.show(n)); s.hl('pipe'); } },
    { text: 'The ls program writes its output, the list of file names, into the <b>write end</b> of the pipe.',
      async run(s, a) { s.hl('pipe', false); s.at('p1', 'ls'); s.show('p1'); await s.move('p1', ['ls', 'b1'], 1200, a); s.hide('p1'); ['b1', 'b2', 'b3'].forEach(n => s.show(n)); } },
    { text: 'Grep reads from the <b>read end</b>. It keeps only the matching lines and prints them. Both processes run at the same time.',
      async run(s, a) { ['b1', 'b2', 'b3'].forEach(n => s.hide(n)); s.at('p2', 'b3'); s.show('p2'); await s.move('p2', ['b3', 'gr'], 1200, a); s.hide('p2'); s.show('out'); } },
    { text: 'Data flows <b>only one way</b>, from ls to grep. A pipe is a <b>one-way</b> channel.',
      run(s) { s.hide('fork'); s.show('dir'); } },
    { text: 'The waiting is automatic. If the pipe is <b>full</b>, ls waits. If the pipe is <b>empty</b>, grep waits. This is the classic producer and consumer idea, and here the kernel handles it for us.',
      run(s) { s.show('full'); s.show('empty'); } },
    { text: 'A normal pipe has no name, so it works only between related processes, like a parent and its children. A <b>named pipe</b>, also called FIFO, has a name in the file system, so unrelated processes can use it. For two-way talk, use two pipes.',
      run(s) { s.show('fifo'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'signals',
  title: 'Signals: Ctrl+C sends SIGINT',
  build(s) {
    s.tag('term', 400, 28, 'Terminal: a program is running…', 'title');
    s.node('kb', 140, 120, '⌨️', 'You press Ctrl+C', { w: 90, h: 56, iconSize: 26 });
    s.node('k', 390, 120, '⚙️', 'Kernel', { w: 90, h: 56, iconSize: 26 });
    s.node('prog', 640, 120, '📄', 'Your program · ID 1234', { w: 90, h: 56, iconSize: 26 });
    s.packet('sig', '⚡ SIGINT', '#f87171');
    s.tag('what', 330, 210, 'Signal = small notification, no data', 'note');
    s.tag('stop', 650, 210, '✖ default: it stops', 'bad');
    s.tag('handler', 400, 252, 'A program can catch it: a handler saves work first', 'good');
    s.tag('t1', 400, 292, 'kill 1234 → SIGTERM: can be caught, clean exit', 'plain');
    s.tag('t2', 400, 328, 'kill -9 1234 → SIGKILL: cannot be caught or ignored', 'bad');
    s.tag('t3', 400, 364, 'A child ends → SIGCHLD goes to the parent (Lesson 11)', 'plain');
    s.tag('sum', 400, 402, 'Signals = notifications from the kernel', 'big');
  },
  steps: [
    { text: 'Another IPC mechanism is the <b>signal</b>. A program is running in your terminal, with process ID 1234.',
      run(s) { s.show('term'); s.show('prog'); } },
    { text: 'You press <b>Control + C</b>. The keyboard does not stop the program directly. The kernel sends the program a <b>signal</b> called SIGINT, which means interrupt from the keyboard.',
      async run(s, a) { s.show('kb'); s.show('k'); s.at('sig', 'kb'); s.show('sig'); await s.move('sig', ['kb', 'k', 'prog'], 1600, a); s.hl('prog'); } },
    { text: 'A signal is a <b>small notification</b>. It only says which event happened. It carries no real data.',
      run(s) { s.hide('sig'); s.hl('prog', false); s.show('what'); } },
    { text: 'For the interrupt signal, the <b>default action</b> is to stop the program.',
      run(s) { s.show('stop'); } },
    { text: 'But a program can <b>catch</b> this signal with its own function, called a <b>signal handler</b>. For example, it can save your work before it exits.',
      run(s) { s.show('handler'); } },
    { text: 'The kill command sends the <b>termination signal</b> by default, which can also be caught. Kill with signal number 9 sends the <b>kill signal</b>, which can <b>never be caught or ignored</b>. The process ends at once.',
      run(s) { s.show('t1'); s.show('t2'); } },
    { text: 'And from Lesson 11: when a child ends, the kernel sends its parent a signal too, so the parent can call wait. Signals are notifications from the kernel.',
      run(s) { s.show('t3'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'comm-modes',
  title: 'Direct vs indirect, blocking vs non-blocking',
  build(s) {
    s.tag('h1', 400, 24, 'Direct vs Indirect communication', 'title');
    s.tag('dP1', 70, 85, 'P1');
    s.tag('dP2', 310, 85, 'P2');
    s.link('dl', [92, 85], [288, 85]);
    s.packet('dm', '📨', '#fbbf24');
    s.tag('dcode', 190, 125, 'send(P2, message)', 'plain');
    s.tag('dnote', 190, 165, 'Name the other process · one pair', 'note');
    s.tag('iP1', 470, 65, 'P1');
    s.tag('iP3', 470, 108, 'P3');
    s.tag('mb', 615, 85, '📬 Mailbox A');
    s.tag('iP2', 760, 85, 'P2');
    s.link('il1', [490, 68], [565, 82]);
    s.link('il3', [490, 105], [565, 90]);
    s.link('il2', [665, 85], [740, 85]);
    s.tag('icode', 615, 125, 'send(A, message)', 'plain');
    s.tag('inote', 615, 165, 'Via a mailbox (port) · many can share', 'note');
    s.tag('h2', 400, 212, 'Blocking (synchronous) vs Non-blocking (asynchronous)', 'title');
    s.tag('b1', 200, 255, '⏳ Blocking send: wait until received', 'note');
    s.tag('b2', 200, 295, '⏳ Blocking receive: wait for a message', 'note');
    s.tag('n1', 600, 255, '▶ Non-blocking send: send and continue', 'good');
    s.tag('n2', 600, 295, '▶ Non-blocking receive: message or null', 'good');
    s.tag('eg', 400, 340, 'Phone call = synchronous · WhatsApp text = asynchronous', 'plain');
    s.tag('rv', 400, 392, 'Both blocking = rendezvous', 'big');
  },
  steps: [
    { text: 'Message passing can be set up in different ways. First question: does the sender <b>name the receiver</b>? In <b>direct</b> communication, yes. P1 says: send this message to P2.',
      async run(s, a) { ['h1', 'dP1', 'dP2', 'dl', 'dcode'].forEach(n => s.show(n)); s.at('dm', 'dP1'); s.show('dm'); await s.move('dm', ['dP1', 'dP2'], 1100, a); s.hide('dm'); } },
    { text: 'A direct link connects <b>exactly one pair</b> of processes, and each must know the other\'s name.',
      run(s) { s.show('dnote'); } },
    { text: 'In <b>indirect</b> communication, messages go to a <b>mailbox</b>, also called a <b>port</b>. Many processes can share one mailbox. A message queue works like this.',
      run(s) { ['iP1', 'iP2', 'iP3', 'mb', 'il1', 'il2', 'il3', 'icode', 'inote'].forEach(n => s.show(n)); s.hl('mb'); } },
    { text: 'Second question: does a process <b>wait</b>? <b>Blocking</b>, also called synchronous: the sender waits until the message is received, and the receiver waits until a message arrives.',
      run(s) { s.hl('mb', false); ['h2', 'b1', 'b2'].forEach(n => s.show(n)); } },
    { text: '<b>Non-blocking</b>, also called asynchronous: the sender sends and <b>continues</b>. The receiver gets a message, or nothing, and continues.',
      run(s) { s.show('n1'); s.show('n2'); } },
    { text: 'An easy way to remember: a <b>phone call</b> is synchronous, both must be there. A <b>WhatsApp text</b> is asynchronous, you send it and carry on.',
      run(s) { s.show('eg'); } },
    { text: 'Reading from an empty pipe is a blocking receive. And for GATE: when both send and receive are blocking, it is called a <b>rendezvous</b>.',
      run(s) { s.show('rv'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'browser',
  title: 'Real world: Chrome\'s processes talk through IPC',
  build(s) {
    s.tag('t', 400, 24, 'Real world: Chrome uses many processes', 'title');
    s.node('br', 400, 100, '🧭', 'Browser process (window, tabs)', { w: 96, h: 56, iconSize: 26 });
    s.node('r1', 150, 270, '📰', 'Renderer: news tab', { w: 90, h: 56, iconSize: 26 });
    s.node('r2', 400, 270, '🎬', 'Renderer: video tab', { w: 90, h: 56, iconSize: 26 });
    s.node('r3', 650, 270, '💬', 'Renderer: chat tab', { w: 90, h: 56, iconSize: 26 });
    s.link('l1', [330, 162], [185, 242]);
    s.link('l2', [400, 162], [400, 242]);
    s.link('l3', [470, 162], [615, 242]);
    s.tag('crash', 400, 270, '💥 crashed', 'bad');
    s.packet('ip', '📨 IPC message', '#fbbf24');
    s.node('sv', 690, 100, '🗄️', 'Web server', { w: 80, h: 50, iconSize: 24 });
    s.link('sl', [450, 100], [650, 100], { dashed: true });
    s.tag('sockL', 560, 80, 'socket', 'plain');
    s.tag('mojo', 400, 360, 'They talk through IPC (in Chrome: Mojo)', 'note');
    s.tag('safe', 400, 360, 'Other tabs keep working: processes are isolated', 'good');
    s.tag('sum', 400, 400, 'Separate memory for safety + IPC to work together', 'big');
  },
  steps: [
    { text: 'A real example: the Chrome browser. Chromium\'s design document says Chrome uses <b>many processes</b>. The main one is the <b>browser process</b>. It runs the window and the tabs bar.',
      run(s) { s.show('t'); s.show('br'); s.hl('br'); } },
    { text: 'Web pages are handled by separate <b>renderer processes</b>. Each has its <b>own memory</b>.',
      run(s) { s.hl('br', false); ['r1', 'r2', 'r3', 'l1', 'l2', 'l3'].forEach(n => s.show(n)); } },
    { text: 'They don\'t share memory, so when you click or scroll, the browser process and a renderer <b>send messages</b> to each other. Chrome\'s IPC system is called Mojo.',
      async run(s, a) { s.show('mojo'); s.at('ip', 'br'); s.show('ip'); await s.move('ip', ['br', 'r2'], 1200, a); await s.move('ip', ['r2', 'br'], 1200, a); s.hide('ip'); } },
    { text: 'Why separate processes? If one renderer <b>crashes</b>, the other tabs and the browser keep working, because their memory is separate.',
      run(s) { s.hide('ip'); s.hide('mojo'); s.hide('r2'); s.hide('l2'); s.show('crash'); s.show('safe'); } },
    { text: 'To load a page, the browser talks to a web server through a <b>socket</b>, the same idea as in Computer Networks. Sockets also work between two processes on the same machine.',
      run(s) { s.show('sv'); s.show('sl'); s.show('sockL'); s.hl('sv'); } },
    { text: 'The big idea of this lesson: processes keep <b>separate memory for safety</b>, and use <b>IPC to work together</b>.',
      run(s) { s.hl('sv', false); s.show('sum'); } },
  ]
},
];
