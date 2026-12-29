/* Lesson 30: Page Replacement (FIFO, Optimal, LRU, Belady's anomaly): animated scenes
 * Every frame table here is computed by prSim() below, which uses exactly the rules stated in the lesson:
 *   - frames start empty and EVERY miss is a page fault (the first loads into empty frames count);
 *   - a new page fills the first empty frame, otherwise it takes the victim's frame;
 *   - FIFO evicts the page loaded earliest, LRU the page used longest ago,
 *     OPT the page whose next use is farthest away (never used again = farthest; tie → loaded earliest).
 * prSim() was checked against a separate Node simulator and against every numerical on the lesson page.
 */
const PRC = { ref: '#0e7490', keep: '#475569', load: '#7c3aed', hit: '#15803d', F: '#b91c1c', H: '#15803d', out: '#9f1239', band: '#fbbf24' };
const PR_MAIN = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1];
const PR_BEL = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];

/* The simulator (also used by the "check your own answer" box on the lesson page) */
function prSim(refs, n, algo) {
  const fr = Array(n).fill(null), load = {}, last = {};
  const rows = [];
  refs.forEach((p, i) => {
    const at = fr.indexOf(p);
    if (at >= 0) { last[p] = i; rows.push({ p, hit: true, frames: fr.slice(), slot: at, victim: null, info: null }); return; }
    let slot = fr.indexOf(null), victim = null, info = null;
    if (slot < 0) {
      const nextUse = q => { const k = refs.indexOf(q, i + 1); return k < 0 ? Infinity : k; };
      const key = q => (algo === 'FIFO' ? load[q] : algo === 'LRU' ? last[q] : nextUse(q));
      info = fr.map(q => [q, key(q)]);
      victim = fr.reduce((a, b) => {
        if (algo === 'OPT') { const ka = key(a), kb = key(b); if (ka !== kb) return ka > kb ? a : b; return load[a] <= load[b] ? a : b; }
        return key(a) <= key(b) ? a : b;
      });
      slot = fr.indexOf(victim);
    }
    fr[slot] = p; load[p] = i; last[p] = i;
    rows.push({ p, hit: false, frames: fr.slice(), slot, victim, info });
  });
  const faults = rows.filter(r => !r.hit).length;
  return { rows, faults, hits: refs.length - faults };
}

/* "Page 2: came in: 7 at 1 · 0 at 2 · 1 at 3 → oldest = 7 → OUT" (positions are 1-based) */
function prWhy(r, algo) {
  const pos = k => (k === Infinity ? 'never again' : 'at ' + (k + 1));
  const list = r.info.map(([q, k]) => `${q} ${pos(k)}`).join(' · ');
  const head = { FIFO: 'came in', LRU: 'last used', OPT: 'next use' }[algo];
  const pick = { FIFO: 'oldest', LRU: 'least recent', OPT: 'farthest' }[algo];
  return `Page ${r.p}: ${head}: ${list} → ${pick} = ${r.victim} → OUT`;
}

/* Build a frame table. L = { x0, dx, w, h, yRef, yF:[...], yHF, yOut?, yPos?, band?, count? } */
function prGrid(s, pre, refs, n, algo, L) {
  const res = prSim(refs, n, algo);
  if (L.band) {
    const top = (L.yPos || L.yRef) - 14, bot = (L.yOut || L.yHF) + L.h / 2 + 4;
    s.bar(L.band, L.x0, (top + bot) / 2, L.dx - 2, bot - top, '', PRC.band);
    s.items[L.band].g.querySelector('rect').style.fillOpacity = '0.3';
  }
  refs.forEach((p, i) => {
    const x = L.x0 + i * L.dx, r = res.rows[i];
    if (L.yPos) s.tag(`${pre}n${i}`, x, L.yPos, String(i + 1), 'plain');
    s.bar(`${pre}r${i}`, x, L.yRef, L.w, L.h, String(p), PRC.ref);
    r.frames.forEach((q, f) => {
      if (q == null) return;
      const col = f === r.slot ? (r.hit ? PRC.hit : PRC.load) : PRC.keep;
      s.bar(`${pre}c${i}_${f}`, x, L.yF[f], L.w, L.h, String(q), col);
    });
    s.bar(`${pre}m${i}`, x, L.yHF, L.w, L.h, r.hit ? 'H' : 'F', r.hit ? PRC.H : PRC.F);
    if (L.yOut && r.victim != null) s.bar(`${pre}o${i}`, x, L.yOut, L.w, L.h, String(r.victim), PRC.out);
  });
  return res.rows;
}
function prLabels(s, pre, x, L, n) {
  if (L.yPos) s.tag(pre + 'Lpos', x, L.yPos, 'No.', 'plain');
  s.tag(pre + 'Lref', x, L.yRef, 'Page', 'plain');
  for (let f = 0; f < n; f++) s.tag(pre + 'Lf' + f, x, L.yF[f], 'F' + (f + 1), 'plain');
  s.tag(pre + 'Lhf', x, L.yHF, 'H/F', 'plain');
  if (L.yOut) s.tag(pre + 'Lout', x, L.yOut, 'Out', 'plain');
}
function prShowFrame(s, pre, L, n, refs) {
  if (L.yPos) refs.forEach((_, i) => s.show(`${pre}n${i}`));
  refs.forEach((_, i) => s.show(`${pre}r${i}`));
  ['Lpos', 'Lref', 'Lhf', 'Lout'].forEach(k => { if (s.items[pre + k]) s.show(pre + k); });
  for (let f = 0; f < n; f++) s.show(pre + 'Lf' + f);
}
/* Reveal columns from..to (0-based). The yellow band is the moving pointer over the reference string. */
async function prReveal(s, a, pre, L, rows, from, to, ms = 520) {
  for (let i = from; i <= to; i++) {
    const x = L.x0 + i * L.dx;
    if (s.prCur && s.prCur !== `${pre}r${i}`) s.hl(s.prCur, false);
    s.prCur = `${pre}r${i}`; s.hl(s.prCur);
    if (L.band) {
      const it = s.items[L.band];
      if (it.g.classList.contains('on') && a) await s.move(L.band, [s.p(L.band), [x, it.y]], 260, a);
      else s.at(L.band, [x, it.y]);
      s.show(L.band);
    }
    rows[i].frames.forEach((q, f) => { if (q != null) s.show(`${pre}c${i}_${f}`); });
    s.show(`${pre}m${i}`);
    if (L.yOut && rows[i].victim != null) s.show(`${pre}o${i}`);
    if (L.count) {
      const fz = rows.slice(0, i + 1).filter(r => !r.hit).length;
      s.setText(L.count, `Faults: ${fz}   ·   Hits: ${i + 1 - fz}`);
      s.show(L.count);
    }
    await s.wait(ms, a);
  }
}
function prOnly(s, all, on) { all.forEach(id => s.hide(id)); on.forEach(id => s.show(id)); }
function prSay(s, id, text) { s.setText(id, text); s.show(id); }

/* Layout for the 20-reference tables (FIFO, Optimal, LRU scenes) */
const PR_L = { x0: 66, dx: 36, w: 32, h: 28, yPos: 46, yRef: 80, yF: [116, 150, 184], yHF: 220, yOut: 254, band: 'band', count: 'cnt' };
function prMainBuild(s, title, algo) {
  s.tag('title', 400, 18, title, 'title');
  prLabels(s, 'g', 26, PR_L, 3);
  const rows = prGrid(s, 'g', PR_MAIN, 3, algo, PR_L);
  s.tag('cnt', 400, 296, 'Faults: 0   ·   Hits: 0', 'big');
  ['d1', 'd2'].forEach((k, j) => s.tag(k, 400, 340 + j * 42, '…', 'note'));
  ['g1', 'g2'].forEach((k, j) => s.tag(k, 400, 340 + j * 42, '…', 'good'));
  ['b1', 'b2'].forEach((k, j) => s.tag(k, 400, 340 + j * 42, '…', 'bad'));
  ['p1', 'p2'].forEach((k, j) => s.tag(k, 400, 340 + j * 42, '…', 'plain'));
  return rows;
}
const PR_NOTES = ['d1', 'd2', 'g1', 'g2', 'b1', 'b2', 'p1', 'p2'];
function prNotes(s, map) { PR_NOTES.forEach(k => s.hide(k)); Object.entries(map).forEach(([k, t]) => prSay(s, k, t)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'replace-why',
  title: 'Why page replacement? RAM is full and a page fault happens',
  build(s) {
    s.tag('title', 400, 22, 'Only 3 frames, but the process needs more pages', 'title');
    s.area('desk', 230, 170, 340, 150, 'STUDY DESK: room for only 3 books', '');
    s.area('shelf', 620, 170, 300, 150, 'BOOKSHELF: all your books', '');
    s.area('ram', 230, 170, 340, 150, 'RAM: 3 FRAMES (the desk)', '');
    s.area('disk', 620, 170, 300, 150, 'DISK: all pages of the process (the shelf)', '');
    [130, 230, 330].forEach((x, i) => { s.bar('fr' + i, x, 180, 84, 60, '', '#1e293b'); s.tag('frl' + i, x, 228, 'Frame ' + (i + 1), 'plain'); });
    s.packet('bk1', '📘 Maths', '#93c5fd'); s.packet('bk2', '📗 Physics', '#86efac'); s.packet('bk3', '📙 Chem', '#fdba74'); s.packet('bk4', '📕 English', '#fca5a5');
    ['7', '0', '1', '2', '3', '4'].forEach(p => s.packet('pg' + p, 'Page ' + p, '#38bdf8'));
    s.tag('req0', 400, 62, '🖥️ CPU asks for page 0', 'note');
    s.tag('req2', 400, 62, '🖥️ CPU asks for page 2', 'note');
    s.tag('a1', 400, 290, 'Desk full → to bring the English book, put one book back on the shelf', 'note');
    s.tag('m1', 400, 290, 'Desk = RAM frames · shelf = disk · books = pages (Lesson 29: demand paging)', 'plain');
    s.tag('m2', 400, 330, 'Pages 7, 0, 1 are in RAM. Pages 2, 3, 4 are only on disk.', 'plain');
    s.tag('hit', 400, 290, '✔ Page 0 is in RAM → PAGE HIT (fast)', 'good');
    s.tag('flt', 400, 290, '✖ Page 2 is NOT in RAM → PAGE FAULT. Free frame? None, all 3 are full!', 'bad');
    s.tag('vic', 400, 330, 'The OS picks a VICTIM page (here 7) and removes it. If it was changed, write it to disk first.', 'note');
    s.tag('alg', 400, 370, 'Which page to remove? That rule = the PAGE REPLACEMENT ALGORITHM', 'good');
    s.tag('goal', 400, 290, '🎯 Goal: the FEWEST page faults', 'big');
    s.tag('cost', 400, 335, 'OSTEP\'s example numbers: memory ≈ 100 ns, disk ≈ 10 ms → a fault is ~100,000× slower', 'note');
    s.tag('t1', 400, 290, 'Reference string = the pages asked for, in order: 7, 0, 1, 2, 0, 3, 0, 4, …', 'plain');
    s.tag('t2', 400, 330, 'Hit ratio = hits ÷ total requests  ·  Fault rate = faults ÷ total requests', 'note');
    s.tag('t3', 400, 372, 'First loads into EMPTY frames also count as page faults (unless the question says otherwise)', 'good');
  },
  steps: [
    { text: 'Start with a simple picture. Your <b>study desk</b> has room for only 3 books. All your other books are on the shelf. Now you need your English book, but the desk is full. So you must <b>put one book back</b> to make room.',
      async run(s, a) {
        ['title', 'desk', 'shelf', 'fr0', 'fr1', 'fr2'].forEach(k => s.show(k));
        s.at('bk1', [130, 180]); s.at('bk2', [230, 180]); s.at('bk3', [330, 180]); s.at('bk4', [620, 180]);
        ['bk1', 'bk2', 'bk3', 'bk4'].forEach(k => s.show(k)); s.hl('bk4');
        await s.wait(300, a); s.show('a1');
      } },
    { text: 'Memory works the same way. The desk is <b>RAM</b>, split into <b>frames</b>. The shelf is the <b>disk</b>. The books are the process\'s <b>pages</b>. Recall Lesson 29: with demand paging, only some pages are in RAM. Here pages 7, 0 and 1 are in the 3 frames.',
      run(s) {
        ['desk', 'shelf', 'bk1', 'bk2', 'bk3', 'bk4', 'a1'].forEach(k => s.hide(k));
        ['ram', 'disk', 'frl0', 'frl1', 'frl2', 'm1', 'm2'].forEach(k => s.show(k));
        s.at('pg7', [130, 180]); s.at('pg0', [230, 180]); s.at('pg1', [330, 180]);
        s.at('pg2', [540, 180]); s.at('pg3', [632, 180]); s.at('pg4', [712, 180]);
        ['pg7', 'pg0', 'pg1', 'pg2', 'pg3', 'pg4'].forEach(k => s.show(k));
      } },
    { text: 'The CPU asks for page 0. It is already in RAM, so this is a <b>page hit</b>. Nothing has to move, and it is fast.',
      run(s) { s.hide('m1'); s.hide('m2'); s.show('req0'); s.show('hit'); s.setText('pg0', '✔ Page 0'); } },
    { text: 'Now the CPU asks for page 2. It is not in RAM, so this is a <b>page fault</b>. The OS must bring page 2 from the disk. But wait, is there a free frame? No. All 3 frames are full.',
      run(s) { s.setText('pg0', 'Page 0'); s.hide('req0'); s.hide('hit'); s.show('req2'); s.show('flt'); s.setText('pg2', '❓ Page 2'); } },
    { text: 'So the OS must choose one page to throw out. This page is called the <b>victim</b>. Here the victim is page 7, and it goes back to the disk. If the victim was changed while in RAM, it must be written to the disk first.',
      async run(s, a) {
        s.show('vic'); s.setText('pg7', '✖ Page 7');
        await s.move('pg7', [s.p('pg7'), [130, 120], [632, 120], [632, 222]], 1300, a);
        s.setText('pg7', 'Page 7');
      } },
    { text: 'Now page 2 moves into the free frame, and the process continues. The rule that decides <b>which page to remove</b> is called the <b>page replacement algorithm</b>. Today: First In First Out, Optimal, and Least Recently Used.',
      async run(s, a) {
        await s.move('pg2', [s.p('pg2'), [540, 135], [130, 135], [130, 180]], 1200, a);
        s.setText('pg2', 'Page 2'); s.show('alg');
      } },
    { text: 'Why does the choice matter? Every page fault means a slow disk read. In OSTEP\'s example, a memory access takes about 100 nanoseconds, but a disk access takes about 10 milliseconds. That is about 100,000 times slower. So the goal of every algorithm is the <b>fewest page faults</b>.',
      run(s) { ['req2', 'flt', 'vic', 'alg'].forEach(k => s.hide(k)); s.show('goal'); s.show('cost'); } },
    { text: 'Three words for the numericals. The <b>reference string</b> is the list of pages the process asks for, in order. <b>Hit ratio</b> is hits divided by total requests, and <b>fault rate</b> is faults divided by total requests. And remember: when a page is loaded into an <b>empty</b> frame, that also counts as a page fault.',
      run(s) { s.hide('goal'); s.hide('cost'); ['t1', 't2', 't3'].forEach(k => s.show(k)); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'fifo-table',
  title: 'FIFO, frame by frame: 20 requests, 3 frames',
  build(s) { s.rows = prMainBuild(s, 'FIFO: throw out the page that came in FIRST (the oldest)', 'FIFO'); },
  steps: [
    { text: 'First In First Out. The rule: when memory is full, throw out the page that came in <b>first</b>, the oldest one, like the front of a queue. Here is our reference string of 20 requests, and 3 empty frames.',
      run(s) { s.show('title'); prShowFrame(s, 'g', PR_L, 3, PR_MAIN); prNotes(s, { p1: 'Queue idea: pages leave in the same order they came in. A hit does NOT change the order.' }); } },
    { text: 'The first requests are pages 7, 0 and 1. The frames are empty, so each one is loaded into a free frame. These are <b>3 page faults</b>. Yes, loading into an empty frame counts as a fault.',
      async run(s, a) { prNotes(s, { p1: 'Empty frames: 7, 0, 1 go in → 3 faults (they count!)' }); await prReveal(s, a, 'g', PR_L, s.rows, 0, 2); } },
    { text: 'Next, page 2. Memory is full. Who came in first? Page 7. So <b>7 goes out</b> and 2 takes its frame. Then page 0: it is in memory, so it is a <b>hit</b>.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[3], 'FIFO'), g2: 'Page 0 is in memory → HIT' }); await prReveal(s, a, 'g', PR_L, s.rows, 3, 4); } },
    { text: 'Next, page 3. The oldest page is now 0, so 0 goes out, even though we used it just a moment ago. That is the weakness of First In First Out: it ignores how often a page is used. And right away, page 0 is asked for again: another fault.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[5], 'FIFO'), b2: prWhy(s.rows[6], 'FIFO') + '  (we just threw 0 out!)' }); await prReveal(s, a, 'g', PR_L, s.rows, 5, 6); } },
    { text: 'Next come pages 4, 2 and 3. Each one is a fault, and each time the oldest page goes out: first 2, then 3, then 0.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[7], 'FIFO'), d2: prWhy(s.rows[9], 'FIFO') }); await prReveal(s, a, 'g', PR_L, s.rows, 7, 9); } },
    { text: 'Page 0 throws out 4. Then 3 and 2 are already in memory: <b>two hits</b>.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[10], 'FIFO'), g2: 'Pages 3 and 2 are in memory → 2 HITS' }); await prReveal(s, a, 'g', PR_L, s.rows, 10, 12); } },
    { text: 'Page 1 throws out 2, and page 2 throws out 3. Then 0 and 1 are hits.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[13], 'FIFO'), d2: prWhy(s.rows[14], 'FIFO') }); await prReveal(s, a, 'g', PR_L, s.rows, 13, 16); } },
    { text: 'The last three, 7, 0 and 1, are all faults. Count the red F boxes: <b>15 page faults</b> and only 5 hits. The fault rate is 15 out of 20, which is 75 percent.',
      async run(s, a) { prNotes(s, { d1: 'Last three: 7, 0, 1 are all faults (out go 0, 1, 2)', b2: 'FIFO total: 15 faults, 5 hits → fault rate 15/20 = 75%' }); await prReveal(s, a, 'g', PR_L, s.rows, 17, 19); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'belady-anomaly',
  title: 'Belady\'s anomaly: more frames, MORE faults (FIFO)',
  build(s) {
    s.tag('title', 400, 18, 'FIFO on 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with 3 frames, then 4 frames', 'title');
    const T = { x0: 70, dx: 34, w: 30, h: 24, yRef: 54, yF: [82, 108, 134], yHF: 160, band: 'bandT' };
    const B = { x0: 70, dx: 34, w: 30, h: 24, yRef: 210, yF: [238, 264, 290, 316], yHF: 342, band: 'bandB' };
    s.LT = T; s.LB = B;
    prLabels(s, 't', 30, T, 3); prLabels(s, 'u', 30, B, 4);
    s.rowsT = prGrid(s, 't', PR_BEL, 3, 'FIFO', T);
    s.rowsB = prGrid(s, 'u', PR_BEL, 4, 'FIFO', B);
    s.tag('h3', 640, 70, '3 frames', 'title');
    s.tag('h4', 640, 226, '4 frames', 'title');
    s.tag('r3', 640, 110, 'Faults so far: 7', 'note');
    s.tag('r3b', 640, 110, '3 frames → 9 faults', 'big');
    s.tag('r4', 640, 270, 'Faults so far: 4', 'note');
    s.tag('r4b', 640, 270, '4 frames → 10 faults', 'big');
    s.tag('exp', 640, 150, 'More frames should mean fewer faults…', 'plain');
    s.tag('more', 640, 312, '✖ MORE frames gave MORE faults!', 'bad');
    s.tag('why1', 640, 110, 'After the 7th request (page 5):', 'plain');
    s.tag('why2', 640, 145, '3 frames hold {1, 2, 5}', 'good');
    s.tag('why3', 640, 270, '4 frames hold {2, 3, 4, 5}', 'bad');
    s.tag('why4', 640, 305, 'Page 1 is MISSING from the bigger memory', 'bad');
    s.tag('name', 400, 392, 'Belady\'s anomaly: seen in FIFO (also Second Chance, Random). Never in LRU or Optimal.', 'note');
  },
  steps: [
    { text: 'Common sense says: give a process <b>more frames</b>, and it gets <b>fewer</b> page faults. Let\'s test that with First In First Out, using the famous string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5.',
      run(s) { s.show('title'); prShowFrame(s, 't', s.LT, 3, PR_BEL); s.show('h3'); s.show('exp'); } },
    { text: 'With <b>3 frames</b>: the first 7 requests are all faults. 1, 2 and 3 fill the frames, then 4, 1, 2 and 5 each push out the oldest page.',
      async run(s, a) { s.hide('exp'); s.show('r3'); await prReveal(s, a, 't', s.LT, s.rowsT, 0, 6, 380); } },
    { text: 'Then 1 and 2 are hits. 3 and 4 are faults, and the last 5 is a hit. Total with 3 frames: <b>9 page faults</b>.',
      async run(s, a) { await prReveal(s, a, 't', s.LT, s.rowsT, 7, 11, 380); s.hide('r3'); s.show('r3b'); } },
    { text: 'Now the same string with <b>4 frames</b>. 1, 2, 3 and 4 fill the frames: 4 faults. Then 1 and 2 are hits. So far, so good.',
      async run(s, a) { s.hl(s.prCur, false); s.prCur = null; s.hide('bandT'); prShowFrame(s, 'u', s.LB, 4, PR_BEL); s.show('h4'); s.show('r4'); await prReveal(s, a, 'u', s.LB, s.rowsB, 0, 5, 380); } },
    { text: 'But then 5, 1, 2, 3, 4 and 5 are <b>all faults</b>. Total with 4 frames: <b>10 page faults</b>. One frame more, and one fault more!',
      async run(s, a) { await prReveal(s, a, 'u', s.LB, s.rowsB, 6, 11, 380); s.hide('r4'); s.show('r4b'); s.show('more'); } },
    { text: 'This strange result is called <b>Belady\'s anomaly</b>: for some reference strings, giving First In First Out more frames gives <b>more</b> page faults. It was described by László Bélády and his colleagues in 1969.',
      run(s) { s.show('name'); } },
    { text: 'Why does it happen? Look right after the 7th request. With 3 frames, memory holds 1, 2 and 5. With 4 frames, it holds 2, 3, 4 and 5. Page 1 is <b>missing from the bigger memory</b>! So the next request for page 1 is a hit with 3 frames but a fault with 4. First In First Out only looks at arrival order, so this can happen. Least Recently Used and Optimal never do this.',
      run(s) {
        ['h3', 'h4', 'r3b', 'r4b', 'more'].forEach(k => s.hide(k));
        ['why1', 'why2', 'why3', 'why4'].forEach(k => s.show(k));
        if (s.prCur) s.hl(s.prCur, false);
        s.at('bandT', [s.LT.x0 + 6 * s.LT.dx, s.items.bandT.y]); s.show('bandT'); s.at('bandB', [s.LB.x0 + 6 * s.LB.dx, s.items.bandB.y]);
        s.hl('tr6'); s.hl('ur6'); s.prCur = null;
        ['tc6_0', 'tc6_1', 'tc6_2', 'uc6_0', 'uc6_1', 'uc6_2', 'uc6_3'].forEach(k => s.hl(k));
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'optimal-table',
  title: 'Optimal (OPT), frame by frame: look into the future',
  build(s) { s.rows = prMainBuild(s, 'OPTIMAL: throw out the page whose next use is FARTHEST in the future', 'OPT'); },
  steps: [
    { text: 'The Optimal algorithm. The rule: throw out the page that will <b>not be used for the longest time in the future</b>. To do this, we look <b>ahead</b> in the reference string. A page that is never used again is the best victim.',
      run(s) { s.show('title'); prShowFrame(s, 'g', PR_L, 3, PR_MAIN); prNotes(s, { p1: 'For each page in memory, find its NEXT use. Farthest (or never again) → OUT.' }); } },
    { text: 'Same string, same 3 empty frames. 7, 0 and 1 fill the frames: <b>3 faults</b>.',
      async run(s, a) { prNotes(s, { p1: 'Empty frames: 7, 0, 1 → 3 faults' }); await prReveal(s, a, 'g', PR_L, s.rows, 0, 2); } },
    { text: 'Next, page 2. Look ahead: page 0 is needed again at position 5, page 1 at position 14, and page 7 only at position 18. Page 7 is needed farthest away, so <b>7 goes out</b>. Then 0 is a hit.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[3], 'OPT'), g2: 'Page 0 → HIT' }); await prReveal(s, a, 'g', PR_L, s.rows, 3, 4); } },
    { text: 'Page 3 throws out 1, because 1 is needed latest. Then 0 is a hit. Page 4 throws out 0, which is needed at position 11, later than 2 and 3.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[5], 'OPT'), d2: prWhy(s.rows[7], 'OPT') }); await prReveal(s, a, 'g', PR_L, s.rows, 5, 7); } },
    { text: '2 and 3 are hits. Then page 0 arrives: page 4 is <b>never used again</b>, so it is the perfect victim. Then 3 and 2 are hits again.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[10], 'OPT'), g2: 'Hits: 2, 3, then 3, 2' }); await prReveal(s, a, 'g', PR_L, s.rows, 8, 12); } },
    { text: 'Page 1 arrives: page 3 is never used again, so 3 goes out. Then 2, 0 and 1 are all hits.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[13], 'OPT'), g2: 'Hits: 2, 0, 1' }); await prReveal(s, a, 'g', PR_L, s.rows, 13, 16); } },
    { text: 'Page 7 arrives: page 2 is never used again, so 2 goes out. The last 0 and 1 are hits. Total: only <b>9 page faults</b> and 11 hits. No algorithm can do better on this string. But notice: we needed to know the future.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[17], 'OPT'), g2: 'OPTIMAL total: 9 faults, 11 hits → the minimum possible' }); await prReveal(s, a, 'g', PR_L, s.rows, 17, 19); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'lru-table',
  title: 'LRU, frame by frame: look into the past',
  build(s) { s.rows = prMainBuild(s, 'LRU: throw out the page that was used LONGEST AGO (least recently used)', 'LRU'); },
  steps: [
    { text: 'Least Recently Used. The rule: throw out the page that has <b>not been used for the longest time</b>. Optimal looks ahead, which is impossible. This one looks <b>back</b>, which the OS can do. The idea: a page used recently will probably be used again soon.',
      run(s) { s.show('title'); prShowFrame(s, 'g', PR_L, 3, PR_MAIN); prNotes(s, { p1: 'For each page in memory, find its LAST use. The oldest last use → OUT. A hit updates the last use.' }); } },
    { text: 'Same string, 3 empty frames. 7, 0 and 1: <b>3 faults</b>.',
      async run(s, a) { prNotes(s, { p1: 'Empty frames: 7, 0, 1 → 3 faults' }); await prReveal(s, a, 'g', PR_L, s.rows, 0, 2); } },
    { text: 'Next, page 2. Look back: 7 was last used at position 1, 0 at 2, and 1 at 3. Page 7 was used longest ago, so <b>7 goes out</b>. Then 0 is a hit, and that hit makes 0 recently used again.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[3], 'LRU'), g2: 'Page 0 → HIT (its last use is now position 5)' }); await prReveal(s, a, 'g', PR_L, s.rows, 3, 4); } },
    { text: 'Page 3 throws out 1, because 0 was just used. This is where Least Recently Used beats First In First Out, which threw 0 out here. Then 0 is a hit. Page 4 throws out 2.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[5], 'LRU'), g2: 'FIFO threw out 0 here and faulted on the next request. LRU kept 0 → HIT.' }); await prReveal(s, a, 'g', PR_L, s.rows, 5, 7); } },
    { text: 'Now a bad stretch. Pages 2, 3 and 0 are all faults: out go 3, then 0, then 4. Looking back is only a guess, and sometimes it guesses wrong.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[8], 'LRU'), d2: prWhy(s.rows[10], 'LRU') }); await prReveal(s, a, 'g', PR_L, s.rows, 8, 10); } },
    { text: 'Then 3 and 2 are hits. Page 1 throws out 0, 2 is a hit, page 0 throws out 3, and 1 is a hit.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[13], 'LRU'), d2: prWhy(s.rows[15], 'LRU') }); await prReveal(s, a, 'g', PR_L, s.rows, 11, 16); } },
    { text: 'Page 7 throws out 2, and the last 0 and 1 are hits. Total: <b>12 page faults</b> and 8 hits. That is better than First In First Out with 15, and worse than Optimal with 9.',
      async run(s, a) { prNotes(s, { d1: prWhy(s.rows[17], 'LRU'), g2: 'LRU total: 12 faults, 8 hits  (FIFO 15 · Optimal 9)' }); await prReveal(s, a, 'g', PR_L, s.rows, 17, 19); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'compare-all',
  title: 'Compare: same string, three algorithms',
  build(s) {
    s.tag('title', 400, 22, 'Same 20 requests, same 3 frames: who makes the fewest faults?', 'title');
    s.tag('str', 400, 52, '7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1', 'plain');
    const R = [['FIFO', 'FIFO', 'FIFO'], ['LRU', 'LRU', 'LRU'], ['OPT', 'Optimal', 'OPT']];
    R.forEach(([k, name, algo], i) => {
      const f = prSim(PR_MAIN, 3, algo).faults, y = 95 + i * 46, w = f * 26;
      s.tag('lb' + k, 92, y, name);
      s.bar('br' + k, 160 + w / 2, y, w, 34, f + ' faults', [PRC.F, '#c2410c', PRC.H][i]);
      s.tag('ht' + k, 160 + w + 70, y, (20 - f) + ' hits', 'plain');
    });
    s.tag('c1', 400, 250, 'Optimal = the FEWEST faults possible for any reference string', 'good');
    s.tag('c2', 400, 292, 'But it needs the future → no real OS can run it → used as a BENCHMARK', 'bad');
    s.tag('c3', 400, 250, 'LRU looks back: recently used pages are likely to be used again soon', 'note');
    s.tag('c4', 400, 292, 'So LRU is usually close to Optimal, and usually better than FIFO', 'plain');
    s.tag('t1', 400, 250, '⚠ Not ALWAYS: string 1,2,3,4,1,2,5,1,2,3,4,5 (3 frames): FIFO 9 · LRU 10 · Optimal 7', 'bad');
    s.tag('t2', 400, 292, 'GATE 2012: 1,2,3,2,4,1,3,2,4,1 (3 frames): FIFO 6 · LRU 9 · Optimal 5', 'note');
    s.tag('t3', 400, 334, 'Only one rule never fails: Optimal ≤ every other algorithm', 'good');
    s.tag('s1', 400, 250, 'LRU and Optimal are STACK ALGORITHMS:', 'note');
    s.tag('s2', 400, 292, 'the pages kept with N frames are always also kept with N + 1 frames', 'plain');
    s.tag('s3', 400, 334, 'LRU after the 7th request: 3 frames {1, 2, 5} ⊂ 4 frames {1, 2, 4, 5} ✔ → no Belady\'s anomaly', 'good');
    s.tag('s4', 400, 376, 'FIFO is not a stack algorithm ({1, 2, 5} vs {2, 3, 4, 5}) → it CAN show the anomaly', 'bad');
    s.tag('e1', 400, 250, 'Count the first loads into empty frames as faults (unless told "already loaded")', 'note');
    s.tag('e2', 400, 292, 'Hits = total − faults · Hit ratio = hits ÷ total · Fault rate = faults ÷ total', 'plain');
    s.tag('e3', 400, 334, 'Optimal here: 11 hits ÷ 20 = 11/20 (UGC NET June 2026 asked exactly this)', 'good');
  },
  steps: [
    { text: 'Here is the same reference string, with the same 3 frames, solved with all three algorithms. First In First Out made 15 faults. Least Recently Used made 12. Optimal made only 9.',
      async run(s, a) {
        s.show('title'); s.show('str');
        for (const k of ['FIFO', 'LRU', 'OPT']) { s.show('lb' + k); s.show('br' + k); s.show('ht' + k); await s.wait(450, a); }
      } },
    { text: 'Optimal always gives the <b>fewest faults possible</b>, for any reference string. But it needs to know the future requests, and no real operating system knows the future. So Optimal is used as a <b>benchmark</b>: we measure how close a real algorithm gets to it.',
      run(s) { s.show('c1'); s.show('c2'); s.hl('brOPT'); } },
    { text: 'Least Recently Used looks at the past instead. Programs tend to reuse pages they used recently. So the recent past is a good guess for the near future, and that is why this algorithm is usually close to Optimal.',
      run(s) { s.hl('brOPT', false); s.hide('c1'); s.hide('c2'); s.show('c3'); s.show('c4'); s.hl('brLRU'); } },
    { text: 'But careful: it is <b>not always</b> better than First In First Out. On Belady\'s string with 3 frames, First In First Out makes 9 faults and Least Recently Used makes 10. In GATE 2012, it was 6 against 9. The only rule that never fails: Optimal is never beaten.',
      run(s) { s.hl('brLRU', false); s.hide('c3'); s.hide('c4'); s.show('t1'); s.show('t2'); s.show('t3'); } },
    { text: 'Why do Least Recently Used and Optimal never show Belady\'s anomaly? They are called <b>stack algorithms</b>. The pages kept in memory with N frames are always also kept with N plus 1 frames.',
      run(s) { ['t1', 't2', 't3'].forEach(k => s.hide(k)); s.show('s1'); s.show('s2'); } },
    { text: 'Check it on Belady\'s string. After the 7th request, Least Recently Used with 3 frames keeps 1, 2 and 5, and with 4 frames it keeps 1, 2, 4 and 5. The small set is inside the big one, so more frames can never cause more faults. First In First Out breaks this rule, so it can show the anomaly.',
      run(s) { s.show('s3'); s.show('s4'); } },
    { text: 'Exam tips. Count the first loads into empty frames as faults, unless the question says some pages are already loaded. Hits equal total minus faults. For Optimal here, the hit ratio is 11 out of 20, and the UGC NET exam of June 2026 asked exactly that.',
      run(s) { ['s1', 's2', 's3', 's4'].forEach(k => s.hide(k)); s.show('e1'); s.show('e2'); s.show('e3'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'clock-dirty',
  title: 'LRU in a real OS: reference bit, clock (second chance), dirty bit',
  build(s) {
    s.tag('title', 400, 22, 'Real operating systems approximate LRU', 'title');
    s.tag('x1', 400, 80, 'Exact LRU must record EVERY memory access. Two textbook ways:', 'note');
    s.tag('x2', 400, 125, '① Counter / time stamp: store the time of each page\'s last use → evict the smallest', 'plain');
    s.tag('x3', 400, 165, '② Stack: on every use, move the page to the top → the bottom page is the LRU one', 'plain');
    s.tag('x4', 400, 215, 'Updating on every single memory access is too costly → so we APPROXIMATE', 'bad');
    s.tag('r1', 400, 270, 'Hardware help: a REFERENCE (use) BIT per page', 'good');
    s.tag('r2', 400, 310, 'Set to 1 by hardware whenever the page is used · cleared to 0 by the OS', 'plain');
    s.ring('clk', 250, 220, 110, '', '#6366f1');
    const P = [[250, 110, '7'], [360, 220, '2'], [250, 330, '9'], [140, 220, '5']];
    P.forEach(([x, y, p], i) => { s.bar('cp' + i, x, y, 72, 40, 'Page ' + p, PRC.keep); s.tag('cr' + i, x, y + 36, '', 'note'); });
    s.packet('hand', '🕐 hand', '#fbbf24');
    s.tag('k1', 610, 100, 'Pages sit in a circle. The hand points at one.', 'plain');
    s.tag('k2', 610, 140, 'Page 4 is needed. Memory is full.', 'note');
    s.tag('k3', 610, 185, 'Page 7: R = 1 → used recently', 'plain');
    s.tag('k4', 610, 220, '→ give a SECOND CHANCE: R = 0, move on', 'good');
    s.tag('k5', 610, 265, 'Page 2: R = 0 → not used lately', 'plain');
    s.tag('k6', 610, 300, '→ VICTIM: page 4 takes this frame', 'bad');
    s.tag('k7', 610, 350, 'Clock = FIFO + a second chance', 'big');
    s.tag('k8', 610, 392, 'If every bit is 1, it clears all and acts like FIFO', 'plain');
    s.tag('d1', 400, 80, 'DIRTY (modify) BIT: set to 1 when the page is WRITTEN (changed)', 'note');
    s.tag('d2', 400, 130, 'Victim clean (bit 0): the disk already has the same copy → just reuse the frame', 'good');
    s.tag('d3', 400, 175, 'Victim dirty (bit 1): write it back to disk FIRST → an extra slow disk write', 'bad');
    s.tag('d4', 400, 220, 'So only dirty pages are written back. Many systems prefer clean victims.', 'plain');
    s.tag('d5', 400, 265, 'GATE 1997: the dirty bit "helps avoid unnecessary writes on a paging device"', 'good');
    s.tag('f1', 400, 320, 'LFU: replace the page with the LOWEST use count  ·  MFU: the HIGHEST count', 'note');
    s.tag('f2', 400, 360, 'Counting-based ideas: rarely used in practice, but asked as one-liners', 'plain');
    s.tag('w1', 400, 80, 'Real world 🌍', 'big');
    s.tag('w2', 400, 135, 'Linux keeps page-cache pages in "active" and "inactive" LRU lists', 'plain');
    s.tag('w3', 400, 175, 'Newer Linux kernels also offer a "multi-gen LRU" for page reclaim', 'plain');
    s.tag('w4', 400, 225, 'Your own code: an LRU cache = hash map + doubly linked list → get and put in O(1)', 'good');
    s.tag('w5', 400, 280, 'Same question everywhere: a small fast store, a big slow store → what do we evict?', 'note');
  },
  steps: [
    { text: 'Least Recently Used is good, but exact Least Recently Used is expensive. The OS would have to record <b>every single memory access</b>. Textbooks show two ways: a counter or time stamp per page, or a stack where each used page moves to the top.',
      run(s) { ['title', 'x1', 'x2', 'x3'].forEach(k => s.show(k)); } },
    { text: 'Updating a list on every memory access is far too slow. So real systems <b>approximate</b> it, with hardware help: a <b>reference bit</b>, also called a use bit, for every page. The hardware sets it to 1 whenever the page is used. The OS clears it.',
      run(s) { ['x4', 'r1', 'r2'].forEach(k => s.show(k)); } },
    { text: 'The <b>clock algorithm</b>, also called <b>second chance</b>. The pages sit in a circle, and a clock hand points at one of them. Page 4 is needed, and memory is full. Pages 7, 9 and 5 were used recently, so their bits are 1. Page 2 has a bit of 0.',
      run(s) {
        ['x1', 'x2', 'x3', 'x4', 'r1', 'r2'].forEach(k => s.hide(k));
        s.show('clk'); [0, 1, 2, 3].forEach(i => { s.show('cp' + i); s.setText('cr' + i, 'R = ' + (i === 1 ? 0 : 1)); s.show('cr' + i); });
        s.at('hand', [250, 186]); s.show('hand'); s.hl('cp0'); s.show('k1'); s.show('k2');
      } },
    { text: 'The hand looks at page 7. Its bit is 1, so it was used recently. Instead of throwing it out, the OS gives it a <b>second chance</b>: it clears the bit to 0 and moves the hand on.',
      async run(s, a) {
        s.show('k3'); s.show('k4'); s.setText('cr0', 'R = 0');
        s.hl('cp0', false); await s.move('hand', [s.p('hand'), [286, 220]], 700, a); s.hl('cp1');
      } },
    { text: 'Page 2 has a bit of 0: it was not used lately. So page 2 is the <b>victim</b>, and page 4 takes its frame. Its bit is set to 1 because it is being used now. Think of clock as First In First Out plus a second chance. If every bit is 1, the hand clears them all, and it behaves just like First In First Out.',
      run(s) { s.show('k5'); s.show('k6'); s.setText('cp1', 'Page 4'); s.setText('cr1', 'R = 1'); s.show('k7'); s.show('k8'); } },
    { text: 'One more bit matters when a victim leaves: the <b>dirty bit</b>, or modify bit. It is set when the page is written to. A <b>clean</b> victim already has the same copy on disk, so its frame is simply reused. A <b>dirty</b> victim must be written back first, which costs an extra disk write. So only dirty pages are written back.',
      run(s) {
        ['clk', 'hand', 'k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'].forEach(k => s.hide(k));
        [0, 1, 2, 3].forEach(i => { s.hide('cp' + i); s.hide('cr' + i); s.hl('cp' + i, false); });
        ['d1', 'd2', 'd3', 'd4', 'd5'].forEach(k => s.show(k));
      } },
    { text: 'Two quick one-liners that MCQs like to ask. <b>Least Frequently Used</b> throws out the page with the lowest use count. <b>Most Frequently Used</b> throws out the page with the highest use count. Both count how often a page was used, not when.',
      run(s) { s.show('f1'); s.show('f2'); } },
    { text: 'In the real world, Linux keeps its page cache in active and inactive Least Recently Used lists, and newer kernels add a multi-generation version. In your own code, the same idea is the famous <b>least recently used cache</b>: a hash map plus a doubly linked list, so both get and put take constant time. Whenever a small fast store sits in front of a big slow one, someone must decide what to evict.',
      run(s) { ['d1', 'd2', 'd3', 'd4', 'd5', 'f1', 'f2'].forEach(k => s.hide(k)); ['w1', 'w2', 'w3', 'w4', 'w5'].forEach(k => s.show(k)); } },
  ]
},
];
