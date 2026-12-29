/* Lesson 26: Contiguous Allocation & Fragmentation: animated scenes
 * Every number shown here (placements, leftovers, holes, fragmentation totals, addresses after
 * compaction) was checked with a small first / best / worst / next-fit simulator that supports both
 * modes (fixed partitions, and variable holes whose leftover stays a hole) and by hand.
 */
const L26 = { os: '#475569', hole: '#334155', waste: '#b91c1c', P1: '#0369a1', P2: '#6d28d9', P3: '#15803d', P4: '#b45309', P5: '#be185d', bus: '#ca8a04' };
function l26Show(s, ids) { ids.forEach(i => s.show(i)); }
function l26Hide(s, ids) { ids.forEach(i => s.hide(i)); }
/* A block of memory from x1 to x2 (pixels), centred on row y */
function l26Blk(s, id, x1, x2, y, h, label, color) { s.bar(id, (x1 + x2) / 2, y, x2 - x1, h, label, color); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'contiguous',
  title: 'Contiguous allocation: one continuous block per process',
  build(s) {
    // 0 .. 1000 K mapped to x = 60 .. 740 (0.68 px per K)
    const X = k => 60 + k * 0.68;
    s.tag('title', 400, 24, 'Contiguous allocation: each process gets ONE continuous block', 'title');
    l26Blk(s, 'os', X(0), X(200), 150, 64, 'OS', L26.os);
    l26Blk(s, 'freeAll', X(200), X(1000), 150, 64, 'free memory (800 K)', L26.hole);
    l26Blk(s, 'p1', X(200), X(500), 150, 64, 'P1 (300 K)', L26.P1);
    l26Blk(s, 'free1', X(500), X(1000), 150, 64, 'free (500 K)', L26.hole);
    l26Blk(s, 'p2', X(500), X(650), 150, 64, 'P2 (150 K)', L26.P2);
    l26Blk(s, 'free2', X(650), X(1000), 150, 64, 'free (350 K)', L26.hole);
    [[0, '0'], [200, '200 K'], [500, '500 K'], [650, '650 K'], [1000, '1000 K']].forEach(([k, t]) => s.tag('a' + k, X(k), 205, t, 'plain'));
    s.tag('base', X(350), 95, 'P1: base register = 200 K, limit register = 300 K', 'note');
    s.tag('recall', 400, 262, 'Lesson 25: physical address = base + logical address (logical must be less than limit)', 'plain');
    s.tag('fast', 400, 262, 'One base + one limit per process → simple and fast address translation', 'good');
    s.tag('catch', 400, 262, 'The catch: ONE free gap must be big enough for the WHOLE process', 'bad');
    s.tag('w1', 400, 312, 'Fixed partitioning: cut memory into partitions once, at boot', 'note');
    s.tag('w2', 400, 352, 'Variable partitioning: cut a block of exactly the needed size, when a process arrives', 'note');
    s.tag('sum', 400, 396, 'Free memory that cannot be used = FRAGMENTATION', 'big');
  },
  steps: [
    { text: 'Recall Lesson 25. The MMU uses a <b>base register</b> and a <b>limit register</b>: the physical address is the base plus the logical address. One base and one limit means that a process sits in <b>one continuous piece</b> of memory.',
      run(s) { l26Show(s, ['title', 'os', 'freeAll', 'recall', 'a0', 'a200', 'a1000']); } },
    { text: 'This is called <b>contiguous allocation</b>. Contiguous means continuous, with no gaps. P1 needs 300 K, so the OS gives it one block, from 200 K to 500 K. Its base register is 200 K and its limit is 300 K.',
      run(s) { s.hide('freeAll'); l26Show(s, ['p1', 'free1', 'base', 'a500']); s.hl('p1'); } },
    { text: 'P2 gets the next continuous block, right after P1. Each process is just one block, with one base and one limit, so address translation is simple and fast.',
      run(s) { s.hl('p1', false); l26Hide(s, ['free1', 'recall']); l26Show(s, ['p2', 'free2', 'a650', 'fast']); } },
    { text: 'The catch: a process can start only when <b>one single free gap</b> is big enough for the <b>whole</b> process. Free memory that is split into separate gaps does not help.',
      run(s) { s.hide('fast'); s.show('catch'); } },
    { text: 'So how does the OS cut memory into blocks? There are two ways. <b>Fixed partitioning</b> cuts memory into partitions once, when the system starts. <b>Variable partitioning</b> cuts a block of exactly the right size, when each process arrives.',
      run(s) { s.show('w1'); s.show('w2'); } },
    { text: 'Either way, some memory ends up free but unusable. This waste is called <b>fragmentation</b>. Let us see each method, and the kind of waste it causes.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fixed',
  title: 'Fixed partitioning and internal fragmentation',
  build(s) {
    // partitions 4, 8, 8, 16 MB; 15 px per MB starting at x = 150
    const X = m => 150 + m * 15;
    s.tag('title', 400, 24, 'Fixed partitioning: partitions made once, at boot', 'title');
    l26Blk(s, 'os', 60, 150, 150, 64, 'OS', L26.os);
    const parts = [[0, 4], [4, 12], [12, 20], [20, 36]];
    parts.forEach(([a, b], i) => { l26Blk(s, 'e' + i, X(a), X(b), 150, 64, 'free', L26.hole); s.tag('sz' + i, (X(a) + X(b)) / 2, 100, (b - a) + ' MB', 'plain'); });
    // processes 1, 7, 7, 14 MB inside them; the rest of each partition is wasted
    const procs = [[0, 1, 'P1', L26.P1, ''], [4, 11, 'P2', L26.P2, 'P2'], [12, 19, 'P3', L26.P3, 'P3'], [20, 34, 'P4', L26.P4, 'P4']];
    procs.forEach(([a, b, n, c, lab], i) => {
      l26Blk(s, 'p' + i, X(a), X(b), 150, 64, lab, c);
      const end = parts[i][1];
      l26Blk(s, 'w' + i, X(b), X(end), 150, 64, String(end - b), L26.waste);
      s.tag('pl' + i, (X(parts[i][0]) + X(end)) / 2, 205, n + ' = ' + (b - a) + ' MB', 'plain');
    });
    s.packet('p5', 'P5: 7 MB', L26.P5);
    s.tag('n1', 400, 270, 'P1 gets the whole 4 MB partition but uses only 1 MB: 3 MB unused', 'note');
    s.tag('int', 400, 270, 'Internal fragmentation = 3 + 1 + 1 + 2 = 7 MB', 'big');
    s.tag('n5', 400, 320, 'P5 (7 MB) waits, although 7 MB is free in total (4 pieces, each locked in a partition)', 'bad');
    s.tag('lim1', 400, 320, 'A 20 MB process can NEVER run: the biggest partition is 16 MB', 'bad');
    s.tag('lim2', 400, 358, 'At most 4 processes at a time: degree of multiprogramming = number of partitions', 'bad');
    s.tag('pro', 400, 330, 'Pros: very simple, little OS overhead', 'good');
    s.tag('con', 400, 368, 'Cons: internal fragmentation, process size limit, process count limit', 'bad');
  },
  steps: [
    { text: 'In <b>fixed partitioning</b>, memory is cut into a fixed number of partitions once, when the system starts. The sizes can be equal or different. Here they are 4, 8, 8 and 16 megabytes.',
      run(s) { l26Show(s, ['title', 'os', 'e0', 'e1', 'e2', 'e3', 'sz0', 'sz1', 'sz2', 'sz3']); } },
    { text: 'The rule: one partition holds only <b>one</b> process. P1 needs just 1 megabyte, but it gets the whole 4 megabyte partition. The other 3 megabytes inside it stay unused, and nobody else can use them.',
      run(s) { s.hide('e0'); l26Show(s, ['p0', 'w0', 'pl0', 'n1']); s.hl('w0'); } },
    { text: 'P2 and P3 need 7 megabytes each, so each one wastes 1 megabyte of its 8 megabyte partition. P4 needs 14 megabytes and wastes 2 of its 16.',
      run(s) { s.hl('w0', false); l26Hide(s, ['e1', 'e2', 'e3']); l26Show(s, ['p1', 'w1', 'pl1', 'p2', 'w2', 'pl2', 'p3', 'w3', 'pl3']); } },
    { text: 'This wasted space <b>inside</b> a partition is called <b>internal fragmentation</b>. Here it is 3 plus 1 plus 1 plus 2, which is <b>7 megabytes</b>.',
      run(s) { s.hide('n1'); s.show('int'); ['w0', 'w1', 'w2', 'w3'].forEach(w => s.hl(w)); } },
    { text: 'Now P5 arrives, needing 7 megabytes. In total, 7 megabytes are free. But they are in four small pieces, each locked inside a busy partition. So P5 must <b>wait</b>. Some sources, like GeeksforGeeks, also call this leftover external fragmentation.',
      run(s) { ['w0', 'w1', 'w2', 'w3'].forEach(w => s.hl(w, false)); s.at('p5', [745, 150]); s.show('p5'); s.show('n5'); } },
    { text: 'Two more limits. A process bigger than the biggest partition, say 20 megabytes, can <b>never</b> run. And at most 4 processes can be in memory, because there are only 4 partitions.',
      run(s) { s.hide('n5'); s.hide('p5'); s.show('lim1'); s.show('lim2'); } },
    { text: 'So fixed partitioning is very simple, with little operating system overhead. But it wastes memory inside partitions, and it limits both the size and the number of processes.',
      run(s) { s.hide('lim1'); s.hide('lim2'); s.show('pro'); s.show('con'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'variable',
  title: 'Variable partitioning, holes and external fragmentation',
  build(s) {
    // addresses 0 .. 700 K mapped to x = 70 .. 735 (0.95 px per K); OS = 0 .. 100 K
    const X = k => 70 + k * 0.95;
    s.tag('title', 400, 24, 'Variable partitioning: a block of exactly the right size', 'title');
    l26Blk(s, 'os', X(0), X(100), 150, 64, 'OS', L26.os);
    l26Blk(s, 'freeAll', X(100), X(700), 150, 64, 'free: 600 KB', L26.hole);
    l26Blk(s, 'p1', X(100), X(250), 150, 64, 'P1 150', L26.P1);
    l26Blk(s, 'p2', X(250), X(350), 150, 64, 'P2 100', L26.P2);
    l26Blk(s, 'h2', X(250), X(350), 150, 64, 'hole 100', L26.hole);
    l26Blk(s, 'p3', X(350), X(500), 150, 64, 'P3 150', L26.P3);
    l26Blk(s, 'p4', X(500), X(650), 150, 64, 'P4 150', L26.P4);
    l26Blk(s, 'h5', X(650), X(700), 150, 64, '50', L26.hole);
    [0, 100, 250, 350, 500, 650, 700].forEach(k => s.tag('a' + k, X(k), 205, String(k), 'plain'));
    s.tag('unit', 400, 232, 'addresses in KB', 'plain');
    s.packet('p5', 'P5 needs 120 KB', L26.P5);
    s.tag('exact', 400, 275, 'Each process gets exactly what it needs → no internal fragmentation', 'good');
    s.tag('holes', 400, 275, 'Free memory now: a hole of 100 KB + a hole of 50 KB = 150 KB', 'note');
    s.tag('fail', 400, 318, 'P5 (120 KB) cannot load: no single hole is 120 KB or more', 'bad');
    s.tag('ext', 400, 362, 'External fragmentation: free in total, but not contiguous', 'big');
    s.tag('pc', 400, 402, 'Pros: no internal fragmentation, no size/count limits · Cons: external fragmentation, holes to track', 'plain');
  },
  steps: [
    { text: 'In <b>variable partitioning</b> there are no partitions at the start. Apart from the OS, all 600 kilobytes of memory are one big free block.',
      run(s) { l26Show(s, ['title', 'os', 'freeAll', 'a0', 'a100', 'a700', 'unit']); } },
    { text: 'When a process arrives, the OS cuts a block of <b>exactly</b> its size. P1 gets 150 kilobytes, P2 100, P3 150 and P4 150. Only 50 kilobytes are left at the end. Nothing is wasted inside any block.',
      run(s) { s.hide('freeAll'); l26Show(s, ['p1', 'p2', 'p3', 'p4', 'h5', 'a250', 'a350', 'a500', 'a650', 'exact']); } },
    { text: 'Now P2 finishes and leaves. Its 100 kilobytes become a <b>hole</b>. A hole is simply a block of free memory. So free memory is now a hole of 100 and a hole of 50 kilobytes.',
      run(s) { s.hide('p2'); s.show('h2'); s.hide('exact'); s.show('holes'); s.hl('h2'); s.hl('h5'); } },
    { text: 'P5 arrives and needs 120 kilobytes. 150 kilobytes are free in total, but the biggest single hole is only 100. So P5 <b>cannot</b> be loaded.',
      run(s) { s.at('p5', [400, 90]); s.show('p5'); s.show('fail'); } },
    { text: 'This is <b>external fragmentation</b>. There is enough free memory in total, but it is not contiguous. The waste is <b>outside</b> the processes, in the holes between them.',
      run(s) { s.show('ext'); } },
    { text: 'So variable partitioning has no internal fragmentation, and no fixed limit on process size or count. But it suffers from external fragmentation, and the OS must keep track of every hole. When several holes are big enough, which one should a process get? That is next.',
      run(s) { s.hl('h2', false); s.hl('h5', false); s.show('pc'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fits',
  title: 'First fit, best fit, worst fit (and next fit)',
  build(s) {
    s.tag('title', 400, 24, 'Which hole? Holes of 10, 30, 20 KB (address order), a request for 15 KB', 'title');
    // used 70 px; holes 6 px per KB
    l26Blk(s, 'u1', 80, 150, 130, 60, 'used', L26.os);
    l26Blk(s, 'h10', 150, 210, 130, 60, '10', L26.hole);
    l26Blk(s, 'u2', 210, 280, 130, 60, 'used', L26.os);
    l26Blk(s, 'h30', 280, 460, 130, 60, '30', L26.hole);
    l26Blk(s, 'u3', 460, 530, 130, 60, 'used', L26.os);
    l26Blk(s, 'h20', 530, 650, 130, 60, '20', L26.hole);
    l26Blk(s, 'u4', 650, 720, 130, 60, 'used', L26.os);
    l26Blk(s, 'fa', 280, 370, 130, 60, '15', L26.P1);
    l26Blk(s, 'la', 370, 460, 130, 60, 'left 15', L26.hole);
    l26Blk(s, 'fb', 530, 620, 130, 60, '15', L26.P1);
    l26Blk(s, 'lb', 620, 650, 130, 60, '5', L26.waste);
    s.packet('req', '15 KB', L26.P5);
    s.tag('r1', 400, 225, 'First fit: the FIRST hole that is big enough (stop searching there)', 'note');
    s.tag('r2', 400, 225, 'Best fit: the SMALLEST hole that is big enough (search the whole list)', 'note');
    s.tag('r3', 400, 225, 'Worst fit: the LARGEST hole (search the whole list)', 'note');
    s.tag('r4', 400, 225, 'Next fit: like first fit, but start from where the last search ended', 'note');
    s.tag('o1', 400, 270, 'First fit → 30 KB hole, leftover 15 KB', 'good');
    s.tag('o2', 400, 270, 'Best fit → 20 KB hole, leftover 5 KB (the smallest leftover)', 'good');
    s.tag('o3', 400, 270, 'Worst fit → 30 KB hole, leftover 15 KB (the largest leftover)', 'good');
    s.tag('v1', 400, 322, 'Textbook: first fit and best fit are better than worst fit (speed and storage use)', 'good');
    s.tag('v2', 400, 358, 'First fit is usually the fastest: it stops at the first hole that fits', 'plain');
    s.tag('bad', 400, 398, 'Best fit leaves tiny unusable holes · GATE 1991: "never fragmented" → FALSE', 'bad');
  },
  steps: [
    { text: 'When several holes are big enough, the OS needs a rule, called a <b>placement algorithm</b>. Here are three holes of 10, 30 and 20 kilobytes, in address order. A request for 15 kilobytes arrives.',
      run(s) { l26Show(s, ['title', 'u1', 'h10', 'u2', 'h30', 'u3', 'h20', 'u4']); s.at('req', [400, 75]); s.show('req'); } },
    { text: '<b>First fit</b>: scan from the start and take the first hole that is big enough. 10 is too small. 30 fits, so the request goes there, and 15 kilobytes are left over.',
      async run(s, a) {
        s.show('r1');
        await s.move('req', [s.p('req'), [180, 75]], 600, a); await s.wait(300, a);
        await s.move('req', [s.p('req'), [370, 75]], 600, a);
        s.hide('req'); s.hide('h30'); s.show('fa'); s.show('la'); s.show('o1');
      } },
    { text: '<b>Best fit</b>: look at every hole and take the <b>smallest</b> one that is big enough. 30 and 20 both fit, and 20 is smaller. The leftover is only 5 kilobytes.',
      run(s) { l26Hide(s, ['r1', 'o1', 'fa', 'la', 'h20']); s.show('h30'); l26Show(s, ['r2', 'o2', 'fb', 'lb']); } },
    { text: '<b>Worst fit</b>: take the <b>largest</b> hole. That is 30, leaving 15 kilobytes. The idea is that a big leftover is still useful for the next process.',
      run(s) { l26Hide(s, ['r2', 'o2', 'fb', 'lb', 'h30']); s.show('h20'); l26Show(s, ['r3', 'o3', 'fa', 'la']); } },
    { text: '<b>Next fit</b> is like first fit, but it starts searching from where the last search stopped, instead of from the beginning every time.',
      run(s) { l26Hide(s, ['r3', 'o3', 'fa', 'la']); s.show('h30'); s.show('r4'); } },
    { text: 'Which is better? The standard textbook line: <b>first fit and best fit are better than worst fit</b>, in both speed and storage use. First fit is usually the fastest, because it stops at the first match.',
      run(s) { s.show('v1'); s.show('v2'); } },
    { text: 'But best fit is not perfect. It leaves tiny holes, like this 5 kilobytes, that are too small for anyone. GATE once asked if best fit ensures memory is never fragmented. The answer is <b>false</b>.',
      run(s) { s.hide('r4'); s.hide('h20'); s.show('fb'); s.show('lb'); s.hl('lb'); s.show('o2'); s.show('bad'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'numerical',
  title: 'Solved numerical: first, best and worst fit',
  build(s) {
    // holes 100, 500, 200, 300, 600 KB; 0.38 px per KB from x = 128
    const k = 0.38, x0 = 128;
    const H = [100, 500, 200, 300, 600];
    const st = []; let c = x0; H.forEach(h => { st.push(c); c += h * k; });
    const RY = [112, 200, 288];
    s.tag('title', 400, 24, 'Variable holes: a leftover stays as a smaller hole', 'title');
    s.tag('prob', 400, 62, 'Holes (in order): 100, 500, 200, 300, 600 KB  ·  Processes (in order): 212, 417, 112, 426 KB', 'note');
    ['First fit', 'Best fit', 'Worst fit'].forEach((t, r) => {
      s.tag('lab' + r, 62, RY[r], t, 'plain');
      H.forEach((h, i) => l26Blk(s, `h${r}_${i}`, st[i], st[i] + h * k, RY[r], 36, String(h), L26.hole));
    });
    // piece(id, row, hole index, offset KB inside hole, size KB, label, colour)
    const piece = (id, r, i, off, size, lab, col) => l26Blk(s, id, st[i] + off * k, st[i] + (off + size) * k, RY[r], 36, lab, col);
    const C = { 212: L26.P1, 417: L26.P2, 112: L26.P3, 426: L26.P4 };
    // first fit: 212 → 500 (288), 417 → 600 (183), 112 → 288 (176), 426 waits
    piece('f212', 0, 1, 0, 212, '212', C[212]); piece('fL288', 0, 1, 212, 288, '288', L26.hole);
    piece('f112', 0, 1, 212, 112, '112', C[112]); piece('fL176', 0, 1, 324, 176, '176', L26.hole);
    piece('f417', 0, 4, 0, 417, '417', C[417]); piece('fL183', 0, 4, 417, 183, '183', L26.hole);
    // best fit: 212 → 300 (88), 417 → 500 (83), 112 → 200 (88), 426 → 600 (174)
    piece('b212', 1, 3, 0, 212, '212', C[212]); piece('bL88a', 1, 3, 212, 88, '88', L26.hole);
    piece('b417', 1, 1, 0, 417, '417', C[417]); piece('bL83', 1, 1, 417, 83, '83', L26.hole);
    piece('b112', 1, 2, 0, 112, '112', C[112]); piece('bL88b', 1, 2, 112, 88, '88', L26.hole);
    piece('b426', 1, 4, 0, 426, '426', C[426]); piece('bL174', 1, 4, 426, 174, '174', L26.hole);
    // worst fit: 212 → 600 (388), 417 → 500 (83), 112 → 388 (276), 426 waits
    piece('w212', 2, 4, 0, 212, '212', C[212]); piece('wL388', 2, 4, 212, 388, '388', L26.hole);
    piece('w112', 2, 4, 212, 112, '112', C[112]); piece('wL276', 2, 4, 324, 276, '276', L26.hole);
    piece('w417', 2, 1, 0, 417, '417', C[417]); piece('wL83', 2, 1, 417, 83, '83', L26.hole);
    s.tag('res0', 450, 152, '426 waits ✖ (holes left: 100, 176, 200, 300, 183)', 'bad');
    s.tag('res1', 450, 240, 'All 4 placed ✔ (leftovers 88, 83, 88, 174)', 'good');
    s.tag('res2', 450, 328, '426 waits ✖ (holes left: 100, 83, 200, 300, 276)', 'bad');
    s.tag('win', 400, 372, 'Here best fit placed all 4. Not a rule: in the ISRO 2018 / GATE 1995 sequence, first fit wins', 'note');
    s.tag('fx1', 400, 372, 'Fixed partitions (one process each, leftover wasted): read the question first!', 'note');
    s.tag('fx2', 400, 404, 'First fit: 500, 600, 200, 426 waits · Best: 300, 500, 200, 600 · Worst: 600, 500, 300, 426 waits', 'plain');
  },
  steps: [
    { text: 'A classic numerical. Free holes, in address order: 100, 500, 200, 300 and 600 kilobytes. Four processes arrive in order: 212, 417, 112 and 426 kilobytes. Here a leftover stays as a smaller hole. Let us try all three rules.',
      run(s) {
        l26Show(s, ['title', 'prob']);
        for (let r = 0; r < 3; r++) { s.show('lab' + r); for (let i = 0; i < 5; i++) s.show(`h${r}_${i}`); }
      } },
    { text: '<b>First fit.</b> 212: the 100 hole is too small, 500 fits, so 288 is left. 417: the first hole big enough is the 600 at the end, leaving 183.',
      async run(s, a) {
        s.hl('lab0');
        s.hide('h0_1'); s.show('f212'); s.show('fL288'); await s.wait(700, a);
        s.hide('h0_4'); s.show('f417'); s.show('fL183');
      } },
    { text: '112: scanning from the start, 100 is too small, and the leftover 288 fits, leaving 176. 426: no hole is that big. The largest is 300, so 426 must <b>wait</b>.',
      run(s) { s.hide('fL288'); s.show('f112'); s.show('fL176'); s.show('res0'); } },
    { text: '<b>Best fit</b> takes the smallest hole that fits. 212 goes into 300, leaving 88. 417 into 500, leaving 83. 112 into 200, leaving 88. And 426 into 600, leaving 174. All four are placed.',
      async run(s, a) {
        s.hl('lab0', false); s.hl('lab1');
        const steps = [['h1_3', 'b212', 'bL88a'], ['h1_1', 'b417', 'bL83'], ['h1_2', 'b112', 'bL88b'], ['h1_4', 'b426', 'bL174']];
        for (const [h, p, l] of steps) { s.hide(h); s.show(p); s.show(l); await s.wait(500, a); }
        s.show('res1');
      } },
    { text: '<b>Worst fit</b> takes the largest hole. 212 goes into 600, leaving 388. 417 goes into 500, leaving 83. 112 goes into the leftover 388, leaving 276. 426 must wait.',
      async run(s, a) {
        s.hl('lab1', false); s.hl('lab2');
        s.hide('h2_4'); s.show('w212'); s.show('wL388'); await s.wait(500, a);
        s.hide('h2_1'); s.show('w417'); s.show('wL83'); await s.wait(500, a);
        s.hide('wL388'); s.show('w112'); s.show('wL276');
        s.show('res2');
      } },
    { text: 'In this example best fit wins: it places all four. But that is not a rule. In another job sequence, asked in ISRO 2018 and GATE 1995, first fit does better.',
      run(s) { s.hl('lab2', false); s.show('win'); } },
    { text: 'Always read the question. If these were <b>fixed partitions</b>, with one process per partition, a leftover could not be reused. Then first fit puts 112 into the 200 partition, and worst fit puts it into 300. In both, 426 still waits.',
      run(s) { s.hide('win'); s.show('fx1'); s.show('fx2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'parking',
  title: 'Real-world example: parking a bus (internal vs external)',
  build(s) {
    s.tag('title', 400, 24, 'Memory = a parking area · processes = vehicles · a big process = a bus', 'title');
    s.area('laneA', 400, 115, 680, 90, 'FIXED SLOTS (every slot is bus-sized) = FIXED PARTITIONING', '');
    s.area('laneB', 400, 265, 680, 90, 'PARK ANYWHERE (no marked slots) = VARIABLE PARTITIONING', '');
    [[70, 270], [290, 490], [510, 710]].forEach(([a, b], i) => l26Blk(s, 'slot' + i, a, b, 128, 40, 'slot ' + (i + 1), L26.hole));
    l26Blk(s, 'carA', 70, 150, 128, 40, '🚗', L26.P1);
    l26Blk(s, 'wasteA', 150, 270, 128, 40, 'wasted inside', L26.waste);
    // lane B: 5 cars of 76 px with 4 gaps of 70 px, inside the lane border (60 .. 740)
    [70, 216, 362, 508, 654].forEach((x, i) => l26Blk(s, 'c' + i, x, x + 76, 278, 40, '🚗', [L26.P1, L26.P2, L26.P3, L26.P4, L26.P5][i]));
    [181, 327, 473, 619].forEach((x, i) => s.tag('g' + i, x, 278, '70', 'plain'));
    l26Blk(s, 'bus', 300, 500, 190, 36, '🚌 bus needs 200', L26.bus);
    l26Blk(s, 'busP', 450, 650, 278, 36, '🚌 bus parked ✔', L26.bus);
    s.tag('t1', 400, 342, 'Small car in a bus-sized slot: the space INSIDE the slot is wasted → INTERNAL fragmentation', 'note');
    s.tag('t2', 400, 342, 'Gaps: 4 × 70 = 280 free, but the bus needs 200 in ONE piece → EXTERNAL fragmentation', 'bad');
    s.tag('t3', 400, 378, 'Fix: cars move up together (compaction) → one long gap → the bus parks. Slow: every car moves', 'good');
    s.tag('t4', 400, 410, 'Another fix: a bus that splits into coaches could use any gaps (the idea of paging, Lesson 27)', 'plain');
    s.tag('s1', 400, 342, 'Internal = wasted INSIDE a block that was given out (fixed sizes)', 'note');
    s.tag('s2', 400, 380, 'External = free space BETWEEN blocks, too scattered to use (variable sizes)', 'bad');
  },
  steps: [
    { text: 'Think of memory as a parking area. Vehicles are processes, and a bus is a big process. There are two ways to park: fixed, marked slots, like fixed partitioning, or park anywhere, like variable partitioning.',
      run(s) { l26Show(s, ['title', 'laneA', 'laneB', 'slot0', 'slot1', 'slot2', 'c0', 'c1', 'c2', 'c3', 'c4']); } },
    { text: 'In the fixed lane, every slot is bus-sized. A small car takes a whole slot. The empty space inside that slot cannot be used by anyone else. That is <b>internal fragmentation</b>.',
      run(s) { s.hide('slot0'); l26Show(s, ['carA', 'wasteA', 't1']); s.hl('wasteA'); } },
    { text: 'In the park-anywhere lane, cars come and go and leave gaps. Together the gaps are longer than the bus, but each gap is too short. The bus cannot park. That is <b>external fragmentation</b>.',
      run(s) { s.hl('wasteA', false); s.hide('t1'); l26Show(s, ['g0', 'g1', 'g2', 'g3', 'bus', 't2']); } },
    { text: 'One fix: ask the parked cars to move up and close the gaps. Now there is one long space, and the bus parks. That is <b>compaction</b>. It works, but every car has to move, which takes time.',
      async run(s, a) {
        l26Hide(s, ['g0', 'g1', 'g2', 'g3']);
        const to = [184, 260, 336, 412];
        for (let i = 1; i <= 4; i++) await s.move('c' + i, [s.p('c' + i), [to[i - 1], 278]], 450, a);
        await s.move('bus', [s.p('bus'), [550, 278]], 800, a);
        s.hide('bus'); s.show('busP'); s.show('t3');
      } },
    { text: 'Another idea: if the bus could split into coaches, like a train, each coach could park in any gap. That is the idea behind <b>paging</b>, in Lesson 27.',
      run(s) { s.show('t4'); } },
    { text: 'Remember the difference. Internal fragmentation is waste <b>inside</b> a block that was given out. External fragmentation is free space <b>between</b> blocks, too scattered to use.',
      run(s) { l26Hide(s, ['t2', 't3', 't4']); s.show('s1'); s.show('s2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compaction',
  title: 'Compaction, the 50-percent rule, and why paging exists',
  build(s) {
    const X = k => 70 + k * 0.95;          // same scale as the variable-partitioning scene
    s.tag('title', 400, 24, 'Compaction: move processes together → one big hole', 'title');
    l26Blk(s, 'os', X(0), X(100), 140, 60, 'OS', L26.os);
    l26Blk(s, 'p1', X(100), X(250), 140, 60, 'P1 150', L26.P1);
    l26Blk(s, 'h2', X(250), X(350), 140, 60, 'hole 100', L26.hole);
    l26Blk(s, 'p3', X(350), X(500), 140, 60, 'P3 150', L26.P3);
    l26Blk(s, 'p4', X(500), X(650), 140, 60, 'P4 150', L26.P4);
    l26Blk(s, 'h5', X(650), X(700), 140, 60, '50', L26.hole);
    l26Blk(s, 'hBig', X(550), X(700), 140, 60, 'hole 150', L26.hole);
    l26Blk(s, 'p5', X(550), X(670), 140, 60, 'P5 120', L26.P5);
    l26Blk(s, 'l30', X(670), X(700), 140, 60, '30', L26.hole);
    [0, 100, 250, 350, 500, 650, 700].forEach(k => s.tag('a' + k, X(k), 192, String(k), 'plain'));
    s.tag('b400', X(400), 192, '400', 'plain'); s.tag('b550', X(550), 192, '550', 'plain');
    s.packet('p5w', 'P5 needs 120 KB', L26.P5);
    s.tag('st', 400, 290, 'Free = 100 + 50 = 150 KB, but P5 needs 120 KB in ONE piece', 'bad');
    s.tag('st2', 400, 290, 'After compaction: one hole of 150 KB (550 K to 700 K)', 'good');
    s.tag('st3', 400, 290, 'P5 loaded at 550 K · 30 KB left over', 'good');
    s.tag('bs3', 270, 240, 'P3 base: 350 K → 250 K', 'note');
    s.tag('bs4', 560, 240, 'P4 base: 500 K → 400 K', 'note');
    s.tag('need', 400, 335, 'Needs execution-time binding (dynamic relocation): only the base register changes', 'note');
    s.tag('cost', 400, 378, 'Cost: copying memory uses a lot of CPU time, and moved processes must pause', 'bad');
    s.tag('r50a', 400, 290, '🎯 50-percent rule (first fit): N blocks allocated → 0.5 N blocks lost to fragmentation', 'note');
    s.tag('r50b', 400, 330, '0.5 N out of 1.5 N = one third of memory may be unusable', 'big');
    s.tag('pg', 400, 290, 'Paging (Lesson 27): equal pages in any free frames → no external fragmentation', 'good');
    s.tag('sg', 400, 330, 'Segmentation (Lesson 28): variable-size parts → external fragmentation can still happen', 'plain');
    s.tag('fix', 400, 375, 'The real fix: stop needing ONE continuous block per process', 'big');
  },
  steps: [
    { text: 'Back to our stuck example. 150 kilobytes are free, in a hole of 100 and a hole of 50. P5 needs 120 kilobytes in one piece, so it cannot load.',
      run(s) {
        l26Show(s, ['title', 'os', 'p1', 'h2', 'p3', 'p4', 'h5', 'a0', 'a100', 'a250', 'a350', 'a500', 'a650', 'a700', 'st']);
        s.at('p5w', [400, 80]); s.show('p5w');
      } },
    { text: '<b>Compaction</b>: the OS moves the processes together, so that all the holes join into <b>one big hole</b>. P3 and P4 slide left, to lower addresses, and 150 kilobytes are now free in one piece.',
      async run(s, a) {
        s.hide('h2');
        await s.move('p3', [s.p('p3'), [70 + 325 * 0.95, 140]], 700, a);
        await s.move('p4', [s.p('p4'), [70 + 475 * 0.95, 140]], 700, a);
        l26Hide(s, ['h5', 'a350', 'a500', 'a650', 'st']); l26Show(s, ['hBig', 'b400', 'b550', 'st2']);
      } },
    { text: 'Now P5 fits. It takes 120 kilobytes at the start of the big hole, and 30 kilobytes are left over.',
      async run(s, a) {
        await s.move('p5w', [s.p('p5w'), [649, 80]], 600, a);
        l26Hide(s, ['p5w', 'hBig', 'st2']); l26Show(s, ['p5', 'l30', 'st3']);
      } },
    { text: 'How can a running process be moved? Its addresses are logical, and the MMU adds the base register while it runs. So the OS copies P3 and just changes its base register, from 350 K to 250 K. P4 moves from 500 K to 400 K.',
      run(s) { l26Show(s, ['bs3', 'bs4', 'need']); s.hl('p3'); s.hl('p4'); } },
    { text: 'So compaction works only with <b>execution-time</b> address binding, where addresses are translated while the program runs. It is also <b>slow</b>: copying memory uses a lot of CPU time, and the moved processes must pause.',
      run(s) { s.hl('p3', false); s.hl('p4', false); s.show('cost'); } },
    { text: 'A fact for GATE and government exams: the <b>fifty percent rule</b>. Analysis of first fit shows that for N allocated blocks, about half of N more blocks are lost to fragmentation. So up to <b>one third</b> of memory may be unusable.',
      run(s) { l26Hide(s, ['st3', 'bs3', 'bs4', 'need', 'cost']); s.show('r50a'); s.show('r50b'); } },
    { text: 'The real fix is to stop needing one continuous block per process. <b>Paging</b> cuts a process into equal-size pieces called pages, and memory into slots of the same size called frames. Any page can go into any free frame, so there is no external fragmentation. <b>Segmentation</b> cuts it into variable-size parts. These are Lessons 27 and 28.',
      run(s) { s.hide('r50a'); s.hide('r50b'); l26Show(s, ['pg', 'sg', 'fix']); } },
  ]
},
];
