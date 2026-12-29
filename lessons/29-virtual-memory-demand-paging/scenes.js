/* Lesson 29: Virtual Memory, Demand Paging, Page Fault: animated scenes
 * Every number shown here (EAT 8,199.8 ns; 29.99998 ns; p < 20 / 7,999,800 = 0.0000025; 1 in 399,990;
 * the fault counts) was checked with a small Node script and by hand.
 * Convention: EAT = (1 − p) × memory access time + p × page fault service time, p = page fault rate.
 */
const L29_PAGES = ['Menu', 'Level 1', 'Level 2', 'Level 3', 'Settings', 'Player data'];
const L29_CHIP = ['#38bdf8', '#4ade80', '#fbbf24', '#f472b6', '#a78bfa', '#fca5a5'];
const L29_BAR = ['#0369a1', '#15803d', '#b45309', '#be185d', '#6d28d9', '#b91c1c'];

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l29Go(s, a, id, to, ms = 700) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
/* Show an item at "from" and glide it to "to" */
async function l29Fly(s, a, id, from, to, ms = 700) {
  s.at(id, from); s.show(id);
  await s.move(id, [from, to], ms, a);
}
const L29_RAMY = k => 105 + k * 46;   // frame slots in the demand scene
const L29_DISKY = i => 92 + i * 35;   // disk slots in the demand scene
function l29Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l29Show(s, ids) { ids.forEach(i => s.show(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'vm-idea',
  title: 'Virtual memory: a game bigger than RAM',
  build(s) {
    s.tag('title', 400, 22, 'Virtual memory: only the pages needed NOW are in RAM', 'title');
    s.area('proc', 140, 190, 230, 250, 'GAME: 6 PAGES (LOGICAL)', '');
    L29_PAGES.forEach((n, i) => s.bar('pb' + i, 140, 108 + i * 36, 190, 28, 'Page ' + i + ': ' + n, L29_BAR[i]));
    s.area('ram', 430, 175, 190, 220, 'RAM: 4 FRAMES', '');
    [0, 1, 2, 3].forEach(k => { s.bar('f' + k, 450, 112 + k * 44, 130, 34, '', '#1e293b'); s.tag('fl' + k, 362, 112 + k * 44, 'F' + k, 'plain'); });
    s.tag('free1', 450, 156, '(free)', 'plain');
    s.area('disk', 670, 175, 200, 220, 'DISK: SWAP SPACE', '');
    L29_PAGES.forEach((n, i) => s.packet('c' + i, n, L29_CHIP[i]));
    s.tag('no', 400, 345, 'Old way: ALL 6 pages must be in RAM first ✖ only 4 frames, so the game cannot start', 'bad');
    s.tag('idea', 400, 345, 'Virtual memory: keep only the pages needed now in RAM, the rest on the disk', 'good');
    s.tag('ill', 400, 345, 'The game still "sees" all 6 pages as one big memory: an illusion made by the OS and MMU', 'note');
    s.tag('b1', 400, 330, '1. A program can be BIGGER than RAM', 'good');
    s.tag('b2', 400, 363, '2. More processes fit in RAM → higher degree of multiprogramming', 'good');
    s.tag('b3', 400, 396, '3. Less I/O at start: only a few pages are read from the disk', 'good');
    s.tag('sum', 400, 345, 'Virtual memory = RAM + disk working together', 'big');
    s.tag('cost', 400, 392, 'The price: the disk is thousands of times slower, so often-used pages must stay in RAM', 'note');
  },
  steps: [
    { text: 'A game has 6 <b>pages</b>, as in Lesson 27: the menu, three levels, the settings, and your player data. But this computer\'s RAM has only <b>4 frames</b>. The game does not fit.',
      run(s) { l29Show(s, ['title', 'proc', 'pb0', 'pb1', 'pb2', 'pb3', 'pb4', 'pb5', 'ram', 'f0', 'f1', 'f2', 'f3', 'fl0', 'fl1', 'fl2', 'fl3']); } },
    { text: 'The old way: the whole program must be loaded into RAM before it can run. Six pages, four frames. The game cannot even start.',
      run(s) { s.show('no'); s.hl('ram'); } },
    { text: 'Virtual memory fixes this. Keep only the pages needed <b>right now</b> in RAM. You are in the menu, playing level 1, with your player data. The other pages wait on the disk, in the <b>swap space</b>.',
      async run(s, a) {
        s.hl('ram', false); s.hide('no'); s.show('idea'); s.show('disk');
        await l29Fly(s, a, 'c0', [140, 108], [450, 200]);
        await l29Fly(s, a, 'c1', [140, 144], [450, 112]);
        await l29Fly(s, a, 'c5', [140, 288], [450, 244]);
        await l29Fly(s, a, 'c2', [140, 180], [670, 120], 600);
        await l29Fly(s, a, 'c3', [140, 216], [670, 165], 600);
        await l29Fly(s, a, 'c4', [140, 252], [670, 210], 600);
      } },
    { text: 'One frame is even still free. The game is running, although only 3 of its 6 pages are in RAM.',
      run(s) { s.show('free1'); s.hl('f1'); } },
    { text: 'And the game does not know any of this. It still sees all 6 pages, as one big, continuous memory. This illusion is made by the operating system and the MMU.',
      run(s) { s.hl('f1', false); s.hide('idea'); s.show('ill'); s.hl('proc'); } },
    { text: 'Three big benefits. A program can be bigger than RAM. More processes fit in RAM at once, so the degree of multiprogramming goes up. And starting a program needs much less reading from the disk.',
      run(s) { s.hl('proc', false); s.hide('ill'); l29Show(s, ['b1', 'b2', 'b3']); } },
    { text: 'So virtual memory is RAM and disk working together. The price: the disk is thousands of times slower than RAM, so the pages you use often must stay in RAM.',
      run(s) { l29Hide(s, ['b1', 'b2', 'b3']); s.show('sum'); s.show('cost'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'demand',
  title: 'Demand paging and the valid–invalid bit',
  build(s) {
    s.tag('title', 400, 22, 'Demand paging + the valid–invalid bit in the page table', 'title');
    s.tag('hp', 95, 64, 'Page', 'plain');
    s.tag('hf', 215, 64, 'Frame', 'plain');
    s.tag('hb', 320, 64, 'Valid–invalid bit', 'plain');
    L29_PAGES.forEach((n, i) => {
      const y = 95 + i * 38;
      s.bar('pb' + i, 95, y, 130, 30, i + '  ' + n, L29_BAR[i]);
      s.tag('fr' + i, 215, y, '–');
      s.tag('bi' + i, 320, y, 'i', 'bad');
      s.tag('bv' + i, 320, y, 'v', 'good');
    });
    s.area('ram', 555, 165, 170, 240, 'RAM', '');
    [0, 1, 2, 3].forEach(k => { s.bar('sf' + k, 570, L29_RAMY(k), 110, 32, '', '#1e293b'); s.tag('F' + k, 492, L29_RAMY(k), 'F' + k, 'plain'); });
    s.area('disk', 720, 165, 140, 240, 'DISK (swap)', '');
    L29_PAGES.forEach((n, i) => s.packet('c' + i, n, L29_CHIP[i]));
    s.tag('n1', 400, 330, 'Demand paging: bring a page into RAM only when it is first needed', 'good');
    s.tag('n2', 400, 365, 'Called a "lazy swapper". Better name: PAGER (a swapper moves whole processes, Lesson 9)', 'plain');
    s.tag('n3', 400, 330, 'Each page table entry gets one more bit: v = in RAM, i = not in RAM', 'note');
    s.tag('n4', 400, 365, 'i = on the disk, or not part of the program at all (the OS checks which)', 'plain');
    s.tag('n5', 400, 330, 'Pure demand paging: start with NO pages in RAM. Even the first instruction faults.', 'note');
    s.tag('n6', 400, 330, 'Each page comes in on its FIRST use. Settings is never used, so it is never loaded.', 'good');
    s.tag('n7', 400, 330, 'v → the MMU uses the frame (Lesson 27)  ·  i → PAGE FAULT (next scene)', 'good');
  },
  steps: [
    { text: 'When should a page be loaded into RAM? With <b>demand paging</b>, the answer is: only when it is needed, on demand. Not when the program starts.',
      run(s) { l29Show(s, ['title', 'hp', 'pb0', 'pb1', 'pb2', 'pb3', 'pb4', 'pb5', 'n1']); } },
    { text: 'Because it never loads a page early, demand paging is called a <b>lazy swapper</b>. The textbook says <b>pager</b> is the better name: a swapper moves whole processes, as in Lesson 9, while a pager moves single pages.',
      run(s) { s.show('n2'); } },
    { text: 'How does the hardware know which pages are in RAM? Each page table entry gets one extra bit, the <b>valid invalid bit</b>. Valid means the page is in RAM, and the entry gives its frame. Pages 0, 1 and 5 are in frames 2, 0 and 3.',
      run(s) {
        l29Hide(s, ['n1', 'n2']); l29Show(s, ['n3', 'hf', 'hb', 'ram', 'disk', 'sf0', 'sf1', 'sf2', 'sf3', 'F0', 'F1', 'F2', 'F3']);
        const frame = { 0: 2, 1: 0, 5: 3 };
        for (let i = 0; i < 6; i++) {
          s.show('fr' + i);
          if (i in frame) { s.setText('fr' + i, String(frame[i])); s.show('bv' + i); s.at('c' + i, [570, L29_RAMY(frame[i])]); }
          else { s.setText('fr' + i, '–'); s.show('bi' + i); s.at('c' + i, [720, L29_DISKY(i)]); }
          s.show('c' + i);
        }
      } },
    { text: 'Invalid means the page is not in RAM right now. Pages 2, 3 and 4 are on the disk. Invalid is also used for addresses that are not part of the program at all, so when it sees invalid, the operating system first checks which case it is.',
      run(s) { s.show('n4'); ['bi2', 'bi3', 'bi4', 'disk'].forEach(i => s.hl(i)); } },
    { text: 'An extreme version is <b>pure demand paging</b>. The process starts with no pages at all in RAM. Every bit is invalid, so even the very first instruction causes a page fault.',
      run(s) {
        ['bi2', 'bi3', 'bi4', 'disk'].forEach(i => s.hl(i, false)); l29Hide(s, ['n3', 'n4']); s.show('n5');
        for (let i = 0; i < 6; i++) { s.setText('fr' + i, '–'); s.hide('bv' + i); s.show('bi' + i); s.at('c' + i, [720, L29_DISKY(i)]); }
      } },
    { text: 'Then the pages come in one at a time, each on its first use. A page fault brings in the menu, then level 1, then the player data. A page that is never used, like Settings, is never loaded at all.',
      async run(s, a) {
        s.hide('n5'); s.show('n6');
        const load = [[0, 2], [1, 0], [5, 3]];
        for (const [i, f] of load) {
          await l29Go(s, a, 'c' + i, [570, L29_RAMY(f)]);
          s.setText('fr' + i, String(f)); s.hide('bi' + i); s.show('bv' + i);
          await s.wait(250, a);
        }
      } },
    { text: 'So: if the bit is valid, the MMU uses the frame, just as in Lesson 27. If it is invalid, the hardware raises a <b>page fault</b>. Next, let\'s see exactly what the operating system does then.',
      run(s) { s.hide('n6'); s.show('n7'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fault',
  title: 'Page fault: the 6 handling steps',
  build(s) {
    s.tag('title', 400, 22, 'Page fault: what the OS does, step by step', 'title');
    s.node('cpu', 70, 100, '🧠', 'CPU (game)', { w: 80, h: 60, iconSize: 28 });
    s.tag('pth', 250, 58, 'PAGE TABLE', 'plain');
    const rows = ['page 0 · frame 2 · v', 'page 1 · frame 0 · v', 'page 2 · frame – · i', 'page 3 · frame – · i', 'page 4 · frame – · i', 'page 5 · frame 3 · v'];
    rows.forEach((t, i) => s.bar('r' + i, 250, 84 + i * 28, 180, 24, t, t.endsWith('v') ? '#14532d' : '#7f1d1d'));
    s.bar('r2b', 250, 140, 180, 24, 'page 2 · frame 1 · v', '#14532d');
    s.link('l1', [112, 100], [166, 140]);
    s.link('l2', [250, 240], [250, 266]);
    s.tag('trapT', 330, 252, '⚡ trap to the OS', 'bad');
    s.area('os', 200, 305, 270, 76, 'OS KERNEL: PAGE-FAULT HANDLER', '');
    s.tag('st', 200, 320, '…', 'note');
    s.area('ram', 520, 150, 170, 200, 'RAM', '');
    ['F0: Level 1', 'F1: free', 'F2: Menu', 'F3: Player data'].forEach((t, k) => s.bar('f' + k, 520, 95 + k * 44, 150, 34, t, '#1e293b'));
    s.bar('f1b', 520, 139, 150, 34, 'F1: Level 2', '#b45309');
    s.area('disk', 715, 150, 150, 200, 'DISK (swap space)', '');
    s.tag('d2', 715, 105, 'Level 2'); s.tag('d3', 715, 145, 'Level 3'); s.tag('d4', 715, 185, 'Settings');
    s.packet('pg', 'Level 2', L29_CHIP[2]);
    ['① Trap to the OS', '② Check: is the address valid?', '③ Find a free frame', '④ Read the page from the disk', '⑤ Update the page table', '⑥ Restart the instruction']
      .forEach((t, k) => s.tag('c' + (k + 1), 640, 262 + k * 19, t, 'plain'));
    s.tag('n0', 400, 397, 'The game needs Level 2 (page 2). The page table says i: not in RAM', 'note');
    s.tag('n1', 400, 397, 'PAGE FAULT: the hardware traps to the OS (Lesson 6: an exception)', 'bad');
    s.tag('n2', 400, 397, 'Valid: page 2 belongs to the game. (An invalid address → the process is terminated)', 'good');
    s.tag('n3', 400, 397, 'Free frame found: frame 1. (None free → page replacement, Lesson 30)', 'good');
    s.tag('n4', 400, 397, 'The SLOW step: a disk read takes milliseconds. Meanwhile the CPU runs another process', 'note');
    s.tag('n5', 400, 397, 'Page table updated: page 2 → frame 1, bit = v', 'good');
    s.tag('n6', 400, 397, 'The same instruction runs again, and now it is a hit ✔', 'good');
    s.tag('n7', 400, 397, 'Trap → Check → Frame → Read → Update → Restart', 'big');
  },
  steps: [
    { text: 'The game is running. You reach level 2, so the CPU needs <b>page 2</b>. The MMU looks in the page table, and the bit is <b>invalid</b>: level 2 is not in RAM.',
      run(s) {
        l29Show(s, ['title', 'cpu', 'pth', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'l1', 'ram', 'f0', 'f1', 'f2', 'f3', 'disk', 'd2', 'd3', 'd4', 'n0']);
        s.hl('r2');
      } },
    { text: 'This is a <b>page fault</b>. The hardware cannot continue, so it <b>traps</b> to the operating system. The CPU switches to kernel mode, and the state of the game, its registers and program counter, is saved. Step 1: trap to the OS.',
      run(s) { s.hl('r2', false); l29Show(s, ['l2', 'trapT', 'os', 'st', 'c1']); s.setText('st', 'state of the game saved'); s.hide('n0'); s.show('n1'); s.hl('os'); } },
    { text: 'Step 2: the operating system checks the address. Is it really part of the game? If not, it is a bug, like a null pointer, and the process is terminated with a segmentation fault. Here it is valid: level 2 belongs to the game. It is just on the disk.',
      run(s) { s.hl('os', false); s.setText('st', 'address valid ✔ (part of the game)'); s.show('c2'); s.hide('n1'); s.show('n2'); } },
    { text: 'Step 3: find a free frame in RAM. Frame 1 is free. If no frame were free, the operating system would first have to throw out a page. That is page replacement, in Lesson 30.',
      run(s) { s.setText('st', 'free frame: frame 1'); s.hl('f1'); s.show('c3'); s.hide('n2'); s.show('n3'); } },
    { text: 'Step 4: read page 2 from the swap space on the disk into frame 1. This is the slow part: it takes milliseconds. The game waits in the <b>Waiting</b> state, and the CPU runs another process meanwhile.',
      async run(s, a) {
        s.setText('st', 'disk read… the game WAITS'); s.show('c4'); s.hide('n3'); s.show('n4');
        await l29Fly(s, a, 'pg', [715, 105], [520, 139], 1400);
        s.hide('pg'); s.hl('f1', false); s.hide('f1'); s.show('f1b');
      } },
    { text: 'Step 5: when the disk read is done, the operating system updates the page table. Page 2 is now in frame 1, and its bit becomes <b>valid</b>.',
      run(s) { s.hide('r2'); s.show('r2b'); s.hl('r2b'); s.setText('st', 'page table updated'); s.show('c5'); s.hide('n4'); s.show('n5'); } },
    { text: 'Step 6: the operating system restarts the instruction that caused the fault, from the beginning. This time the page is in RAM, so it is a hit, and the game continues on level 2.',
      run(s) { s.hl('r2b', false); s.setText('st', 'restart the instruction'); s.show('c6'); s.hide('n5'); s.show('n6'); s.hl('l1'); s.hl('f1b'); } },
    { text: 'Remember the six steps: trap to the OS, check the address, find a free frame, read the page from the disk, update the page table, and restart the instruction. A page fault is a normal event, not an error.',
      run(s) { s.hl('l1', false); s.hl('f1b', false); s.hide('n6'); s.show('n7'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'eat',
  title: 'Effective access time: how slow is a page fault?',
  build(s) {
    s.tag('title', 400, 22, 'How slow is a page fault? Effective access time (EAT)', 'title');
    s.tag('ram', 210, 68, 'RAM access: 200 ns', 'good');
    s.tag('dsk', 560, 68, 'Page fault service: 8 ms = 8,000,000 ns', 'bad');
    s.tag('x', 400, 104, '8,000,000 ÷ 200 = 40,000 times longer', 'plain');
    s.tag('f', 400, 146, 'EAT = (1 − p) × memory access time + p × page fault service time', 'note');
    s.tag('pdef', 400, 182, 'p = page fault rate (0 to 1). Careful: in Lesson 27, p meant the page number', 'plain');
    s.tag('g', 400, 222, 'Example: 200 ns, 8 ms, 1 page fault in 1,000 accesses → p = 0.001');
    s.tag('s1', 400, 258, 'Step 1 · same unit: 8 ms = 8,000,000 ns');
    s.tag('s2', 400, 294, 'Step 2 · EAT = 0.999 × 200 + 0.001 × 8,000,000');
    s.tag('s3', 400, 330, 'Step 3 · = 199.8 + 8,000 = 8,199.8 ns ≈ 8.2 µs');
    s.tag('ans', 400, 372, 'About 40 times slower than 200 ns, from just 1 fault in 1,000!', 'bad');
    s.tag('q', 400, 222, 'GATE 2011: memory 20 ns, page fault 10 ms, 1 fault every 10⁶ accesses');
    s.tag('t1', 400, 258, 'Step 1 · 10 ms = 10,000,000 ns, and p = 0.000001');
    s.tag('t2', 400, 294, 'Step 2 · EAT = 0.999999 × 20 + 0.000001 × 10,000,000');
    s.tag('t3', 400, 330, 'Step 3 · = 19.99998 + 10 = 29.99998 ≈ 30 ns → option (B)', 'good');
    s.tag('alt', 400, 368, 'OSTEP form, 20 + p × 10,000,000, gives 30 ns too: the same answer', 'plain');
    s.tag('tip', 400, 402, 'Always convert to the same unit first: 1 ms = 1,000 µs = 1,000,000 ns', 'note');
  },
  steps: [
    { text: 'A normal RAM access takes about 200 nanoseconds. Handling a page fault, which needs a disk read, takes about 8 milliseconds. That is 8 million nanoseconds: forty thousand times longer.',
      run(s) { l29Show(s, ['title', 'ram', 'dsk', 'x']); } },
    { text: 'So the average speed depends on how often faults happen. The <b>effective access time</b> is: one minus p, times the memory access time, plus p times the page fault service time.',
      run(s) { s.show('f'); s.hl('f'); } },
    { text: 'Here <b>p</b> is the <b>page fault rate</b>, a number from 0 to 1. One fault in a thousand accesses means p is 0.001. Careful: in Lesson 27, p meant the page number. Here it means the fault rate.',
      run(s) { s.hl('f', false); s.show('pdef'); } },
    { text: 'Let\'s solve the textbook example. Memory access 200 nanoseconds, page fault service 8 milliseconds, and one access in a thousand causes a fault. Step 1: use the same unit. 8 milliseconds is 8 million nanoseconds.',
      run(s) { s.show('g'); s.show('s1'); } },
    { text: 'Step 2: plug in. 0.999 times 200, plus 0.001 times 8 million.',
      run(s) { s.show('s2'); } },
    { text: 'Step 3: that is 199.8 plus 8,000, which is 8,199.8 nanoseconds, about 8.2 microseconds. Memory became about 40 times slower, from just one fault in a thousand accesses!',
      run(s) { s.show('s3'); s.show('ans'); } },
    { text: 'Now gate 2011. Memory access 20 nanoseconds, page fault service 10 milliseconds, and one fault every million accesses. Step 1: 10 milliseconds is 10 million nanoseconds, and p is one in a million.',
      run(s) { l29Hide(s, ['g', 's1', 's2', 's3', 'ans']); s.show('q'); s.show('t1'); } },
    { text: 'Step 2 and 3: 0.999999 times 20, plus one millionth of 10 million. That is 19.99998 plus 10, about <b>30 nanoseconds</b>, option B. Always convert to the same unit first.',
      run(s) { l29Show(s, ['t2', 't3', 'alt', 'tip']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'reverse',
  title: 'The reverse question: the largest page fault rate for a 10% slowdown',
  build(s) {
    s.tag('title', 400, 22, 'The reverse question: how many page faults can we allow?', 'title');
    s.tag('q', 400, 62, 'Memory 200 ns, page fault 8 ms. Keep the slowdown below 10 %. Largest p?', 'note');
    s.tag('r1', 400, 105, 'Step 1 · allowed EAT = 200 + 10 % of 200 = 220 ns');
    s.tag('r2', 400, 142, 'Step 2 · (1 − p) × 200 + p × 8,000,000 < 220');
    s.tag('r3', 400, 179, 'Step 3 · 200 − 200 p + 8,000,000 p < 220  →  200 + 7,999,800 p < 220');
    s.tag('r4', 400, 216, 'Step 4 · 7,999,800 p < 20  →  p < 20 ÷ 7,999,800');
    s.tag('r5', 400, 253, 'Step 5 · p < 0.0000025  (about 2.5 in a million)', 'good');
    s.tag('big', 400, 300, 'At most 1 page fault in 399,990 accesses', 'big');
    s.tag('mean', 400, 342, 'The disk is so slow that page faults must be extremely rare (locality makes this possible)', 'plain');
    s.tag('gen', 400, 300, 'General trick: p < allowed extra time ÷ (fault service time − memory access time)', 'note');
    s.tag('g18', 400, 342, 'GATE 2018: X = (1 − p) M + p D   →   p = (X − M) ÷ (D − M)', 'good');
    s.tag('g18b', 400, 380, 'M = time with no fault, D = time with a fault, X = measured average', 'plain');
  },
  steps: [
    { text: 'Exams also ask the reverse question. Same machine: memory access 200 nanoseconds, page fault service 8 milliseconds. We want the slowdown to stay below 10 percent. What is the largest page fault rate p we can allow?',
      run(s) { s.show('title'); s.show('q'); } },
    { text: 'Step 1: 10 percent slower than 200 nanoseconds is 220 nanoseconds. So the effective access time must stay below 220.',
      run(s) { s.show('r1'); } },
    { text: 'Step 2: write the formula. One minus p, times 200, plus p times 8 million, must be less than 220.',
      run(s) { s.show('r2'); } },
    { text: 'Step 3: open the brackets. 200 minus 200 p, plus 8 million p, gives 200 plus 7,999,800 p. Step 4: move the 200 across. 7,999,800 p must be less than 20.',
      async run(s, a) { s.show('r3'); await s.wait(600, a); s.show('r4'); } },
    { text: 'Step 5: divide. p must be less than 20 divided by 7,999,800, which is about 2.5 in a million. In other words, at most <b>one page fault in 399,990 accesses</b>.',
      run(s) { s.show('r5'); s.show('big'); } },
    { text: 'That is the big lesson. The disk is so slow that page faults must be extremely rare. Locality of reference, which you will see soon, is what makes this possible.',
      run(s) { s.show('mean'); } },
    { text: 'The general trick: p must be less than the allowed extra time, divided by the fault service time minus the memory access time. Gate 2018 asked the formula version. If M is the time with no fault, D the time with a fault, and X the measured average, then p equals X minus M, over D minus M.',
      run(s) { s.hide('big'); s.hide('mean'); l29Show(s, ['gen', 'g18', 'g18b']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cow',
  title: 'Copy-on-write: a fast fork()',
  build(s) {
    s.tag('title', 400, 22, 'Copy-on-write: fork() without copying every page', 'title');
    s.area('par', 130, 190, 190, 230, 'PARENT', '');
    s.area('chi', 670, 190, 190, 230, 'CHILD', '');
    ['A', 'B', 'C'].forEach((p, k) => {
      const y = 130 + k * 60;
      s.bar('f' + p, 400, y, 150, 38, 'Frame: page ' + p, '#334155');
      s.tag('p' + p, 130, y, 'page ' + p);
      s.tag('c' + p, 670, y, 'page ' + p);
      s.link('lp' + p, [168, y], [323, y]);
      s.link('lc' + p, [632, y], [477, y]);
    });
    s.bar('fB2', 400, 305, 170, 38, "Child's own copy: B'", '#b45309');
    s.link('lcB2', [632, 190], [487, 300]);
    s.tag('n1', 400, 350, 'Lesson 11: fork() makes the child a copy of the parent. Copying every page is slow.', 'plain');
    s.tag('n2', 400, 350, 'After fork(): parent and child SHARE the same frames, marked copy-on-write', 'good');
    s.tag('n3', 400, 350, 'Both only read? Then nothing is copied at all', 'good');
    s.tag('n4', 400, 350, 'The child writes to page B → the OS copies ONLY page B, for the child', 'note');
    s.tag('n5', 400, 350, 'A and C are still shared. Only the page that was written got copied', 'good');
    s.tag('n6', 400, 350, 'Linux fork(2): the cost is only copying the page tables + a task structure', 'plain');
    s.tag('sum', 400, 392, 'Share first, copy only on write', 'big');
  },
  steps: [
    { text: 'Recall Lesson 11. fork creates a child that is a copy of the parent. Copying every page takes time and memory, and it is often wasted, because the child usually calls exec right away and replaces everything.',
      run(s) { l29Show(s, ['title', 'par', 'chi', 'pA', 'pB', 'pC', 'n1']); } },
    { text: 'So modern systems use <b>copy on write</b>. After fork, the child gets its own page table, but it points to the <b>same frames</b> as the parent. Each shared page is marked copy on write.',
      run(s) { s.hide('n1'); l29Show(s, ['fA', 'fB', 'fC', 'lpA', 'lpB', 'lpC', 'cA', 'cB', 'cC', 'lcA', 'lcB', 'lcC', 'n2']); } },
    { text: 'As long as both processes only <b>read</b>, nothing is copied at all. Both see the same data, and fork was very fast.',
      run(s) { s.hide('n2'); s.show('n3'); } },
    { text: 'Now the child <b>writes</b> to page B. Because page B is marked copy on write, the operating system steps in and makes a private copy of page B, for the child only.',
      run(s) { s.hide('n3'); s.show('n4'); s.hl('fB'); s.show('fB2'); s.hide('lcB'); s.show('lcB2'); s.setText('cB', "page B'"); } },
    { text: 'Pages A and C are still shared. Only the page that was written was copied. This saves time and memory.',
      run(s) { s.hl('fB', false); s.hide('n4'); s.show('n5'); s.hl('fA'); s.hl('fC'); } },
    { text: 'The Linux manual says fork is implemented with copy on write pages, so its only cost is copying the parent\'s page tables and creating a task structure for the child. Share first, copy only on write.',
      run(s) { s.hl('fA', false); s.hl('fC', false); s.hide('n5'); s.show('n6'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'realworld',
  title: 'Why it works, what comes next, and your own computer',
  build(s) {
    s.tag('title', 400, 22, 'Why demand paging works, what comes next, real systems', 'title');
    s.tag('lp', 400, 48, 'A loop: its code is on page 2, its array on page 3. References over time →', 'plain');
    const ref = [2, 2, 2, 3, 3, 2, 2, 3, 2, 3];
    const seen = new Set();
    ref.forEach((pg, k) => {
      const x = 130 + k * 60;
      s.packet('k' + k, 'P' + pg, pg === 2 ? L29_CHIP[2] : L29_CHIP[3]);
      s.at('k' + k, [x, 78]);
      const fault = !seen.has(pg); seen.add(pg);
      s.tag('m' + k, x, 110, fault ? 'F' : 'hit', fault ? 'bad' : 'good');
    });
    s.tag('leg', 400, 142, 'F = page fault (first use)  ·  hit = page already in RAM', 'plain');
    s.tag('loc', 400, 195, 'Locality of reference: a program uses a SMALL set of pages at a time', 'good');
    s.tag('tmp', 400, 238, 'Temporal: used now → used again soon (a loop)  ·  Spatial: nearby pages next (an array)', 'plain');
    s.tag('rate', 400, 285, 'Enough frames: 2 faults, then only hits → page fault rate = 2 ÷ 10 = 0.2', 'note');
    s.tag('rep1', 400, 195, 'No free frame? Page replacement throws out a victim page → Lesson 30', 'note');
    s.tag('rep2', 400, 238, 'Victim modified (dirty bit set)? Write it back to the disk first. A clean page is just overwritten.', 'plain');
    s.tag('thr', 400, 285, 'Faults again and again → more time moving pages than running → thrashing, Lesson 31', 'bad');
    s.tag('mm1', 220, 195, 'Minor (soft) fault: no disk read', 'good');
    s.tag('mm2', 580, 195, 'Major (hard) fault: read from the disk', 'bad');
    s.tag('mm3', 400, 238, 'Linux says minor / major · Windows says soft / hard · EAT numericals mean the major kind', 'plain');
    s.tag('mm4', 400, 275, 'Minor example: the page is already in RAM for another process', 'plain');
    s.tag('w1', 400, 195, 'Windows: the swap space is the page file (pagefile.sys), a hidden system file', 'note');
    s.tag('w2', 400, 230, 'Task Manager → Performance: commit charge and commit limit (limit = RAM + page files)', 'plain');
    s.tag('x1', 400, 280, 'Linux: a swap partition or a swap file, turned on with swapon', 'note');
    s.tag('x2', 400, 315, '"free -h" shows a Swap line  ·  GNU time %F / %R = major / minor page faults', 'plain');
    s.tag('s1', 400, 205, 'Locality keeps page faults rare', 'big');
    s.tag('s2', 400, 262, 'RAM full → page replacement (Lesson 30)  ·  too many faults → thrashing (Lesson 31)', 'note');
    s.tag('s3', 400, 310, 'More RAM → fewer page faults → a faster computer', 'good');
  },
  steps: [
    { text: 'Why does demand paging work, if faults must be so rare? Because of <b>locality of reference</b>. Here a loop runs: its code is on page 2, and its array is on page 3. Only the first use of each page is a fault. After that, every access is a hit.',
      async run(s, a) {
        l29Show(s, ['title', 'lp', 'leg']);
        for (let k = 0; k < 10; k++) { s.show('k' + k); s.show('m' + k); await s.wait(180, a); }
        s.show('loc');
      } },
    { text: 'A program uses a small set of pages at a time. Temporal locality: a page used now is used again soon, like a loop. Spatial locality: nearby pages come next, like walking through an array. Here, 2 faults and 8 hits: a page fault rate of 0.2. Real programs make millions of accesses, so the rate becomes tiny.',
      run(s) { s.show('tmp'); s.show('rate'); } },
    { text: 'What comes next? If no frame is free in step 3, the operating system must throw out a victim page. That is <b>page replacement</b>, in Lesson 30. If the victim was modified, its dirty bit is set, and it must be written back to the disk first.',
      run(s) { l29Hide(s, ['loc', 'tmp', 'rate']); s.show('rep1'); s.show('rep2'); } },
    { text: 'And if a process keeps faulting again and again, the system spends more time moving pages than running programs. That is <b>thrashing</b>, in Lesson 31.',
      run(s) { s.show('thr'); } },
    { text: 'There are two kinds of page fault. A <b>minor</b> fault, also called soft, is fixed without reading the disk, for example when the page is already in RAM for another process. A <b>major</b>, or hard, fault needs a disk read. That slow kind is the one in the formula.',
      run(s) { l29Hide(s, ['rep1', 'rep2', 'thr']); l29Show(s, ['mm1', 'mm2', 'mm3', 'mm4']); } },
    { text: 'On your own computer: Windows keeps the swap space in the <b>page file</b>, and the Performance tab of Task Manager shows the commit charge and the commit limit, which is RAM plus the page files. Linux uses a swap partition or a swap file, and the free command shows a Swap line.',
      run(s) { l29Hide(s, ['mm1', 'mm2', 'mm3', 'mm4']); l29Show(s, ['w1', 'w2', 'x1', 'x2']); } },
    { text: 'To sum up. Locality keeps page faults rare. When RAM is full, page replacement chooses a victim. Too many faults means thrashing. And more RAM usually means fewer page faults, so a faster computer.',
      run(s) { l29Hide(s, ['w1', 'w2', 'x1', 'x2']); l29Show(s, ['s1', 's2', 's3']); } },
  ]
},
];
