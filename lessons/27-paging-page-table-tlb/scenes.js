/* Lesson 27: Paging, Page Table, TLB: animated scenes
 * Every number shown here (translations, bit counts, table sizes, internal fragmentation, EMAT)
 * was checked with a small Node script and by hand.
 * EMAT convention used: EMAT = h × (t + m) + (1 − h) × (t + 2m), TLB time counted unless a question says to ignore it.
 * Captions are read aloud: numbers, units and symbols are written in words there.
 */
const L27_PAGE = '#38bdf8';

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l27Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l27Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l27Show(s, ids) { ids.forEach(i => s.show(i)); }

const L27_FRAMES = [
  ['OS', '#334155'], ['other process', '#334155'], ['free', '#166534'], ['free', '#166534'],
  ['other process', '#334155'], ['free', '#166534'], ['other process', '#334155'], ['free', '#166534'],
];
const L27_MAP = [3, 7, 5, 2]; // OSTEP's example: page 0 → frame 3, 1 → 7, 2 → 5, 3 → 2
const l27FrameY = i => 98 + i * 32;

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-paging',
  title: 'Why paging: cut the process into pages, put them in any free frames',
  build(s) {
    s.tag('title', 400, 22, 'Why paging? A process no longer needs one continuous block', 'title');
    s.area('L', 175, 200, 250, 280, 'PROCESS P', '');
    s.area('R', 590, 200, 300, 280, 'MAIN MEMORY (RAM)', '');
    L27_FRAMES.forEach(([lab, col], i) => {
      s.tag('fl' + i, 478, l27FrameY(i), 'Block ' + i, 'plain');
      s.bar('fb' + i, 615, l27FrameY(i), 200, 26, lab, col);
    });
    s.bar('whole', 175, 195, 150, 150, 'Process P', '#0369a1');
    s.tag('needs', 175, 300, 'needs 4 blocks side by side', 'plain');
    [0, 1, 2, 3].forEach(i => s.packet('pg' + i, 'Page ' + i, L27_PAGE));
    s.tag('pth', 175, 102, 'Page table of P');
    [0, 1, 2, 3].forEach(i => s.tag('pt' + i, 175, 142 + i * 40, 'page ' + i + ' → frame ' + L27_MAP[i], 'note'));
    s.tag('n1', 400, 372, '4 blocks are free in total, but not side by side, so P cannot fit: external fragmentation', 'bad');
    s.tag('n2', 400, 372, 'First: cut the process into fixed-size pieces called PAGES', 'note');
    s.tag('n3', 400, 372, 'Second: cut RAM into pieces of the SAME size, called FRAMES (page size = frame size)', 'note');
    s.tag('n4', 400, 372, 'Third: any page can go into ANY free frame. They need not be side by side.', 'good');
    s.tag('n5', 400, 372, 'Fourth: the PAGE TABLE remembers page → frame (one table per process)', 'note');
    s.tag('n6', 400, 372, 'Every free frame is usable → NO external fragmentation ✔', 'good');
    s.tag('n7', 400, 372, 'Only waste: the last page may be partly empty: internal fragmentation (half a page on average)', 'bad');
    s.tag('sum', 400, 405, 'Pages (logical) and frames (physical) have the same size · the page table maps page → frame', 'plain');
  },
  steps: [
    { text: 'Recall Lesson 26. With contiguous allocation, a process needs one continuous block of memory. Process P needs 4 blocks side by side. Main memory has 4 free blocks, but they are scattered: blocks 2, 3, 5 and 7. So P cannot fit. That is <b>external fragmentation</b>.',
      run(s) {
        l27Show(s, ['title', 'L', 'R', 'whole', 'needs', 'n1']);
        for (let i = 0; i < 8; i++) { s.show('fl' + i); s.show('fb' + i); }
      } },
    { text: 'Paging fixes this. First, cut the process into equal, fixed-size pieces called <b>pages</b>. Process P becomes page 0, page 1, page 2 and page 3.',
      run(s) {
        l27Hide(s, ['whole', 'needs', 'n1']); s.show('n2');
        [0, 1, 2, 3].forEach(i => { s.at('pg' + i, [175, 120 + i * 45]); s.show('pg' + i); });
      } },
    { text: 'Second, cut main memory into pieces of exactly the same size, called <b>frames</b>. Page size is always equal to frame size.',
      run(s) {
        s.hide('n2'); s.show('n3');
        for (let i = 0; i < 8; i++) s.setText('fl' + i, 'Frame ' + i);
      } },
    { text: 'Third, put each page into any free frame. Page 0 goes to frame 3, page 1 to frame 7, page 2 to frame 5, and page 3 to frame 2. They do not need to be side by side.',
      async run(s, a) {
        s.hide('n3'); s.show('n4');
        for (let i = 0; i < 4; i++) await l27Go(s, a, 'pg' + i, [615, l27FrameY(L27_MAP[i])], 700);
      } },
    { text: 'How do we find them again? The operating system keeps a <b>page table</b> for this process. Entry 0 says frame 3, entry 1 says frame 7, entry 2 says frame 5, and entry 3 says frame 2.',
      run(s) { s.hide('n4'); s.show('n5'); l27Show(s, ['pth', 'pt0', 'pt1', 'pt2', 'pt3']); } },
    { text: 'Now every free frame can be used, so there is <b>no external fragmentation</b>. The operating system just keeps a list of free frames and picks any of them.',
      run(s) { s.hide('n5'); s.show('n6'); } },
    { text: 'One small waste remains. A process is rarely an exact number of pages, so its last page is often only partly used. This is <b>internal fragmentation</b>. On average, it is half a page per process.',
      run(s) {
        s.hide('n6'); s.show('n7'); s.show('sum');
        s.setText('pg3', 'Page 3 (part empty)');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'translate',
  title: 'Address translation: page number, offset, frame (GATE 2024 numbers)',
  build(s) {
    s.tag('title', 400, 22, 'Address translation: logical address → page number p + offset d', 'title');
    s.tag('given', 400, 58, 'GATE 2024: page size 2 KB = 2048 bytes · pages 0, 1, 2, 3 are in frames 1, 3, 2, 0', 'note');
    s.node('cpu', 85, 175, '🧠', 'CPU');
    s.tag('la', 250, 100, 'Logical address = 2500', 'big');
    s.tag('pl', 250, 145, 'page number', 'plain');
    s.tag('dl', 370, 145, 'offset', 'plain');
    s.tag('pb', 250, 175, 'p = ?', 'note');
    s.tag('db', 370, 175, 'd = ?', 'note');
    s.area('ptA', 585, 200, 210, 180, 'PAGE TABLE', '');
    [1, 3, 2, 0].forEach((f, i) => s.tag('r' + i, 585, 150 + i * 36, 'page ' + i + ' → frame ' + f));
    s.tag('r1on', 585, 186, 'page 1 → frame 3 ✔', 'good');
    s.node('ram', 745, 200, '🗄️', 'RAM', { w: 80, h: 64 });
    s.packet('addr', '2500', L27_PAGE);
    s.tag('s1', 400, 332, 'p = 2500 ÷ 2048 = 1   (keep the whole part)');
    s.tag('s2', 400, 364, 'd = 2500 − 1 × 2048 = 452   (the remainder)');
    s.tag('pa', 400, 398, 'Physical = 3 × 2048 + 452 = 6144 + 452 = 6596', 'big');
    s.tag('same', 400, 332, 'The offset d is copied unchanged. Only p is replaced by the frame number f.', 'good');
    s.tag('mmu', 400, 364, 'The MMU does this in hardware, on every memory access', 'plain');
    s.tag('prot', 400, 364, 'p beyond the last page, or entry marked invalid → trap to the OS (Lesson 29)', 'bad');
  },
  steps: [
    { text: 'The CPU only works with logical addresses, and the MMU must turn each one into a physical address. Here is a real GATE 2024 question. The page size is 2 kilobytes, that is 2048 bytes. Pages 0, 1, 2 and 3 are in frames 1, 3, 2 and 0. The CPU asks for logical address 2500.',
      run(s) { l27Show(s, ['title', 'given', 'cpu', 'la']); s.at('addr', [85, 270]); s.show('addr'); } },
    { text: 'Every logical address has two parts. The <b>page number</b>, p, says which page. The <b>offset</b>, d, says how far inside that page.',
      async run(s, a) { l27Show(s, ['pl', 'dl', 'pb', 'db']); await l27Go(s, a, 'addr', [310, 215]); } },
    { text: 'To find p, divide the address by the page size and keep the whole part. 2500 divided by 2048 is 1, with something left over. So p is 1.',
      run(s) { s.setText('pb', 'p = 1'); s.show('s1'); } },
    { text: 'The offset is the remainder. 2500 minus 2048 is 452, so d is 452. In other words, address 2500 is byte number 452 of page 1.',
      run(s) { s.setText('db', 'd = 452'); s.show('s2'); } },
    { text: 'Now the MMU looks up entry 1 in this process\'s page table. Page 1 is stored in <b>frame 3</b>.',
      run(s) { l27Show(s, ['ptA', 'r0', 'r1', 'r2', 'r3', 'ram', 'r1on']); } },
    { text: 'The physical address is the frame number times the page size, plus the offset. 3 times 2048 is 6144. Add 452, and we get <b>6596</b>. That is the answer.',
      async run(s, a) {
        s.show('pa');
        await s.move('addr', [s.p('addr'), [460, 305], [720, 305], [745, 294]], 1000, a);
        s.setText('addr', '6596');
      } },
    { text: 'Notice that the offset never changes. The MMU only swaps the page number for the frame number, and it does this in hardware, for every single memory access.',
      run(s) { s.hide('r1on'); l27Hide(s, ['s1', 's2']); s.show('same'); s.show('mmu'); } },
    { text: 'Protection comes almost for free. If p is beyond the last page of the process, or its entry is marked invalid, the MMU stops and traps to the operating system. You will meet this valid and invalid bit in Lesson 29.',
      run(s) { s.hide('mmu'); s.show('prot'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'binary-split',
  title: 'The bit view: the lowest n bits are the offset (OSTEP example)',
  build(s) {
    s.tag('title', 400, 22, 'The bit view: just split the bits', 'title');
    s.tag('rule', 400, 60, 'Page size = 2ⁿ bytes → lowest n bits = offset d · the bits above = page number p', 'note');
    s.tag('ex', 400, 96, 'OSTEP example: 64-byte address space → 6-bit addresses · page size 16 = 2⁴ → n = 4', 'plain');
    s.tag('bits', 400, 140, 'Logical address 21 = 010101', 'big');
    s.bar('pB', 300, 192, 110, 40, 'p = 01 → 1', '#0369a1');
    s.bar('dB', 450, 192, 170, 40, 'd = 0101 → 5', '#6d28d9');
    s.tag('row', 400, 245, 'Page table: page 1 → frame 7 = 111 in binary', 'note');
    s.bar('fB', 300, 298, 110, 40, 'f = 111', '#15803d');
    s.bar('dB2', 450, 298, 170, 40, 'd = 0101 (copied)', '#6d28d9');
    s.tag('res', 400, 350, 'Physical address = 1110101 = 117', 'big');
    s.tag('chk', 400, 392, 'Check in decimal: 7 × 16 + 5 = 112 + 5 = 117 ✔', 'plain');
    s.tag('h1', 400, 140, 'With 4 KB pages: offset = 12 bits = the last 3 hex digits', 'note');
    s.tag('h2', 400, 190, 'Logical 0x12345 → p = 0x12 (18) · d = 0x345 (837)');
    s.tag('h3', 400, 240, 'Page table: page 0x12 → frame 0x7');
    s.tag('h4', 400, 290, 'Physical = frame 7, then offset 345 = 0x7345 (29509)', 'good');
    s.tag('h5', 400, 340, 'Same rule every time: keep the offset, replace the page number with the frame number', 'plain');
  },
  steps: [
    { text: 'The hardware does not really divide. It just splits the bits. If the page size is 2 to the power n bytes, the lowest n bits of the address are the offset, and the bits above them are the page number.',
      run(s) { l27Show(s, ['title', 'rule']); } },
    { text: 'Here is an example from the free OSTEP textbook. The address space is 64 bytes, so every address has 6 bits. The page size is 16, which is 2 to the power 4, so the lowest 4 bits are the offset.',
      run(s) { s.show('ex'); } },
    { text: 'Take logical address 21. In binary, with 6 bits, it is 0 1 0 1 0 1.',
      run(s) { s.show('bits'); } },
    { text: 'Split it. The top 2 bits, 0 1, are the page number: page 1. The lowest 4 bits, 0 1 0 1, are the offset: 5.',
      run(s) { s.show('pB'); s.show('dB'); } },
    { text: 'The page table says that page 1 is in frame 7, which is 1 1 1 in binary.',
      run(s) { s.show('row'); } },
    { text: 'Now just write the frame bits in front of the same offset bits: 1 1 1, then 0 1 0 1. That is 117 in decimal. Check: 7 times 16, plus 5, is 117.',
      run(s) { l27Show(s, ['fB', 'dB2', 'res', 'chk']); } },
    { text: 'A handy shortcut for hexadecimal addresses. With 4 kilobyte pages, the offset is 12 bits, which is exactly the last 3 hex digits. So for the address 1 2 3 4 5 in hex, the page is 1 2, and the offset is 3 4 5. If that page is in frame 7, the physical address is 7 3 4 5 in hex.',
      run(s) {
        l27Hide(s, ['ex', 'bits', 'pB', 'dB', 'row', 'fB', 'dB2', 'res', 'chk']);
        l27Show(s, ['h1', 'h2', 'h3', 'h4', 'h5']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bit-calc',
  title: 'Bit calculations: pages, frames, page table size (worked example)',
  build(s) {
    s.tag('title', 400, 22, 'Bit calculations: the formulas, one worked example', 'title');
    s.tag('given', 400, 60, 'Given: 32-bit logical address · page size 4 KB · RAM 512 MB · page-table entry 4 bytes', 'note');
    s.tag('r1', 400, 100, 'Offset bits = log₂(page size) = log₂(2¹²) = 12');
    s.tag('r2', 400, 136, 'Page-number bits = 32 − 12 = 20 → number of pages = 2²⁰ (about 1 million)');
    s.tag('r3', 400, 172, 'Page-table entries = number of pages = 2²⁰ (one entry per page)');
    s.tag('r4', 400, 208, 'Page-table size = entries × entry size = 2²⁰ × 4 B = 2²² B = 4 MB', 'good');
    s.tag('r5', 400, 244, 'Frames = 512 MB ÷ 4 KB = 2²⁹ ÷ 2¹² = 2¹⁷ → frame-number bits = 17');
    s.tag('r6', 400, 280, 'Physical address bits = 17 + 12 = 29   (and 512 MB = 2²⁹ ✔)');
    s.tag('units', 400, 320, 'Use powers of two: 1 KB = 2¹⁰ = 1024 bytes · 1 MB = 2²⁰ · 1 GB = 2³⁰ (byte-addressable)', 'plain');
    s.tag('warn', 400, 320, 'Number of entries depends on the PAGES (logical side), not on the RAM size', 'bad');
    s.tag('g15', 400, 358, 'GATE 2015 asked exactly this: 32-bit, 4 KB pages, 4-byte entries → 4 MB', 'good');
    s.tag('g16', 400, 396, 'GATE 2016: 40-bit, 16 KB pages, 6-byte entries → 2²⁶ × 6 B = 384 MB', 'note');
  },
  steps: [
    { text: 'Placement tests and GATE love this numerical. We are given a 32-bit logical address, a page size of 4 kilobytes, 512 megabytes of RAM, and 4 bytes for each page table entry. Let\'s find everything, step by step.',
      run(s) { l27Show(s, ['title', 'given']); } },
    { text: 'Step 1, the offset. 4 kilobytes is 2 to the power 12 bytes, so the offset needs <b>12 bits</b>.',
      run(s) { s.show('r1'); } },
    { text: 'Step 2, the page number. The remaining bits are 32 minus 12, which is <b>20</b>. So the process can have 2 to the power 20 pages, about one million.',
      run(s) { s.show('r2'); } },
    { text: 'Step 3. The page table has one entry for every page, so it has 2 to the power 20 entries.',
      run(s) { s.show('r3'); } },
    { text: 'Step 4, the page table size: entries times entry size. 2 to the power 20, times 4 bytes, is <b>4 megabytes</b>. And that is for just one process!',
      run(s) { s.show('r4'); } },
    { text: 'Step 5, the physical side. 512 megabytes divided by 4 kilobytes gives 2 to the power 17 frames, so a frame number needs <b>17 bits</b>. A physical address is 17 plus 12, which is 29 bits.',
      run(s) { s.show('r5'); s.show('r6'); } },
    { text: 'Always use powers of two: 1 kilobyte is 1024 bytes, not 1000. GATE 2015 asked exactly this question, and the answer was 4 megabytes.',
      run(s) { s.show('units'); s.show('g15'); } },
    { text: 'One more, from GATE 2016: a 40-bit address, 16 kilobyte pages, and 6-byte entries. 40 minus 14 leaves 26 bits, so 2 to the power 26 entries, times 6 bytes, is <b>384 megabytes</b>. Remember, the number of entries depends on the number of pages, not on the RAM size.',
      run(s) { s.hide('units'); s.show('warn'); s.show('g16'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tlb',
  title: 'Where the page table lives, and how the TLB saves a memory access',
  build(s) {
    s.tag('title', 400, 22, 'The page table is in RAM. The TLB keeps a few entries close by.', 'title');
    s.node('cpu', 70, 130, '🧠', 'CPU', { w: 90, h: 64 });
    s.area('mmu', 285, 150, 230, 200, 'MMU (inside the CPU chip)', '');
    s.bar('tlbB', 285, 105, 190, 40, 'TLB (fast cache)', '#b45309');
    s.tag('te1', 285, 145, 'page 1 → frame 3', 'plain');
    s.tag('te2', 285, 168, 'page 0 → frame 1', 'plain');
    s.tag('te1on', 285, 145, 'page 1 → frame 3 ✔ hit', 'good');
    s.tag('te3', 285, 191, 'page 2 → frame 2 (just added)', 'plain');
    s.tag('flush', 285, 160, 'TLB emptied (flushed)', 'plain');
    s.tag('ptbr', 285, 226, 'PTBR → page table', 'note');
    s.area('ram', 630, 160, 300, 220, 'MAIN MEMORY (RAM)', '');
    s.bar('ptab', 660, 110, 200, 46, 'Page table of P', '#0369a1');
    s.bar('data', 660, 215, 200, 46, 'Data (in its frame)', '#15803d');
    s.packet('req', 'page 1', L27_PAGE);
    s.tag('acc', 400, 300, 'Memory accesses: 2', 'big');
    s.tag('n1', 400, 345, 'Page table in RAM · the PTBR points to it · its address is saved in the PCB (Lesson 8)', 'note');
    s.tag('n2', 400, 345, 'Without help: every access = 2 memory accesses (page table, then data)', 'bad');
    s.tag('n3', 400, 345, 'TLB = small, fast cache of recent page → frame entries (all searched at once)', 'good');
    s.tag('n4', 400, 345, 'TLB HIT: the frame is in the TLB → go straight to the data', 'good');
    s.tag('n5', 400, 345, 'TLB MISS: read the page table, copy the entry into the TLB, then read the data', 'bad');
    s.tag('n6', 400, 345, 'Locality → most accesses hit · a typical TLB has 32, 64 or 128 entries (OSTEP)', 'good');
    s.tag('n6b', 400, 382, 'Hit ratio h = hits ÷ total accesses', 'plain');
    s.tag('n7', 400, 345, 'Context switch: flush the TLB, or tag each entry with an ASID (address-space identifier)', 'note');
    s.tag('n8', 400, 345, 'Hit: t + m  ·  Miss: t + 2m   (t = TLB search time, m = one memory access)', 'good');
  },
  steps: [
    { text: 'Where is the page table kept? It can be huge, 4 megabytes in our example, so it lives in main memory. A register called the page table base register points to it. Each process has its own table, and its address is saved in the process\'s PCB. On a context switch, the OS just loads the new value into this register.',
      run(s) { l27Show(s, ['title', 'cpu', 'mmu', 'ptbr', 'ram', 'ptab', 'data', 'n1']); } },
    { text: 'But now there is a problem. To read one byte, the CPU first reads the page table in memory to get the frame number, and then it reads the data. That is <b>two</b> memory accesses for every access, so memory feels twice as slow.',
      async run(s, a) {
        s.hide('n1'); s.show('n2');
        s.at('req', [70, 190]); s.show('req');
        await s.move('req', [[70, 190], [520, 110]], 900, a);
        await s.move('req', [[520, 110], [520, 215]], 600, a);
        s.show('acc');
      } },
    { text: 'The fix is the <b>TLB</b>, the translation lookaside buffer. It is a small, very fast cache inside the MMU. It keeps the most recently used page to frame entries, and all its entries are searched at the same time.',
      run(s) { l27Hide(s, ['n2', 'acc', 'req']); l27Show(s, ['n3', 'tlbB', 'te1', 'te2']); } },
    { text: 'A TLB hit. The CPU asks for page 1. The TLB already has it: page 1 is in frame 3. So the MMU goes straight to the data. Only <b>one</b> memory access.',
      async run(s, a) {
        s.hide('n3'); s.show('n4'); s.show('te1on');
        s.setText('req', 'page 1'); s.at('req', [70, 190]); s.show('req');
        await s.move('req', [[70, 190], [150, 105]], 600, a);
        await s.move('req', [[150, 105], [430, 250], [520, 215]], 900, a);
        s.setText('acc', 'TLB hit: 1 memory access'); s.show('acc');
      } },
    { text: 'A TLB miss. Now the CPU asks for page 2. It is not in the TLB. So the MMU reads the page table in memory, gets frame 2, and copies this entry into the TLB for next time. Then it reads the data: two memory accesses.',
      async run(s, a) {
        s.hide('te1on'); s.hide('n4'); s.show('n5'); s.hide('acc');
        s.setText('req', 'page 2'); s.at('req', [70, 190]);
        await s.move('req', [[70, 190], [150, 105]], 600, a);
        await s.move('req', [[150, 105], [430, 60], [520, 110]], 900, a);
        s.show('te3');
        await s.move('req', [[520, 110], [520, 215]], 600, a);
        s.setText('acc', 'TLB miss: 2 memory accesses'); s.show('acc');
      } },
    { text: 'Why does such a small TLB work? Programs show <b>locality</b>: they keep using the same few pages for a while, so most accesses hit. A typical TLB has only 32, 64 or 128 entries. The hit ratio is the number of hits divided by the total number of accesses.',
      run(s) { l27Hide(s, ['n5', 'acc', 'req']); s.show('n6'); s.show('n6b'); } },
    { text: 'On a context switch, the TLB still holds the old process\'s entries. So the OS either flushes the TLB, which empties it, or each entry carries an address space identifier that says which process it belongs to.',
      run(s) { l27Hide(s, ['n6', 'n6b', 'te1', 'te2', 'te3']); s.show('flush'); s.show('n7'); } },
    { text: 'To sum up. A hit costs one TLB search plus one memory access. A miss costs one TLB search plus two memory accesses. We will use exactly this in the next scene.',
      run(s) { s.hide('n7'); s.hide('flush'); l27Show(s, ['te1', 'te2', 'te3', 'n8']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'emat',
  title: 'Effective memory access time (EMAT): formula and GATE 2014',
  build(s) {
    s.tag('title', 400, 22, 'Effective memory access time (EMAT) with a TLB', 'title');
    s.tag('sym', 400, 58, 'h = TLB hit ratio · t = TLB search time · m = one main-memory access time', 'plain');
    s.tag('none', 400, 100, 'No TLB: every access = page table + data = 2m', 'bad');
    s.tag('hit', 210, 100, 'TLB hit: t + m', 'good');
    s.tag('miss', 570, 100, 'TLB miss: t + m + m = t + 2m', 'bad');
    s.tag('f', 400, 145, 'EMAT = h × (t + m) + (1 − h) × (t + 2m)', 'big');
    s.tag('g0', 400, 192, 'GATE 2014: t = 10 ms, m = 80 ms, h = 0.6', 'note');
    s.tag('g1', 400, 230, 'Hit time = 10 + 80 = 90   ·   Miss time = 10 + 80 + 80 = 170');
    s.tag('g2', 400, 268, 'EMAT = 0.6 × 90 + 0.4 × 170 = 54 + 68 = 122 ms');
    s.tag('g3', 400, 306, 'Answer: 122 ms   (without a TLB: 2 × 80 = 160 ms)', 'good');
    s.tag('b0', 400, 192, 'Some books ignore t: EMAT = h × m + (1 − h) × 2m', 'note');
    s.tag('b1', 400, 230, 'Silberschatz 9th edition, quoted in the UIC notes (t ignored): 0.8 × 100 + 0.2 × 200 = 120 ns');
    s.tag('b2', 400, 268, 'Its 8th edition (t = 20 ns counted): 0.8 × 120 + 0.2 × 220 = 140 ns');
    s.tag('b3', 400, 306, 'Rule here: if t is given, add it, unless the question says to ignore it', 'good');
    s.tag('sc', 400, 350, 'Shortcut: EMAT = t + m + (1 − h) × m  →  10 + 80 + 0.4 × 80 = 122 ✔', 'plain');
    s.tag('ml', 400, 390, 'Two-level page table: a miss costs t + 3m (one access per level, then the data)', 'note');
  },
  steps: [
    { text: 'Effective memory access time is the <b>average</b> time for one memory access when a TLB is used. Three symbols: h is the TLB hit ratio, t is the TLB search time, and m is the time for one main memory access.',
      run(s) { l27Show(s, ['title', 'sym']); } },
    { text: 'Without any TLB, every access needs two memory accesses: the page table, and then the data. So it costs 2 times m.',
      run(s) { s.show('none'); } },
    { text: 'With a TLB, a hit costs t plus m: search the TLB, then read the data. A miss costs t plus 2 times m: search the TLB, read the page table, then read the data.',
      run(s) { s.hide('none'); s.show('hit'); s.show('miss'); } },
    { text: 'Now take the weighted average: h times the hit time, plus 1 minus h, times the miss time. This is the formula most questions use.',
      run(s) { s.show('f'); } },
    { text: 'GATE 2014. The TLB search takes 10 milliseconds, a memory access takes 80 milliseconds, and the hit ratio is 0.6. The hit time is 10 plus 80, which is 90. The miss time is 10 plus 80 plus 80, which is 170.',
      run(s) { s.show('g0'); s.show('g1'); } },
    { text: 'So the effective time is 0.6 times 90, which is 54, plus 0.4 times 170, which is 68. The total is <b>122 milliseconds</b>. Without the TLB, it would be 160.',
      run(s) { s.show('g2'); s.show('g3'); } },
    { text: 'Careful: questions differ. Some books ignore the TLB search time. With memory at 100 nanoseconds and an 80 percent hit ratio, that gives 120 nanoseconds. If the 20 nanosecond TLB time is counted, it is 140. Our rule: if the TLB time is given, add it, unless the question says to ignore it.',
      run(s) { l27Hide(s, ['g0', 'g1', 'g2', 'g3']); l27Show(s, ['b0', 'b1', 'b2', 'b3']); } },
    { text: 'Two last tips. A shortcut gives the same answer: t plus m, plus the miss ratio times m. And with a two-level page table, a miss costs t plus 3 times m, because each level needs one memory access before the data.',
      run(s) { s.show('sc'); s.show('ml'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'multilevel',
  title: 'Page tables too big? Multilevel, inverted and hashed page tables',
  build(s) {
    s.tag('title', 400, 22, 'When page tables get too big: multilevel, inverted, hashed', 'title');
    s.tag('p1', 400, 60, '32-bit address, 4 KB pages, 4-byte entries → 2²⁰ × 4 B = 4 MB of page table PER PROCESS', 'bad');
    s.tag('p2', 400, 96, 'OSTEP: 100 processes → 400 MB just for page tables · and each table must be one continuous block', 'plain');
    s.bar('oB', 220, 145, 170, 40, 'outer: 10 bits', '#0369a1');
    s.bar('iB', 400, 145, 170, 40, 'inner: 10 bits', '#6d28d9');
    s.bar('fB', 580, 145, 170, 40, 'offset: 12 bits', '#334155');
    s.bar('ot', 150, 236, 150, 44, 'Outer table', '#0369a1');
    s.bar('it1', 400, 210, 150, 36, 'Inner table A', '#6d28d9');
    s.bar('it2', 400, 262, 150, 36, 'Inner table B', '#6d28d9');
    s.bar('fr', 650, 210, 150, 36, 'Frame → data', '#15803d');
    s.link('l1', [225, 236], [325, 210]);
    s.link('l2', [225, 236], [325, 262]);
    s.link('l3', [475, 210], [575, 210]);
    s.tag('save', 400, 315, 'Only the inner tables in use exist: e.g. outer + 2 inner = 3 pages = 12 KB, not 4 MB', 'good');
    s.tag('cost', 400, 352, 'Cost: a TLB miss now needs 3 memory accesses (outer, inner, data)', 'note');
    s.tag('one', 400, 388, 'The outer table has 2¹⁰ entries × 4 B = 4 KB = exactly one page', 'plain');
    s.tag('inv1', 400, 160, 'INVERTED page table: ONE table for the whole system, one entry per FRAME', 'note');
    s.tag('inv2', 400, 198, 'Entry = (which process, which page) · saves memory · slow search → use a hash · sharing is hard');
    s.tag('h1', 400, 252, 'HASHED page table: hash(page number) → bucket → short chain of entries', 'note');
    s.tag('h2', 400, 290, 'Good for huge, sparse address spaces (for example 64-bit)');
    s.tag('sum', 400, 395, 'Multilevel: saves memory · Inverted: one entry per frame · Hashed: hash the page number', 'good');
  },
  steps: [
    { text: 'One-level page tables can get far too big. A 32-bit address with 4 kilobyte pages and 4-byte entries needs 4 megabytes of page table for <b>each</b> process. With 100 processes, that is 400 megabytes, and each table must sit in one continuous block.',
      run(s) { l27Show(s, ['title', 'p1', 'p2']); } },
    { text: 'The fix is to <b>page the page table</b>. Split the 20 page bits into two parts: 10 bits to pick an entry in an outer table, 10 bits to pick an entry in an inner table. The last 12 bits stay the offset.',
      run(s) { l27Show(s, ['oB', 'iB', 'fB']); } },
    { text: 'The outer table points to inner tables, and an inner table entry gives the frame. The outer table has 1024 entries of 4 bytes each, which is exactly one page.',
      run(s) { l27Show(s, ['ot', 'it1', 'it2', 'fr', 'l1', 'l2', 'l3', 'one']); } },
    { text: 'The saving: inner tables are created only for the parts of the address space that the process really uses. A small process may need just the outer table and two inner tables. That is 3 pages, or 12 kilobytes, instead of 4 megabytes.',
      run(s) { s.show('save'); } },
    { text: 'The cost: on a TLB miss, the MMU now reads the outer table, then the inner table, then the data. That is 3 memory accesses. So multilevel paging saves memory. It does not make access faster.',
      run(s) { s.show('cost'); } },
    { text: 'Another idea is the <b>inverted page table</b>. There is only one table for the whole system, with one entry per frame, saying which process and which page are in it. It saves memory, but searching it is slow, so a hash is used to speed it up.',
      run(s) {
        l27Hide(s, ['p1', 'p2', 'oB', 'iB', 'fB', 'ot', 'it1', 'it2', 'fr', 'l1', 'l2', 'l3', 'save', 'cost', 'one']);
        s.show('inv1'); s.show('inv2');
      } },
    { text: 'And the <b>hashed page table</b>: hash the page number to find a bucket, then follow a short chain of entries. It suits huge, sparse address spaces, such as 64-bit ones.',
      run(s) { l27Show(s, ['h1', 'h2', 'sum']); } },
  ]
},
];
