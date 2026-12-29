/* Lesson 34: RAID Levels: animated scenes
 * Every number shown here was checked with a small script (scratch: check-raid.mjs) and by hand:
 *   - XOR parity example: 1011, 0110, 1100 → parity 0001; rebuild of disk 2 = 1011 XOR 1100 XOR 0001 = 0110
 *   - 4 disks × 2 TB: RAID 0 = 8 TB, RAID 1 = 2 TB, RAID 5 = 6 TB, RAID 6 = 4 TB, RAID 10 = 4 TB
 * Conventions (stated on the lesson page): N = number of disks, B = size of one disk;
 * RAID 1 keeps the same full copy on every disk (usable = B); RAID 10 = two-way mirror pairs, then striping.
 */
const L34 = { data: '#0369a1', copy: '#0f766e', p: '#b45309', q: '#7c3aed', ok: '#15803d', lost: '#475569', pkt: '#38bdf8', pktCopy: '#2dd4bf' };

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l34Go(s, a, id, to, ms = 700) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l34Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l34Show(s, ids) { ids.forEach(i => s.show(i)); }

/* Disk grid used in the "levels" scene: 4 disks (columns) × 4 stripes (rows) */
const L34_COLS = [175, 325, 475, 625];
const L34_ROWS = [140, 178, 216, 254];
const L34_LAYOUTS = {
  r4: [['A1', 'A2', 'A3', 'Ap'], ['B1', 'B2', 'B3', 'Bp'], ['C1', 'C2', 'C3', 'Cp'], ['D1', 'D2', 'D3', 'Dp']],
  r5: [['A1', 'A2', 'A3', 'Ap'], ['B1', 'B2', 'Bp', 'B3'], ['C1', 'Cp', 'C2', 'C3'], ['Dp', 'D1', 'D2', 'D3']],
  r6: [['A1', 'A2', 'Ap', 'Aq'], ['B1', 'Bp', 'Bq', 'B2'], ['Cp', 'Cq', 'C1', 'C2'], ['Dq', 'D1', 'D2', 'Dp']],
  r10: [['A1', 'A1', 'A2', 'A2'], ['A3', 'A3', 'A4', 'A4'], ['A5', 'A5', 'A6', 'A6'], ['A7', 'A7', 'A8', 'A8']],
};
function l34Ids(lvl, col) {           // ids of one layout, optionally only one disk (column)
  const out = [];
  L34_LAYOUTS[lvl].forEach((row, r) => row.forEach((_, c) => { if (col === undefined || col === c) out.push(`${lvl}_${r}_${c}`); }));
  return out;
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'raid-idea',
  title: 'From one disk to an array of disks',
  build(s) {
    s.tag('title', 400, 24, 'One disk is risky, slow and small. RAID uses many disks as one.', 'title');
    s.node('srv', 110, 170, '🖥️', 'Bank server', { w: 90, h: 66 });
    s.node('disk', 330, 170, '💽', 'One disk', { w: 90, h: 66 });
    s.link('l1', 'srv', 'disk');
    s.tag('p1', 400, 285, 'If this one disk fails, ALL the data is gone (a single point of failure)', 'bad');
    s.tag('p2', 400, 322, 'One disk serves requests one by one: seek time + rotational latency (Lesson 33)', 'note');
    s.tag('p3', 400, 358, 'And one disk can only hold so much data', 'plain');
    s.node('ctl', 290, 170, '🎛️', 'RAID controller\nor OS software', { w: 90, h: 66 });
    s.area('arr', 590, 170, 340, 170, 'RAID ARRAY (4 disks)', '');
    [480, 553, 626, 699].forEach((x, i) => s.node('d' + i, x, 168, '💽', 'Disk ' + (i + 1), { w: 62, h: 54, iconSize: 24 }));
    s.link('l2', 'srv', 'ctl');
    s.link('l3', [335, 170], [420, 170]);
    s.tag('one', 590, 62, 'The OS sees ONE big, fast, safe disk', 'note');
    s.tag('acr', 400, 290, 'RAID = Redundant Array of Independent Disks', 'big');
    s.tag('old', 400, 330, 'Original 1988 Berkeley paper (Patterson, Gibson, Katz): Redundant Array of INEXPENSIVE Disks', 'plain');
    s.tag('map', 400, 365, 'The controller (or OS software) decides which real disk each block goes to', 'plain');
    s.tag('goals', 400, 290, 'Goals: more speed (performance) · survive a disk failure (reliability) · more space (capacity)', 'good');
    s.tag('tools', 400, 330, 'Three tools: STRIPING · MIRRORING · PARITY', 'note');
    s.tag('lvl', 400, 368, 'Each mix of these tools is called a RAID level: 0, 1, 5, 6, 10 …', 'plain');
  },
  steps: [
    { text: 'Recall Lessons 32 and 33. A file is stored as blocks on a disk. Here, a bank server keeps all its data on <b>one disk</b>.',
      run(s) { l34Show(s, ['title', 'srv', 'disk', 'l1']); } },
    { text: 'Problem one: if this single disk fails, every account record is gone. A part whose failure stops everything is called a <b>single point of failure</b>.',
      run(s) { s.show('p1'); s.hl('disk'); } },
    { text: 'Problem two is speed. One disk handles requests one by one, and each request pays seek time and rotational latency. Problem three: one disk can only hold so much.',
      run(s) { s.hl('disk', false); s.show('p2'); s.show('p3'); } },
    { text: 'The fix is <b>RAID</b>: a Redundant Array of Independent Disks. Several disks work together. In the original 1988 paper from Berkeley, the letter I stood for <b>Inexpensive</b>.',
      run(s) {
        l34Hide(s, ['p1', 'p2', 'p3', 'disk', 'l1']);
        l34Show(s, ['ctl', 'arr', 'd0', 'd1', 'd2', 'd3', 'l2', 'l3', 'acr', 'old']);
      } },
    { text: 'The operating system and its file system still see <b>one big disk</b>. A RAID controller card, or software inside the operating system, decides which real disk each block goes to.',
      run(s) { s.show('one'); s.show('map'); s.hl('arr'); } },
    { text: 'RAID has three goals: more speed, surviving a disk failure, and more space. It uses three tools: <b>striping</b>, <b>mirroring</b> and <b>parity</b>. Each mix of these tools is called a <b>RAID level</b>.',
      run(s) { s.hl('arr', false); l34Hide(s, ['acr', 'old', 'map']); l34Show(s, ['goals', 'tools', 'lvl']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'stripe-mirror',
  title: 'Striping (RAID 0) and mirroring (RAID 1)',
  build(s) {
    s.tag('title', 400, 24, 'Striping (RAID 0) and mirroring (RAID 1)', 'title');
    s.tag('file', 400, 58, 'A file is stored as blocks: A1, A2, A3, A4', 'plain');
    s.area('D1', 270, 245, 220, 180, 'DISK 1', '');
    s.area('D2', 530, 245, 220, 180, 'DISK 2', '');
    s.tag('m0', 400, 128, 'RAID 0 = STRIPING: the blocks take turns across the disks', 'note');
    s.tag('m1', 400, 128, 'RAID 1 = MIRRORING: every block is written to BOTH disks', 'note');
    for (let i = 1; i <= 4; i++) { s.packet('a' + i, 'A' + i, L34.pkt); s.packet('c' + i, 'A' + i, L34.pktCopy); }
    s.tag('x1', 270, 250, '✖ DISK 1 FAILED', 'bad');
    s.tag('x2', 530, 250, '✖ DISK 2 FAILED', 'bad');
    s.tag('del1', 270, 232, '✖ deleted', 'bad');
    s.tag('del2', 530, 232, '✖ deleted', 'bad');
    s.tag('n1', 400, 362, 'Both disks work at the same time → faster, and ALL the space is usable', 'good');
    s.tag('n2', 400, 362, 'One disk fails → every file loses half its blocks → ALL data lost (no redundancy)', 'bad');
    s.tag('n3', 400, 362, 'Disk 1 failed, but Disk 2 has a full copy → the system keeps running', 'good');
    s.tag('n4', 400, 398, 'Reads can come from either disk · cost: half the space holds copies', 'plain');
    s.tag('n5', 400, 362, 'A deletion (or ransomware) is copied to BOTH disks at once', 'bad');
    s.tag('nb', 400, 362, 'RAID is NOT a backup', 'big');
    s.tag('bk', 400, 400, 'Backup = a separate copy elsewhere (3-2-1 rule: 3 copies, 2 kinds of media, 1 off-site)', 'good');
  },
  steps: [
    { text: 'A file is stored as blocks. This file has four blocks, A1 to A4, and we have two disks.',
      async run(s, a) {
        l34Show(s, ['title', 'file', 'D1', 'D2']);
        for (let i = 1; i <= 4; i++) await l34Go(s, a, 'a' + i, [310 + (i - 1) * 60, 92]);
      } },
    { text: '<b>Striping</b>: the blocks take turns. A1 goes to disk 1, A2 to disk 2, A3 to disk 1, and A4 to disk 2. Striping alone is <b>RAID 0</b>.',
      async run(s, a) {
        s.show('m0');
        await l34Go(s, a, 'a1', [270, 200]); await l34Go(s, a, 'a2', [530, 200]);
        await l34Go(s, a, 'a3', [270, 232]); await l34Go(s, a, 'a4', [530, 232]);
      } },
    { text: 'Both disks work at the same time, so reading or writing the file is faster, and all the space is usable. RAID 0 is used when speed is the only goal.',
      run(s) { s.show('n1'); s.hl('D1'); s.hl('D2'); } },
    { text: 'But there is no copy. If disk 2 fails, every file loses half its blocks, so all the data is lost. RAID 0 has <b>no redundancy</b>. Adding more disks makes a failure more likely, not less.',
      run(s) {
        s.hl('D1', false); s.hl('D2', false); s.hide('n1'); s.show('n2');
        s.hide('a2'); s.hide('a4'); s.show('x2');
      } },
    { text: '<b>Mirroring</b>: every block is written to both disks, so disk 2 is an exact copy of disk 1. Mirroring is <b>RAID 1</b>.',
      async run(s, a) {
        l34Hide(s, ['n2', 'x2', 'm0']); s.show('m1');
        const Y = [200, 232, 264, 296];
        for (let i = 1; i <= 4; i++) {
          await l34Go(s, a, 'a' + i, [270, Y[i - 1]], 450);
          s.at('c' + i, [270, Y[i - 1]]); s.show('c' + i);
          await s.move('c' + i, [[270, Y[i - 1]], [530, Y[i - 1]]], 450, a);
        }
      } },
    { text: 'Now disk 1 fails. No problem: disk 2 has a full copy, so the system keeps running. Reads can come from either disk. The cost is half the space, because everything is stored twice.',
      run(s) { l34Hide(s, ['a1', 'a2', 'a3', 'a4']); s.show('x1'); s.show('n3'); s.show('n4'); } },
    { text: 'A new disk 1 is put in, and the copy is written back. Now a user deletes block A2 by mistake, or ransomware scrambles it. Mirroring copies that change to <b>both</b> disks at once.',
      run(s) {
        l34Hide(s, ['x1', 'n3', 'n4', 'a2', 'c2']); l34Show(s, ['a1', 'a3', 'a4']);
        s.show('del1'); s.show('del2'); s.show('n5');
      } },
    { text: 'So, <b>RAID is not a backup</b>. It protects you when a disk dies, not from deletion, ransomware or fire. A backup is a separate copy somewhere else. A common rule is three, two, one: three copies, on two kinds of storage, with one copy off-site.',
      run(s) { s.hide('n5'); s.show('nb'); s.show('bk'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'xor-parity',
  title: 'Parity with exclusive OR: lose one disk, rebuild it',
  build(s) {
    s.tag('title', 400, 24, 'Parity: one extra disk that can rebuild any ONE lost disk', 'title');
    s.tag('rule', 400, 62, 'Exclusive OR (XOR), bit by bit: count the 1s. Even number of 1s → 0 · odd → 1', 'note');
    const X = [140, 310, 480, 660], T = ['DISK 1 (data)', 'DISK 2 (data)', 'DISK 3 (data)', 'PARITY DISK'];
    X.forEach((x, i) => s.area('k' + i, x, 160, 150, 130, T[i], ''));
    s.tag('v0', 140, 160, '1 0 1 1', 'big');
    s.tag('v1', 310, 160, '0 1 1 0', 'big');
    s.tag('v2', 480, 160, '1 1 0 0', 'big');
    s.tag('vp', 660, 160, '0 0 0 1', 'big');
    s.tag('q1', 310, 160, '? ? ? ?', 'big');
    s.tag('x1', 310, 202, '✖ failed', 'bad');
    s.tag('ok1', 310, 202, '✔ rebuilt', 'good');
    s.tag('c1', 400, 258, 'Position 1: 1, 0, 1 → two 1s → 0  ·  Position 2: 0, 1, 1 → two 1s → 0', 'plain');
    s.tag('c2', 400, 290, 'Position 3: 1, 1, 0 → two 1s → 0  ·  Position 4: 1, 0, 0 → one 1 → 1', 'plain');
    s.tag('rb1', 400, 258, 'Disk 2 = Disk 1 XOR Disk 3 XOR Parity', 'plain');
    s.tag('rb2', 400, 292, '1011 XOR 1100 XOR 0001 = 0110 ✔ the lost block is back', 'good');
    s.tag('n1', 400, 258, 'Space cost: only ONE extra disk, however many data disks there are', 'good');
    s.tag('n2', 400, 294, 'Limit: only ONE disk may fail. Two lost disks → cannot rebuild', 'bad');
    s.tag('n3', 400, 330, 'Every write must also update the parity block → writes are slower', 'note');
    s.tag('nx', 400, 380, 'Parity on ONE fixed disk = RAID 4  ·  parity spread over ALL disks = RAID 5', 'big');
  },
  steps: [
    { text: 'Mirroring wastes half the space. <b>Parity</b> is cheaper: we keep one extra block of check data, computed from the data blocks with a simple rule called exclusive OR.',
      run(s) { s.show('title'); } },
    { text: 'The rule works bit by bit. Line up the bits and count the ones in each position. An even number of ones gives 0. An odd number gives 1. So two equal bits give 0, and two different bits give 1.',
      run(s) { s.show('rule'); } },
    { text: 'Three data disks hold these 4-bit blocks: one zero one one, zero one one zero, and one one zero zero.',
      run(s) { l34Show(s, ['k0', 'k1', 'k2', 'v0', 'v1', 'v2']); } },
    { text: 'Now compute the parity, position by position. Positions 1, 2 and 3 each have two ones, so each gives 0. Position 4 has just one 1, so it gives 1. The parity block, zero zero zero one, is stored on a fourth disk.',
      async run(s, a) { s.show('c1'); await s.wait(500, a); s.show('c2'); await s.wait(500, a); s.show('k3'); s.show('vp'); s.hl('vp'); } },
    { text: 'Disaster: disk 2 fails, and its block is lost.',
      run(s) { s.hl('vp', false); l34Hide(s, ['c1', 'c2', 'v1']); s.show('q1'); s.show('x1'); s.hl('k1'); } },
    { text: 'To rebuild it, apply exclusive OR to everything that survived: disk 1, disk 3 and the parity. One zero one one, with one one zero zero, with zero zero zero one, gives zero one one zero. That is exactly the lost block!',
      async run(s, a) {
        s.show('rb1'); await s.wait(500, a); s.show('rb2');
        l34Hide(s, ['q1', 'x1']); s.hl('k1', false); s.show('v1'); s.hl('v1'); s.show('ok1');
      } },
    { text: 'The good part: only one extra disk, however many data disks you have. The limits: only one disk may fail at a time, and every write must also update the parity, so writes are slower.',
      run(s) { s.hl('v1', false); l34Hide(s, ['rb1', 'rb2', 'ok1']); l34Show(s, ['n1', 'n2', 'n3']); } },
    { text: 'Where should the parity live? On one fixed disk, that is <b>RAID 4</b>. Spread across all the disks, that is <b>RAID 5</b>. The next scene shows both.',
      run(s) { s.show('nx'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'raid-levels',
  title: 'RAID 4, 5, 6 and 10: where the parity and copies go',
  build(s) {
    s.tag('lt', 400, 24, 'RAID 4: block striping + one dedicated parity disk', 'title');
    s.tag('leg', 400, 60, 'Blue = data · amber = parity P · purple = second parity Q · teal = mirror copy', 'plain');
    L34_COLS.forEach((x, i) => s.area('dk' + i, x, 190, 130, 200, 'DISK ' + (i + 1), ''));
    Object.keys(L34_LAYOUTS).forEach(lvl => L34_LAYOUTS[lvl].forEach((row, r) => row.forEach((lab, c) => {
      let col = L34.data;
      if (/p$/.test(lab)) col = L34.p;
      if (/q$/.test(lab)) col = L34.q;
      if (lvl === 'r10' && (c === 1 || c === 3)) col = L34.copy;
      s.bar(`${lvl}_${r}_${c}`, L34_COLS[c], L34_ROWS[r], 96, 30, lab, col);
    })));
    L34_COLS.forEach((x, i) => s.tag('f' + i, x, 196, '✖ failed', 'bad'));
    s.tag('pr1', 250, 312, 'Mirror pair 1 (Disk 1 + Disk 2)', 'plain');
    s.tag('pr2', 550, 312, 'Mirror pair 2 (Disk 3 + Disk 4)', 'plain');
    s.tag('n4a', 400, 340, 'Every write must update Disk 4 → the parity disk is a bottleneck', 'note');
    s.tag('n5a', 400, 340, 'Usable space = (N − 1) disks · survives ONE disk failure', 'good');
    s.tag('n5b', 400, 373, 'One disk fails → each lost block is rebuilt from the rest of its stripe', 'note');
    s.tag('n5c', 400, 405, 'A second failure before the rebuild finishes → data lost', 'bad');
    s.tag('n6a', 400, 340, 'Usable space = (N − 2) disks · survives ANY TWO disk failures', 'good');
    s.tag('n6b', 400, 373, 'Disks 1 and 2 both failed → still rebuilt from P and Q', 'good');
    s.tag('n6c', 400, 405, 'Price: every write updates two parity blocks → slower writes than RAID 5', 'note');
    s.tag('n10a', 400, 345, 'No parity → fast reads AND writes · usable space = half', 'good');
    s.tag('n10b', 400, 385, 'Disk 1 + Disk 3 failed: each pair still has one copy → OK', 'good');
    s.tag('n10c', 400, 385, 'Disk 1 + Disk 2 failed: a whole pair is gone → A1, A3, A5, A7 lost', 'bad');
    const sum = [
      'RAID 0 = striping only → fastest, no protection (minimum 2 disks)',
      'RAID 1 = mirroring → full copy, survives disk failure (minimum 2 disks)',
      'RAID 5 = striping + one distributed parity → survives 1 failure (minimum 3)',
      'RAID 6 = striping + two distributed parities → survives 2 failures (minimum 4)',
      'RAID 10 = mirror pairs, then striping → fast and safe, half the space (minimum 4)',
    ];
    sum.forEach((t, i) => s.tag('s' + i, 400, 95 + i * 52, t, i % 2 ? 'note' : 'good'));
    s.tag('sbig', 400, 370, 'RAID 2, 3, 4 are rarely used today (one line each in the notes)', 'plain');
  },
  steps: [
    { text: 'First, <b>RAID 4</b>. Data blocks are striped across three disks, and all the parity blocks sit on one fixed disk, disk 4. Every write must also update disk 4, so that disk becomes a bottleneck.',
      run(s) { l34Show(s, ['lt', 'leg', 'dk0', 'dk1', 'dk2', 'dk3', 'n4a', ...l34Ids('r4')]); s.hl('dk3'); } },
    { text: '<b>RAID 5</b> fixes this by rotating the parity. In each stripe, a different disk holds the parity block, so the work is shared by all the disks. It needs at least 3 disks, and one disk\'s worth of space goes to parity.',
      run(s) {
        s.hl('dk3', false); l34Hide(s, ['n4a', ...l34Ids('r4')]); l34Show(s, ['n5a', ...l34Ids('r5')]);
        s.setText('lt', 'RAID 5: block striping + distributed parity (minimum 3 disks)');
        ['r5_0_3', 'r5_1_2', 'r5_2_1', 'r5_3_0'].forEach(i => s.hl(i));
      } },
    { text: 'If one disk fails, say disk 3, each lost block is rebuilt from the other blocks of its stripe, using exclusive OR. The array keeps working, more slowly, while a new disk is rebuilt. But a second failure before the rebuild finishes means data loss.',
      run(s) {
        ['r5_0_3', 'r5_1_2', 'r5_2_1', 'r5_3_0'].forEach(i => s.hl(i, false));
        l34Hide(s, l34Ids('r5', 2)); l34Show(s, ['f2', 'n5b', 'n5c']);
      } },
    { text: '<b>RAID 6</b> adds a second, different parity block, called Q, to every stripe. Both parities are spread across the disks. It needs at least 4 disks, and two disks\' worth of space goes to parity.',
      run(s) {
        l34Hide(s, ['f2', 'n5a', 'n5b', 'n5c', ...l34Ids('r5')]); l34Show(s, ['n6a', ...l34Ids('r6')]);
        s.setText('lt', 'RAID 6: block striping + double distributed parity (minimum 4 disks)');
      } },
    { text: 'Now two disks fail at the same time, disk 1 and disk 2. RAID 6 can still rebuild everything. That is why big arrays of large disks, which take a long time to rebuild, prefer RAID 6. The price: every write updates two parity blocks, so writes are slower.',
      run(s) { l34Hide(s, [...l34Ids('r6', 0), ...l34Ids('r6', 1)]); l34Show(s, ['f0', 'f1', 'n6b', 'n6c']); } },
    { text: '<b>RAID 10</b>, also written RAID 1 plus 0, uses no parity at all. First the disks are mirrored in pairs, then the data is striped across the pairs. It needs at least 4 disks, and half the space goes to copies.',
      run(s) {
        l34Hide(s, ['f0', 'f1', 'n6a', 'n6b', 'n6c', ...l34Ids('r6')]); l34Show(s, ['pr1', 'pr2', 'n10a', ...l34Ids('r10')]);
        s.setText('lt', 'RAID 10 (1+0): mirror in pairs, then stripe across the pairs (minimum 4 disks)');
      } },
    { text: 'If disk 1 and disk 3 fail, each pair still has one good copy, so nothing is lost. RAID 10 can survive one failure in every pair.',
      run(s) { l34Hide(s, [...l34Ids('r10', 0), ...l34Ids('r10', 2)]); l34Show(s, ['f0', 'f2', 'n10b']); } },
    { text: 'But if disk 1 and disk 2 fail, a whole mirror pair is gone, and blocks A1, A3, A5 and A7 are lost. So RAID 10 is <b>guaranteed</b> to survive only one failure.',
      run(s) {
        l34Show(s, l34Ids('r10', 2)); s.hide('f2'); s.hide('n10b');
        l34Hide(s, l34Ids('r10', 1)); s.show('f1'); s.show('n10c');
      } },
    { text: 'Quick summary. RAID 0: striping only. RAID 1: mirroring. RAID 5: one distributed parity, survives one failure. RAID 6: two parities, survives two. RAID 10: mirror pairs plus striping, fast and safe, but half the space.',
      run(s) {
        l34Hide(s, ['leg', 'dk0', 'dk1', 'dk2', 'dk3', 'f0', 'f1', 'pr1', 'pr2', 'n10a', 'n10c', ...l34Ids('r10')]);
        s.setText('lt', 'The five levels to remember');
        l34Show(s, ['s0', 's1', 's2', 's3', 's4', 'sbig']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'capacity',
  title: 'Worked numerical: usable space of 4 disks of 2 TB',
  build(s) {
    s.tag('title', 400, 24, 'Worked numerical: 4 disks of 2 TB each (raw space = 8 TB)', 'title');
    s.tag('f', 400, 60, 'N = 4 disks · B = 2 TB per disk · usable = what is left after copies or parity', 'note');
    const X0 = 130, PX = 55;                 // bars start at x = 130; 55 px per TB (8 TB = 440 px)
    const rows = [
      ['0', 8, '4 × 2 = 8 TB usable (100%)', '', 'survives 0'],
      ['1', 2, '2 TB (25%)', '6 TB: the same copy on the other 3 disks', 'survives 3'],
      ['5', 6, '(4 − 1) × 2 = 6 TB (75%)', '2 TB parity', 'survives 1'],
      ['6', 4, '(4 − 2) × 2 = 4 TB (50%)', '4 TB parity', 'survives any 2'],
      ['10', 4, '(4 ÷ 2) × 2 = 4 TB (50%)', '4 TB copies', 'survives 1 (up to 2)'],
    ];
    rows.forEach(([lvl, u, ul, ll, sv], i) => {
      const y = 108 + i * 50;
      s.tag('lab' + lvl, 65, y, 'RAID ' + lvl);
      s.bar('u' + lvl, X0 + (u * PX) / 2, y, u * PX, 34, ul, L34.ok);
      if (u < 8) s.bar('l' + lvl, X0 + u * PX + ((8 - u) * PX) / 2, y, (8 - u) * PX, 34, ll, L34.lost);
      s.tag('sv' + lvl, 685, y, sv, i === 0 ? 'bad' : 'good');
    });
    s.tag('n1', 400, 358, 'RAID 6 and RAID 10 give the same 4 TB here, but RAID 6 survives ANY two failures', 'good');
    s.tag('n2', 400, 396, 'RAID 0 = N × B · RAID 1 = B · RAID 5 = (N − 1) × B · RAID 6 = (N − 2) × B · RAID 10 = (N ÷ 2) × B', 'note');
  },
  steps: [
    { text: 'A worked numerical. We have 4 disks of 2 TB each, so 8 TB of raw space. How much can we actually use in each RAID level, and how many disk failures can each one survive?',
      run(s) { s.show('title'); s.show('f'); } },
    { text: 'RAID 0 uses every disk for data. 4 times 2 is 8 TB, which is 100%. But it survives zero failures.',
      run(s) { l34Show(s, ['lab0', 'u0', 'sv0']); } },
    { text: 'RAID 1 keeps the same full copy on every disk, so the usable space is just one disk: 2 TB, or 25%. It survives 3 failures. The usual two-disk mirror keeps 50%.',
      run(s) { l34Show(s, ['lab1', 'u1', 'l1', 'sv1']); } },
    { text: 'RAID 5 gives one disk\'s worth of space to parity. 4 minus 1 is 3, times 2 is 6 TB, or 75%. It survives one failure.',
      run(s) { l34Show(s, ['lab5', 'u5', 'l5', 'sv5']); } },
    { text: 'RAID 6 gives two disks\' worth to parity. 4 minus 2 is 2, times 2 is 4 TB, or 50%. It survives any two failures.',
      run(s) { l34Show(s, ['lab6', 'u6', 'l6', 'sv6']); } },
    { text: 'RAID 10 uses half the disks for copies. 4 divided by 2 is 2, times 2 is 4 TB, or 50%. It survives one failure for sure, and two if they are in different mirror pairs.',
      run(s) { l34Show(s, ['lab10', 'u10', 'l10', 'sv10']); } },
    { text: 'Notice: RAID 6 and RAID 10 give the same space here, but RAID 6 survives any two failures, while RAID 10 is faster for writes. Learn the five formulas. One exam fact: with 5 disks, RAID 5 keeps 80% and RAID 6 keeps 60%.',
      run(s) { s.show('n1'); s.show('n2'); s.hl('u6'); s.hl('u10'); } },
  ]
},
];
