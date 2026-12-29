/* Lesson 28: Segmentation, Paging vs Segmentation: animated scenes
 * Rule used everywhere (OSTEP, GeeksforGeeks): logical address (s, d); valid only if d < limit of segment s
 * (offsets 0 .. limit − 1); then physical address = base + d; otherwise the hardware traps to the OS.
 * Every number shown here was checked with a small Node script (check.mjs) and by hand.
 */
const L28 = { code: '#0369a1', data: '#15803d', heap: '#b45309', stack: '#6d28d9', row: '#334155', free: '#1f2937', os: '#475569', fresh: '#be185d' };
function l28Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l28Show(s, ids) { ids.forEach(i => s.show(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-seg',
  title: 'Why segmentation? Paging cuts blindly, a programmer sees parts',
  build(s) {
    s.tag('title', 400, 22, 'Paging cuts blindly. A programmer sees PARTS.', 'title');
    // Step 1–2: paging view (one ribbon cut into equal pages)
    s.tag('rtitle', 400, 62, 'Paging (Lesson 27): the program is cut into equal pages, whatever is inside', 'plain');
    s.bar('rcode', 210, 120, 220, 44, 'Code', L28.code);
    s.bar('rdata', 370, 120, 100, 44, 'Data', L28.data);
    s.bar('rheap', 490, 120, 140, 44, 'Heap', L28.heap);
    s.bar('rstack', 630, 120, 140, 44, 'Stack', L28.stack);
    [250, 400, 550].forEach((x, i) => s.link('cut' + i, [x, 88], [x, 152], { dashed: true }));
    ['Page 0', 'Page 1', 'Page 2', 'Page 3'].forEach((t, i) => s.tag('pg' + i, 175 + i * 150, 180, t));
    s.tag('rnote', 400, 235, 'Page 1 holds the END of the code and the START of the data', 'note');
    // Step 3+: logical view vs physical memory
    s.area('lg', 200, 205, 250, 300, 'PROGRAMMER\'S VIEW (logical)', '');
    s.bar('lstack', 200, 110, 190, 40, 'Stack', L28.stack);
    s.tag('lgap', 200, 163, 'free gap (not used yet)', 'plain');
    s.bar('lheap', 200, 215, 190, 40, 'Heap', L28.heap);
    s.bar('ldata', 200, 262, 190, 30, 'Global data', L28.data);
    s.bar('lcode', 200, 312, 190, 50, 'Code: main(), add()', L28.code);
    s.area('ram', 600, 205, 250, 300, 'RAM (physical memory)', '');
    s.bar('pwhole', 600, 215, 200, 200, 'Whole process, gap too', L28.os);
    s.bar('pstack', 600, 112, 190, 36, 'Stack (segment 2)', L28.stack);
    s.bar('pcode', 600, 178, 190, 44, 'Code (segment 0)', L28.code);
    s.bar('pdata', 600, 252, 190, 30, 'Data (segment 1)', L28.data);
    s.bar('pheap', 600, 318, 190, 40, 'Heap (segment 3)', L28.heap);
    s.tag('tone', 400, 380, 'One base + one limit (Lesson 25) → the unused gap also takes RAM', 'bad');
    s.tag('tseg', 400, 380, 'Segmentation: one base + limit PER part → each part placed on its own', 'good');
    s.tag('tdef', 400, 377, 'Segment = a variable-size logical unit: code, data, stack, heap, a function, an array', 'note');
    s.tag('tsum', 400, 407, 'Each segment is one block inside · different segments can be anywhere in RAM', 'good');
  },
  steps: [
    { text: 'Recall Lesson 27. Paging cuts a program into <b>equal pages</b>, wherever the size runs out. It does not look at what is inside.',
      run(s) { l28Show(s, ['title', 'rtitle', 'rcode', 'rdata', 'rheap', 'rstack', 'cut0', 'cut1', 'cut2', 'pg0', 'pg1', 'pg2', 'pg3']); } },
    { text: 'Look at page 1. It holds the <b>end of the code</b> and the <b>start of the data</b>. One page, two different kinds of content.',
      run(s) { s.show('rnote'); s.hl('rcode'); s.hl('rdata'); } },
    { text: 'But a programmer does not think in pages. You think in <b>parts</b>: the code, the global data, the heap and the stack, as in Lesson 7. And each part has a <b>different size</b>.',
      run(s) {
        s.hl('rcode', false); s.hl('rdata', false);
        l28Hide(s, ['rtitle', 'rcode', 'rdata', 'rheap', 'rstack', 'cut0', 'cut1', 'cut2', 'pg0', 'pg1', 'pg2', 'pg3', 'rnote']);
        l28Show(s, ['lg', 'lstack', 'lgap', 'lheap', 'ldata', 'lcode']);
      } },
    { text: 'Recall Lesson 25. With <b>one</b> base register and <b>one</b> limit register, the whole process must sit in one block of RAM. Even the unused gap between the heap and the stack takes memory.',
      run(s) { l28Show(s, ['ram', 'pwhole', 'tone']); } },
    { text: 'Segmentation fixes this. Give <b>each part its own</b> base and limit. Each part, called a <b>segment</b>, is placed in RAM on its own, wherever there is space. The unused gap takes no RAM at all.',
      run(s) { l28Hide(s, ['pwhole', 'tone']); l28Show(s, ['pstack', 'pcode', 'pdata', 'pheap', 'tseg']); } },
    { text: 'So a <b>segment</b> is a variable-size logical unit: code, data, stack, heap, or even one function or one array. Each segment is one block inside, but different segments can be anywhere in RAM.',
      run(s) { s.hide('tseg'); s.show('tdef'); s.show('tsum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'seg-table',
  title: 'The segment table and address translation',
  build(s) {
    s.tag('title', 400, 22, 'Logical address = (segment number s, offset d)', 'title');
    s.node('cpu', 80, 92, '🧠', 'CPU', { w: 80, h: 60, iconSize: 28 });
    s.tag('la', 80, 185, '(s, d)', 'big');
    s.tag('sd1', 80, 230, 's = which segment', 'plain');
    s.tag('sd2', 80, 252, 'd = offset inside it', 'plain');
    s.area('tb', 330, 160, 300, 200, 'SEGMENT TABLE of this process', '');
    s.tag('th', 330, 102, 'segment · holds · base · limit', 'plain');
    const rows = ['0 · code · base 2000 · limit 1200', '1 · data · base 5000 · limit 300', '2 · stack · base 7400 · limit 600', '3 · heap · base 3500 · limit 800'];
    rows.forEach((t, i) => s.bar('r' + i, 330, 135 + i * 32, 270, 28, t, L28.row));
    s.node('ram', 700, 92, '💾', 'RAM', { w: 80, h: 60, iconSize: 28 });
    s.tag('pa', 700, 185, '7520', 'big');
    s.tag('pa2', 700, 222, 'physical address', 'plain');
    s.link('ain2', [130, 185], [195, 199]);
    s.link('aout', [465, 199], [658, 100]);
    s.link('ain1', [130, 185], [195, 167]);
    s.tag('bl1', 400, 300, 'base = where the segment STARTS in RAM', 'plain');
    s.tag('bl2', 400, 325, 'limit = its LENGTH (valid offsets: 0 to limit − 1)', 'plain');
    s.tag('chk', 400, 300, 'MMU check: is d < limit?   120 < 600  ✔ legal', 'good');
    s.tag('chkb', 400, 300, 'MMU check: is d < limit?   350 < 300  ✖ illegal', 'bad');
    s.tag('add', 400, 340, 'Physical address = base + d = 7400 + 120 = 7520', 'note');
    s.tag('trap', 400, 340, 'TRAP to the OS → the program is stopped: "segmentation fault"', 'bad');
    s.tag('rule', 400, 390, 'd < limit → base + d · otherwise → trap', 'big');
  },
  steps: [
    { text: 'Each segment has a number: 0, 1, 2 and so on. So the CPU makes a logical address in two parts: the <b>segment number s</b>, which segment, and the <b>offset d</b>, how far inside that segment.',
      run(s) { l28Show(s, ['title', 'cpu', 'la', 'sd1', 'sd2']); } },
    { text: 'For each process, the OS keeps a <b>segment table</b>, with one row per segment. <b>Base</b> is where the segment starts in RAM. <b>Limit</b> is its length.',
      run(s) { l28Show(s, ['tb', 'th', 'r0', 'r1', 'r2', 'r3', 'bl1', 'bl2', 'ram']); } },
    { text: 'Example: the CPU asks for segment 2, offset 120, that is, byte 120 of the stack. The MMU uses s, which is 2, to pick row 2 of the table.',
      run(s) { s.setText('la', '(2, 120)'); s.show('ain2'); s.hl('r2'); } },
    { text: 'Row 2 says: base 7400, limit 600. First, the MMU checks: is the offset less than the limit? 120 is less than 600, so the address is legal.',
      run(s) { l28Hide(s, ['bl1', 'bl2']); s.show('chk'); } },
    { text: 'Then it adds: physical address equals base plus offset, 7400 plus 120, which is <b>7520</b>. The access goes to byte 7520 of RAM.',
      run(s) { l28Show(s, ['add', 'aout', 'pa', 'pa2']); s.hl('ram'); } },
    { text: 'Now the CPU asks for segment 1, offset 350. Segment 1 is only 300 bytes long. 350 is not less than 300, so this address is illegal. The MMU does not add anything. It <b>traps</b> to the operating system.',
      run(s) {
        s.hl('ram', false); s.hl('r2', false); l28Hide(s, ['ain2', 'aout', 'chk', 'add', 'pa', 'pa2']);
        s.setText('la', '(1, 350)'); s.show('ain1'); s.hl('r1'); s.show('chkb'); s.show('trap');
      } },
    { text: 'The OS usually stops the program. This is where the famous name <b>segmentation fault</b> comes from. Remember the rule: first check that d is less than the limit, and only then add the base.',
      run(s) { s.show('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'seg-numerical',
  title: 'Worked numerical: translate logical addresses with a segment table',
  build(s) {
    s.tag('title', 400, 22, 'Worked numerical: translate 5 logical addresses', 'title');
    s.area('tb', 165, 150, 290, 190, 'SEGMENT TABLE', '');
    s.tag('th', 165, 98, 'segment · base · limit', 'plain');
    const rows = ['0 (code) · 2000 · 1200', '1 (data) · 5000 · 300', '2 (stack) · 7400 · 600', '3 (heap) · 3500 · 800'];
    rows.forEach((t, i) => s.bar('r' + i, 165, 125 + i * 32, 250, 26, t, L28.row));
    // ISRO 2014 table (separate bars, so the row width stays fixed)
    ['0 · 200 · 200', '1 · 5000 · 1210', '2 · 1527 · 498', '3 · 2500 · 50'].forEach((t, i) => s.bar('k' + i, 165, 125 + i * 32, 250, 26, t, L28.row));
    s.tag('rule', 165, 275, 'Valid only if d < limit → base + d', 'note');
    const qs = [
      ['(0, 450):  450 < 1200 ✔  →  2000 + 450 = 2450', 'good'],
      ['(2, 120):  120 < 600 ✔  →  7400 + 120 = 7520', 'good'],
      ['(1, 350):  350 < 300 ✖  →  TRAP', 'bad'],
      ['(3, 799):  799 < 800 ✔  →  3500 + 799 = 4299', 'good'],
      ['(3, 800):  800 < 800 ✖  →  TRAP  (d = limit!)', 'bad'],
    ];
    qs.forEach(([t, c], i) => s.tag('q' + i, 560, 80 + i * 45, t, c));
    s.tag('n4', 400, 330, '4299 is the LAST byte of the heap: base + limit − 1 = 3500 + 800 − 1', 'plain');
    s.tag('n5', 400, 330, 'Offsets run from 0 to limit − 1, so d = limit is already outside', 'note');
    s.tag('i1', 560, 100, 'ISRO 2014: logical address (2, 1000)?', 'title');
    s.tag('i2', 560, 145, 'Row 2: base 1527, limit 498');
    s.tag('i3', 560, 190, '1000 < 498 ✖  →  "A trap is generated"', 'bad');
    s.tag('i4', 560, 235, 'Wrong option "2527" = 1527 + 1000: the check was skipped', 'note');
    s.tag('sum', 400, 385, 'Method: 1) find row s · 2) check d < limit · 3) add the base', 'big');
  },
  steps: [
    { text: 'A full numerical. Here is the segment table of one process, with four segments: code, data, stack and heap. Rule: an address is valid only if the offset d is less than the limit. Then the physical address is base plus d.',
      run(s) { l28Show(s, ['title', 'tb', 'th', 'r0', 'r1', 'r2', 'r3', 'rule']); } },
    { text: 'Address one: segment 0, offset 450. Row 0 has base 2000 and limit 1200. 450 is less than 1200, so it is legal. 2000 plus 450 is <b>2450</b>.',
      run(s) { s.hl('r0'); s.show('q0'); } },
    { text: 'Address two: segment 2, offset 120. Row 2 has base 7400 and limit 600. 120 is less than 600. 7400 plus 120 is <b>7520</b>.',
      run(s) { s.hl('r0', false); s.hl('r2'); s.show('q1'); } },
    { text: 'Address three: segment 1, offset 350. Row 1 has limit 300. 350 is not less than 300, so the answer is a <b>trap</b>. Never add the base when the check fails.',
      run(s) { s.hl('r2', false); s.hl('r1'); s.show('q2'); } },
    { text: 'Address four: segment 3, offset 799. Row 3 has base 3500 and limit 800. 799 is less than 800, so it is legal. 3500 plus 799 is <b>4299</b>, the very last byte of the heap.',
      run(s) { s.hl('r1', false); s.hl('r3'); s.show('q3'); s.show('n4'); } },
    { text: 'Address five: segment 3, offset 800. 800 is not less than 800, so it is a <b>trap</b>. Offsets run from 0 to limit minus 1, so an offset equal to the limit is already outside. This is a favourite exam trick.',
      run(s) { s.show('q4'); s.hide('n4'); s.show('n5'); } },
    { text: 'Now a real exam question, from ISRO 2014. Segment 2 has base 1527 and limit 498. The logical address is segment 2, offset 1000. 1000 is not less than 498, so <b>a trap is generated</b>. The wrong option, 2527, is just 1527 plus 1000: what you get if you skip the check.',
      run(s) {
        l28Hide(s, ['q0', 'q1', 'q2', 'q3', 'q4', 'n5', 'r0', 'r1', 'r2', 'r3']); s.hl('r3', false);
        l28Show(s, ['k0', 'k1', 'k2', 'k3']); s.setText('th', 'ISRO table: segment · base · limit');
        s.hl('k2'); l28Show(s, ['i1', 'i2', 'i3', 'i4']);
      } },
    { text: 'The method never changes. One: find row s. Two: check that d is less than the limit. Three: only then add the base.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'protect-share',
  title: 'Protection, sharing, and the segmentation fault in real life',
  build(s) {
    s.tag('title', 400, 22, 'Protection bits and sharing, per segment', 'title');
    s.area('p1', 165, 140, 290, 160, 'P1\'s SEGMENT TABLE', '');
    s.bar('a0', 165, 110, 260, 28, 'code · 2000 · read, execute', L28.code);
    s.bar('a1', 165, 145, 260, 28, 'data · 5000 · read, write', L28.data);
    s.bar('a2', 165, 180, 260, 28, 'stack · 7400 · read, write', L28.stack);
    s.tag('w1', 195, 240, 'P1 writes into its code → ✖ not allowed → TRAP', 'bad');
    s.area('p2', 635, 140, 290, 160, 'P2\'s SEGMENT TABLE', '');
    s.bar('b0', 635, 110, 260, 28, 'code · 2000 · read, execute', L28.code);
    s.bar('b1', 635, 145, 260, 28, 'data · 6100 · read, write', L28.data);
    s.bar('b2', 635, 180, 260, 28, 'stack · 6600 · read, write', L28.stack);
    s.area('ram', 400, 300, 560, 90, 'RAM', '');
    s.bar('mcode', 400, 312, 190, 36, 'Editor code (1 copy)', L28.code);
    s.bar('md1', 210, 312, 120, 36, 'P1\'s data', L28.data);
    s.bar('md2', 590, 312, 120, 36, 'P2\'s data', L28.data);
    s.link('l1', [295, 110], [380, 293]);
    s.link('l2', [505, 110], [420, 293]);
    s.tag('same', 400, 380, 'Same base 2000 in both tables → one shared, read-only copy of the code', 'good');
    // real world
    s.tag('rwt', 400, 30, 'Real world: the "Segmentation fault" in a C program', 'title');
    s.tag('c1', 400, 80, 'int *p = NULL;     // p points to address 0', 'note');
    s.tag('c2', 400, 120, '*p = 5;            // write to address 0', 'note');
    s.tag('f1', 400, 172, 'Address 0 is not a valid address for this process → the hardware traps');
    s.tag('f2', 400, 210, 'Linux: the OS sends the signal SIGSEGV ("Invalid memory reference") → program killed');
    s.tag('f3', 400, 255, 'Terminal:   Segmentation fault', 'bad');
    s.tag('f4', 400, 310, '64-bit x86 today: segmentation is mostly switched off, PAGING does the check', 'good');
    s.tag('f5', 400, 348, 'The old name stayed (OSTEP: "the term persists")', 'plain');
    s.tag('f6', 400, 385, 'Windows calls the same error an "access violation"', 'plain');
  },
  steps: [
    { text: 'Each row of a segment table can also hold <b>protection bits</b>: may this segment be read, written, or executed? Code is usually read and execute only. Data and stack are read and write.',
      run(s) { l28Show(s, ['title', 'p1', 'a0', 'a1', 'a2']); } },
    { text: 'If P1 tries to <b>write</b> into its own code segment, the hardware sees that writing is not allowed, and traps to the OS. So a bad pointer cannot quietly change the program\'s instructions.',
      run(s) { s.show('w1'); s.hl('a0'); } },
    { text: 'Now <b>sharing</b>. Two users open the same text editor. So there are two processes, P1 and P2, and each has its own segment table.',
      run(s) { s.hide('w1'); s.hl('a0', false); l28Show(s, ['p2', 'b0', 'b1', 'b2']); } },
    { text: 'Both code rows have the <b>same base</b>, 2000. So there is only <b>one copy</b> of the editor\'s code in RAM. It is read-only, so sharing is safe. Each process still has its own data and stack.',
      run(s) { l28Show(s, ['ram', 'mcode', 'md1', 'md2', 'l1', 'l2', 'same']); s.hl('mcode'); s.hl('a0'); s.hl('b0'); } },
    { text: 'Now the real world. In a C program, a pointer p is set to NULL, which means address 0. Then the program writes the number 5 there.',
      run(s) {
        ['a0', 'b0', 'mcode'].forEach(i => s.hl(i, false));
        l28Hide(s, ['title', 'p1', 'a0', 'a1', 'a2', 'p2', 'b0', 'b1', 'b2', 'ram', 'mcode', 'md1', 'md2', 'l1', 'l2', 'same']);
        l28Show(s, ['rwt', 'c1', 'c2']);
      } },
    { text: 'Address 0 is not a valid address for this process, so the hardware traps. On Linux, the OS sends the process a segmentation violation signal, and the program is killed. The terminal prints: <b>Segmentation fault</b>.',
      run(s) { l28Show(s, ['f1', 'f2', 'f3']); } },
    { text: 'A surprise: on today\'s 64-bit x86 computers, segmentation is mostly switched off, and <b>paging</b> does this check. But the old name stayed. Windows calls the same error an <b>access violation</b>.',
      run(s) { l28Show(s, ['f4', 'f5', 'f6']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ext-frag',
  title: 'External fragmentation in segmentation (and no internal fragmentation)',
  build(s) {
    s.tag('title', 400, 22, 'Variable-size segments leave holes: external fragmentation', 'title');
    s.tag('scale', 400, 68, 'RAM, sizes in KB (dark boxes = free holes)', 'plain');
    s.bar('os', 120, 120, 120, 52, 'OS', L28.os);
    s.bar('sA', 230, 120, 100, 52, 'A: 500', L28.code);
    s.bar('h1', 310, 120, 60, 52, '300', L28.free);
    s.bar('sB', 380, 120, 80, 52, 'B: 400', L28.data);
    s.bar('h2', 490, 120, 140, 52, '700', L28.free);
    s.bar('sC', 600, 120, 80, 52, 'C: 400', L28.heap);
    s.bar('h3', 690, 120, 100, 52, '500', L28.free);
    s.bar('hb', 590, 120, 300, 52, '1500 free', L28.free);
    s.bar('hr', 690, 120, 100, 52, '500', L28.free);
    s.bar('nw', 400, 225, 200, 46, 'New segment: 1000 KB', L28.fresh);
    s.tag('tot', 400, 178, 'Free in total: 300 + 700 + 500 = 1500 KB', 'note');
    s.tag('no', 400, 285, 'Biggest hole = 700 KB < 1000 KB → it cannot be loaded!', 'bad');
    s.tag('def', 400, 322, 'Enough free memory in total, but not in ONE piece = external fragmentation', 'note');
    s.tag('comp', 400, 285, 'Fix 1: compaction = move segments together → one 1500 KB hole', 'good');
    s.tag('slow', 400, 322, 'It works, but copying segments is slow (OSTEP: "compaction is expensive")', 'plain');
    s.tag('ok', 400, 225, '✔ The 1000 KB segment fits now · 500 KB still free', 'good');
    s.tag('fit', 400, 285, 'Fix 2: first fit / best fit (Lesson 26) reduce holes but cannot remove them', 'note');
    s.tag('noint', 400, 285, 'No INTERNAL fragmentation: each segment gets exactly its size', 'good');
    s.tag('cmp', 400, 322, 'Paging: 10 KB in 4 KB pages → 3 pages = 12 KB → 2 KB wasted inside', 'plain');
    s.tag('sum', 400, 380, 'Segmentation: external YES, internal NO · Paging: internal YES, external NO', 'good');
  },
  steps: [
    { text: 'Segments come in different sizes. As processes start and finish, RAM fills up with free <b>holes</b> of odd sizes between the segments. Here there are holes of 300, 700 and 500 kilobytes.',
      run(s) { l28Show(s, ['title', 'scale', 'os', 'sA', 'h1', 'sB', 'h2', 'sC', 'h3']); } },
    { text: 'In total, 300 plus 700 plus 500 is 1500 kilobytes of free memory.',
      run(s) { s.show('tot'); } },
    { text: 'Now a new segment of 1000 kilobytes must be loaded. A segment must sit in <b>one</b> contiguous block, and the biggest hole is only 700. So it cannot be loaded, even though 1500 kilobytes are free!',
      run(s) { s.show('nw'); s.show('no'); s.hl('h2'); } },
    { text: 'This is <b>external fragmentation</b>: enough free memory in total, but not in one piece. Segmentation suffers from it, just like contiguous allocation in Lesson 26.',
      run(s) { s.hl('h2', false); s.show('def'); } },
    { text: 'Fix one: <b>compaction</b>. The OS moves the segments together, so the small holes join into one hole of 1500 kilobytes. It works, but copying memory takes a lot of time, so it is expensive.',
      async run(s, a) {
        l28Hide(s, ['no', 'def', 'h1', 'h2', 'h3', 'tot']);
        await s.move('sB', [s.p('sB'), [320, 120]], 600, a);
        await s.move('sC', [s.p('sC'), [400, 120]], 600, a);
        l28Show(s, ['hb', 'comp', 'slow']);
      } },
    { text: 'Now the 1000 kilobyte segment fits, and 500 kilobytes are left. Fix two is smarter placement, like first fit or best fit from Lesson 26. It reduces the holes, but it cannot remove them.',
      async run(s, a) {
        l28Hide(s, ['comp', 'slow']);
        await s.move('nw', [s.p('nw'), [540, 120]], 700, a);
        s.hide('hb'); s.show('hr'); s.show('ok'); s.show('fit');
      } },
    { text: 'Good news: there is <b>no internal fragmentation</b>. Each segment gets exactly the size it needs. Compare paging: a 10 kilobyte part in 4 kilobyte pages needs 3 pages, which is 12 kilobytes, so 2 kilobytes are wasted inside the last page.',
      run(s) { s.hide('fit'); s.hide('ok'); s.show('noint'); s.show('cmp'); } },
    { text: 'Remember the pair. Segmentation: external fragmentation yes, internal no. Paging: internal fragmentation yes, external no.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'seg-paging',
  title: 'Segmentation with paging (segmented paging)',
  build(s) {
    s.tag('title', 400, 22, 'Segmentation with paging: each segment is cut into pages', 'title');
    s.tag('la', 400, 68, 'Logical address = (s, p, d)', 'big');
    s.tag('sdd', 400, 104, 's = segment number · p = page inside that segment · d = offset inside the page', 'plain');
    s.area('st', 140, 230, 230, 170, 'SEGMENT TABLE', '');
    ['seg 0 → its page table', 'seg 1 → its page table', 'seg 2 → its page table'].forEach((t, i) => s.bar('s' + i, 140, 195 + i * 33, 200, 26, t, L28.row));
    s.tag('lim', 140, 296, 'seg 1 limit 3000: 2100 < 3000 ✔', 'plain');
    s.area('pt', 405, 230, 200, 170, 'PAGE TABLE of seg 1', '');
    ['page 0 → frame 3', 'page 1 → frame 8', 'page 2 → frame 5'].forEach((t, i) => s.bar('p' + i, 405, 195 + i * 33, 170, 26, t, L28.row));
    s.area('fr', 665, 230, 220, 170, 'RAM frames (1 KB each)', '');
    ['frame 3', 'frame 5 (5120 – 6143)', 'frame 8'].forEach((t, i) => s.bar('f' + i, 665, 195 + i * 33, 190, 26, t, L28.os));
    s.link('k1', [240, 228], [303, 166]);
    s.link('k2', [490, 261], [570, 228]);
    s.tag('ex', 400, 345, 'Page size 1 KB = 1024 B · byte 2100 of seg 1: 2100 = 2 × 1024 + 52 → p = 2, d = 52', 'note');
    s.tag('calc', 400, 382, 'Physical = frame × page size + d = 5 × 1024 + 52 = 5172', 'good');
    s.tag('why', 400, 345, 'Why? Pages fit in ANY free frame → a segment no longer needs one big hole', 'good');
    s.tag('hist', 400, 382, 'Used by Multics and 32-bit Intel x86 · 64-bit x86 mostly uses paging alone', 'plain');
  },
  steps: [
    { text: 'Can we keep the programmer\'s view and still avoid external fragmentation? Yes. Combine the two: <b>segmentation with paging</b>, also called segmented paging. Every segment is cut into pages.',
      run(s) { l28Show(s, ['title', 'la', 'sdd']); } },
    { text: 'Now a row of the segment table does not point to the segment itself. It points to <b>that segment\'s own page table</b>. Every segment has its own page table.',
      run(s) { l28Show(s, ['st', 's0', 's1', 's2', 'pt', 'p0', 'p1', 'p2']); } },
    { text: 'An example. The page size is 1 kilobyte, which is 1024 bytes. We want byte 2100 of segment 1. 2100 is 2 times 1024, plus 52. So the page is 2 and the offset is 52. The logical address is: 1, 2, 52.',
      run(s) { s.setText('la', 'Logical address = (1, 2, 52)'); s.show('ex'); } },
    { text: 'Step one: s is 1. The MMU reads row 1 of the segment table, checks the limit, 2100 is less than 3000, and finds the page table of segment 1.',
      run(s) { s.hl('s1'); s.show('lim'); s.show('k1'); } },
    { text: 'Step two: p is 2. In that page table, page 2 is in <b>frame 5</b>.',
      run(s) { s.hl('s1', false); s.hl('p2'); l28Show(s, ['fr', 'f0', 'f1', 'f2', 'k2']); s.hl('f1'); } },
    { text: 'Step three: physical address equals frame number times page size, plus the offset. 5 times 1024 plus 52 is <b>5172</b>.',
      run(s) { s.show('calc'); } },
    { text: 'Why do this? Pages fit into any free frame, so a segment no longer needs one big hole. The Multics system and 32-bit Intel x86 computers supported this idea. Today\'s 64-bit x86 computers mostly use paging alone.',
      run(s) { s.hl('p2', false); s.hl('f1', false); l28Hide(s, ['ex', 'calc']); s.show('why'); s.show('hist'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pg-vs-seg',
  title: 'Paging vs segmentation: the most asked question',
  build(s) {
    s.tag('title', 400, 22, 'Paging vs segmentation: the most asked question', 'title');
    s.area('P', 205, 185, 370, 270, 'PAGING  📄', '');
    s.area('S', 595, 185, 370, 270, 'SEGMENTATION  🧩', '');
    const rows = [
      ['Fixed-size pages', 'Variable-size segments'],
      ['Size set by the hardware', 'Size set by the program (compiler)'],
      ['Invisible to the programmer', 'Visible: code, data, stack, heap'],
      ['Address (p, d) → page table', 'Address (s, d) → segment table (base, limit)'],
      ['Internal fragmentation, no external', 'External fragmentation, no internal'],
      ['Any free frame fits a page', 'Needs ONE hole big enough'],
    ];
    rows.forEach(([p, g], i) => { s.tag('m' + i, 205, 95 + i * 38, p); s.tag('g' + i, 595, 95 + i * 38, g); });
    s.tag('both', 400, 350, 'Both are non-contiguous · combined = segmented paging', 'note');
    s.tag('line', 400, 392, 'Say: paging = fixed, physical, invisible · segmentation = variable, logical, visible', 'good');
  },
  steps: [
    { text: 'The most asked question of this lesson: paging versus segmentation. Paging cuts a process into <b>fixed-size</b> pages. Segmentation cuts it into <b>variable-size</b> segments.',
      run(s) { l28Show(s, ['title', 'P', 'S', 'm0', 'g0']); } },
    { text: 'Who decides the size? In paging, the <b>hardware</b>: one page size for the whole system. In segmentation, the <b>program</b> itself: the compiler makes a segment for the code, the data, and the stack.',
      run(s) { s.show('m1'); s.show('g1'); } },
    { text: 'So paging is <b>invisible</b> to the programmer. Segmentation is <b>visible</b>: it matches the way you see your own program.',
      run(s) { s.show('m2'); s.show('g2'); } },
    { text: 'The address and the table. Paging uses a page number and an offset, and a page table. Segmentation uses a segment number and an offset, and a segment table with base and limit.',
      run(s) { s.show('m3'); s.show('g3'); } },
    { text: 'Fragmentation. Paging has <b>internal</b> fragmentation in the last page, but no external. Segmentation has <b>external</b> fragmentation, but no internal.',
      run(s) { s.show('m4'); s.show('g4'); } },
    { text: 'Finding space. Any free frame can hold a page. A segment needs one hole that is big enough.',
      run(s) { s.show('m5'); s.show('g5'); } },
    { text: 'Both are non-contiguous ways to place a process in RAM, and they can be combined as segmented paging. Say it like this: paging is fixed, physical and invisible. Segmentation is variable, logical and visible.',
      run(s) { s.show('both'); s.show('line'); } },
  ]
},
];
