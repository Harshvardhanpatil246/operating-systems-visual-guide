/* Lesson 32: File Systems & Allocation Methods: animated scenes
 * Every number shown here (block layouts, pointers per block, maximum file sizes, bitmap bits and sizes,
 * disk reads) was checked with a small Node script and by hand.
 * Units: K = 2^10, M = 2^20, G = 2^30, T = 2^40. Bitmaps use 1 = free, 0 = allocated (Silberschatz).
 */
const L32 = { free: '#334155', A: '#0369a1', B: '#6d28d9', C: '#b45309', D: '#15803d', idx: '#be123c', other: '#b45309', used: '#b45309', op: '#0f766e' };
const L32X = i => 70 + 44 * i;                       // centre x of disk block i (16 blocks: 0..15)
const l32Range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
const l32Ids = (p, list) => list.map(i => p + i);
function l32Show(s, ids) { ids.forEach(i => s.show(i)); }
function l32Hide(s, ids) { ids.forEach(i => s.hide(i)); }
/* A row of 16 numbered blocks, and coloured copies of some blocks on top */
function l32Disk(s, p, y) { for (let i = 0; i < 16; i++) s.bar(p + i, L32X(i), y, 40, 34, String(i), L32.free); }
function l32Paint(s, p, blocks, color, y) { blocks.forEach(b => s.bar(p + b, L32X(b), y, 40, 34, String(b), color)); }
/* Show items one by one (instant when replaying) */
async function l32Seq(s, a, ids, ms = 220) { for (const i of ids) { s.show(i); await s.wait(ms, a); } }
/* Put a packet at a point: jump there if hidden, glide there if already visible */
async function l32Go(s, a, id, to, ms = 450) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
const L32_ALL16 = l32Range(0, 15);

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'what',
  title: 'What is a file system? Blocks, files and the record card',
  build(s) {
    s.tag('title', 400, 24, 'What is a file system? Giving your data a name and a home', 'title');
    s.tag('recall', 400, 60, 'Lesson 5: a disk is split into partitions (C:, D:). Inside ONE partition the OS sees:', 'plain');
    l32Disk(s, 'b', 105);
    s.tag('blk', 400, 142, 'numbered blocks of equal size (often 4 KB). The OS reads and writes whole blocks.', 'plain');
    l32Paint(s, 'f', [3, 4, 5], L32.A, 105);
    s.node('file', 110, 285, '📄', 'resume.pdf', { w: 90, h: 60, iconSize: 28 });
    s.tag('q', 470, 190, 'Its bytes go into blocks 3, 4, 5 … but who remembers that?', 'note');
    s.tag('fs', 400, 185, 'File system = the part of the OS that stores, names and finds files', 'good');
    s.tag('ex', 400, 217, 'Examples: NTFS (Windows) · ext4 (Linux) · FAT32 (pen drives)', 'plain');
    s.area('card', 575, 320, 370, 160, "THE FILE'S RECORD CARD", '');
    s.tag('a0', 485, 290, 'Type: PDF'); s.tag('a1', 665, 290, 'Size: 10 KB');
    s.tag('a2', 485, 325, 'Blocks: 3, 4, 5'); s.tag('a3', 665, 325, 'Owner: asha');
    s.tag('a4', 485, 360, 'Protection: rw-r--r--'); s.tag('a5', 665, 360, 'Modified: 10:42 AM');
    s.tag('fcbt', 400, 186, 'This record = File Control Block (FCB) · in Unix: an inode ("index node")', 'good');
    s.tag('noname', 575, 217, 'The NAME is not on the card: the directory keeps it', 'note');
    s.tag('dir', 190, 382, 'Directory: "resume.pdf" → inode 23', 'note');
    s.tag('opsT', 400, 250, 'Programs use files only through system calls (Lesson 4):', 'note');
    ['create', 'open', 'read', 'write', 'seek', 'close', 'delete'].forEach((o, k) => s.bar('op' + k, 100 + 100 * k, 300, 90, 38, o, L32.op));
    s.tag('fd', 400, 350, 'open() checks permission, copies the FCB into memory and returns a file descriptor (a small number)', 'plain');
    s.tag('sum', 400, 395, 'File = named data · File system = organiser · FCB / inode = record card', 'good');
  },
  steps: [
    { text: 'Recall Lesson 5: a disk is split into partitions, like C and D. Inside one partition, the operating system sees a long row of numbered <b>blocks</b>, all the same size, often 4 kilobytes. It always reads or writes a whole block.',
      run(s) { l32Show(s, ['title', 'recall', 'blk', ...l32Ids('b', L32_ALL16)]); } },
    { text: 'You save a file called resume.pdf. A <b>file</b> is a named collection of related data. For the operating system, it is just a sequence of bytes. Its bytes go into some free blocks, here 3, 4 and 5. But who will remember that?',
      async run(s, a) { s.show('file'); await s.wait(300, a); await l32Seq(s, a, ['f3', 'f4', 'f5'], 250); s.show('q'); } },
    { text: 'That is the job of the <b>file system</b>: the part of the operating system that stores, names and finds files. Windows uses NTFS, Linux uses ext4, and pen drives often use FAT32.',
      run(s) { s.hide('q'); s.show('fs'); s.show('ex'); } },
    { text: 'For every file, the file system keeps a record card of its <b>attributes</b>: its type, size, the blocks it uses, its owner, who may read or write it, and timestamps such as when it was last modified.',
      async run(s, a) { s.show('card'); await l32Seq(s, a, ['a0', 'a1', 'a2', 'a3', 'a4', 'a5'], 200); } },
    { text: 'This record is called the <b>file control block</b>. Unix and Linux call it an <b>inode</b>, short for index node. One surprise: the file name is not on the card. The <b>directory</b> keeps the name, and points to the inode by its number.',
      run(s) { s.hide('fs'); s.hide('ex'); l32Show(s, ['fcbt', 'noname', 'dir']); s.hl('file'); } },
    { text: 'Programs use files only through <b>system calls</b>, from Lesson 4: create, open, read, write, seek, close and delete. Open checks your permission, copies the record card into memory, and returns a small number called a <b>file descriptor</b>.',
      async run(s, a) {
        s.hl('file', false);
        l32Hide(s, ['card', 'a0', 'a1', 'a2', 'a3', 'a4', 'a5', 'noname', 'file', 'dir']);
        s.show('opsT'); await l32Seq(s, a, l32Ids('op', l32Range(0, 6)), 180); s.show('fd');
      } },
    { text: 'Remember: a file is named data, the file system is the organiser, and the file control block, or inode, is each file\'s record card.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'directory',
  title: 'Directory structures, hard links and soft links',
  build(s) {
    s.tag('title', 400, 24, 'Directory structures: how file names are organised', 'title');
    s.tag('def', 400, 58, 'A directory (folder) = a special file holding entries: file name → that file\'s inode', 'plain');
    s.tag('de1', 400, 150, 'entry:  resume.pdf  →  inode 23');
    s.tag('de2', 400, 190, 'entry:  notes.txt  →  inode 31');
    s.tag('de3', 400, 230, 'entry:  photos  →  inode 40  (a folder inside this folder)');
    // 1) single-level
    s.node('r1', 400, 130, '📁', 'one directory for all', { w: 70, h: 50, iconSize: 26 });
    const F1 = [[120, 'notes.txt'], [260, 'a.c'], [400, 'song.mp3'], [540, 'cv.pdf'], [680, 'notes.txt ✖']];
    F1.forEach(([x, n], k) => { s.node('s' + k, x, 250, '📄', n, { w: 80, h: 48, iconSize: 22 }); s.link('sl' + k, [400, 185], [x, 226]); });
    s.tag('n1', 400, 345, 'Every name must be unique: a second notes.txt is not allowed', 'bad');
    // 2) two-level
    s.node('mfd', 400, 105, '🗂️', 'master directory', { w: 70, h: 50, iconSize: 26 });
    s.node('u1', 250, 205, '📁', 'asha', { w: 70, h: 46, iconSize: 24 });
    s.node('u2', 550, 205, '📁', 'ravi', { w: 70, h: 46, iconSize: 24 });
    [[170, 'notes.txt'], [330, 'cv.pdf'], [470, 'notes.txt'], [630, 'a.c']].forEach(([x, n], k) => s.node('t' + k, x, 315, '📄', n, { w: 80, h: 44, iconSize: 22 }));
    s.link('m1', [400, 160], [250, 182]); s.link('m2', [400, 160], [550, 182]);
    s.link('e0', [250, 258], [170, 293]); s.link('e1', [250, 258], [330, 293]);
    s.link('e2', [550, 258], [470, 293]); s.link('e3', [550, 258], [630, 293]);
    s.tag('n2', 400, 397, 'Same name allowed for different users · but no sub-folders, hard to share', 'note');
    // 3) tree
    s.tag('tr', 400, 100, '📁 /  (root)'); s.tag('th', 260, 170, '📁 home'); s.tag('tb', 540, 170, '📁 bin');
    s.tag('ta', 180, 240, '📁 asha'); s.tag('tv', 340, 240, '📁 ravi'); s.tag('tl', 540, 240, '📄 ls');
    s.tag('tf', 180, 310, '📄 resume.pdf'); s.tag('tn', 340, 310, '📄 notes.txt');
    s.link('k1', [400, 113], [260, 157]); s.link('k2', [400, 113], [540, 157]);
    s.link('k3', [260, 183], [180, 227]); s.link('k4', [260, 183], [340, 227]); s.link('k5', [540, 183], [540, 227]);
    s.link('k6', [180, 253], [180, 297]); s.link('k7', [340, 253], [340, 297]);
    s.tag('path', 400, 365, 'Absolute path: /home/asha/resume.pdf · Relative (from /home/asha): resume.pdf', 'good');
    // 4) acyclic graph
    s.link('sh', [325, 253], [215, 297], { dashed: true });
    s.tag('n5', 590, 310, 'One file, two parents (no cycles)', 'note');
    // links
    s.tag('hard', 400, 360, 'Hard link = another NAME for the same inode   (ln target name)', 'good');
    s.tag('soft', 400, 395, 'Soft link = a small file that stores the target\'s PATH   (ln -s target name)', 'note');
    s.tag('del1', 400, 360, 'Delete the original → hard link still works (data freed when link count = 0)', 'good');
    s.tag('del2', 400, 395, 'Delete the original → soft link breaks (a "dangling" link)', 'bad');
    s.tag('rule', 590, 310, 'Hard links: same file system, no directories', 'plain');
  },
  steps: [
    { text: 'A <b>directory</b>, or folder, is a special file. It holds a list of entries: each file name, and a pointer to that file\'s inode. How should these names be organised? There are four classic answers.',
      async run(s, a) { s.show('title'); s.show('def'); await l32Seq(s, a, ['de1', 'de2', 'de3'], 300); } },
    { text: 'One: <b>single-level</b>. One directory for everyone. It is simple, but every name must be unique. If two users both want a file called notes.txt, the second one is not allowed.',
      async run(s, a) { l32Hide(s, ['de1', 'de2', 'de3']); s.show('r1'); await s.wait(250, a); for (let k = 0; k < 5; k++) { s.show('sl' + k); s.show('s' + k); await s.wait(180, a); } s.show('n1'); s.hl('s4'); } },
    { text: 'Two: <b>two-level</b>. A master directory has one directory per user. Now asha and ravi can both have notes.txt. But there are no sub-folders, and sharing files is hard.',
      async run(s, a) {
        l32Hide(s, ['r1', 'n1', ...l32Ids('s', [0, 1, 2, 3, 4]), ...l32Ids('sl', [0, 1, 2, 3, 4])]);
        s.show('mfd'); await s.wait(200, a);
        l32Show(s, ['m1', 'm2', 'u1', 'u2']); await s.wait(250, a);
        l32Show(s, ['e0', 'e1', 'e2', 'e3', 't0', 't1', 't2', 't3']); s.show('n2');
      } },
    { text: 'Three: the <b>tree</b>, which Windows and Linux use today. Folders can hold folders. A file is named by its <b>path</b>. An absolute path starts from the root. A relative path starts from your current folder.',
      async run(s, a) {
        l32Hide(s, ['mfd', 'u1', 'u2', 'm1', 'm2', 'e0', 'e1', 'e2', 'e3', 't0', 't1', 't2', 't3', 'n2']);
        s.show('tr'); await s.wait(200, a);
        l32Show(s, ['k1', 'k2', 'th', 'tb']); await s.wait(200, a);
        l32Show(s, ['k3', 'k4', 'k5', 'ta', 'tv', 'tl']); await s.wait(200, a);
        l32Show(s, ['k6', 'k7', 'tf', 'tn']); s.show('path');
      } },
    { text: 'Four: the <b>acyclic graph</b>. It is a tree plus links, so one file can appear in two folders. Here ravi\'s folder also points to asha\'s resume. Cycles are not allowed, so a search can never loop forever.',
      run(s) { s.show('sh'); s.show('n5'); s.hl('tf'); } },
    { text: 'There are two kinds of links. A <b>hard link</b> is just another name for the same inode. A <b>soft</b>, or symbolic, link is a small separate file that stores the path of the target.',
      run(s) { s.hl('tf', false); s.hide('path'); s.show('hard'); s.show('soft'); } },
    { text: 'Now delete the original file. The hard link still works, because the data is freed only when the inode\'s link count becomes zero. The soft link breaks: its path leads nowhere. Also, hard links cannot point to directories or to another file system. Soft links can.',
      run(s) { l32Hide(s, ['hard', 'soft', 'n5']); l32Show(s, ['del1', 'del2', 'rule']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'allocation',
  title: 'Allocation methods (1): contiguous and linked (FAT)',
  build(s) {
    s.tag('title', 400, 24, 'Allocation methods (1): contiguous and linked', 'title');
    l32Disk(s, 'b', 90);
    l32Paint(s, 'c', [2, 3, 4], L32.A, 90);
    l32Paint(s, 'c', [5, 6, 7, 8], L32.B, 90);
    l32Paint(s, 'c', [12, 13, 14, 15], L32.C, 90);
    s.tag('lA', L32X(3), 128, 'A', 'plain'); s.tag('lB', (L32X(6) + L32X(7)) / 2, 128, 'B', 'plain'); s.tag('lC', (L32X(13) + L32X(14)) / 2, 128, 'C', 'plain');
    l32Paint(s, 'd', [9, 0, 11, 1], L32.D, 90);
    [[9, '→ 0'], [0, '→ 11'], [11, '→ 1'], [1, 'end']].forEach(([b, t]) => s.tag('p' + b, L32X(b), 128, t, 'plain'));
    s.packet('rd', 'read', '#fbbf24');
    s.tag('msg', 400, 162, 'Which blocks does a file get? Three methods: contiguous · linked · indexed', 'note');
    s.tag('cdef', 400, 162, 'Contiguous: each file gets ONE run of neighbouring blocks', 'good');
    s.area('dir', 200, 290, 340, 170, 'DIRECTORY', '');
    s.tag('dA', 200, 255, 'A: start 2, length 3'); s.tag('dB', 200, 290, 'B: start 5, length 4'); s.tag('dC', 200, 325, 'C: start 12, length 4');
    s.tag('dD', 200, 290, 'D: first block 9, last block 1');
    s.tag('r1', 590, 240, "B's block 2 = start + 2 = 5 + 2 = 7 → 1 read", 'good');
    s.tag('r2', 590, 280, 'Reading in order: almost no arm movement', 'good');
    s.tag('f1', 590, 240, 'D needs 4 blocks: 5 are free, but no 4 in a row', 'bad');
    s.tag('f2', 590, 280, 'A cannot grow: block 5 belongs to B', 'bad');
    s.tag('f3', 590, 320, 'This is external fragmentation', 'note');
    s.tag('f4', 590, 360, 'Fix: compaction (defragment) · slow', 'plain');
    s.tag('ldef', 400, 162, 'Linked: each block also stores the number of the NEXT block', 'good');
    s.tag('l1', 590, 240, "To reach D's 4th block: read 9, 0, 11 first", 'bad');
    s.tag('l2', 590, 280, 'Pointer in every block; a bad one loses the rest', 'bad');
    s.tag('l3', 590, 320, 'No external fragmentation · grows easily', 'good');
    s.tag('fatdef', 400, 162, 'FAT: move the pointers OUT of the blocks into one table at the start of the disk', 'good');
    s.area('fatA', 590, 290, 360, 170, 'FILE ALLOCATION TABLE (FAT)', '');
    s.tag('ft1', 590, 255, 'FAT[9] = 0  ·  FAT[0] = 11'); s.tag('ft2', 590, 290, 'FAT[11] = 1  ·  FAT[1] = end');
    s.tag('ft3', 590, 325, 'Table can be cached in RAM → fast jumps', 'plain'); s.tag('ft4', 590, 352, 'Used by MS-DOS and FAT32 pen drives', 'plain');
    s.tag('sum', 400, 400, 'Contiguous: fast, but fragments · Linked: no external fragmentation, but slow jumps', 'note');
  },
  steps: [
    { text: 'Now the core question: when a file is saved, <b>which blocks</b> does it get? There are three methods: <b>contiguous</b>, <b>linked</b> and <b>indexed</b>. We start with the first two.',
      run(s) { l32Show(s, ['title', 'msg', ...l32Ids('b', L32_ALL16)]); } },
    { text: '<b>Contiguous</b> allocation: each file gets one run of neighbouring blocks. The directory stores only the start and the length. File A starts at 2, length 3. B starts at 5, length 4. C starts at 12, length 4.',
      async run(s, a) {
        s.hide('msg'); s.show('cdef'); s.show('dir');
        await l32Seq(s, a, ['c2', 'c3', 'c4', 'lA', 'dA'], 150);
        await l32Seq(s, a, ['c5', 'c6', 'c7', 'c8', 'lB', 'dB'], 150);
        await l32Seq(s, a, ['c12', 'c13', 'c14', 'c15', 'lC', 'dC'], 150);
      } },
    { text: 'It is very fast. Reading in order needs almost no movement of the disk arm. And jumping is easy: block 2 of file B, counting from 0, is just 5 plus 2, which is block 7. One read.',
      run(s) { s.show('r1'); s.show('r2'); s.hl('c7'); } },
    { text: 'But there are problems. A new file D needs 4 blocks. Five blocks are free, but they sit in gaps of 2 and 3, so D cannot fit. Also, file A cannot grow, because the next block, 5, already belongs to B.',
      run(s) { s.hl('c7', false); s.hide('r1'); s.hide('r2'); s.show('f1'); s.show('f2'); [0, 1, 9, 10, 11].forEach(b => s.hl('b' + b)); } },
    { text: 'This waste, free space broken into small gaps, is called <b>external fragmentation</b>. The fix is compaction, also called defragmenting: moving the files together. It works, but it is slow.',
      run(s) { s.show('f3'); s.show('f4'); } },
    { text: '<b>Linked</b> allocation: each block also stores the number of the next block, like a chain. Now file D can use any free blocks: 9, then 0, then 11, then 1. The directory stores only the first and the last block.',
      async run(s, a) {
        [0, 1, 9, 10, 11].forEach(b => s.hl('b' + b, false));
        l32Hide(s, ['f1', 'f2', 'f3', 'f4', 'cdef', 'dA', 'dB', 'dC']);
        s.show('ldef'); s.show('dD');
        for (const b of [9, 0, 11, 1]) { s.show('d' + b); s.show('p' + b); await s.wait(300, a); }
      } },
    { text: 'There is no external fragmentation, and files grow easily. But jumping is slow. To reach the 4th block of D, the system must first read blocks 9, 0 and 11, just to find the pointers. Each block also loses a little space to its pointer.',
      async run(s, a) {
        l32Show(s, ['l1', 'l2', 'l3']);
        for (const b of [9, 0, 11, 1]) { await l32Go(s, a, 'rd', [L32X(b), 52]); s.hl('d' + b); await s.wait(250, a); }
      } },
    { text: '<b>FAT</b>, the file allocation table, is a smarter linked method. It takes all the next pointers out of the blocks and keeps them in one table at the start of the disk. The table can be cached in memory, so following the chain needs no extra disk reads. MS-DOS used it, and FAT32 pen drives still do.',
      run(s) {
        [9, 0, 11, 1].forEach(b => s.hl('d' + b, false));
        l32Hide(s, ['l1', 'l2', 'l3', 'ldef', 'rd', 'p9', 'p0', 'p11', 'p1']);
        l32Show(s, ['fatdef', 'fatA', 'ft1', 'ft2', 'ft3', 'ft4']);
        s.setText('dD', 'D: first block 9 (the FAT holds the rest)');
      } },
    { text: 'Summary. Contiguous is fast, but suffers from external fragmentation and growth problems. Linked has no external fragmentation, but random access is slow. Next, indexed allocation fixes that.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'indexed',
  title: 'Allocation methods (2): indexed allocation, and all three compared',
  build(s) {
    s.tag('title', 400, 24, 'Allocation methods (2): indexed allocation', 'title');
    s.tag('dirE', 130, 100, 'Directory: E → index block 10', 'note');
    s.node('idx', 400, 95, '📇', 'index block (block 10)', { w: 110, h: 54, iconSize: 26 });
    s.tag('idxc', 640, 95, 'holds: [ 4, 13, 1, 7 ]', 'note');
    l32Disk(s, 'b', 230);
    l32Paint(s, 'o', [0, 2, 5, 8, 14], L32.other, 230);
    l32Paint(s, 'x', [10], L32.idx, 230);
    l32Paint(s, 'e', [4, 13, 1, 7], L32.D, 230);
    [4, 13, 1, 7].forEach(b => s.link('k' + b, [400, 158], [L32X(b), 213]));
    [[4, '#0'], [13, '#1'], [1, '#2'], [7, '#3'], [10, 'index']].forEach(([b, t]) => s.tag('n' + b, L32X(b), 268, t, 'plain'));
    s.tag('leg', 400, 298, 'green = file E · red = its index block · orange = other files · dark = free', 'plain');
    s.tag('def', 400, 330, 'Indexed: each file has ONE index block that lists ALL its block numbers', 'good');
    s.tag('d1', 400, 330, "E's block #2: read index block → entry #2 = block 1 → read block 1 (2 reads)", 'good');
    s.tag('d2', 400, 365, 'Any free block can be used → no external fragmentation; grows until the index is full', 'good');
    s.tag('c1', 400, 330, 'Overhead: a whole index block, even for a 1-block file', 'bad');
    s.tag('c2', 400, 365, 'One 4 KB index block holds 4096 ÷ 4 = 1024 numbers → max 1024 × 4 KB = 4 MB', 'bad');
    s.tag('c3', 400, 400, 'Bigger files: linked index blocks, multi-level index, or the Unix inode (next)', 'note');
    // comparison grid
    s.tag('hc', 330, 75, 'Contiguous', 'note'); s.tag('hk', 500, 75, 'Linked', 'note'); s.tag('hi', 680, 75, 'Indexed', 'note');
    const rows = [
      ['Direct access', ['Fast (start + i)', 'good'], ['Slow (follow chain)', 'bad'], ['Fast (look up index)', 'good']],
      ['External fragmentation', ['Yes', 'bad'], ['No', 'good'], ['No', 'good']],
      ['File growth', ['Hard', 'bad'], ['Easy', 'good'], ['Easy (till index full)', 'good']],
      ['Space overhead', ['None', 'good'], ['Pointer per block', 'bad'], ['Index block per file', 'bad']],
      ['Reads to reach 10th block', ['1', 'good'], ['10', 'bad'], ['2', 'good']],
    ];
    rows.forEach(([lab, c, l, i], r) => {
      const y = 120 + 40 * r;
      s.tag('g' + r, 135, y, lab); s.tag('gc' + r, 330, y, c[0], c[1]); s.tag('gl' + r, 500, y, l[0], l[1]); s.tag('gi' + r, 680, y, i[0], i[1]);
    });
    s.tag('fatn', 400, 330, 'FAT (table cached in RAM): linked, but reaching the 10th block needs only 1 disk read', 'plain');
    s.tag('sum', 400, 375, 'Indexed = direct access of contiguous + flexibility of linked, paid for by an index block', 'good');
  },
  steps: [
    { text: '<b>Indexed</b> allocation. Each file gets one extra block, the <b>index block</b>, that lists all of its block numbers. File E uses blocks 4, 13, 1 and 7, and its index block is block 10. The directory only says: E, index block 10.',
      async run(s, a) {
        l32Show(s, ['title', ...l32Ids('b', L32_ALL16), ...l32Ids('o', [0, 2, 5, 8, 14]), 'leg']);
        await s.wait(250, a);
        l32Show(s, ['x10', 'n10', 'dirE', 'idx', 'idxc']); await s.wait(300, a);
        for (const b of [4, 13, 1, 7]) { s.show('k' + b); s.show('e' + b); s.show('n' + b); await s.wait(220, a); }
        s.show('def');
      } },
    { text: 'Jumping is easy. To read block number 2 of E, the system reads the index block, sees that entry 2 is block 1, and reads block 1. That is two reads, or just one if the index block is already in memory.',
      run(s) { s.hide('def'); s.show('d1'); s.hl('k1'); s.hl('e1'); s.hl('idx'); } },
    { text: 'Any free block can be used, so there is <b>no external fragmentation</b>, and the file can grow until its index block is full.',
      run(s) { ['k1', 'e1', 'idx'].forEach(i => s.hl(i, false)); s.show('d2'); } },
    { text: 'The cost. Even a one-block file needs a whole index block. And one index block has limited room: a 4 kilobyte block with 4 byte numbers holds 1024 numbers, so the file can be at most 4 megabytes. Bigger files need more levels of index, like the Unix inode, which comes next.',
      run(s) { s.hide('d1'); s.hide('d2'); l32Show(s, ['c1', 'c2', 'c3']); } },
    { text: 'Now compare all three. Direct access is fast in contiguous and indexed allocation, but slow in linked. External fragmentation: only contiguous allocation suffers from it.',
      run(s) {
        l32Hide(s, [...l32Ids('b', L32_ALL16), ...l32Ids('o', [0, 2, 5, 8, 14]), 'x10', 'n10', 'dirE', 'idx', 'idxc', 'leg', 'c1', 'c2', 'c3',
          ...l32Ids('k', [4, 13, 1, 7]), ...l32Ids('e', [4, 13, 1, 7]), ...l32Ids('n', [4, 13, 1, 7])]);
        l32Show(s, ['hc', 'hk', 'hi', 'g0', 'gc0', 'gl0', 'gi0', 'g1', 'gc1', 'gl1', 'gi1']);
      } },
    { text: 'File growth is hard only for contiguous. Overhead: linked pays a pointer in every block, indexed pays a whole index block. To reach the 10th block: 1 read, 10 reads, and 2 reads. With FAT, the table is in memory, so it is 1 read.',
      async run(s, a) { for (const r of [2, 3, 4]) { l32Show(s, ['g' + r, 'gc' + r, 'gl' + r, 'gi' + r]); await s.wait(300, a); } s.show('fatn'); } },
    { text: 'So, indexed allocation gives the direct access of contiguous allocation and the flexibility of linked allocation, and it pays for this with an index block. That is the line to say in an interview.',
      run(s) { s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'inode',
  title: 'Unix inode: direct and indirect pointers, and the maximum file size',
  build(s) {
    s.tag('title', 400, 22, 'Unix inode: 12 direct + 3 indirect pointers (4 KB blocks, 4-byte pointers)', 'title');
    s.area('ino', 120, 210, 190, 290, 'INODE', '');
    s.bar('m', 120, 115, 160, 30, 'metadata', '#475569');
    s.bar('pd', 120, 165, 160, 34, '12 direct', '#0369a1');
    s.bar('pd10', 120, 165, 160, 34, '10 direct', '#0369a1');
    s.bar('ps', 120, 220, 160, 34, 'single indirect', '#6d28d9');
    s.bar('pdd', 120, 275, 160, 34, 'double indirect', '#b45309');
    s.bar('pt', 120, 330, 160, 34, 'triple indirect', '#be123c');
    s.tag('ppb', 500, 95, 'One 4 KB block holds 4096 ÷ 4 = 1024 pointers', 'note');
    // direct row
    s.link('ld0', [200, 165], [250, 165]); s.bar('dd', 277, 165, 54, 30, 'data', '#15803d');
    s.tag('r0', 430, 165, '12 × 4 KB = 48 KB', 'good');
    // single indirect row
    s.link('ls0', [200, 220], [250, 220]); s.bar('si1', 282, 220, 64, 30, 'index', '#475569');
    s.link('ls1', [314, 220], [336, 220]); s.bar('sd', 363, 220, 54, 30, 'data', '#15803d');
    s.tag('r1', 520, 220, '1024 × 4 KB = 4 MB', 'good');
    // double indirect row
    s.link('lb0', [200, 275], [250, 275]); s.bar('bi1', 282, 275, 64, 30, 'index', '#475569');
    s.link('lb1', [314, 275], [336, 275]); s.bar('bi2', 368, 275, 64, 30, 'index', '#475569');
    s.link('lb2', [400, 275], [422, 275]); s.bar('bd', 449, 275, 54, 30, 'data', '#15803d');
    s.tag('r2', 600, 275, '1024² × 4 KB = 4 GB', 'good');
    // triple indirect row
    s.link('lt0', [200, 330], [250, 330]); s.bar('ti1', 282, 330, 64, 30, 'index', '#475569');
    s.link('lt1', [314, 330], [336, 330]); s.bar('ti2', 368, 330, 64, 30, 'index', '#475569');
    s.link('lt2', [400, 330], [422, 330]); s.bar('ti3', 454, 330, 64, 30, 'index', '#475569');
    s.link('lt3', [486, 330], [508, 330]); s.bar('td', 535, 330, 54, 30, 'data', '#15803d');
    s.tag('r3', 680, 330, '1024³ × 4 KB = 4 TB', 'good');
    s.tag('f', 400, 382, 'Max = (12 + 1024 + 1024² + 1024³) × 4 KB ≈ 4 TB', 'big');
    s.tag('g19a', 400, 374, 'GATE 2019 (no triple): (12 + 1024 + 1024²) × 4096 = 4,299,210,752 bytes', 'note');
    s.tag('g19b', 400, 404, '÷ 2³⁰ = 4.004 → answer 4.0 GB   (÷ 10⁹ would give 4.3: wrong units)', 'good');
    s.tag('g04a', 400, 374, 'GATE 2004: 10 direct + 3 indirect, 1 KB blocks, 4-byte addresses → 256 per block', 'note');
    s.tag('g04b', 400, 404, '(10 + 256 + 256² + 256³) × 1 KB ≈ 2²⁴ × 2¹⁰ = 2³⁴ bytes → option (C)', 'good');
  },
  steps: [
    { text: 'Unix keeps the list of a file\'s blocks inside its <b>inode</b>, using a combined scheme. After the metadata come 12 <b>direct</b> pointers, then one <b>single</b>, one <b>double</b> and one <b>triple indirect</b> pointer. Here each block is 4 kilobytes and each pointer is 4 bytes.',
      async run(s, a) { l32Show(s, ['title', 'ino', 'm']); await l32Seq(s, a, ['pd', 'ps', 'pdd', 'pt'], 200); } },
    { text: 'A direct pointer points straight to a data block. 12 direct pointers reach 12 blocks: 12 times 4 kilobytes is 48 kilobytes. Most files are small, so they need nothing more.',
      async run(s, a) { s.hl('pd'); await l32Seq(s, a, ['ld0', 'dd', 'r0'], 250); } },
    { text: 'A <b>single indirect</b> pointer points to an index block that is full of pointers. One 4 kilobyte block holds 4096 divided by 4, which is 1024 pointers. So it reaches 1024 blocks: 4 megabytes.',
      async run(s, a) { s.hl('pd', false); s.hl('ps'); s.show('ppb'); await l32Seq(s, a, ['ls0', 'si1', 'ls1', 'sd', 'r1'], 220); } },
    { text: 'A <b>double indirect</b> pointer points to an index block of index blocks. That is 1024 times 1024 data blocks, about a million, times 4 kilobytes: 4 gigabytes.',
      async run(s, a) { s.hl('ps', false); s.hl('pdd'); await l32Seq(s, a, ['lb0', 'bi1', 'lb1', 'bi2', 'lb2', 'bd', 'r2'], 200); } },
    { text: 'A <b>triple indirect</b> pointer adds one more level: 1024 cubed blocks, times 4 kilobytes, which is 4 terabytes.',
      async run(s, a) { s.hl('pdd', false); s.hl('pt'); await l32Seq(s, a, ['lt0', 'ti1', 'lt1', 'ti2', 'lt2', 'ti3', 'lt3', 'td', 'r3'], 170); } },
    { text: 'So the maximum file size is 12, plus 1024, plus 1024 squared, plus 1024 cubed, all times 4 kilobytes. That is about 4 terabytes: the biggest level dominates. The key step is always: pointers per block equals block size divided by pointer size.',
      run(s) { s.hl('pt', false); s.show('f'); } },
    { text: 'This came in GATE 2019, but without the triple indirect pointer. 12 plus 1024 plus 1024 squared, times 4096, is 4,299,210,752 bytes. Divide by 2 to the power 30, and you get 4.0 gigabytes. Dividing by 10 to the power 9 gives 4.3, which is the wrong unit here.',
      run(s) {
        l32Hide(s, ['f', 'pt', 'lt0', 'ti1', 'lt1', 'ti2', 'lt2', 'ti3', 'lt3', 'td', 'r3']);
        s.setText('title', 'GATE 2019: 12 direct + single + double indirect (4 kB blocks, 32-bit addresses)');
        s.show('g19a'); s.show('g19b');
      } },
    { text: 'And GATE 2004: 10 direct pointers and all three indirect ones, with 1 kilobyte blocks and 4 byte addresses. Now one block holds only 256 pointers. The triple level alone gives 256 cubed blocks of 1 kilobyte, which is 2 to the power 34 bytes, so the answer is about 2 to the power 34.',
      run(s) {
        l32Hide(s, ['g19a', 'g19b', 'pd']);
        s.setText('title', 'GATE 2004: 10 direct + 3 indirect pointers (1 KB blocks, 4-byte pointers)');
        s.setText('ppb', 'One 1 KB block holds 1024 ÷ 4 = 256 pointers');
        s.setText('r0', '10 × 1 KB = 10 KB'); s.setText('r1', '256 × 1 KB = 256 KB');
        s.setText('r2', '256² × 1 KB = 64 MB'); s.setText('r3', '256³ × 1 KB = 16 GB');
        l32Show(s, ['pd10', 'pt', 'lt0', 'ti1', 'lt1', 'ti2', 'lt2', 'ti3', 'lt3', 'td', 'r3', 'g04a', 'g04b']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'freespace',
  title: 'Free-space management: bit vector, linked list, grouping, counting',
  build(s) {
    s.tag('title', 400, 24, 'Free-space management: which blocks are free?', 'title');
    l32Disk(s, 'b', 80);
    l32Paint(s, 'u', [0, 1, 6, 7, 14, 15], L32.used, 80);
    const bits = '0011110011111100';
    for (let i = 0; i < 16; i++) s.tag('bt' + i, L32X(i), 118, bits[i], bits[i] === '1' ? 'good' : '');
    s.tag('leg', 400, 150, 'orange = used by files · grey = free', 'plain');
    s.packet('hd', 'next free', '#fbbf24');
    s.tag('q', 400, 195, 'Before giving blocks to a new file, the OS must know which blocks are free', 'note');
    s.tag('bv', 400, 195, 'Bit vector (bitmap): one bit per block · 1 = free, 0 = used (Silberschatz)', 'good');
    s.tag('bits', 400, 238, '0011 1100 1111 1100', 'big');
    s.tag('ff', 400, 282, 'First free block = position of the first 1 → block 2', 'good');
    s.tag('conv', 400, 318, 'OSTEP uses the opposite (0 = free, 1 = used): read the question!', 'note');
    s.tag('sz1', 400, 282, 'Size: 1 bit per block. 32 GB ÷ 4 KB = 2²³ blocks', 'note');
    s.tag('sz2', 400, 318, '2²³ bits = 2²⁰ bytes = 1 MB of bitmap', 'good');
    s.tag('ll', 400, 195, 'Linked list: remember the first free block; each free block points to the next', 'good');
    s.tag('chain', 400, 238, 'head → 2 → 3 → 4 → 5 → 8 → 9 → 10 → 11 → 12 → 13 → end');
    s.tag('llp', 400, 282, 'No extra table, but walking the list is slow (rarely needed)', 'note');
    s.tag('gr', 400, 195, 'Grouping: the first free block stores the numbers of the next n free blocks', 'good');
    s.tag('grex', 400, 238, 'n = 4: block 2 stores [3, 4, 5, 8] · block 8 stores the next group [9, 10, 11, 12]');
    s.tag('grp', 400, 282, 'One read finds many free blocks (GATE 2026 counted such list blocks)', 'note');
    s.tag('cn', 400, 195, 'Counting: store (first free block, how many free in a row)', 'good');
    s.tag('cnex', 400, 238, '(2, 4)  ·  (8, 6)', 'big');
    s.tag('cnp', 400, 282, 'Very short when free blocks come in long runs', 'note');
    s.tag('sum', 400, 370, 'Bit vector · linked list · grouping · counting', 'big');
  },
  steps: [
    { text: 'To give blocks to a new file, the file system must know which blocks are free. Here, files use blocks 0, 1, 6, 7, 14 and 15. The rest are free. There are four ways to keep track.',
      run(s) { l32Show(s, ['title', 'leg', 'q', ...l32Ids('b', L32_ALL16), ...l32Ids('u', [0, 1, 6, 7, 14, 15])]); } },
    { text: 'First, the <b>bit vector</b>, or bitmap. There is one bit for every block. In the common textbook convention, 1 means free and 0 means allocated. Blocks 0 and 1 are used, so they get 0. Blocks 2 to 5 are free, so they get 1, and so on.',
      async run(s, a) { s.hide('q'); s.show('bv'); await l32Seq(s, a, l32Ids('bt', L32_ALL16), 90); s.show('bits'); } },
    { text: 'To find a free block, look for the first 1. Here it is block 2. Finding a run of free blocks is also fast. But careful: the OSTEP textbook uses the opposite, 0 for free. Always read the question.',
      run(s) { s.show('ff'); s.show('conv'); s.hl('b2'); s.hl('bt2'); } },
    { text: 'How big is a bitmap? One bit per block. A 32 gigabyte disk with 4 kilobyte blocks has 2 to the power 23 blocks. So the bitmap is 2 to the power 23 bits, which is 1 megabyte.',
      run(s) { s.hl('b2', false); s.hl('bt2', false); s.hide('ff'); s.hide('conv'); s.show('sz1'); s.show('sz2'); } },
    { text: 'Second, the <b>linked list</b>. The system remembers only the first free block. Each free block stores the number of the next free block. It needs no extra table, but walking the list is slow. Luckily, that is rarely needed.',
      async run(s, a) {
        l32Hide(s, ['bv', 'bits', 'sz1', 'sz2', ...l32Ids('bt', L32_ALL16)]);
        l32Show(s, ['ll', 'chain', 'llp']);
        for (const b of [2, 3, 4, 5, 8, 9, 10, 11, 12, 13]) await l32Go(s, a, 'hd', [L32X(b), 49], 260);
      } },
    { text: 'Third, <b>grouping</b>. The first free block stores the numbers of the next few free blocks, and the last of those stores the next group. One read finds many free blocks. A GATE 2026 question, which called this a linked list of free blocks, counted exactly such list blocks.',
      run(s) { l32Hide(s, ['ll', 'chain', 'llp', 'hd']); l32Show(s, ['gr', 'grex', 'grp']); s.hl('b2'); s.hl('b8'); } },
    { text: 'Fourth, <b>counting</b>. Free blocks often come in runs, so store pairs: the first free block, and how many follow in a row. Here: block 2 with 4 blocks, and block 8 with 6 blocks. Four methods: bit vector, linked list, grouping and counting.',
      run(s) {
        l32Hide(s, ['gr', 'grex', 'grp']);
        l32Show(s, ['cn', 'cnex', 'cnp', 'sum']);
        [2, 3, 4, 5, 8, 9, 10, 11, 12, 13].forEach(b => s.hl('b' + b));
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'journaling',
  title: 'Journaling: surviving a power cut in the middle of a write',
  build(s) {
    s.tag('title', 400, 22, 'Journaling: write down the plan first, then do the work', 'title');
    s.area('FS', 560, 160, 420, 160, 'MAIN FILE SYSTEM (the real places on disk)', '');
    s.bar('iI', 450, 150, 100, 40, 'inode', '#0369a1');
    s.bar('iB', 570, 150, 100, 40, 'bitmap', '#6d28d9');
    s.bar('iD', 690, 150, 100, 40, 'data block', '#15803d');
    s.tag('okI', 450, 205, '✔ written', 'good'); s.tag('okB', 570, 205, '✔ written', 'good'); s.tag('okD', 690, 205, '✔ written', 'good');
    s.tag('noB', 570, 205, '✖ not yet', 'bad'); s.tag('noD', 690, 205, '✖ not yet', 'bad');
    s.area('J', 175, 160, 270, 160, 'JOURNAL (LOG) AREA', '');
    s.tag('tx1', 175, 128, 'TxB: begin transaction', 'note');
    s.tag('tx2', 175, 165, 'new inode · bitmap · data');
    s.tag('tx3', 175, 202, 'TxE: COMMIT ✔', 'good');
    s.tag('free', 175, 165, 'journal space freed ✔', 'plain');
    s.tag('p1', 400, 280, 'Adding one block to a file = 3 separate writes: inode, bitmap, data block', 'note');
    s.tag('p2', 400, 315, 'Power can fail between ANY two of them', 'plain');
    s.tag('cr', 400, 280, '⚡ Crash after the inode write: the inode and the bitmap now disagree', 'bad');
    s.tag('cr2', 400, 315, 'A file-system inconsistency (OSTEP) · the file may even show garbage data', 'bad');
    s.tag('o1', 400, 280, 'Old fix: a checker (fsck on Linux, CHKDSK on Windows) scans the WHOLE disk', 'note');
    s.tag('o2', 400, 315, 'On a big disk this "may take many minutes or hours" (OSTEP)', 'plain');
    s.tag('j1', 400, 280, 'Step 1 · Journal write: the transaction (begin + changes) goes into the log', 'good');
    s.tag('j2', 400, 315, 'Step 2 · Commit: write the commit record → the transaction is now safe', 'good');
    s.tag('j3', 400, 350, 'Step 3 · Checkpoint: write the changes to their real places', 'good');
    s.tag('j4', 400, 385, 'Step 4 · Free the journal space', 'plain');
    s.tag('rc1', 400, 280, 'Crash AFTER commit → on reboot, replay (redo) it from the journal', 'good');
    s.tag('rc2', 400, 315, 'Crash BEFORE commit → skip it; the real places were never touched', 'note');
    s.tag('rc3', 400, 350, 'Only the small journal is read: no whole-disk scan → fast recovery', 'good');
    s.tag('bn1', 400, 280, 'Benefits: consistent after crashes · fast recovery · reliable', 'good');
    s.tag('bn2', 400, 315, 'Cost: extra writes → most journal only metadata (NTFS; ext4 in ordered mode)', 'note');
    s.tag('bn3', 400, 350, 'Used by ext3, ext4, NTFS, XFS, JFS (OSTEP) · also called write-ahead logging', 'plain');
    s.tag('sum', 400, 395, 'Journal = write the plan first → crash-safe', 'big');
  },
  steps: [
    { text: 'Here is the problem journaling solves. Adding even one block to a file needs three separate disk writes: the inode, the bitmap and the data block itself. And the power can fail between any two of them.',
      async run(s, a) { l32Show(s, ['title', 'FS']); await l32Seq(s, a, ['iI', 'iB', 'iD'], 200); s.show('p1'); s.show('p2'); } },
    { text: 'Suppose the power fails right after the inode is written. The inode now says "block 5 is mine", but the bitmap still says block 5 is free. The two disagree. This is called a <b>file-system inconsistency</b>.',
      run(s) { s.hide('p1'); s.hide('p2'); l32Show(s, ['okI', 'noB', 'noD', 'cr', 'cr2']); s.hl('iI'); } },
    { text: 'The old fix was a checking program that scans the whole disk after every crash. On a big disk, that can take many minutes, or even hours.',
      run(s) { s.hl('iI', false); s.hide('cr'); s.hide('cr2'); s.show('o1'); s.show('o2'); } },
    { text: '<b>Journaling</b> works differently. Before touching the real places, the file system first writes down its plan in a special area called the <b>journal</b>, or log. Step one: write the whole transaction there, a begin record and all the changes.',
      async run(s, a) { l32Hide(s, ['o1', 'o2', 'okI', 'noB', 'noD']); s.show('J'); await s.wait(250, a); await l32Seq(s, a, ['tx1', 'tx2'], 350); s.show('j1'); } },
    { text: 'Step two: write the <b>commit</b> record. From this moment, the transaction is safe, even if the power fails.',
      run(s) { s.show('tx3'); s.show('j2'); s.hl('J'); } },
    { text: 'Step three, the <b>checkpoint</b>: now write the changes to their real places, the inode, the bitmap and the data block. Step four: free the journal space, so it can be used again.',
      async run(s, a) {
        s.hl('J', false); s.show('j3');
        await l32Seq(s, a, ['okI', 'okB', 'okD'], 300);
        l32Hide(s, ['tx1', 'tx2', 'tx3']); s.show('free'); s.show('j4');
      } },
    { text: 'What if a crash happens? On reboot, the system reads only the small journal. If a transaction was committed, it is replayed. If it was not committed, it is skipped, because the real places were never touched. There is no whole-disk scan, so recovery is fast.',
      run(s) { l32Hide(s, ['j1', 'j2', 'j3', 'j4', 'okI', 'okB', 'okD', 'free']); l32Show(s, ['rc1', 'rc2', 'rc3']); } },
    { text: 'The benefits: the file system stays consistent after crashes, recovery is fast, and data is safer. The cost is extra writes, so most systems journal only the metadata. Linux ext3 and ext4, and Windows NTFS, are journaling file systems. Think of it as: write the plan first, then do the work.',
      run(s) { l32Hide(s, ['rc1', 'rc2', 'rc3']); l32Show(s, ['bn1', 'bn2', 'bn3', 'sum']); } },
  ]
},
];
