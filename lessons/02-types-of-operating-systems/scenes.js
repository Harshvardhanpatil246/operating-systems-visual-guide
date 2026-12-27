/* Lesson 2: Types of Operating Systems: animated scenes */
const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'batch',
  title: 'Batch operating system: jobs run one by one',
  build(s) {
    s.node('operator', 100, 120, '🧑‍💼', 'Operator', { w: 80, h: 64, iconSize: 30 });
    s.area('queue', 330, 120, 240, 130, 'BATCH (job queue)', '');
    s.node('cpu', 590, 120, '🧠', 'CPU', { w: 84, h: 64, iconSize: 30 });
    s.node('io', 730, 120, '🗄️', 'Slow I/O', { w: 80, h: 64, iconSize: 28 });
    s.packet('j1', 'Job 1', '#38bdf8');
    s.packet('j2', 'Job 2', '#a78bfa');
    s.packet('j3', 'Job 3', '#4ade80');
    s.tag('axis', 70, 280, 'Time →', 'plain');
    s.bar('b1', 175, 280, 110, 40, 'Job 1 runs', '#0284c7');
    s.bar('b2', 350, 280, 230, 40, 'CPU idle (waiting for I/O)', '#475569');
    s.bar('b3', 515, 280, 90, 40, 'Job 1', '#0284c7');
    s.bar('b4', 650, 280, 170, 40, 'Job 2 runs', '#7c3aed');
    s.tag('idle', 400, 345, '😴 The CPU does nothing while Job 1 waits for the slow device', 'bad');
    s.tag('noint', 400, 345, 'No interaction: you submit the job and collect the output later', 'note');
    s.tag('sum', 400, 395, 'Batch OS: similar jobs grouped, run one after another', 'big');
  },
  steps: [
    { text: 'In a <b>batch</b> system, users do not sit at the computer. They give their <b>jobs</b> to an <b>operator</b>. A job is a program plus its input data, like a monthly salary calculation.',
      run(s) { s.show('operator'); s.at('j1', [35, 215]); s.at('j2', [100, 215]); s.at('j3', [165, 215]); ['j1', 'j2', 'j3'].forEach(j => s.show(j)); } },
    { text: 'The operator groups <b>similar jobs</b> together into a <b>batch</b>, and puts them in a queue.',
      async run(s, a) { s.show('queue');
        await Promise.all([s.move('j1', [[35, 215], [330, 103]], 1200, a), s.move('j2', [[100, 215], [330, 135]], 1200, a), s.move('j3', [[165, 215], [330, 167]], 1200, a)]); } },
    { text: 'The OS runs the jobs <b>one after another</b>, in order. Job 1 goes to the CPU first.',
      async run(s, a) { s.show('cpu'); await s.move('j1', [[330, 103], [590, 58]], 1200, a); s.hl('cpu'); s.show('axis'); s.show('b1'); } },
    { text: 'Now Job 1 needs data from a <b>slow device</b>, like a disk or tape. The CPU has nothing else to run, so it sits <b>idle</b>. This wastes CPU time.',
      async run(s, a) { s.hl('cpu', false); s.show('io'); await s.move('j1', [[590, 58], [730, 58]], 1000, a); s.show('b2'); s.show('idle'); } },
    { text: 'Only when Job 1 is <b>completely finished</b> can Job 2 start. Every job waits for the one before it.',
      async run(s, a) { s.hide('idle'); await s.move('j1', [[730, 58], [590, 58]], 800, a); s.show('b3'); s.hide('j1');
        await s.move('j2', [[330, 135], [590, 58]], 1200, a); s.show('b4'); s.hl('cpu'); } },
    { text: 'There is <b>no interaction</b>. You cannot change anything while your job runs. You collect the output later.',
      run(s) { s.hl('cpu', false); s.show('noint'); } },
    { text: 'So a batch OS groups similar jobs and runs them one by one. Its big problem: the <b>CPU sits idle</b> during I/O. Multiprogramming was the fix.',
      run(s) { s.hide('noint'); s.show('sum'); s.hl('b2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'multiprogramming',
  title: 'Multiprogramming: never let the CPU sit idle',
  build(s) {
    s.tag('deg', 400, 25, 'Degree of multiprogramming = number of programs in memory (here: 3)', 'plain');
    s.area('mem', 170, 150, 260, 200, 'RAM (main memory)', '');
    s.node('cpu', 430, 160, '🧠', 'CPU (1 core)', { w: 84, h: 64, iconSize: 30 });
    s.node('io', 660, 160, '🗄️', 'Disk / I/O', { w: 84, h: 64, iconSize: 28 });
    s.packet('A', 'Job A', '#38bdf8');
    s.packet('B', 'Job B', '#a78bfa');
    s.packet('C', 'Job C', '#4ade80');
    s.tag('axis', 50, 300, 'CPU →', 'plain');
    s.bar('m1', 150, 300, 110, 38, 'A runs', '#0284c7');
    s.bar('m2', 265, 300, 110, 38, 'B runs', '#7c3aed');
    s.bar('m3', 380, 300, 110, 38, 'C runs', '#15803d');
    s.bar('m4', 495, 300, 110, 38, 'A runs', '#0284c7');
    s.bar('m5', 610, 300, 110, 38, 'B runs', '#7c3aed');
    s.bar('m6', 715, 300, 90, 38, 'C', '#15803d');
    s.tag('nowait', 400, 360, '✅ When one job waits for I/O, another job uses the CPU', 'good');
    s.tag('goal', 400, 360, 'Switch only on I/O wait (or finish). GOAL: maximise CPU utilisation', 'note');
    s.tag('weak', 400, 360, '⚠️ No time limit: a long job without I/O keeps everyone waiting', 'bad');
    s.tag('sum', 400, 400, 'Many programs in RAM, one CPU, switch on I/O wait', 'big');
  },
  steps: [
    { text: 'A batch system kept only one job in memory. <b>Multiprogramming</b> keeps <b>several programs in RAM at the same time</b>. There is still only one CPU.',
      run(s) { ['mem', 'cpu', 'io', 'deg'].forEach(n => s.show(n)); s.at('A', [170, 105]); s.at('B', [170, 145]); s.at('C', [170, 185]); ['A', 'B', 'C'].forEach(n => s.show(n)); } },
    { text: 'The CPU starts running <b>Job A</b>.',
      async run(s, a) { s.hide('deg'); await s.move('A', [[170, 105], [430, 95]], 1100, a); s.hl('cpu'); s.show('axis'); s.show('m1'); } },
    { text: 'Job A now has to read from the disk. Instead of waiting, the OS sends A to wait for its I/O, and gives the CPU to <b>Job B</b>.',
      async run(s, a) { await s.move('A', [[430, 95], [660, 95]], 900, a); await s.move('B', [[170, 145], [430, 95]], 900, a); s.show('m2'); s.show('nowait'); } },
    { text: 'Job A\'s I/O finishes, and A goes back to memory. Now Job B waits for I/O, so the CPU runs <b>Job C</b>.',
      async run(s, a) { s.hide('nowait'); await s.move('A', [[660, 95], [170, 105]], 900, a);
        await s.move('B', [[430, 95], [660, 95]], 900, a); await s.move('C', [[170, 185], [430, 95]], 900, a); s.show('m3'); } },
    { text: 'And so on. Whenever the running job waits, another job is ready. The CPU is <b>almost never idle</b>.',
      async run(s, a) { await s.move('C', [[430, 95], [170, 185]], 700, a); await s.move('A', [[170, 105], [430, 95]], 700, a); s.show('m4');
        await s.move('B', [[660, 95], [170, 145]], 500, a); s.show('m5'); await s.wait(300, a); s.show('m6'); } },
    { text: 'Key point: the CPU switches <b>only when the running job waits for I/O, or finishes</b>. The goal is to <b>maximise CPU utilisation</b>, meaning keep the CPU busy.',
      run(s) { s.hl('cpu', false); s.show('goal'); } },
    { text: 'The weakness: there is <b>no time limit</b>. A long job that never waits for I/O can hold the CPU, and users wait. Multitasking fixes this.',
      run(s) { s.hide('goal'); s.show('weak'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'multitasking',
  title: 'Multitasking / time-sharing: fixed time slices',
  build(s) {
    s.node('u1', 130, 80, '🧑‍💻', 'VS Code', { w: 80, h: 60, iconSize: 28 });
    s.node('u2', 130, 190, '🎵', 'Spotify', { w: 80, h: 60, iconSize: 28 });
    s.node('u3', 130, 300, '🌐', 'Chrome', { w: 80, h: 60, iconSize: 28 });
    s.node('cpu', 360, 190, '🧠', 'CPU (1 core)', { w: 84, h: 64, iconSize: 30 });
    s.tag('slice', 360, 100, '⏱️ Time slice = a few milliseconds', 'note');
    s.packet('tok', 'turn', '#fbbf24');
    s.tag('r1', 610, 140, 'Slice over → OS switches the task', '');
    s.tag('r2', 610, 190, 'Every task gets a turn, again and again', '');
    s.tag('r3', 610, 240, '✅ Goal: fast RESPONSE TIME', 'good');
    s.tag('ts', 610, 290, 'Time-sharing: many users, one computer', 'note');
    s.tag('sum', 400, 395, 'Multitasking = multiprogramming + time slices', 'big');
  },
  steps: [
    { text: 'Remember Lesson 1? Chrome, Spotify and Visual Studio Code shared one CPU using time slices. That is <b>multitasking</b>. Now let\'s see how it differs from multiprogramming.',
      run(s) { ['u1', 'u2', 'u3', 'cpu'].forEach(n => s.show(n)); } },
    { text: 'The OS gives each task a <b>fixed, small time slice</b>, also called a <b>quantum</b>. The code editor gets the CPU first.',
      async run(s, a) { s.show('slice'); s.at('tok', 'u1'); s.show('tok'); s.hl('u1'); await s.move('tok', ['u1', [360, 138]], 1000, a); s.hl('cpu'); } },
    { text: 'When the slice ends, the OS <b>takes the CPU away</b>, even if the editor is not waiting for anything, and gives it to Spotify.',
      async run(s, a) { s.hl('u1', false); s.show('r1'); s.hl('u2'); await s.move('tok', [[360, 138], 'u2', [360, 138]], 1200, a); } },
    { text: 'Then Chrome, then the editor again. Round and round, in a circle, hundreds of times a second.',
      async run(s, a) { s.hl('u2', false); s.show('r2');
        for (const u of ['u3', 'u1', 'u2']) { s.hl(u); await s.move('tok', [[360, 138], u, [360, 138]], 900, a); s.hl(u, false); } } },
    { text: 'Every task gets the CPU again very soon, so the system reacts quickly. The goal is a short <b>response time</b>: the time from your key press until the screen first reacts.',
      run(s) { s.show('r3'); } },
    { text: '<b>Time-sharing</b> is the same idea with <b>many users</b> sharing one big computer through terminals. In interviews, multitasking and time-sharing are usually treated as the same.',
      run(s) { s.show('ts'); } },
    { text: 'So, <b>multitasking is multiprogramming plus time slices</b>. Because the OS can force a switch, this is called <b>preemptive</b> multitasking. Windows, Linux and macOS work this way.',
      run(s) { s.hl('cpu', false); s.hide('tok'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'multiprocessing',
  title: 'Multiprocessing: two or more CPUs, true parallelism',
  build(s) {
    s.area('single', 200, 170, 300, 220, '1 CPU: tasks take turns', '');
    s.area('multi', 600, 170, 300, 220, '2+ CPUs: tasks run in parallel', '');
    s.node('c0', 200, 150, '🧠', 'CPU', { w: 70, h: 54, iconSize: 26 });
    s.node('c1', 540, 150, '🧠', 'CPU 1', { w: 70, h: 54, iconSize: 26 });
    s.node('c2', 660, 150, '🧠', 'CPU 2', { w: 70, h: 54, iconSize: 26 });
    s.packet('ta', 'Task A', '#38bdf8');
    s.packet('tb', 'Task B', '#a78bfa');
    s.packet('ma', 'Task A', '#38bdf8');
    s.packet('mb', 'Task B', '#a78bfa');
    s.tag('turn', 200, 312, 'One at a time (fast switching)', 'note');
    s.tag('par', 600, 312, 'Both run at the SAME instant', 'good');
    s.tag('rel', 400, 350, 'More work per second (throughput) + keeps running if one CPU fails', 'good');
    s.tag('cores', 400, 350, 'Core = a full CPU inside one chip. A quad-core laptop = 4 CPUs', 'note');
    s.tag('smp', 400, 350, '🎯 Symmetric: all CPUs are equal and share the work', '');
    s.tag('amp', 400, 392, '🎯 Asymmetric: one master CPU controls the other CPUs', '');
  },
  steps: [
    { text: 'So far we had <b>one CPU</b>. One CPU can run only one task at any instant, so tasks take turns.',
      run(s) { s.show('single'); s.show('c0'); s.at('ta', [150, 245]); s.at('tb', [250, 245]); s.show('ta'); s.show('tb'); s.show('turn'); } },
    { text: 'Task A runs, then Task B, then Task A again. It only <b>looks</b> parallel because the switching is fast.',
      async run(s, a) { await s.move('ta', [[150, 245], [200, 100]], 700, a); s.hl('c0'); await s.wait(300, a);
        await s.move('ta', [[200, 100], [150, 245]], 600, a); await s.move('tb', [[250, 245], [200, 100]], 700, a); await s.wait(300, a);
        await s.move('tb', [[200, 100], [250, 245]], 600, a); s.hl('c0', false); } },
    { text: 'A <b>multiprocessing</b> system has <b>two or more CPUs</b> in the same computer, sharing the memory.',
      run(s) { s.show('multi'); s.show('c1'); s.show('c2'); s.at('ma', [540, 245]); s.at('mb', [660, 245]); s.show('ma'); s.show('mb'); } },
    { text: 'Now Task A runs on CPU 1 and Task B runs on CPU 2 <b>at the same instant</b>. This is <b>true parallelism</b>.',
      async run(s, a) { await Promise.all([s.move('ma', [[540, 245], [540, 100]], 1000, a), s.move('mb', [[660, 245], [660, 100]], 1000, a)]);
        s.hl('c1'); s.hl('c2'); s.show('par'); } },
    { text: 'Benefits: more <b>throughput</b>, which means more work finished per second, and better <b>reliability</b>. If one CPU fails, the others can keep working.',
      run(s) { s.show('rel'); } },
    { text: 'Your laptop does this too. A <b>core</b> is a full CPU inside one chip. A quad-core laptop has four, so it is a multiprocessing system.',
      run(s) { s.hide('rel'); s.show('cores'); } },
    { text: 'For GATE only: in <b>symmetric</b> multiprocessing all CPUs are equal. In <b>asymmetric</b> multiprocessing one <b>master</b> CPU controls the others.',
      run(s) { s.hide('cores'); s.hl('c1', false); s.hl('c2', false); s.show('smp'); s.show('amp'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'distributed',
  title: 'Network OS vs distributed OS',
  build(s) {
    s.node('srv', 400, 90, '🗄️', 'Server (network OS)', { w: 90, h: 64, iconSize: 30 });
    s.node('p1', 150, 260, '💻', 'PC 1 · own OS', { w: 80, h: 60, iconSize: 28 });
    s.node('p2', 400, 260, '💻', 'PC 2 · own OS', { w: 80, h: 60, iconSize: 28 });
    s.node('p3', 650, 260, '💻', 'PC 3 · own OS', { w: 80, h: 60, iconSize: 28 });
    ['p1', 'p2', 'p3'].forEach(p => s.link('l' + p, 'srv', p));
    s.packet('file', '📄 report.docx', '#fbbf24');
    s.tag('n1', 400, 370, 'Each PC keeps its own OS · you KNOW the file is on the server', 'note');
    s.area('one', 400, 200, 640, 300, 'Looks like ONE big computer to the user', '');
    s.node('d1', 220, 220, '🖥️', 'Computer 1', { w: 80, h: 60, iconSize: 28 });
    s.node('d2', 400, 220, '🖥️', 'Computer 2', { w: 80, h: 60, iconSize: 28 });
    s.node('d3', 580, 220, '🖥️', 'Computer 3', { w: 80, h: 60, iconSize: 28 });
    s.packet('job', 'Big task', '#f472b6');
    s.packet('k1', 'part 1', '#f472b6');
    s.packet('k2', 'part 2', '#f472b6');
    s.packet('k3', 'part 3', '#f472b6');
    s.packet('res', '✅ one answer', '#4ade80');
    s.tag('dn', 400, 385, 'You don\'t know (or care) which computer did the work', 'good');
    s.tag('sum', 400, 385, 'Network OS: many computers · Distributed OS: looks like ONE', 'big');
  },
  steps: [
    { text: 'First, a <b>network operating system</b>. A <b>server</b> runs the network OS and shares files, printers and user accounts with the computers on the network.',
      run(s) { ['srv', 'p1', 'p2', 'p3', 'lp1', 'lp2', 'lp3'].forEach(n => s.show(n)); } },
    { text: 'Each PC keeps <b>its own OS</b>. PC 1 asks the server for a file, and the user <b>knows</b> the file lives on the server.',
      async run(s, a) { s.at('file', 'srv'); s.show('file'); await s.move('file', ['srv', [150, 200]], 1300, a); s.hl('p1'); s.show('n1'); } },
    { text: 'Examples of network operating systems: Windows Server, Linux, Unix and Novell NetWare.',
      run(s) { s.hl('p1', false); s.setText('n1', 'Examples: Windows Server, Linux, Unix, Novell NetWare'); } },
    { text: 'Now, a <b>distributed operating system</b>. Several independent computers, each with its <b>own CPU and memory</b>, are joined by a network, but they work as <b>one system</b>.',
      run(s) { ['srv', 'p1', 'p2', 'p3', 'lp1', 'lp2', 'lp3', 'file', 'n1'].forEach(n => s.hide(n)); ['one', 'd1', 'd2', 'd3'].forEach(n => s.show(n)); } },
    { text: 'You give one big task. The distributed OS <b>splits it</b> and runs the parts on different computers at the same time.',
      async run(s, a) { s.at('job', [400, 100]); s.show('job'); await s.wait(500, a); s.hide('job');
        ['k1', 'k2', 'k3'].forEach(k => { s.at(k, [400, 100]); s.show(k); });
        await Promise.all([s.move('k1', [[400, 100], [220, 160]], 1000, a), s.move('k2', [[400, 100], [400, 160]], 1000, a), s.move('k3', [[400, 100], [580, 160]], 1000, a)]);
        ['d1', 'd2', 'd3'].forEach(d => s.hl(d)); } },
    { text: 'You get back <b>one answer</b>. You don\'t know which computer did what. And if one computer fails, the others can carry on.',
      async run(s, a) { ['k1', 'k2', 'k3'].forEach(k => s.hide(k)); ['d1', 'd2', 'd3'].forEach(d => s.hl(d, false));
        s.at('res', [400, 160]); s.show('res'); await s.move('res', [[400, 160], [400, 100]], 900, a); s.show('dn'); } },
    { text: 'The key difference: with a <b>network OS</b> you see many separate computers. With a <b>distributed OS</b> you see just <b>one</b>.',
      run(s) { s.hide('dn'); s.show('sum'); s.hl('one'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'realtime',
  title: 'Real-time OS: hard vs soft deadlines',
  build(s) {
    s.tag('def', 400, 25, 'Real-time OS: the result must be correct AND on time (before the deadline)', 'title');
    s.area('hard', 210, 180, 340, 240, 'HARD real-time', '');
    s.area('soft', 590, 180, 340, 240, 'SOFT real-time', '');
    s.node('crash', 140, 130, '💥', 'Crash sensor', { w: 70, h: 54, iconSize: 26 });
    s.node('bag', 290, 130, '🛡️', 'Airbag', { w: 70, h: 54, iconSize: 26 });
    s.packet('sig', 'open!', '#f87171');
    s.tag('dl', 210, 220, '⏱️ Must act before the deadline', 'note');
    s.tag('late', 210, 260, '❌ Late = system failure', 'bad');
    s.tag('ontime', 210, 260, '✅ Every deadline is guaranteed', 'good');
    s.node('vid', 520, 130, '📡', 'Video stream', { w: 70, h: 54, iconSize: 26 });
    s.node('tv', 660, 130, '📺', 'Your screen', { w: 70, h: 54, iconSize: 26 });
    s.packet('f1', 'frame', '#38bdf8');
    s.packet('f2', 'frame', '#38bdf8');
    s.packet('f3', 'late frame', '#fbbf24');
    s.tag('lag', 590, 220, 'One frame late → small glitch', 'note');
    s.tag('okk', 590, 260, '🙂 Annoying, not a disaster', 'good');
    s.tag('exh', 210, 330, 'Airbags · air traffic control · industrial control', 'plain');
    s.tag('exs', 590, 330, 'Video streaming · online games · multimedia', 'plain');
    s.tag('sum', 400, 390, 'Real-time = predictable timing, not just speed', 'big');
  },
  steps: [
    { text: 'Some systems must give the right answer <b>and</b> give it <b>on time</b>. These use a <b>real-time OS</b>, or RTOS. A <b>deadline</b> is the latest time by which a task must finish.',
      run(s) { s.show('def'); } },
    { text: '<b>Hard real-time.</b> A car crashes. The crash sensor signals the airbag, and the airbag must open <b>before the deadline</b>.',
      async run(s, a) { ['hard', 'crash', 'bag', 'dl'].forEach(n => s.show(n)); s.at('sig', 'crash'); s.show('sig'); await s.move('sig', ['crash', 'bag'], 900, a); s.hl('bag'); } },
    { text: 'If the airbag opens late, it is useless. In a hard real-time system, <b>missing a deadline means the system has failed</b>.',
      run(s) { s.hide('sig'); s.show('late'); } },
    { text: 'So a hard RTOS must <b>guarantee</b> every deadline. Examples: airbags, air traffic control and industrial control systems.',
      run(s) { s.hide('late'); s.hl('bag', false); s.show('ontime'); s.show('exh'); } },
    { text: '<b>Soft real-time.</b> Video streaming. Frames should reach your screen on time, but if one frame is late, you only see a <b>small glitch</b>.',
      async run(s, a) { ['soft', 'vid', 'tv'].forEach(n => s.show(n));
        for (const f of ['f1', 'f2']) { s.at(f, 'vid'); s.show(f); await s.move(f, ['vid', 'tv'], 700, a); s.hide(f); }
        s.at('f3', 'vid'); s.show('f3'); await s.move('f3', ['vid', 'tv'], 1600, a); s.show('lag'); } },
    { text: 'Missing a deadline now and then is <b>acceptable</b>; the quality just drops a little. Examples: video streaming, online games and multimedia.',
      run(s) { s.hide('f3'); s.show('okk'); s.show('exs'); } },
    { text: 'Remember: real-time does not mean "very fast". It means <b>predictable</b>: the job is always done before its deadline.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'example',
  title: 'Real-world example: which type of OS is working here?',
  build(s) {
    const BOX = [
      ['bBatch', 140, 130, 'BATCH OS'], ['bTask', 400, 130, 'MULTITASKING OS'], ['bNet', 660, 130, 'NETWORK OS'],
      ['bHard', 140, 290, 'HARD REAL-TIME'], ['bSoft', 400, 290, 'SOFT REAL-TIME'], ['bMob', 660, 290, 'MOBILE OS'],
    ];
    BOX.forEach(([id, x, y, t]) => s.area(id, x, y, 240, 120, t, ''));
    const ITEMS = [
      ['iBatch', '🌙 Monthly payroll job', '#fbbf24', [140, 140], 'nBatch', 'Runs at night, no one watching'],
      ['iTask', '💻 Laptop: Chrome + VS Code', '#38bdf8', [400, 140], 'nTask', 'Time slices, quick response'],
      ['iNet', '🗄️ Office file server', '#a78bfa', [660, 140], 'nNet', 'Shares files and printers'],
      ['iHard', '🚗 Car airbag controller', '#f87171', [140, 300], 'nHard', 'Late = failure'],
      ['iSoft', '📺 Video streaming app', '#4ade80', [400, 300], 'nSoft', 'Late frame = small glitch'],
      ['iMob', '📱 Your smartphone', '#f472b6', [660, 300], 'nMob', 'Android, iOS'],
    ];
    ITEMS.forEach(([id, label, c, [x, y], nid, note]) => { s.packet(id, label, c); s.tag(nid, x, y + 32, note, 'plain'); });
    this.items = ITEMS;
    s.tag('q', 400, 30, 'Where does each one belong?', 'title');
    s.tag('sum', 400, 392, 'One OS can be many types: your laptop is multitasking + multiprocessing', 'note');
  },
  steps: [
    { text: 'Let\'s test ourselves. Here are six OS types. Where does each everyday system belong?',
      run(s) { ['bBatch', 'bTask', 'bNet', 'bHard', 'bSoft', 'bMob', 'q'].forEach(n => s.show(n)); } },
    { text: 'A company calculates salaries every month, overnight, with nobody watching. Big, repeated jobs with no interaction: <b>batch</b>.',
      async run(s, a) { await drop(s, a, 'iBatch'); } },
    { text: 'You write code while Chrome is open. Each app gets time slices and responds quickly: <b>multitasking</b>.',
      async run(s, a) { await drop(s, a, 'iTask'); } },
    { text: 'Office computers open shared files and print through one central server: <b>network OS</b>.',
      async run(s, a) { await drop(s, a, 'iNet'); } },
    { text: 'A car\'s airbag controller. If it acts late, people get hurt: <b>hard real-time</b>.',
      async run(s, a) { await drop(s, a, 'iHard'); } },
    { text: 'A video streaming app. A late frame is only a small glitch: <b>soft real-time</b>.',
      async run(s, a) { await drop(s, a, 'iSoft'); } },
    { text: 'Your smartphone runs a <b>mobile OS</b>, like Android or iOS. It manages the touch screen, battery, camera and apps.',
      async run(s, a) { await drop(s, a, 'iMob'); } },
    { text: 'One last thing: types are not separate boxes. Your laptop is <b>multitasking and multiprocessing</b> at the same time.',
      run(s) { s.hide('q'); s.show('sum'); } },
  ]
},
];

/* helper for the example scene: drop one item from the top into its box and show its note */
function drop(s, a, id) {
  const sc = SCENES.find(x => x.id === 'example');
  const [, , , dest, nid] = sc.items.find(i => i[0] === id);
  s.at(id, [400, 56]); s.show(id);
  return s.move(id, [[400, 56], dest], 1100, a).then(() => s.show(nid));
}
