/* Lesson 38: Final Revision: Top OS Interview Q&A: animated scenes
 * Every count on the stage comes from the Lesson 38 research (Dec 2026), described in section 1 and in questions.html:
 *  - 11 general OS interview lists that opened (678 questions); a question counts once per list.
 *  - 13 companies with at least one opened prep page (placementpreparation.io, PrepInsta, heynatively, FACE Prep, GfG).
 *  - GATE: ExamSIDE "Operating Systems" chapter pages, GATE CSE 2018-2026 (13 papers, 65 OS questions).
 *  - IBPS SO IT Officer Mains: 4 Adda247 memory-based papers (2022-2025), 240 questions, 24 OS + Linux.
 * Every worked number in the formula scene is a PYQ or example already solved and checked in Lessons 11-37
 * (and re-checked by hand for this lesson).
 */
const L38_C = { t1: '#b91c1c', t2: '#b45309', co: '#0369a1', gate: '#6d28d9', ibps: '#15803d', ok: '#15803d', bad: '#b91c1c', card: '#1e293b' };

function l38Show(s, ids) { ids.forEach(i => s.show(i)); }
function l38Hide(s, ids) { ids.forEach(i => s.hide(i)); }

/* ---------- data used by the scenes (same numbers as section 1 tables) ---------- */
const L38_TOP = [
  ['Deadlock: what is it?', 11],
  ['Thrashing', 11],
  ['What is an OS?', 10],
  ['What is a thread?', 10],
  ['Functions of an OS', 9],
  ['Multiprogramming / multitasking', 9],
  ['Kernel', 9],
  ['Process states', 9],
  ['Context switching', 9],
  ['Process vs thread', 9],
  ['Semaphore', 9],
  ['Deadlock: 4 conditions', 9],
  ['Paging', 9],
];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'ranking',
  title: 'What do interview lists ask most?',
  build(s) {
    s.tag('title', 400, 22, 'Asked in how many of 11 interview lists?', 'title');
    const X0 = 318, PER = 36;
    L38_TOP.forEach(([name, n], i) => {
      const y = 62 + i * 25.5, w = n * PER;
      s.tag('nm' + i, 160, y, name, 'plain');
      s.bar('b' + i, X0 + w / 2, y, w, 19, n + ' of 11', n >= 10 ? L38_C.t1 : L38_C.t2);
    });
    s.tag('intro', 400, 210, '11 lists opened · 678 questions · each question counted once per list', 'note');
    s.tag('tier', 400, 400, 'These 13 = Tier 1: prepare a 30-second answer for each', 'good');
    s.tag('co', 400, 400, 'Company pages agree: deadlock 9 of 13 companies · process vs thread 8 · virtual memory 7', 'note');
  },
  steps: [
    { text: 'This last lesson is built from research. I opened eleven popular operating system interview lists, with six hundred and seventy eight questions in total, and counted how many lists ask each question.',
      run(s) { l38Show(s, ['title', 'intro']); } },
    { text: 'Two questions appear in <b>every one</b> of the eleven lists: what is a deadlock, and what is thrashing.',
      run(s) { s.hide('intro'); l38Show(s, ['nm0', 'b0', 'nm1', 'b1']); } },
    { text: 'Ten of eleven lists ask: what is an operating system, and what is a thread.',
      run(s) { l38Show(s, ['nm2', 'b2', 'nm3', 'b3']); } },
    { text: 'Nine of eleven ask about the functions of an operating system, multiprogramming and multitasking, the kernel, process states, and context switching.',
      run(s) { l38Show(s, ['nm4', 'b4', 'nm5', 'b5', 'nm6', 'b6', 'nm7', 'b7', 'nm8', 'b8']); } },
    { text: 'Also nine of eleven: process versus thread, semaphores, the four conditions for deadlock, and paging.',
      run(s) { l38Show(s, ['nm9', 'b9', 'nm10', 'b10', 'nm11', 'b11', 'nm12', 'b12']); } },
    { text: 'These thirteen are <b>Tier 1</b>. Prepare a clear thirty-second answer for each one before anything else.',
      run(s) { s.hide('co'); s.show('tier'); } },
    { text: 'Company prep pages point the same way. Deadlock is listed for nine of thirteen companies, process versus thread for eight, and virtual memory for seven.',
      run(s) { s.hide('tier'); s.show('co'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'answer',
  title: 'How to answer: one shape for every question',
  build(s) {
    s.tag('title', 400, 22, 'Interviewer: "What is a deadlock?"', 'title');
    const rows = [
      ['1 · Define', 'Processes each wait for a resource another one holds, so none can continue'],
      ['2 · Example', 'P1: has the printer, wants the scanner · P2: has the scanner, wants the printer'],
      ['3 · Key facts', 'All 4 at once: mutual exclusion, hold and wait, no preemption, circular wait'],
      ['4 · Handling', 'Prevention · avoidance (Banker\'s) · detection + recovery · ignore (ostrich)'],
      ['5 · Follow-ups', 'Deadlock vs starvation? Is Banker\'s prevention? No: avoidance'],
    ];
    rows.forEach(([h, t], i) => {
      const y = 78 + i * 62;
      s.bar('h' + i, 92, y, 140, 36, h, i === 4 ? L38_C.t2 : L38_C.co);
      s.tag('t' + i, 485, y, t, 'plain');
    });
    s.tag('recap', 400, 398, 'Define → example → key facts → handling → follow-ups', 'good');
  },
  steps: [
    { text: 'The most-asked question in our research is: what is a deadlock? Let us build a strong answer to it, piece by piece.',
      run(s) { s.show('title'); } },
    { text: 'Step one, define it in one sentence. A deadlock is a set of processes, each waiting for a resource held by another, so none of them can continue.',
      run(s) { l38Show(s, ['h0', 't0']); } },
    { text: 'Step two, give a small example. P1 holds the printer and waits for the scanner, while P2 holds the scanner and waits for the printer.',
      run(s) { l38Show(s, ['h1', 't1']); } },
    { text: 'Step three, the key facts. All four conditions must hold together: mutual exclusion, hold and wait, no preemption, and circular wait.',
      run(s) { l38Show(s, ['h2', 't2']); } },
    { text: 'Step four, how it is handled: prevention, avoidance with the Banker\'s algorithm, detection and recovery, or simply ignoring it, which is called the ostrich approach.',
      run(s) { l38Show(s, ['h3', 't3']); } },
    { text: 'Step five, expect follow-ups. Deadlock versus starvation is common, and a classic trap: the Banker\'s algorithm is avoidance, not prevention.',
      run(s) { l38Show(s, ['h4', 't4']); } },
    { text: 'Use the same shape for every top question: define, example, key facts, how it is handled or used, then be ready for the follow-ups.',
      run(s) { s.show('recap'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'differences',
  title: 'The most-asked X vs Y questions',
  build(s) {
    s.tag('title', 400, 22, 'The most-asked differences', 'title');
    const pairs = [
      ['Process', 'Thread', ['Own memory space', 'Heavy to create and switch', 'A crash stays inside it'], ['Shares its process\'s memory', 'Light to create and switch', 'A crash can kill the whole process'], '9 of 11 lists · 8 of 13 companies'],
      ['Paging', 'Segmentation', ['Fixed-size pages', 'Internal fragmentation', 'Invisible to the programmer'], ['Variable-size logical segments', 'External fragmentation', 'Matches the programmer\'s view'], '8 of 11 lists · 3 of 13 companies'],
      ['Preemptive', 'Non-preemptive', ['OS can take the CPU away', 'Round Robin, SRTF', 'Better response time'], ['Runs until it ends or blocks', 'FCFS, SJF', 'Less switching overhead'], '8 of 11 lists'],
      ['Internal fragmentation', 'External fragmentation', ['Waste inside an allocated block', 'Fixed partitions, paging', 'Fix: smaller blocks'], ['Free space split into holes', 'Variable partitions, segmentation', 'Fix: compaction or paging'], 'part of 8 of 11 lists'],
      ['Monolithic kernel', 'Microkernel', ['All services inside the kernel', 'Faster', 'Linux'], ['Minimal kernel, services in user space', 'More reliable', 'QNX'], '6 of 11 lists'],
      ['User mode', 'Kernel mode', ['Restricted: apps run here', 'Mode bit 1', 'Cannot touch hardware directly'], ['Full access: the kernel runs here', 'Mode bit 0', 'Entered by system call or interrupt'], '5 of 11 lists'],
      ['Logical address', 'Physical address', ['Generated by the CPU', 'Seen by the program', 'Example: 346'], ['Real location in RAM', 'Seen by the memory unit', 'Base 14000 + 346 = 14346'], 'MMU translates · 5 of 11 lists'],
    ];
    pairs.forEach(([a, b, la, lb, cnt], k) => {
      s.bar('pa' + k, 205, 70, 310, 38, a, L38_C.co);
      s.bar('pb' + k, 595, 70, 310, 38, b, L38_C.gate);
      la.forEach((t, i) => { if (t) s.tag('la' + k + i, 215, 130 + i * 56, t, 'plain'); });
      lb.forEach((t, i) => { if (t) s.tag('lb' + k + i, 585, 130 + i * 56, t, 'plain'); });
      s.tag('cnt' + k, 400, 340, cnt, 'note');
    });
    s.tag('vs', 400, 70, 'vs', 'big');
    s.tag('tip', 400, 398, 'Answer a "vs" question with 3 rows: what each is · one key difference · one example', 'good');
  },
  steps: [0, 1, 2, 3, 4, 5, 6].map(k => ({
    text: [
      'Number one: process versus thread. A process has its own memory and is heavy to create and switch. Threads share their process\'s memory, so they are light, but one bad thread can crash the whole process.',
      'Paging versus segmentation. Paging cuts memory into fixed-size pages, gives internal fragmentation, and the programmer does not see it. Segmentation uses variable-size logical segments, gives external fragmentation, and matches how the programmer sees the program.',
      'Preemptive versus non-preemptive scheduling. In preemptive scheduling the operating system can take the CPU away, as in Round Robin and shortest remaining time first. Non-preemptive lets a process run until it finishes or blocks, as in first come first served and shortest job first.',
      'Internal versus external fragmentation. Internal is wasted space inside an allocated block. External is free memory split into small holes. Compaction or paging fixes external fragmentation.',
      'Monolithic kernel versus microkernel. A monolithic kernel keeps all services inside the kernel and is faster, like Linux. A microkernel keeps the kernel minimal and runs services in user space, so it is more reliable, like Q N X.',
      'User mode versus kernel mode. Applications run in user mode, with restricted access and mode bit one. The kernel runs in kernel mode with full access and mode bit zero. A system call or an interrupt switches to kernel mode.',
      'Logical versus physical address. The CPU generates a logical address, which is what the program sees. The physical address is the real location in RAM. The M M U translates one into the other: with base fourteen thousand, logical three hundred forty-six becomes fourteen thousand three hundred forty-six. Answer every versus question this way: what each one is, the key difference, and an example.',
    ][k],
    run(s) {
      for (let j = 0; j < 7; j++) {
        const on = j === k;
        ['pa' + j, 'pb' + j, 'cnt' + j].forEach(id => s.show(id, on));
        for (let i = 0; i < 3; i++) { if (s.items['la' + j + i]) s.show('la' + j + i, on); if (s.items['lb' + j + i]) s.show('lb' + j + i, on); }
      }
      s.show('title'); s.show('vs'); s.show('tip', k === 6);
    },
  })),
},

/* ---------------------------------------------------------------- */
{
  id: 'formulas',
  title: 'Numericals: one formula sheet',
  build(s) {
    s.tag('title', 400, 22, 'The numerical formula sheet', 'title');
    const cards = [
      ['CPU scheduling (Lessons 13–16)', 'TAT = CT − AT · WT = TAT − BT', 'IBPS SO 2023: SJF, all arrive at 0, bursts 6, 8, 7, 3', 'Order 3, 6, 7, 8 → waits 0, 3, 9, 16 → average WT = 7 ms'],
      ['fork() (Lesson 11)', 'n forks → 2ⁿ processes, 2ⁿ − 1 children', '3 fork() calls', '2³ = 8 processes in total, 7 of them children'],
      ['Deadlock-free minimum (Lesson 22)', 'Minimum = n(k − 1) + 1', 'GATE 1997: 3 processes, each needs 2 units', '3 × (2 − 1) + 1 = 4 units'],
      ['Banker\'s algorithm (Lesson 24)', 'Need = Max − Allocation', 'Run P if Need ≤ Work; then Work += Allocation; grant only if still safe', 'Classic example: safe sequence ⟨P1, P3, P4, P0, P2⟩'],
      ['Page table size (Lesson 27)', 'Entries = 2^bits ÷ page size; × entry size', 'GATE 2015: 32-bit address, 4 KB pages, 4-byte entries', '2³² ÷ 2¹² = 2²⁰ entries × 4 B = 4 MB'],
      ['EMAT with a TLB (Lesson 27)', 'EMAT = h(t + m) + (1 − h)(t + 2m)', 'GATE 2014: t = 10, m = 80, h = 0.6', '0.6 × 90 + 0.4 × 170 = 54 + 68 = 122'],
      ['EAT with page faults (Lesson 29)', 'EAT = (1 − p) × ma + p × service time', 'GATE 2000: ma = 1 µs, service = 10 ms, 99.99% no fault', '0.9999 × 1 + 0.0001 × 10,000 = 1.9999 µs'],
      ['Disk head movement (Lesson 33)', 'Total = Σ |next − current| cylinders', 'IBPS SO 2022: FCFS from 50: 95, 180, 34, 119, 11, 123, 62, 64', '45 + 85 + 146 + 85 + 108 + 112 + 61 + 2 = 644'],
    ];
    cards.forEach(([h, f, q, a], k) => {
      s.bar('ch' + k, 400, 80, 520, 40, h, L38_C.co);
      s.tag('cf' + k, 400, 150, f, 'big');
      s.tag('cq' + k, 400, 225, q, 'plain');
      s.tag('ca' + k, 400, 290, a, 'good');
    });
    s.tag('more', 400, 380, 'Also know: RAID 5 = (N − 1) × B · chmod 750 = rwxr-x--- · 32 bits → 2³² B = 4 GiB', 'note');
  },
  steps: [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({
    text: [
      'CPU scheduling. Turnaround time is completion time minus arrival time, and waiting time is turnaround minus burst. In the IBPS 2023 question, shortest job first runs the bursts in the order three, six, seven, eight. The waits are zero, three, nine and sixteen, so the average waiting time is seven milliseconds.',
      'fork. n fork calls in a row create two to the power n processes in total, and two to the power n minus one of them are children. Three forks give eight processes, seven of them children.',
      'The minimum resources for no deadlock. If n processes each need k units, you need n times k minus one, plus one. In GATE 1997, three processes need two units each: three times one, plus one, equals four.',
      'The Banker\'s algorithm. Need equals Max minus Allocation. A process may run only if its Need fits in Work; when it finishes, add its Allocation back to Work. Grant a request only if a safe sequence still exists.',
      'Page table size. The number of pages is two to the address bits, divided by the page size. In GATE 2015, two to the thirty-two divided by two to the twelve gives two to the twenty entries. Times four bytes, that is four megabytes.',
      'Effective memory access time with a T L B. On a hit you pay t plus m, on a miss t plus two m. In GATE 2014, point six times ninety plus point four times one hundred seventy gives one hundred twenty-two.',
      'Effective access time with page faults: one minus p, times the memory access time, plus p times the fault service time. In GATE 2000 the answer is one point nine nine nine nine microseconds. Always convert milliseconds to the same unit first.',
      'Disk head movement. Add the distance of every jump. In the IBPS 2022 question, first come first served from cylinder fifty gives six hundred and forty-four. Also remember RAID 5 capacity, chmod numbers, and two to the n addresses.',
    ][k],
    run(s) {
      for (let j = 0; j < 8; j++) ['ch' + j, 'cf' + j, 'cq' + j, 'ca' + j].forEach(id => s.show(id, j === k));
      s.show('title'); s.show('more', k === 7);
    },
  })),
},

/* ---------------------------------------------------------------- */
{
  id: 'traps',
  title: 'True or false? The classic traps',
  build(s) {
    s.tag('title', 400, 22, 'True or false? (classic traps)', 'title');
    const traps = [
      ['"Banker\'s algorithm prevents deadlock."', 'FALSE: it AVOIDS deadlock (GATE 2026 Set 1 marks "prevents" as false)', 'Lesson 23'],
      ['"An unsafe state is a deadlock."', 'FALSE: unsafe only means there is no guarantee; deadlock is a part of unsafe', 'Lesson 23'],
      ['"A cycle in the RAG always means deadlock."', 'FALSE: only when every resource has a single instance', 'Lesson 22'],
      ['"Threads of one process share the stack."', 'FALSE: they share code, data and heap; each thread has its own stack', 'Lesson 10'],
      ['"Paging removes all fragmentation."', 'FALSE: no external fragmentation, but internal stays in the last page', 'Lesson 27'],
      ['"LRU suffers from Belady\'s anomaly."', 'FALSE: FIFO can; LRU and Optimal never do', 'Lesson 30'],
      ['"Thrashing means the CPU is overloaded."', 'FALSE: the CPU is mostly idle and the disk is busy paging; reduce multiprogramming', 'Lesson 31'],
      ['"printf is a system call."', 'FALSE: it is a library function that calls the write system call', 'Lesson 4'],
    ];
    traps.forEach(([q, a, l], k) => {
      s.tag('q' + k, 400, 130, q, 'big');
      s.tag('a' + k, 400, 230, a, 'bad');
      s.tag('l' + k, 400, 300, l, 'note');
    });
    s.tag('end', 400, 390, 'In every trap, the "almost right" word is what the examiner tests', 'good');
  },
  steps: [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({
    text: [
      'True or false: the Banker\'s algorithm prevents deadlock. False. It avoids deadlock. GATE 2026 marked the word prevents as false.',
      'True or false: an unsafe state is a deadlock. False. Unsafe only means there is no guarantee. Every deadlock is unsafe, but not every unsafe state is a deadlock.',
      'True or false: a cycle in the resource allocation graph always means deadlock. False. That is true only when every resource has a single instance.',
      'True or false: threads of one process share the stack. False. They share the code, data and heap, but each thread has its own stack and registers.',
      'True or false: paging removes all fragmentation. False. It removes external fragmentation, but internal fragmentation stays in the last page.',
      'True or false: least recently used suffers from Belady\'s anomaly. False. Only first in first out can. Least recently used and Optimal never do.',
      'True or false: thrashing means the CPU is overloaded. False. The CPU is mostly idle while the disk is busy paging. The fix is to reduce the degree of multiprogramming.',
      'True or false: print f is a system call. False. It is a library function that calls the write system call. In every trap, the almost-right word is exactly what the examiner tests.',
    ][k],
    run(s) {
      for (let j = 0; j < 8; j++) ['q' + j, 'a' + j, 'l' + j].forEach(id => s.show(id, j === k));
      s.show('title'); s.show('end', k === 7);
    },
  })),
},

/* ---------------------------------------------------------------- */
{
  id: 'exams',
  title: 'What GATE and IBPS SO actually ask',
  build(s) {
    s.tag('title', 400, 22, 'OS questions by topic: GATE vs IBPS SO', 'title');
    s.tag('gh', 205, 62, 'GATE CSE 2018–2026: 65 OS questions', 'plain');
    s.tag('ih', 600, 62, 'IBPS SO Mains 2022–2025: 24 OS questions', 'plain');
    const gate = [['Memory management', 21], ['Process & CPU scheduling', 19], ['Synchronization', 10], ['Deadlocks', 9], ['File systems & I/O', 6]];
    gate.forEach(([n, c], i) => {
      const y = 100 + i * 40, w = c * 8;
      s.tag('gn' + i, 98, y, n, 'plain');
      s.bar('gb' + i, 196 + w / 2, y, w, 24, String(c), L38_C.gate);
    });
    const ibps = [['Linux commands', 9], ['CPU scheduling', 4], ['File systems & disk', 4], ['Memory & paging', 3], ['Process & threads', 2], ['Synchronization', 1], ['Deadlock', 1]];
    ibps.forEach(([n, c], i) => {
      const y = 100 + i * 28, w = c * 20;
      s.tag('in' + i, 500, y, n, 'plain');
      s.bar('ib' + i, 590 + w / 2, y, w, 20, String(c), L38_C.ibps);
    });
    s.tag('gsub', 400, 300, 'Top sub-topics: CPU scheduling 10 · semaphores 7 · deadlock 7 · TLB/EMAT 5', 'note');
    s.tag('ishare', 400, 332, '24 of 240 questions (10%) across 4 papers', 'note');
    s.tag('other', 400, 360, 'NABARD IT: "Operating Systems" · SEBI IT: basic UNIX commands · RBI DSIM: no OS', 'note');
    s.tag('take', 400, 398, 'GATE: numericals on memory and scheduling · IBPS: Linux commands + one-line concepts', 'good');
  },
  steps: [
    { text: 'Now the exams. The GATE 2026 syllabus lists system calls, processes and threads, synchronization, deadlock, scheduling, memory management, virtual memory and file systems.',
      run(s) { l38Show(s, ['title', 'gh']); } },
    { text: 'From 2018 to 2026, GATE asked sixty-five operating system questions. Memory management had the most with twenty-one, then process and CPU scheduling with nineteen, synchronization ten, deadlocks nine, and file systems six.',
      run(s) { for (let i = 0; i < 5; i++) l38Show(s, ['gn' + i, 'gb' + i]); } },
    { text: 'Inside those, the most common were CPU scheduling numericals, semaphore code, deadlock, and T L B or effective access time questions.',
      run(s) { s.show('gsub'); } },
    { text: 'IBPS SO IT officer mains. In four memory-based papers from 2022 to 2025, twenty-four of the two hundred and forty questions were on operating systems and Linux. That is about ten percent.',
      run(s) { l38Show(s, ['ih', 'ishare']); } },
    { text: 'The biggest group was Linux commands, with nine. Then CPU scheduling and file systems with four each, memory with three, and one or two on processes, synchronization and deadlock.',
      run(s) { for (let i = 0; i < 7; i++) l38Show(s, ['in' + i, 'ib' + i]); } },
    { text: 'Other bank exams. The NABARD IT syllabus just says operating systems. The SEBI IT stream lists basic UNIX commands. the RBI D S I M stream has no operating system topic.',
      run(s) { s.show('other'); } },
    { text: 'So for GATE, practise numericals on memory and scheduling. For IBPS, learn the Linux commands and the one-line concepts.',
      run(s) { s.show('take'); } },
  ]
},
];
