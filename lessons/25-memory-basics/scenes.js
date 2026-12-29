/* Lesson 25: Logical vs Physical Address, MMU, Memory Hierarchy: animated scenes
 * Convention used everywhere (stated on the lesson page): the limit register holds the SIZE of the range.
 *   if logical L < limit  →  physical = base + L      else  →  TRAP (addressing error)
 * Every number shown here was checked with a small script and by hand.
 * 14000 + 346 = 14346 and base 300040 / limit 120900 are Silberschatz's figure numbers (as shown in the Cambridge OS slides).
 */

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l25Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l25Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l25Show(s, ids) { ids.forEach(i => s.show(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'many-in-ram',
  title: 'Many processes, one RAM: why we need memory management',
  build(s) {
    s.tag('title', 400, 24, 'Many processes share ONE RAM at the same time', 'title');
    s.node('nC', 110, 105, '🌐', 'Chrome', { w: 90, h: 60, iconSize: 26 });
    s.node('nS', 110, 200, '🎵', 'Spotify', { w: 90, h: 60, iconSize: 26 });
    s.node('nV', 110, 295, '💻', 'VS Code', { w: 90, h: 60, iconSize: 26 });
    s.area('ram', 600, 200, 300, 270, 'MAIN MEMORY (RAM)', '');
    s.bar('bOS', 600, 115, 260, 40, 'OS kernel', '#475569');
    s.bar('bC', 600, 165, 260, 40, 'Chrome', '#0369a1');
    s.bar('bS', 600, 215, 260, 40, 'Spotify', '#15803d');
    s.bar('bV', 600, 265, 260, 40, 'VS Code', '#6d28d9');
    s.bar('bFree', 600, 312, 260, 36, 'free space', '#1e293b');
    s.packet('bug', '✖ bad write', '#f87171');
    s.tag('r1', 400, 378, 'Lesson 7: a program must be in RAM to run · each process has its own address space', 'plain');
    s.tag('p1', 400, 378, 'Problem 1: WHERE does each process go? The place can change on every run', 'note');
    s.tag('p2', 400, 378, 'Problem 2: PROTECTION. A bug in Spotify must not overwrite Chrome or the OS', 'bad');
    s.tag('p3', 400, 378, 'Problem 3: processes MOVE. Swapped out (Lesson 9), back in at a new place', 'note');
    s.tag('ans1', 400, 370, 'Answer: each process uses its own LOGICAL addresses, starting from 0', 'good');
    s.tag('ans2', 400, 404, 'A hardware unit, the MMU, translates and checks EVERY memory access', 'good');
  },
  steps: [
    { text: 'Recall Lesson 7. A program must be loaded into <b>RAM</b> to run, and every process has its own <b>address space</b>. Here, Chrome, Spotify and VS Code are all running.',
      run(s) { l25Show(s, ['title', 'nC', 'nS', 'nV', 'ram', 'bOS', 'r1']); } },
    { text: 'All three, plus the operating system kernel, sit in the <b>same RAM at the same time</b>. Sharing one RAM safely is the job called <b>memory management</b>, one of the six OS functions from Lesson 1.',
      async run(s, a) {
        s.show('bC'); await s.wait(300, a); s.show('bS'); await s.wait(300, a); s.show('bV'); await s.wait(300, a); s.show('bFree');
      } },
    { text: 'Problem one: <b>where</b> does each process go? The program was compiled without knowing where in RAM it will be loaded, and the place can be different every time it runs.',
      run(s) { s.hide('r1'); s.show('p1'); s.hl('ram'); } },
    { text: 'Problem two: <b>protection</b>. Suppose Spotify has a bug and tries to write into Chrome\'s memory, or into the OS. That must be stopped, or one bad app could crash everything.',
      async run(s, a) {
        s.hl('ram', false); s.hide('p1'); s.show('p2');
        await l25Go(s, a, 'bug', [682, 215]);
        await s.move('bug', [s.p('bug'), [682, 170]], 700, a);
        s.hl('bC');
      } },
    { text: 'Problem three: processes <b>move</b>. The medium-term scheduler from Lesson 9 can swap Spotify out to the disk, and later bring it back to a <b>different</b> place in RAM.',
      async run(s, a) {
        s.hide('bug'); s.hl('bC', false); s.hide('p2'); s.show('p3');
        s.hide('bS'); await s.wait(700, a);
        s.at('bFree', [600, 215]); s.at('bS', [600, 312]); s.show('bS'); s.hl('bS');
      } },
    { text: 'The answer used by real systems: every process uses its own <b>logical addresses</b>, starting from zero. A hardware unit called the <b>MMU</b> translates and checks <b>every</b> memory access. That is this lesson.',
      run(s) { s.hl('bS', false); s.hide('p3'); s.show('ans1'); s.show('ans2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pyramid',
  title: 'The memory hierarchy: registers, cache, RAM, disk',
  build(s) {
    s.tag('title', 400, 22, 'The memory hierarchy: fast and small at the top, big and slow at the bottom', 'title');
    s.bar('lvR', 250, 80, 150, 44, 'Registers', '#b91c1c');
    s.bar('lvC', 250, 135, 230, 44, 'Cache (L1, L2, L3)', '#c2410c');
    s.bar('lvM', 250, 190, 310, 44, 'Main memory (RAM)', '#0369a1');
    s.bar('lvD', 250, 245, 390, 44, 'Secondary storage (SSD, HDD)', '#334155');
    s.tag('dR', 630, 80, 'Inside the CPU · fastest · tiny');
    s.tag('dC', 630, 135, 'Near the CPU · copies of often-used data');
    s.tag('dM', 630, 190, 'Running programs live here');
    s.tag('dD', 630, 245, 'Keeps data with power off · slowest');
    s.tag('vol', 630, 135, 'VOLATILE: lost when power goes off', 'bad');
    s.tag('nonvol', 630, 245, 'NON-VOLATILE: stays with power off', 'good');
    s.packet('file', '📄 file', '#fbbf24');
    s.tag('down', 400, 310, 'Going DOWN: bigger · slower · cheaper per bit', 'note');
    s.tag('up', 400, 345, 'Going UP: faster · smaller · costlier per bit', 'good');
    s.tag('direct', 400, 390, 'The CPU can directly use only registers and RAM: disk data is copied into RAM first', 'plain');
    s.tag('exam', 400, 390, 'Exam order, fastest to slowest: registers → cache → RAM → hard disk', 'good');
    s.tag('why', 400, 390, 'Fast memory costs a lot, so keep only the MOST-USED data in the small, fast levels', 'note');
  },
  steps: [
    { text: 'Memory is not one single thing. It is a <b>hierarchy</b> of levels. Each level trades speed against size and cost.',
      async run(s, a) {
        s.show('title');
        for (const id of ['lvR', 'lvC', 'lvM', 'lvD']) { s.show(id); await s.wait(300, a); }
      } },
    { text: 'At the top are the <b>registers</b>, inside the CPU itself. They are the fastest, and there are only a few of them. You met them in Lesson 6.',
      run(s) { s.show('dR'); s.hl('lvR'); } },
    { text: 'Next is the <b>cache</b>, in levels called L1, L2 and L3. It is a small, very fast memory near the CPU that keeps <b>copies</b> of often-used data.',
      run(s) { s.hl('lvR', false); s.hl('lvC'); s.show('dC'); } },
    { text: 'Then <b>main memory</b>, the RAM. Running programs live here. Important: the CPU can directly use only its registers and RAM. Data on the disk must first be copied into RAM.',
      async run(s, a) {
        s.hl('lvC', false); s.hl('lvM'); s.show('dM'); s.show('direct');
        await l25Go(s, a, 'file', [410, 245]);
        await s.move('file', [s.p('file'), [370, 190]], 800, a);
      } },
    { text: 'At the bottom is <b>secondary storage</b>: the SSD or hard disk. It is the biggest and the slowest, but it keeps your files even when the power is off.',
      run(s) { s.hide('file'); s.hl('lvM', false); s.hl('lvD'); s.show('dD'); } },
    { text: 'So the rule is: going <b>down</b>, memory gets bigger, slower and cheaper per bit. Going <b>up</b>, it gets faster, smaller and costlier per bit.',
      run(s) { s.hl('lvD', false); s.show('down'); s.show('up'); } },
    { text: 'Registers, cache and RAM are <b>volatile</b>: they lose their data when the power goes off. The SSD and hard disk are <b>non-volatile</b>. A common exam question asks for the order from fastest to slowest: registers, cache, RAM, then the hard disk.',
      run(s) {
        l25Hide(s, ['dR', 'dC', 'dM', 'dD', 'direct']); s.show('vol'); s.show('nonvol'); s.show('exam');
        ['lvR', 'lvC', 'lvM'].forEach(i => s.hl(i));
      } },
    { text: 'Why build a hierarchy at all? Fast memory costs a lot per bit, so we can only afford a little. We keep the <b>most-used</b> data in the small, fast levels. This works because of <b>locality</b>, which comes next.',
      run(s) { ['lvR', 'lvC', 'lvM'].forEach(i => s.hl(i, false)); s.hide('exam'); s.show('why'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'locality-loop',
  title: 'Locality of reference: why a small cache works',
  build(s) {
    s.tag('title', 400, 22, 'Locality of reference: why a small cache works', 'title');
    s.tag('code', 400, 62, 'for (i = 0; i < 8; i++)    sum = sum + a[i];', 'note');
    s.tag('arrLbl', 400, 100, 'The array a[ ] in RAM: neighbours sit next to each other', 'plain');
    for (let k = 0; k < 8; k++) s.bar('a' + k, 120 + k * 80, 140, 70, 44, 'a[' + k + ']', '#334155');
    s.area('cache', 400, 270, 640, 100, 'CACHE (small, fast)', '');
    s.packet('pSum', 'sum', '#fbbf24');
    s.packet('pI', 'i', '#fbbf24');
    s.packet('blk1', 'a[0] to a[3]', '#38bdf8');
    s.packet('blk2', 'a[4] to a[7]', '#a78bfa');
    s.tag('tmp', 400, 355, 'TEMPORAL locality: the SAME place is used again soon (sum, i, the loop code)', 'good');
    s.tag('spa', 400, 355, 'SPATIAL locality: NEARBY places are used soon (a[0], then a[1], a[2] ...)', 'good');
    s.tag('line', 400, 392, 'The cache brings a whole block of neighbours at once (a cache line)', 'plain');
    s.tag('hit', 400, 355, 'a[1], a[2], a[3]: already in the cache → HIT (fast)', 'good');
    s.tag('miss', 400, 392, 'a[4]: not in the cache → MISS → fetch the next block from RAM (slower)', 'bad');
    s.tag('use', 400, 355, 'The same idea powers the TLB (Lesson 27) and virtual memory (Lesson 29)', 'note');
    s.tag('gate', 400, 392, 'GATE 1995: the principle of locality justifies the use of CACHE MEMORY', 'good');
  },
  steps: [
    { text: 'Programs do not use memory randomly. Look at this loop: it adds up the 8 elements of an array. We will call them a zero, a one, and so on, up to a seven.',
      run(s) { l25Show(s, ['title', 'code', 'arrLbl', 'cache']); for (let k = 0; k < 8; k++) s.show('a' + k); } },
    { text: 'The variables sum and i, and the loop\'s own instructions, are used again and again, every time round the loop. Using the same place again soon is called <b>temporal locality</b>. So keep them in the cache.',
      async run(s, a) {
        s.show('tmp');
        await l25Go(s, a, 'pSum', [160, 285]); await s.wait(200, a); await l25Go(s, a, 'pI', [240, 285]);
      } },
    { text: 'Now the array. After a zero, the program uses a one, then a two: the <b>neighbours</b>. Using nearby places soon is called <b>spatial locality</b>.',
      async run(s, a) {
        s.hide('tmp'); s.show('spa');
        for (const k of [0, 1, 2]) { s.hl('a' + k); await s.wait(450, a); }
      } },
    { text: 'So when the program asks for a zero, the cache does not bring just one element. It brings a whole <b>block</b> of neighbours, here a zero to a three. This block is called a cache line.',
      async run(s, a) {
        s.show('line');
        for (const k of [0, 1, 2, 3]) s.hl('a' + k);
        s.at('blk1', [240, 192]); s.show('blk1');
        await s.move('blk1', [[240, 192], [420, 285]], 900, a);
      } },
    { text: 'Next, a one, a two and a three are already in the cache. Each is a <b>hit</b>, which is fast. Then a four is not there: a <b>miss</b>. The cache fetches the next block, a four to a seven, from RAM.',
      async run(s, a) {
        for (const k of [0, 1, 2, 3]) s.hl('a' + k, false);
        l25Hide(s, ['spa', 'line']); s.show('hit'); s.show('miss'); s.hl('a4');
        s.at('blk2', [560, 192]); s.show('blk2');
        await s.move('blk2', [[560, 192], [600, 285]], 900, a);
      } },
    { text: 'Locality is why a small cache gives a big speed-up. The same idea is used again by the TLB in Lesson 27 and by virtual memory in Lesson 29. A gate 1995 question: the principle of locality justifies the use of cache memory.',
      run(s) { s.hl('a4', false); l25Hide(s, ['hit', 'miss']); s.show('use'); s.show('gate'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cpu-mmu-ram',
  title: 'Logical vs physical address: what the CPU says vs where the data really is',
  build(s) {
    s.tag('title', 400, 22, 'Logical address vs physical address', 'title');
    s.node('cpu', 85, 140, '🧠', 'CPU', { w: 90, h: 64, iconSize: 28 });
    s.node('mmu', 330, 140, '🔁', 'MMU (hardware)', { w: 100, h: 64, iconSize: 28 });
    s.area('ram', 640, 175, 260, 270, 'RAM (physical memory)', '');
    s.bar('rOS', 640, 92, 220, 36, 'OS kernel', '#475569');
    s.bar('rP1', 640, 150, 220, 40, 'P1: 14000 to 16999', '#0369a1');
    s.bar('rP2', 640, 215, 220, 40, 'P2: 20000 to 24999', '#6d28d9');
    s.bar('rFree', 640, 272, 220, 36, 'free', '#1e293b');
    s.link('l1', [132, 140], [278, 140]);
    s.link('l2', [382, 140], [528, 150]);
    s.link('l3', [382, 140], [528, 215]);
    s.packet('la', 'logical 346', '#38bdf8');
    s.packet('pa', 'physical 14346', '#4ade80');
    s.packet('la2', 'logical 346', '#a78bfa');
    s.packet('pa2', 'physical 20346', '#4ade80');
    s.tag('run1', 205, 255, 'The CPU is running P1', 'plain');
    s.tag('run2', 205, 255, 'The CPU is running P2', 'plain');
    s.tag('n1', 400, 380, 'Logical address: generated by the CPU · also called a VIRTUAL address', 'note');
    s.tag('n2', 400, 345, 'P1 thinks it starts at 0. It does not know where it really sits in RAM', 'plain');
    s.tag('n3', 400, 345, 'The MMU adds P1\'s start (base 14000): 14000 + 346 = 14346', 'good');
    s.tag('n4', 400, 380, 'Physical address: the REAL place in RAM · seen only by the memory unit', 'good');
    s.tag('n5', 400, 345, 'P2 also says 346, but P2 starts at 20000 → 20346. Same logical, different physical', 'note');
    s.tag('n6', 400, 345, 'Logical address space of P1: 0 to 2999 (all addresses P1 can generate)', 'note');
    s.tag('n7', 400, 380, 'Physical address space of P1: 14000 to 16999 (where they really land)', 'good');
    s.tag('sum', 400, 410, 'User programs NEVER see physical addresses. The MMU maps them in hardware.', 'plain');
  },
  steps: [
    { text: 'The CPU is running process P1. The program says: read the variable at address 346. The number the CPU puts out, 346, is a <b>logical address</b>, also called a virtual address.',
      run(s) {
        l25Show(s, ['title', 'cpu', 'ram', 'rOS', 'rP1', 'rP2', 'rFree', 'run1', 'n1']);
        s.at('la', [205, 112]); s.show('la'); s.hl('cpu');
      } },
    { text: 'P1 was compiled as if it starts at address zero. It has no idea that it really sits at 14000 in RAM. So 346 cannot be sent to RAM as it is.',
      run(s) { s.hl('cpu', false); s.show('n2'); } },
    { text: 'This is where the <b>MMU</b> comes in: a piece of hardware on the processor. P1 starts at 14000, so the MMU adds 14000 to 346 and gets 14346.',
      async run(s, a) {
        s.hide('n2'); s.show('n3'); s.show('mmu'); s.show('l1'); s.hl('mmu');
        await s.move('la', [s.p('la'), [250, 112]], 500, a); s.hide('la');
        s.show('l2'); s.at('pa', [420, 112]); s.show('pa');
        await s.move('pa', [[420, 112], [455, 112]], 400, a);
      } },
    { text: '14346 is the <b>physical address</b>: the real place in RAM. Only the memory hardware sees it. The program itself never sees physical addresses.',
      run(s) { s.hl('mmu', false); s.hide('n1'); s.show('n4'); s.hl('rP1'); } },
    { text: 'Now the CPU switches to P2. P2 also uses logical address 346. But P2 starts at 20000, so the MMU sends it to 20346. <b>Same logical address, different physical address</b>. No clash.',
      async run(s, a) {
        l25Hide(s, ['pa', 'run1', 'l2', 'n3']); s.hl('rP1', false);
        s.show('run2'); s.show('n5'); s.at('la2', [205, 112]); s.show('la2');
        await s.wait(400, a);
        s.show('l3'); s.at('pa2', [430, 230]); s.show('pa2'); s.hl('rP2');
      } },
    { text: 'Two more terms. The <b>logical address space</b> is the set of all logical addresses a program can generate: for P1, zero to 2999. The <b>physical address space</b> is where they really land: 14000 to 16999.',
      run(s) {
        l25Hide(s, ['la2', 'pa2', 'run2', 'l3', 'n5', 'n4']); s.hl('rP2', false); s.hl('rP1');
        s.show('l2'); s.show('n6'); s.show('n7');
      } },
    { text: 'Remember: a logical address is made by the CPU and seen by the program. A physical address is the real place in RAM, seen by the memory unit. The MMU maps one to the other, in hardware, on every access.',
      run(s) { s.hl('rP1', false); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'base-limit',
  title: 'Inside the MMU: base (relocation) register and limit register',
  build(s) {
    s.tag('title', 400, 22, 'Inside the MMU: base (relocation) register + limit register', 'title');
    s.area('mmuA', 420, 175, 440, 190, 'MMU (hardware on the processor)', '');
    s.tag('limR', 310, 128, 'limit register = 3000', 'note');
    s.tag('baseR', 530, 128, 'base register = 14000', 'note');
    s.bar('cmp', 310, 195, 170, 50, 'Is L < limit ?', '#b45309');
    s.bar('add', 530, 195, 170, 50, 'base + L', '#15803d');
    s.node('cpu', 90, 195, '🧠', 'CPU', { w: 90, h: 64, iconSize: 28 });
    s.node('ram', 725, 195, '🗄️', 'RAM', { w: 90, h: 64, iconSize: 28 });
    s.link('k1', [137, 195], [223, 195]);
    s.link('k2', [397, 195], [443, 195]);
    s.link('k3', [617, 195], [678, 195]);
    s.link('k4', [310, 222], [310, 300]);
    s.tag('yes', 420, 177, 'yes', 'plain');
    s.tag('no', 334, 258, 'no', 'plain');
    s.tag('trap', 310, 318, 'TRAP: addressing error → the OS takes over', 'bad');
    s.packet('pk', 'L = 346', '#38bdf8');
    s.tag('n1', 400, 365, 'Step 1: CHECK   ·   Step 2: ADD      (check first, then add)', 'note');
    s.tag('n2', 400, 365, '346 < 3000 ✔  →  14000 + 346 = 14346  →  go to RAM', 'good');
    s.tag('n3', 400, 365, 'Is 4500 < 3000? ✖ NO  →  memory is NOT touched  →  trap to the OS', 'bad');
    s.tag('n4', 400, 365, 'Legal logical addresses: 0 to 2999  →  P1 reaches only 14000 to 16999', 'good');
    s.tag('n5', 400, 398, 'So P1 can never touch the OS or another process: PROTECTION', 'plain');
    s.tag('n6', 400, 365, 'Only the KERNEL loads these registers (privileged instructions, Lesson 3)', 'note');
    s.tag('n7', 400, 398, 'Context switch to P2: the dispatcher loads P2\'s base and limit (Lesson 9)', 'plain');
    s.tag('sum', 400, 382, 'Physical = base + L, only if L < limit. Otherwise TRAP.', 'big');
  },
  steps: [
    { text: 'The simplest MMU has two registers. The <b>base register</b>, also called the relocation register, holds where the process starts in RAM: 14000. The <b>limit register</b> holds the size of its range: 3000.',
      run(s) { l25Show(s, ['title', 'mmuA', 'limR', 'baseR', 'cpu', 'ram']); } },
    { text: 'Every address the CPU gives goes through two steps. Step one: <b>check</b>. Is the logical address less than the limit? Step two: <b>add</b> the base. Check first, then add.',
      run(s) { l25Show(s, ['cmp', 'add', 'k1', 'k2', 'k3', 'yes', 'n1']); } },
    { text: 'Example: the CPU gives logical address 346. Is 346 less than 3000? Yes. So the MMU adds the base: 14000 plus 346 is 14346, and that physical address goes to RAM.',
      async run(s, a) {
        s.hide('n1'); s.show('n2');
        s.setText('pk', 'L = 346'); s.at('pk', [90, 140]); s.show('pk');
        await s.move('pk', [[90, 140], [310, 157]], 800, a);
        s.hl('cmp'); await s.wait(500, a); s.hl('cmp', false);
        await s.move('pk', [[310, 157], [530, 157]], 600, a);
        s.setText('pk', 'P = 14346'); s.hl('add'); await s.wait(500, a);
        await s.move('pk', [[530, 157], [725, 140]], 700, a);
      } },
    { text: 'Now a bad address: logical 4500. Is 4500 less than 3000? No. The MMU does <b>not</b> touch memory at all. It raises a <b>trap</b>, the OS takes over, and it usually ends the process.',
      async run(s, a) {
        s.hl('add', false); s.hide('n2'); s.show('n3');
        s.hide('pk'); s.setText('pk', 'L = 4500'); s.at('pk', [90, 140]); s.show('pk');
        await s.move('pk', [[90, 140], [310, 157]], 800, a);
        s.hl('cmp'); await s.wait(400, a);
        s.hide('pk'); s.show('k4'); s.show('no'); s.show('trap'); s.hl('trap');
      } },
    { text: 'So the only legal logical addresses are zero to 2999, and P1 can only reach physical addresses 14000 to 16999. It can never touch the operating system or another process. That is <b>protection</b>.',
      run(s) { s.hl('cmp', false); s.hl('trap', false); s.hide('n3'); s.show('n4'); s.show('n5'); } },
    { text: 'Who sets these two registers? Only the OS <b>kernel</b>, using privileged instructions from Lesson 3. And at every context switch, the dispatcher from Lesson 9 loads the next process\'s values: for P2, base 20000 and limit 5000.',
      run(s) {
        l25Hide(s, ['n4', 'n5', 'trap', 'k4', 'no']); s.show('n6'); s.show('n7');
        s.setText('limR', 'limit register = 5000'); s.setText('baseR', 'base register = 20000');
        s.hl('limR'); s.hl('baseR');
      } },
    { text: 'Remember the rule: the physical address equals the base plus the logical address, but only if the logical address is less than the limit. Otherwise, trap.',
      run(s) { s.hl('limR', false); s.hl('baseR', false); s.hide('n6'); s.hide('n7'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'translate-table',
  title: 'Worked numerical: translate or trap?',
  build(s) {
    s.tag('title', 400, 22, 'Worked numerical: translate or trap?', 'title');
    s.tag('given', 400, 58, 'Given: base = 14000, limit = 3000   ·   Rule: if L < limit, physical = base + L, else TRAP', 'note');
    s.tag('h1', 130, 100, 'Logical L', 'plain');
    s.tag('h2', 320, 100, 'Step 1: L < 3000 ?', 'plain');
    s.tag('h3', 510, 100, 'Step 2: 14000 + L', 'plain');
    s.tag('h4', 690, 100, 'Result', 'plain');
    const rows = [
      ['0', 'yes', '14000 + 0', '14000'],
      ['346', 'yes', '14000 + 346', '14346'],
      ['2999', 'yes', '14000 + 2999', '16999 (last legal)'],
      ['3000', 'NO', 'not done', 'TRAP'],
      ['4500', 'NO', 'not done', 'TRAP'],
    ];
    rows.forEach((r, k) => {
      const y = 135 + k * 37, ok = r[1] === 'yes';
      s.tag('c1' + k, 130, y, r[0]);
      s.tag('c2' + k, 320, y, r[1], ok ? 'good' : 'bad');
      s.tag('c3' + k, 510, y, r[2], ok ? '' : 'plain');
      s.tag('c4' + k, 690, y, r[3], ok ? 'good' : 'bad');
    });
    s.tag('eq', 400, 325, '3000 is NOT less than 3000  →  L = limit already traps', 'bad');
    s.tag('rng', 400, 362, 'P1\'s physical range: 14000 to 16999   (base to base + limit − 1)', 'good');
    s.tag('e2a', 400, 110, 'Textbook numbers: base = 300040, limit = 120900', 'note');
    s.tag('e2b', 400, 152, 'First legal address = base = 300040');
    s.tag('e2c', 400, 194, 'Last legal address = 300040 + 120900 − 1 = 420939');
    s.tag('e2d', 400, 236, '350000 → legal ✔    ·    420940 → TRAP ✖    ·    300039 → TRAP ✖');
    s.tag('e2e', 400, 296, 'Physical-check rule: legal if base ≤ address < base + limit (same answer as checking L < limit)', 'plain');
    s.tag('e3a', 400, 100, 'Reverse: base = 14000, physical = 14346. Logical = ?', 'note');
    s.tag('e3b', 400, 140, 'logical = physical − base = 14346 − 14000 = 346', 'good');
    s.tag('e3c', 400, 190, 'Find the base: logical 2500 lands at physical 47500', 'note');
    s.tag('e3d', 400, 230, 'base = physical − logical = 47500 − 2500 = 45000', 'good');
    s.tag('sum', 400, 312, 'Translate: physical = base + L   ·   Reverse: L = physical − base', 'big');
    s.tag('sum2', 400, 360, 'Legal: L from 0 to limit − 1  ·  physical from base to base + limit − 1', 'plain');
  },
  steps: [
    { text: 'A worked numerical. Process P1 has base 14000 and limit 3000. For each logical address, first check if it is less than 3000, then add 14000.',
      run(s) { l25Show(s, ['title', 'given', 'h1', 'h2', 'h3', 'h4']); } },
    { text: 'Logical zero: zero is less than 3000, so the physical address is 14000, the first address of P1. Logical 346: yes, it is less than 3000, so 14000 plus 346 is 14346.',
      async run(s, a) {
        for (const k of [0, 1]) { for (const c of ['c1', 'c2', 'c3', 'c4']) { s.show(c + k); await s.wait(150, a); } }
      } },
    { text: 'Logical 2999: still less than 3000, so 14000 plus 2999 is 16999. This is the <b>last legal address</b> of P1.',
      async run(s, a) { for (const c of ['c1', 'c2', 'c3', 'c4']) { s.show(c + 2); await s.wait(150, a); } s.hl('c42'); } },
    { text: 'Logical 3000: is 3000 less than 3000? <b>No</b>. It is equal, so it is outside: trap. Logical 4500: no, trap. Remember, an address equal to the limit already traps.',
      async run(s, a) {
        s.hl('c42', false);
        for (const k of [3, 4]) { for (const c of ['c1', 'c2', 'c3', 'c4']) { s.show(c + k); await s.wait(150, a); } }
        s.show('eq');
      } },
    { text: 'So P1 can reach physical addresses 14000 to 16999: from the base, up to the base plus the limit minus one.',
      run(s) { s.show('rng'); } },
    { text: 'A textbook version checks the physical address instead. Base 300040, limit 120900. The legal addresses go from 300040 up to 300040 plus 120900 minus one, which is 420939. So 350000 is legal, but 420940 traps, and so does 300039.',
      async run(s, a) {
        const table = ['given', 'h1', 'h2', 'h3', 'h4', 'eq', 'rng'];
        for (let k = 0; k < 5; k++) ['c1', 'c2', 'c3', 'c4'].forEach(c => table.push(c + k));
        l25Hide(s, table);
        for (const id of ['e2a', 'e2b', 'e2c', 'e2d', 'e2e']) { s.show(id); await s.wait(300, a); }
      } },
    { text: 'Questions can also go backwards. Base 14000 and physical 14346: the logical address is 14346 minus 14000, which is 346. And if logical 2500 lands at 47500, the base is 47500 minus 2500, which is 45000.',
      async run(s, a) {
        l25Hide(s, ['e2a', 'e2b', 'e2c', 'e2d', 'e2e']);
        for (const id of ['e3a', 'e3b', 'e3c', 'e3d']) { s.show(id); await s.wait(300, a); }
        s.show('sum'); s.show('sum2');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'binding-times',
  title: 'Address binding: compile time, load time, execution time (plus dynamic loading, linking, swapping)',
  build(s) {
    s.tag('title', 400, 22, 'When does an address become final? Address binding', 'title');
    const st = [['sSrc', 85, 'Source code', '#334155'], ['sCmp', 245, 'Compile', '#b45309'], ['sLnk', 405, 'Link', '#334155'], ['sLd', 565, 'Load', '#0369a1'], ['sRun', 725, 'Run', '#15803d']];
    st.forEach(([id, x, lb, c]) => s.bar(id, x, 80, 130, 44, lb, c));
    [[152, 178], [312, 338], [472, 498], [632, 658]].forEach(([x1, x2], i) => s.link('q' + i, [x1, 80], [x2, 80]));
    s.tag('t1', 245, 124, 'compile time', 'plain');
    s.tag('t2', 565, 124, 'load time', 'plain');
    s.tag('t3', 725, 124, 'execution time', 'plain');
    s.tag('c1', 400, 170, 'COMPILE TIME: the compiler already knows where the program will sit', 'note');
    s.tag('c2', 400, 208, 'It writes final addresses: ABSOLUTE code. Start changes → RECOMPILE');
    s.tag('l1', 400, 170, 'LOAD TIME: the compiler makes RELOCATABLE code (counted from the start)', 'note');
    s.tag('l2', 400, 208, 'The loader adds the start address. Start changes → just RELOAD');
    s.tag('x1', 400, 170, 'EXECUTION TIME: the program keeps logical addresses all the time', 'note');
    s.tag('x2', 400, 208, 'The MMU adds the base on EVERY access → the process can even MOVE');
    s.tag('x3', 400, 246, 'Needs hardware (the MMU) · used by most modern operating systems', 'good');
    s.tag('same', 400, 170, 'Compile time or load time  →  logical address = physical address', 'note');
    s.tag('diff', 400, 208, 'Execution time  →  logical ≠ physical (that is why we need the MMU)', 'good');
    s.tag('dl1', 400, 170, 'DYNAMIC LOADING: a routine comes into RAM only when it is first called', 'note');
    s.tag('dl2', 400, 208, 'Unused routines are never loaded → less memory (e.g. a photo filter)');
    s.tag('dk1', 400, 170, 'DYNAMIC LINKING: library code is NOT copied into each program', 'note');
    s.tag('dk2', 400, 208, 'A small stub finds the SHARED library at run time: Windows .dll, Linux .so');
    s.tag('dk3', 400, 246, 'One copy in RAM shared by many programs · update it without relinking', 'good');
    s.tag('sw1', 400, 170, 'SWAPPING (Lesson 9): a whole process goes to disk and comes back later', 'note');
    s.tag('sw2', 400, 208, 'With execution-time binding it can return to a NEW place: only the base changes', 'good');
    s.bar('swA', 215, 290, 230, 40, 'before: base 14000', '#0369a1');
    s.bar('swB', 585, 290, 230, 40, 'after swap-in: base 30000', '#15803d');
    s.link('swL', [332, 290], [468, 290]);
    s.tag('swC', 400, 345, 'Logical 346 → 14346 before, 30346 after. The program never notices.', 'plain');
    s.tag('cx', 400, 300, 'Example: the code itself says "load from 14346". Program moved to 20000? Recompile.', 'plain');
    s.tag('lx', 400, 300, 'Example: the code says "start + 346". Loaded at 14000 → the loader writes 14346.', 'plain');
    s.tag('xx', 400, 300, 'Example: the code keeps 346. Every time it runs: MMU → 14000 + 346 = 14346.', 'plain');
    s.tag('dlx', 400, 300, 'Example: a photo editor starts without its filters; a filter is loaded only when you click it.', 'plain');
    [['gA', 160, 'Chrome', '#0369a1'], ['gB', 400, 'VS Code', '#6d28d9'], ['gC', 640, 'Spotify', '#15803d']].forEach(([id, x, lb, c]) => s.bar(id, x, 318, 130, 36, lb, c));
    s.bar('libB', 400, 390, 280, 36, 'ONE shared library in RAM', '#b45309');
    s.link('lkA', [175, 338], [300, 370]); s.link('lkB', [400, 338], [400, 370]); s.link('lkC', [625, 338], [500, 370]);
  },
  steps: [
    { text: 'Your code uses names, like count. Somewhere, each name must become a real RAM address. Fixing that is called <b>address binding</b>. A program goes from source code, to compile, to link, to load, to run, and binding can happen at three of these times.',
      async run(s, a) {
        s.show('title');
        for (const id of ['sSrc', 'q0', 'sCmp', 'q1', 'sLnk', 'q2', 'sLd', 'q3', 'sRun']) { s.show(id); await s.wait(180, a); }
        l25Show(s, ['t1', 't2', 't3']);
      } },
    { text: 'One: <b>compile time</b>. If the compiler already knows where the program will sit in RAM, it writes the final addresses straight into the code. This is called absolute code. If the start address ever changes, you must recompile.',
      run(s) { s.hl('sCmp'); s.show('c1'); s.show('c2'); s.show('cx'); } },
    { text: 'Two: <b>load time</b>. Usually the compiler does not know, so it makes relocatable code, with addresses counted from the start of the program. When the loader puts the program in RAM, it adds the start address. If the start changes, just reload. No recompiling.',
      run(s) { s.hl('sCmp', false); l25Hide(s, ['c1', 'c2', 'cx']); s.hl('sLd'); s.show('l1'); s.show('l2'); s.show('lx'); } },
    { text: 'Three: <b>execution time</b>. The program keeps using logical addresses, and the MMU adds the base on every single access. So the process can even be moved while it runs. This needs hardware, the MMU, and it is what most modern operating systems use.',
      run(s) { s.hl('sLd', false); l25Hide(s, ['l1', 'l2', 'lx']); s.hl('sRun'); l25Show(s, ['x1', 'x2', 'x3', 'xx']); } },
    { text: 'The key exam point: with compile-time or load-time binding, logical and physical addresses are the same. With execution-time binding, they are different. That difference is exactly why the MMU exists.',
      run(s) { s.hl('sRun', false); l25Hide(s, ['x1', 'x2', 'x3', 'xx']); s.show('same'); s.show('diff'); } },
    { text: 'Two more terms. <b>Dynamic loading</b>: a routine is brought into RAM only when it is first called. Unused routines, like a photo filter you never pick, are never loaded, so less memory is used.',
      run(s) { l25Hide(s, ['same', 'diff']); s.show('dl1'); s.show('dl2'); s.show('dlx'); } },
    { text: '<b>Dynamic linking</b>: library code is not copied into every program. A small stub finds the shared library when the program runs: a dynamic link library on Windows, or a shared object file on Linux. One copy in RAM is shared by many programs, and it can be updated without relinking them.',
      async run(s, a) {
        l25Hide(s, ['dl1', 'dl2', 'dlx']); l25Show(s, ['dk1', 'dk2', 'dk3', 'gA', 'gB', 'gC']);
        await s.wait(400, a); l25Show(s, ['lkA', 'lkB', 'lkC']); await s.wait(500, a); s.show('libB');
      } },
    { text: 'And <b>swapping</b>, from Lesson 9: the medium-term scheduler moves a whole process out to the disk and back. With execution-time binding it can come back to a new place. Only the base register changes: logical 346 was 14346 before, and is 30346 after.',
      async run(s, a) {
        l25Hide(s, ['dk1', 'dk2', 'dk3', 'gA', 'gB', 'gC', 'libB', 'lkA', 'lkB', 'lkC']); s.show('sw1'); s.show('sw2');
        s.show('swA'); await s.wait(400, a); s.show('swL'); await s.wait(500, a); s.show('swB'); s.show('swC');
      } },
  ]
},
];
