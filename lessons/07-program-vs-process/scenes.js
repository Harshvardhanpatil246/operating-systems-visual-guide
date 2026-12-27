/* Lesson 7: Program vs Process, Process Memory Layout: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'program-to-process',
  title: 'From program to process: what changes when you double-click',
  build(s) {
    s.area('disk', 170, 225, 260, 270, '🗄️ DISK (permanent storage)', '');
    s.area('ram', 570, 225, 320, 270, '💾 RAM (working memory)', '');
    s.packet('prog', '📄 chrome.exe', '#38bdf8');
    s.at('prog', [170, 165]);
    s.tag('passive', 170, 230, 'PROGRAM: passive', 'note');
    s.tag('nores', 170, 280, 'Uses no CPU, no RAM', 'plain');
    s.tag('still', 170, 280, '✅ Program file still here', 'good');
    s.packet('click', '🖱️ double-click', '#fbbf24');
    s.packet('copy', 'loading code…', '#a78bfa');
    s.bar('proc', 570, 160, 250, 44, '⚙️ Chrome PROCESS', '#0e7490');
    s.tag('pid', 570, 210, 'Process ID 4812 · own memory · CPU state', 'plain');
    s.tag('cpu', 570, 255, '🧠 CPU is running its instructions', 'note');
    s.tag('active', 570, 305, 'PROCESS: active, running', 'good');
    s.tag('closed', 570, 225, '⛔ Process ended. Memory freed.', 'bad');
    s.tag('sum', 400, 395, 'Program = passive file · Process = program running', 'big');
  },
  steps: [
    { text: 'Here is <b>chrome.exe</b> on the disk. This file is a <b>program</b>: a set of instructions. While Chrome is closed, it just sits there. It uses no CPU and no RAM. We call it <b>passive</b>.',
      run(s) { ['disk', 'prog', 'passive', 'nores'].forEach(n => s.show(n)); } },
    { text: 'You <b>double-click</b> Chrome. The OS gets the request to start this program.',
      async run(s, a) { s.show('ram'); s.at('click', [170, 40]); s.show('click');
        await s.move('click', [[170, 40], [170, 135]], 1100, a); s.hide('click'); } },
    { text: 'The OS <b>loads</b> the program\'s code from the disk into <b>RAM</b>, because a program must be in RAM to run.',
      async run(s, a) { s.at('copy', [170, 165]); s.show('copy');
        await s.move('copy', [[170, 165], [570, 160]], 1500, a); s.hide('copy'); s.show('proc'); } },
    { text: 'The OS gives it a unique number, called the <b>process ID</b>, its <b>own memory</b>, and a place to save its <b>CPU state</b>.',
      run(s) { s.show('pid'); } },
    { text: 'Now the CPU runs its instructions. The program has become a <b>process</b>: a program in execution. It is <b>active</b> and uses resources.',
      run(s) { s.show('cpu'); s.show('active'); s.hl('proc'); } },
    { text: 'You close Chrome. The process <b>ends</b> and its memory is freed. But the program file is <b>still on the disk</b>, ready to run again.',
      run(s) { s.hl('proc', false); ['proc', 'pid', 'cpu', 'active', 'nores'].forEach(n => s.hide(n)); s.show('closed'); s.show('still'); } },
    { text: 'Remember: a <b>program</b> is a passive file on the disk. A <b>process</b> is that program running in RAM: active.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'many-processes',
  title: 'One program, many processes',
  build(s) {
    s.node('prog', 120, 200, '📄', 'python3 bot.py\n(one program)', { w: 90, h: 70, iconSize: 32 });
    const P = [['p1', 80, 'Process 1 · PID 2101', 'own memory · own data: "hello"'],
               ['p2', 200, 'Process 2 · PID 2155', 'own memory · own data: "hi there"'],
               ['p3', 320, 'Process 3 · PID 2190', 'own memory · own data: "test"']];
    P.forEach(([id, y, label, d]) => {
      s.link('l' + id, 'prog', [400, y]);
      s.bar(id, 570, y, 330, 44, '⚙️ ' + label, '#0e7490');
      s.tag('d' + id, 570, y + 40, d, 'plain');
    });
    [['c1', 80, 'Browser process (main)'], ['c2', 200, 'Tab process: youtube.com'], ['c3', 320, 'Tab process: gmail.com']]
      .forEach(([id, y, t]) => s.bar(id, 570, y, 330, 44, '⚙️ ' + t, '#7c3aed'));
    s.node('chromeN', 120, 200, '🌐', 'Chrome\n(one window)', { w: 90, h: 70, iconSize: 32 });
    s.tag('same', 120, 330, 'Same code, different data', 'note');
    s.tag('x2', 570, 200, '💥 Process 2 crashed and ended', 'bad');
    s.tag('ok', 400, 400, '✅ Processes 1 and 3 keep running. The program file is not touched.', 'good');
    s.tag('chrome', 400, 400, 'One Chrome window → several processes', 'note');
    s.tag('sum', 400, 400, 'One program → many processes', 'big');
  },
  steps: [
    { text: 'Here is one program on the disk: a Python script. Let\'s run the <b>same</b> script in three terminal windows.',
      run(s) { s.show('prog'); } },
    { text: 'First run: the OS creates a <b>process</b>, gives it process ID 2101, its own memory, and its own data.',
      run(s) { s.show('lp1'); s.show('p1'); s.show('dp1'); } },
    { text: 'Second and third runs: two more processes, with process IDs 2155 and 2190. <b>One program, three processes.</b>',
      async run(s, a) { s.show('lp2'); s.show('p2'); s.show('dp2'); await s.wait(500, a); s.show('lp3'); s.show('p3'); s.show('dp3'); } },
    { text: 'All three run the <b>same code</b>, but each has its <b>own data</b>, its own memory, and its own position in the code.',
      run(s) { s.show('same'); s.hl('prog'); } },
    { text: 'Process 2 crashes. Only process 2 ends. Processes 1 and 3 <b>keep running</b>, and the program file is not touched.',
      run(s) { s.hl('prog', false); s.hide('dp2'); s.hide('lp2'); s.show('x2'); s.show('ok'); } },
    { text: 'Chrome goes further. Even <b>one Chrome window</b> uses several processes: one main browser process, plus separate processes for tabs and sites.',
      run(s) { ['x2', 'ok', 'same', 'dp1', 'dp2', 'dp3'].forEach(n => s.hide(n)); s.show('lp2');
        s.hide('prog'); s.show('chromeN'); ['p1', 'p2', 'p3'].forEach(n => s.hide(n)); ['c1', 'c2', 'c3'].forEach(n => s.show(n));
        s.show('chrome'); } },
    { text: 'So remember: <b>one program can have many processes</b>, each with its own process ID and its own memory.',
      run(s) { s.hide('chrome'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'process-contents',
  title: 'What does a process have?',
  build(s) {
    s.tag('q', 400, 32, 'What does the OS give every process?', 'title');
    s.area('proc', 400, 215, 600, 290, '⚙️ ONE PROCESS (Chrome)', '');
    s.tag('pid', 250, 115, '🔢 Process ID: 4812', 'note');
    s.tag('pid-d', 250, 150, 'unique number, like a roll number', 'plain');
    s.tag('mem', 550, 115, '💾 Own memory (address space)', 'note');
    s.tag('mem-d', 550, 150, 'no other process can touch it', 'plain');
    s.tag('cpu', 400, 210, '🧠 CPU state: program counter + registers', 'note');
    s.tag('cpu-d', 400, 245, '"Where am I? What was I working on?" Saved on pause', 'plain');
    s.tag('files', 250, 310, '📂 Open files: resume.pdf', 'note');
    s.tag('state', 550, 310, '🚦 State: running (Lesson 8)', 'note');
    s.tag('pcb', 400, 395, '🔜 All of this is kept in one record: the PCB (Lesson 8)', 'note');
    s.tag('sum', 400, 395, 'ID + memory + CPU state + files', 'big');
  },
  steps: [
    { text: 'When the OS creates a process, it gives it a few things. Let\'s open one process and look inside.',
      run(s) { s.show('q'); s.show('proc'); } },
    { text: 'First, a <b>process ID</b>: a unique number, like a roll number. The OS uses it to find, watch or stop the process.',
      run(s) { s.show('pid'); s.show('pid-d'); } },
    { text: 'Second, its <b>own memory</b>, called its address space. No other process can touch it.',
      run(s) { s.show('mem'); s.show('mem-d'); } },
    { text: 'Third, its <b>CPU state</b>: the program counter, which holds the address of the next instruction, and the other registers. When the process is paused, this is saved, so it can continue later from the same point.',
      run(s) { s.show('cpu'); s.show('cpu-d'); } },
    { text: 'Fourth, the <b>resources</b> it is using, like open files. A process is also always in some <b>state</b>, like running or waiting. States come in Lesson 8.',
      run(s) { s.show('files'); s.show('state'); } },
    { text: 'The OS keeps all of this in one record for each process, called the <b>process control block</b>, or PCB. You will learn it in Lesson 8.',
      run(s) { s.show('pcb'); } },
    { text: 'So a process is not just code. It is code <b>plus</b> its process ID, its memory, its CPU state and its open files.',
      run(s) { s.hide('pcb'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'memory-layout',
  title: 'Process memory layout: text, data, heap, stack',
  build(s) {
    s.tag('q', 560, 32, 'A process\'s memory has 4 sections', 'title');
    s.tag('hi', 60, 95, 'High address', 'plain');
    s.tag('lo', 60, 370, 'Low address', 'plain');
    s.bar('stack', 220, 95, 220, 50, '📚 STACK', '#7c3aed');
    s.tag('g-stack', 220, 142, '⬇ stack grows down', 'plain');
    s.tag('free', 220, 177, '(free space)', 'plain');
    s.tag('g-heap', 220, 212, '⬆ heap grows up', 'plain');
    s.bar('heap', 220, 255, 220, 50, '🧱 HEAP', '#0e7490');
    s.bar('data', 220, 315, 220, 44, '🌐 DATA', '#b45309');
    s.bar('text', 220, 370, 220, 44, '📜 TEXT (code)', '#334155');
    s.tag('d-stack', 560, 95, 'Local variables, parameters, return address', 'note');
    s.tag('d-heap', 560, 255, 'malloc() in C · new in C++ / Java', 'note');
    s.tag('d-data', 560, 315, 'Global and static variables', 'note');
    s.tag('d-text', 560, 370, 'Program instructions · usually read-only', 'note');
    s.tag('fixed', 560, 342, '⬆ these two: fixed size', 'plain');
    s.tag('change', 560, 177, 'Heap and stack change size while running', 'good');
    s.tag('sum', 560, 177, 'Text → Data → Heap ⬆ … ⬇ Stack', 'big');
  },
  steps: [
    { text: 'When a program becomes a process, the OS gives it memory, divided into <b>four sections</b>. At the bottom is the <b>text</b> section: the program\'s code, its instructions. It is usually read-only, so the program cannot change its own code by mistake.',
      run(s) { ['q', 'lo', 'text', 'd-text'].forEach(n => s.show(n)); } },
    { text: 'Above it is the <b>data</b> section. It holds <b>global</b> variables, declared outside all functions, and <b>static</b> variables, which keep their value between function calls.',
      run(s) { s.show('data'); s.show('d-data'); } },
    { text: 'Next is the <b>heap</b>. This is memory the program asks for <b>while it is running</b>, for example with malloc in C, or new in Java. It stays until it is freed.',
      run(s) { s.show('heap'); s.show('d-heap'); } },
    { text: 'At the top is the <b>stack</b>. Every function call gets a block here for its local variables, its parameters, and the address to return to. It is freed automatically when the function returns.',
      run(s) { s.show('hi'); s.show('stack'); s.show('d-stack'); } },
    { text: 'Between the heap and the stack is <b>free space</b>. The stack grows <b>downwards</b> and the heap grows <b>upwards</b>. They grow towards each other.',
      run(s) { s.show('free'); s.show('g-stack'); s.show('g-heap'); } },
    { text: 'Text and data have a <b>fixed size</b>, known when the program starts. The heap and the stack <b>change size</b> while the program runs.',
      run(s) { s.hide('d-text'); s.show('fixed'); s.hl('text'); s.hl('data'); s.show('change'); } },
    { text: 'Learn the order from bottom to top: <b>text, data, heap</b>, free space, then <b>stack</b>. Memory trick: <b>That Dog Has Spots</b>.',
      run(s) { s.hl('text', false); s.hl('data', false); s.hide('fixed'); s.show('d-text'); s.hide('change'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stack-heap-grow',
  title: 'Watch the stack and heap while a program runs',
  build(s) {
    s.area('mem', 200, 215, 230, 360, 'PROCESS MEMORY', '');
    s.tag('lbl-s', 50, 90, 'stack ⬇', 'plain');
    s.tag('lbl-h', 50, 330, 'heap ⬆', 'plain');
    s.bar('f-main', 200, 85, 200, 32, 'main(): x', '#7c3aed');
    s.bar('f-add', 200, 121, 200, 32, 'add(): a, b, sum', '#8b5cf6');
    s.bar('f-more', 200, 157, 200, 32, 'more calls…', '#a78bfa');
    s.bar('base', 200, 372, 200, 32, 'TEXT + DATA', '#334155');
    s.bar('h1', 200, 336, 200, 32, 'heap: array (malloc)', '#0e7490');
    s.bar('h2', 200, 300, 200, 32, 'heap: Student object', '#0891b2');
    s.bar('h3', 200, 264, 200, 32, 'more heap…', '#06b6d4');
    s.tag('gap', 200, 211, '(free space)', 'plain');
    s.tag('c-main', 570, 80, 'int main() { int x = add(2, 3); }', 'plain');
    s.tag('c-add', 570, 110, 'int add(int a, int b) { int sum = a + b; return sum; }', 'plain');
    s.tag('c-malloc', 570, 140, 'int *arr = malloc(100 * sizeof(int));   // C', 'plain');
    s.tag('c-new', 570, 170, 'Student st = new Student();   // Java', 'plain');
    s.tag('st', 570, 235, '', 'note');
    s.tag('warn', 570, 295, '⚠️ If they meet: no free memory left', 'bad');
    s.tag('sum', 570, 375, 'Stack: automatic · Heap: you free it', 'big');
  },
  steps: [
    { text: 'Let\'s watch the stack and heap while a program runs. When <b>main</b> starts, it gets the first block on the stack, called a <b>stack frame</b>. It holds main\'s local variable x.',
      run(s) { ['mem', 'base', 'lbl-s', 'lbl-h', 'gap', 'c-main', 'f-main'].forEach(n => s.show(n)); s.setText('st', 'main() starts → its frame is pushed'); s.show('st'); } },
    { text: 'main calls <b>add</b> with 2 and 3. A new frame is <b>pushed</b> on the stack for add, holding its parameters a and b, and its local variable sum.',
      run(s) { s.show('c-add'); s.show('f-add'); s.hl('f-add'); s.setText('st', 'add() called → new frame pushed on top'); } },
    { text: 'add returns 5. Its frame is <b>removed automatically</b>. Last in, first out, like a stack of plates.',
      run(s) { s.hl('f-add', false); s.hide('f-add'); s.setText('st', 'add() returned → its frame popped automatically'); } },
    { text: 'Now the program calls <b>malloc</b> to get memory for an array. That memory comes from the <b>heap</b>, which grows upwards.',
      run(s) { s.show('c-malloc'); s.show('h1'); s.hl('h1'); s.setText('st', 'malloc → memory taken from the heap ⬆'); } },
    { text: 'In Java, creating an object with <b>new</b> also uses the heap. Heap memory stays until it is freed: by you in C, or by the <b>garbage collector</b> in Java.',
      run(s) { s.hl('h1', false); s.show('c-new'); s.show('h2'); s.hl('h2'); s.setText('st', 'new → object created on the heap ⬆'); } },
    { text: 'More function calls push the stack <b>down</b>. More dynamic memory pushes the heap <b>up</b>. They grow <b>towards each other</b> into the free space.',
      async run(s, a) { s.hl('h2', false); s.setText('st', 'Stack grows down ⬇   ·   heap grows up ⬆');
        s.show('f-add'); await s.wait(400, a); s.show('h3'); await s.wait(400, a); s.show('f-more'); } },
    { text: 'If they ever meet, the process has <b>no free memory left</b> there.',
      run(s) { s.show('warn'); s.hl('f-more'); s.hl('h3'); } },
    { text: 'Remember: the stack is freed <b>automatically</b> when functions return. Heap memory must be <b>freed</b>, by you or by the garbage collector.',
      run(s) { s.hl('f-more', false); s.hl('h3', false); s.hide('warn'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stack-overflow',
  title: 'Stack overflow: what infinite recursion does',
  build(s) {
    s.area('stk', 200, 215, 230, 360, 'STACK (limited size)', '');
    const L = ['fact(5)', 'fact(4)', 'fact(3)', 'fact(2)', 'fact(1)', 'fact(0)', 'fact(-1)', 'fact(-2) …'];
    L.forEach((t, i) => s.bar('f' + i, 200, 80 + i * 36, 200, 32, t, i < 5 ? '#7c3aed' : '#b91c1c'));
    s.bar('edge', 200, 372, 200, 32, 'end of stack space', '#334155');
    s.tag('code', 570, 80, 'int fact(int n) { return n * fact(n - 1); }', 'note');
    s.tag('nobase', 570, 115, '❌ no base case: it never stops', 'bad');
    s.tag('fix', 570, 80, 'if (n <= 1) return 1;   ← base case added', 'good');
    s.tag('st', 570, 190, '', 'plain');
    s.tag('crash', 570, 250, '💥 STACK OVERFLOW → program crashes', 'bad');
    s.tag('info', 570, 295, 'C on Linux: segmentation fault · Java: StackOverflowError', 'plain');
    s.tag('arr', 570, 250, '❌ A huge local array inside a function', 'bad');
    s.tag('arr-fix', 570, 295, '✅ Put big arrays on the heap (malloc / new)', 'good');
    s.tag('sum', 570, 375, 'Infinite recursion → stack overflow', 'big');
  },
  steps: [
    { text: 'Here is a factorial function that calls itself. But look: there is <b>no base case</b>, so it never stops calling itself.',
      run(s) { ['stk', 'edge', 'code', 'nobase'].forEach(n => s.show(n)); } },
    { text: 'fact of 5 calls fact of 4. Each call <b>pushes a new frame</b> on the stack.',
      async run(s, a) { s.setText('st', 'Each call → one more frame'); s.show('st'); s.show('f0'); await s.wait(500, a); s.show('f1'); } },
    { text: 'Then fact of 3, fact of 2, fact of 1, fact of 0, minus 1… No call ever returns, so <b>no frame is ever removed</b>.',
      async run(s, a) { s.setText('st', 'No call returns → nothing is popped');
        for (let i = 2; i < 7; i++) { s.show('f' + i); await s.wait(400, a); } } },
    { text: 'The stack has a <b>fixed, limited size</b>. The frames keep piling up until there is no room left.',
      run(s) { s.show('f7'); s.hl('edge'); s.setText('st', 'Stack is full'); } },
    { text: '<b>Stack overflow!</b> The program crashes. In C on Linux you usually see a segmentation fault. In Java you get a Stack Overflow Error.',
      run(s) { s.show('crash'); s.show('info'); } },
    { text: 'The fix: add a <b>base case</b>. When n reaches 1, return 1. Now the calls stop, the frames are popped one by one, and the answer comes back.',
      run(s) { s.hl('edge', false); ['crash', 'info', 'code', 'nobase', 'f5', 'f6', 'f7'].forEach(n => s.hide(n)); s.show('fix');
        s.setText('st', 'Calls stop at fact(1) → frames popped → answer 120'); } },
    { text: 'Another cause: a <b>very large local array</b> inside a function. The fix is to take that memory from the <b>heap</b> instead, with malloc or new.',
      run(s) { ['f0', 'f1', 'f2', 'f3', 'f4', 'st', 'fix'].forEach(n => s.hide(n)); s.show('arr'); s.show('arr-fix'); } },
    { text: 'Remember: <b>infinite or very deep recursion causes a stack overflow</b>. Always check your base case.',
      run(s) { s.hide('arr'); s.hide('arr-fix'); s.show('code'); s.show('nobase'); for (let i = 0; i < 8; i++) s.show('f' + i); s.hl('edge'); s.show('crash'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'task-manager',
  title: 'Real-world example: processes in Task Manager',
  build(s) {
    s.area('tm', 400, 195, 620, 300, '🪟 Task Manager → Details tab', '');
    s.tag('h-name', 230, 95, 'Name', 'plain');
    s.tag('h-pid', 430, 95, 'PID', 'plain');
    s.tag('h-mem', 590, 95, 'Memory', 'plain');
    const R = [['chrome.exe', '4812', '210 MB'], ['chrome.exe', '5120', '95 MB'], ['chrome.exe', '6044', '60 MB'], ['Code.exe', '7316', '300 MB'], ['Spotify.exe', '8012', '150 MB']];
    R.forEach(([n, p, m], i) => {
      const y = 130 + i * 40;
      s.bar('r' + i, 400, y, 580, 32, '', '#1e293b');
      s.tag('n' + i, 230, y, n, 'plain');
      s.tag('p' + i, 430, y, p, 'plain');
      s.tag('m' + i, 590, y, m, 'plain');
    });
    s.tag('ended', 400, 290, '⛔ Spotify.exe ended (End task)', 'bad');
    s.tag('note1', 400, 385, 'One program (chrome.exe) → 3 processes, 3 different PIDs', 'note');
    s.tag('note2', 400, 385, 'PIDs are given by the OS. They change every time a program starts.', 'note');
    s.tag('note3', 400, 385, '📄 Spotify.exe is still on the disk. Open it again → new process, new PID', 'good');
    s.tag('note4', 400, 385, '🐧 Linux / macOS: type  ps  (or ps aux) to list processes and PIDs', 'note');
    s.tag('sum', 400, 385, 'Every running process = one row, one PID', 'big');
  },
  steps: [
    { text: 'Let\'s see real processes. On Windows, press Control, Shift and Escape to open <b>Task Manager</b>, and go to the <b>Details</b> tab. Every row is one process.',
      run(s) { ['tm', 'h-name', 'h-pid', 'h-mem'].forEach(n => s.show(n)); for (let i = 0; i < 5; i++) ['r', 'n', 'p', 'm'].forEach(c => s.show(c + i)); } },
    { text: 'Look: chrome dot exe appears <b>three times</b>. One program, many processes, each with its own <b>process ID</b>.',
      run(s) { [0, 1, 2].forEach(i => s.hl('r' + i)); s.show('note1'); } },
    { text: 'The process IDs are given by the OS. Your numbers will be different, and they <b>change every time</b> you start the program.',
      run(s) { [0, 1, 2].forEach(i => s.hl('r' + i, false)); s.hide('note1'); s.show('note2'); } },
    { text: 'Click <b>End task</b> on Spotify. That process ends and its memory is freed.',
      run(s) { s.hide('note2'); ['n4', 'p4', 'm4'].forEach(n => s.hide(n)); s.show('ended'); } },
    { text: 'But the <b>program</b> is still on your disk. Open Spotify again and you get a <b>new process</b>, with a new process ID.',
      run(s) { s.show('note3'); } },
    { text: 'On Linux and macOS, type the <b>ps</b> command in the terminal to list processes with their process IDs.',
      run(s) { s.hide('note3'); s.show('note4'); } },
    { text: 'So every running process is one row, with one process ID. Ending a process never deletes the program.',
      run(s) { s.hide('note4'); s.show('sum'); } },
  ]
},
];
