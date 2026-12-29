/* Lesson 24: Banker's Algorithm: animated scenes
 * Every number shown here was checked with a small Banker's-algorithm program
 * (Need = Max - Allocation, safety algorithm in the course scan order, all safe sequences,
 * resource-request algorithm) and by hand.
 * Scan order used everywhere: P0, P1, ... in order; after a pick continue with the next process;
 * after the last process go back to P0 (the same order as GeeksforGeeks' program).
 */
const L24_SP = '\u2002';                       // en space: SVG does not collapse it, so "7 4 3" columns stay readable
const l24v = a => a.join(L24_SP);              // [7,4,3] -> "7 4 3"
const l24t = a => '(' + a.join(', ') + ')';    // [7,4,3] -> "(7, 4, 3)"
function l24Show(s, ids) { ids.forEach(i => s.show(i)); }
function l24Hide(s, ids) { ids.forEach(i => s.hide(i)); }

/* The classic Silberschatz example (10th-edition slides) */
const L24_ALLOC = [[0, 1, 0], [2, 0, 0], [3, 0, 2], [2, 1, 1], [0, 0, 2]];
const L24_MAX = [[7, 5, 3], [3, 2, 2], [9, 0, 2], [2, 2, 2], [4, 3, 3]];
const L24_NEED = [[7, 4, 3], [1, 2, 2], [6, 0, 0], [0, 1, 1], [4, 3, 1]];

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'bank',
  title: 'The bank story: safe and unsafe',
  build(s) {
    s.tag('title', 400, 22, 'A careful bank never lends so that it cannot serve everyone', 'title');
    s.node('bank', 100, 112, '🏦', 'Bank: ₹12 lakh in total', { w: 96, h: 70, iconSize: 32 });
    s.tag('cash', 100, 212, 'Cash: ₹3 lakh', 'big');
    const X = [320, 440, 565, 690];
    ['Customer', 'Limit (Max)', 'Has (Allocation)', 'May ask (Need)'].forEach((h, j) => s.tag('h' + j, X[j], 66, h, 'plain'));
    const rows = [['Ravi (P0)', 10, 5, 5], ['Meena (P1)', 4, 2, 2], ['Arjun (P2)', 9, 2, 7]];
    rows.forEach((r, i) => r.forEach((c, j) => s.tag('c' + i + j, X[j], 102 + i * 38, String(c))));
    s.tag('l1', 470, 238, 'Meena needs 2 ≤ cash 3 ✔ → lend 2, she repays 4 → cash 3 − 2 + 4 = 5', 'good');
    s.tag('l2', 470, 274, 'Ravi needs 5 ≤ cash 5 ✔ → lend 5, he repays 10 → cash 5 − 5 + 10 = 10', 'good');
    s.tag('l3', 470, 310, 'Arjun needs 7 ≤ cash 10 ✔ → lend 7, he repays 9 → cash 10 − 7 + 9 = 12', 'good');
    s.tag('safe', 400, 356, 'SAFE: the order Meena → Ravi → Arjun exists (P1, P0, P2)', 'big');
    s.tag('ask', 470, 238, 'Arjun asks for 1 more lakh. Pretend to give it: cash 2, Arjun may ask 6', 'note');
    s.tag('u1', 470, 274, 'Meena needs 2 ≤ cash 2 ✔ → lend 2, she repays 4 → cash 2 − 2 + 4 = 4', 'good');
    s.tag('u2', 470, 310, 'Ravi needs 5 > 4 ✖ · Arjun needs 6 > 4 ✖ · nobody else can finish', 'bad');
    s.tag('unsafe', 400, 356, 'UNSAFE → the bank says: "Arjun, please wait"', 'bad');
    s.tag('map1', 400, 290, 'Bank = OS · cash in hand = Available · customers = processes', 'good');
    s.tag('map2', 400, 330, 'Limit = Max · already borrowed = Allocation · may still ask = Need', 'good');
  },
  steps: [
    { text: 'A small bank has 12 lakh rupees in total. Three customers have a <b>credit limit</b>: Ravi 10, Meena 4, and Arjun 9. They have already borrowed 5, 2, and 2.',
      run(s) { l24Show(s, ['title', 'bank', 'h0', 'h1', 'h2']); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s.show('c' + i + j); } },
    { text: 'Cash in hand is 12 minus 9, which is <b>3 lakh</b>. Each customer may still ask for limit minus borrowed: Ravi 5, Meena 2, and Arjun 7.',
      run(s) { l24Show(s, ['cash', 'h3', 'c03', 'c13', 'c23']); s.hl('bank'); } },
    { text: 'Can the bank serve <b>everyone</b>, in some order? Meena needs only 2, and the bank has 3. The bank lends her 2, she finishes, and she repays all 4 lakh. Now the bank has 3 minus 2 plus 4, which is 5.',
      run(s) { s.hl('bank', false); s.show('l1'); s.setText('cash', 'Cash: ₹5 lakh'); s.setText('c10', '✔ Meena (P1)'); } },
    { text: 'Ravi needs 5, and the bank has exactly 5. He borrows it, finishes, and repays all 10. Now the bank has 10.',
      run(s) { s.show('l2'); s.setText('cash', 'Cash: ₹10 lakh'); s.setText('c00', '✔ Ravi (P0)'); } },
    { text: 'Arjun needs 7, and the bank has 10. He finishes too and repays 9, so the bank is back to 12. Everyone was served, so this state is <b>safe</b>, and Meena, Ravi, Arjun is a <b>safe sequence</b>.',
      run(s) { s.show('l3'); s.setText('cash', 'Cash: ₹12 lakh'); s.setText('c20', '✔ Arjun (P2)'); s.show('safe'); } },
    { text: 'Back to the start. Now Arjun asks for <b>1 more lakh</b>. The bank first <b>pretends</b> to give it. Cash in hand drops to 2, Arjun now holds 3, and he may still ask for 6.',
      run(s) {
        l24Hide(s, ['l1', 'l2', 'l3', 'safe']); s.show('ask');
        s.setText('c00', 'Ravi (P0)'); s.setText('c10', 'Meena (P1)'); s.setText('c20', 'Arjun (P2)');
        s.setText('c22', '3'); s.setText('c23', '6'); s.setText('cash', 'Cash: ₹2 lakh');
      } },
    { text: 'Check again. Meena needs 2, so she can borrow it, finish and repay 4. Cash becomes 4. But Ravi needs 5 and Arjun needs 6. Nobody else can finish. This state is <b>unsafe</b>, so the bank says: Arjun, please <b>wait</b>, even though it had the cash.',
      run(s) { s.show('u1'); s.show('u2'); s.show('unsafe'); s.setText('cash', 'Cash: ₹4 lakh'); } },
    { text: 'That is the Banker\'s algorithm. The bank is the operating system, cash in hand is <b>Available</b>, the credit limit is <b>Max</b>, what is already borrowed is <b>Allocation</b>, and what may still be asked is <b>Need</b>.',
      run(s) {
        l24Hide(s, ['ask', 'u1', 'u2', 'unsafe']); s.show('map1'); s.show('map2');
        s.setText('c22', '2'); s.setText('c23', '7'); s.setText('cash', 'Cash: ₹3 lakh');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'tables',
  title: 'The four tables: Available, Max, Allocation, Need',
  build(s) {
    s.tag('title', 400, 20, '5 processes (n = 5) · 3 resource types A, B, C (m = 3)', 'title');
    const X = { p: 90, al: 260, mx: 430, nd: 620 };
    s.tag('hp', X.p, 52, 'Process', 'plain');
    s.tag('hal', X.al, 52, 'Allocation (holds now)', 'plain');
    s.tag('hmx', X.mx, 52, 'Max (declared)', 'plain');
    s.tag('hnd', X.nd, 52, 'Need = Max − Allocation', 'note');
    ['al', 'mx', 'nd'].forEach(k => s.tag('abc' + k, X[k], 78, l24v(['A', 'B', 'C']), 'plain'));
    for (let i = 0; i < 5; i++) {
      const y = 108 + i * 32;
      s.tag('p' + i, X.p, y, 'P' + i);
      s.tag('al' + i, X.al, y, l24v(L24_ALLOC[i]));
      s.tag('mx' + i, X.mx, y, l24v(L24_MAX[i]));
      s.tag('nd' + i, X.nd, y, l24v(L24_NEED[i]), 'good');
    }
    s.tag('types', 400, 282, 'Total instances: A = 10, B = 5, C = 7', 'plain');
    s.tag('avail', 400, 282, 'Available (free right now) = (3, 3, 2)', 'big');
    s.tag('sum', 400, 320, 'Check: Allocation column sums (7, 2, 5) + Available (3, 3, 2) = (10, 5, 7) ✔ = the totals');
    s.tag('p0n', 400, 356, 'P0: Max (7, 5, 3) − Allocation (0, 1, 0) = Need (7, 4, 3)', 'note');
    s.tag('rule', 400, 356, 'Need = what a process may STILL ask for. The safety check compares Need, never Max.', 'note');
    s.tag('tot', 400, 393, 'Rule: Total = Available + column sum of Allocation', 'good');
  },
  steps: [
    { text: 'Now the real algorithm. It keeps four tables. Here is the classic textbook example: 5 processes, P0 to P4, and 3 resource types, A, B and C, with 10, 5 and 7 instances in total.',
      run(s) { l24Show(s, ['title', 'hp', 'types']); for (let i = 0; i < 5; i++) s.show('p' + i); } },
    { text: '<b>Allocation</b> is what each process holds right now. For example, P0 holds 0 of A, 1 of B, and 0 of C. P2 holds 3 of A and 2 of C.',
      run(s) { l24Show(s, ['hal', 'abcal']); for (let i = 0; i < 5; i++) s.show('al' + i); } },
    { text: '<b>Max</b> is the most each process may ever hold. Every process must declare it in advance. P0 may need up to 7 of A, 5 of B, and 3 of C.',
      run(s) { l24Show(s, ['hmx', 'abcmx']); for (let i = 0; i < 5; i++) s.show('mx' + i); } },
    { text: '<b>Available</b> is what is free right now: 3 of A, 3 of B, and 2 of C.',
      run(s) { s.hide('types'); s.show('avail'); } },
    { text: 'Quick check. Add up each column of Allocation: 7, 2 and 5. Add Available, 3, 3 and 2. You get 10, 5 and 7: exactly the totals. So, total equals Available plus the allocated instances.',
      run(s) { s.show('sum'); s.show('tot'); } },
    { text: 'The fourth table is <b>Need</b>: what each process may still ask for. Need equals Max minus Allocation. For P0: 7, 5, 3 minus 0, 1, 0 gives 7, 4, 3.',
      run(s) { l24Show(s, ['hnd', 'abcnd', 'nd0', 'p0n']); } },
    { text: 'Do the same for every row. P1 needs 1, 2, 2. P2 needs 6, 0, 0. P3 needs 0, 1, 1. And P4 needs 4, 3, 1.',
      run(s) { for (let i = 1; i < 5; i++) s.show('nd' + i); } },
    { text: 'Remember: Need is what a process may <b>still</b> ask for. In the safety check, we always compare <b>Need</b> with what is free, never Max.',
      run(s) { s.hide('p0n'); s.show('rule'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'safety',
  title: 'The safety algorithm, step by step',
  build(s) {
    s.tag('title', 400, 20, 'Safety algorithm: can every process finish in some order?', 'title');
    const X = { p: 50, al: 140, nd: 240, ck: 412, f: 565 };
    s.tag('hp', X.p, 52, 'Process', 'plain');
    s.tag('hal', X.al, 52, 'Allocation', 'plain');
    s.tag('hnd', X.nd, 52, 'Need', 'plain');
    s.tag('hck', X.ck, 52, 'Need ≤ Work ?', 'plain');
    s.tag('hf', X.f, 52, 'Finish', 'plain');
    s.bar('cur', 306, 86, 602, 32, '', '#1e3a8a');
    for (let i = 0; i < 5; i++) {
      const y = 86 + i * 36;
      s.tag('p' + i, X.p, y, 'P' + i);
      s.tag('al' + i, X.al, y, l24v(L24_ALLOC[i]));
      s.tag('nd' + i, X.nd, y, l24v(L24_NEED[i]));
      s.tag('ckn' + i, X.ck, y, '', 'bad');
      s.tag('cky' + i, X.ck, y, '', 'good');
      s.tag('f' + i, X.f, y, 'false', 'plain');
      s.tag('ft' + i, X.f, y, 'true ✔', 'good');
    }
    s.tag('wl', 712, 52, 'Work (free, as we go)', 'plain');
    s.tag('work', 712, 92, '(3, 3, 2)', 'big');
    s.tag('add', 712, 140, '', 'note');
    s.tag('init', 712, 140, 'Work = Available', 'note');
    s.tag('seq', 400, 280, 'Safe sequence: (empty)', 'big');
    s.tag('r1', 400, 322, 'Need ≤ Work → the process can finish → Work = Work + its Allocation', 'plain');
    s.tag('r2', 400, 356, 'Order: P0, P1, P2 … in turn; after the last one, go back to P0', 'plain');
    s.tag('ok', 400, 322, 'Every Finish is true → the state is SAFE', 'good');
    s.tag('chk', 400, 360, 'Check: final Work (10, 5, 7) = the total instances ✔', 'good');
    s.tag('why', 400, 397, 'Why add Allocation? A finished process gives back everything it holds.', 'plain');
  },
  steps: [
    { text: 'The safety algorithm. Start with <b>Work</b> equal to Available, which is 3, 3, 2. Work is our running count of free instances. Mark every process as <b>not finished</b>.',
      run(s) {
        l24Show(s, ['title', 'hp', 'hal', 'hnd', 'hck', 'hf', 'wl', 'work', 'init', 'seq', 'r1', 'r2']);
        for (let i = 0; i < 5; i++) l24Show(s, ['p' + i, 'al' + i, 'nd' + i, 'f' + i]);
      } },
    { text: 'Check P0 first. P0 needs 7, 4, 3, but Work is only 3, 3, 2. Seven is more than three, so P0 cannot finish yet. Skip it.',
      run(s) {
        s.hide('init'); s.at('cur', [306, 86]); s.show('cur');
        s.setText('ckn0', l24t([7, 4, 3]) + ' ≤ ' + l24t([3, 3, 2]) + ' ✖'); s.show('ckn0');
      } },
    { text: 'Next, P1 needs 1, 2, 2. That fits inside 3, 3, 2. So P1 can finish, and it gives back its Allocation, 2, 0, 0. Work becomes <b>5, 3, 2</b>.',
      async run(s, a) {
        s.at('cur', [306, 122]);
        s.setText('cky1', l24t([1, 2, 2]) + ' ≤ ' + l24t([3, 3, 2]) + ' ✔'); s.show('cky1');
        await s.wait(400, a);
        s.hide('f1'); s.show('ft1');
        s.setText('add', '(3, 3, 2) + (2, 0, 0)'); s.show('add');
        s.setText('work', '(5, 3, 2)'); s.setText('seq', 'Safe sequence: P1');
      } },
    { text: 'P2 needs 6 of A, but only 5 are free, so skip it. P3 needs 0, 1, 1, which fits. P3 finishes and gives back 2, 1, 1. Work becomes <b>7, 4, 3</b>.',
      async run(s, a) {
        s.at('cur', [306, 158]);
        s.setText('ckn2', l24t([6, 0, 0]) + ' ≤ ' + l24t([5, 3, 2]) + ' ✖'); s.show('ckn2');
        await s.wait(600, a);
        s.at('cur', [306, 194]);
        s.setText('cky3', l24t([0, 1, 1]) + ' ≤ ' + l24t([5, 3, 2]) + ' ✔'); s.show('cky3');
        s.hide('f3'); s.show('ft3');
        s.setText('add', '(5, 3, 2) + (2, 1, 1)'); s.setText('work', '(7, 4, 3)'); s.setText('seq', 'Safe sequence: P1 → P3');
      } },
    { text: 'P4 needs 4, 3, 1. That fits inside 7, 4, 3. P4 finishes and gives back 0, 0, 2. Work becomes <b>7, 4, 5</b>.',
      run(s) {
        s.at('cur', [306, 230]);
        s.setText('cky4', l24t([4, 3, 1]) + ' ≤ ' + l24t([7, 4, 3]) + ' ✔'); s.show('cky4');
        s.hide('f4'); s.show('ft4');
        s.setText('add', '(7, 4, 3) + (0, 0, 2)'); s.setText('work', '(7, 4, 5)'); s.setText('seq', 'Safe sequence: P1 → P3 → P4');
      } },
    { text: 'We reached the end of the list, so go back to the start. P0 needs 7, 4, 3, and now Work is 7, 4, 5. It fits! P0 finishes and gives back 0, 1, 0. Work becomes <b>7, 5, 5</b>.',
      run(s) {
        s.at('cur', [306, 86]); s.hide('ckn0');
        s.setText('cky0', l24t([7, 4, 3]) + ' ≤ ' + l24t([7, 4, 5]) + ' ✔'); s.show('cky0');
        s.hide('f0'); s.show('ft0');
        s.setText('add', '(7, 4, 5) + (0, 1, 0)'); s.setText('work', '(7, 5, 5)'); s.setText('seq', 'Safe sequence: P1 → P3 → P4 → P0');
      } },
    { text: 'Only P2 is left. It needs 6, 0, 0, and Work is 7, 5, 5. It fits. P2 finishes and gives back 3, 0, 2. Work becomes <b>10, 5, 7</b>.',
      run(s) {
        s.at('cur', [306, 158]); s.hide('ckn2');
        s.setText('cky2', l24t([6, 0, 0]) + ' ≤ ' + l24t([7, 5, 5]) + ' ✔'); s.show('cky2');
        s.hide('f2'); s.show('ft2');
        s.setText('add', '(7, 5, 5) + (3, 0, 2)'); s.setText('work', '(10, 5, 7)'); s.setText('seq', 'Safe sequence: P1 → P3 → P4 → P0 → P2');
      } },
    { text: 'Every process finished, so the state is <b>safe</b>, and P1, P3, P4, P0, P2 is a safe sequence. Quick check: the final Work, 10, 5, 7, equals the total instances. We add Allocation because a finished process gives back everything it holds.',
      run(s) { s.hide('cur'); s.hide('add'); l24Hide(s, ['r1', 'r2']); l24Show(s, ['ok', 'chk', 'why']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'sequences',
  title: 'More than one safe sequence (MCQ trap)',
  build(s) {
    s.tag('title', 400, 20, 'Same table. Is there only ONE safe sequence?', 'title');
    s.tag('need', 400, 54, 'Available (3, 3, 2) · Need: P0 (7,4,3) · P1 (1,2,2) · P2 (6,0,0) · P3 (0,1,1) · P4 (4,3,1)', 'plain');
    s.tag('alloc', 400, 78, 'Allocation: P0 (0,1,0) · P1 (2,0,0) · P2 (3,0,2) · P3 (2,1,1) · P4 (0,0,2)', 'plain');
    const rows = [
      ['P1 → P3 → P4 → P0 → P2', 'Our scan order  ✔', 'good'],
      ['P1 → P3 → P4 → P2 → P0', 'The textbook slide  ✔ (at Work 7, 4, 5 both P0 and P2 fit)', 'good'],
      ['P1 → P3 → P0 → P2 → P4', 'Restart from P0 after every pick  ✔', 'good'],
      ['P3 → P1 → P4 → P2 → P0', 'P3 can go first too  ✔ · 16 safe sequences in total', 'good'],
      ['P1 → P2 → …', 'After P1, Work (5, 3, 2); P2 needs (6, 0, 0)  ✖ not safe', 'bad'],
      ['P4 → …', 'P4 needs (4, 3, 1), Work is (3, 3, 2)  ✖ not safe', 'bad'],
    ];
    rows.forEach(([q, d, c], i) => { const y = 116 + i * 38; s.tag('q' + i, 150, y, q); s.tag('d' + i, 525, y, d, c); });
    s.tag('rule', 400, 358, 'Any valid safe sequence is accepted, unless the question says otherwise', 'big');
    s.tag('mcq', 400, 396, 'MCQ tip: test EACH option with Work. Safe state = at least one safe sequence.', 'note');
  },
  steps: [
    { text: 'Same table as before. Our scan gave P1, P3, P4, P0, P2. Is that the <b>only</b> correct answer?',
      run(s) { l24Show(s, ['title', 'need', 'alloc', 'q0', 'd0']); } },
    { text: 'No. The textbook slide prints P1, P3, P4, then <b>P2, P0</b>. That is also correct. When Work was 7, 4, 5, both P0 and P2 fitted, so either one could go next.',
      run(s) { s.show('q1'); s.show('d1'); } },
    { text: 'Some people restart from P0 after every pick. That gives P1, P3, P0, P2, P4. Also correct.',
      run(s) { s.show('q2'); s.show('d2'); } },
    { text: 'Even P3 can go first, because it needs only 0, 1, 1. Our checker program found <b>16</b> safe sequences for this one table.',
      run(s) { s.show('q3'); s.show('d3'); } },
    { text: 'Now, how do you test an option in a multiple-choice question? Walk through it with Work. Option: P1, then P2. After P1, Work is 5, 3, 2. P2 needs 6 of A, but only 5 are free. So this option is <b>not</b> a safe sequence.',
      run(s) { s.show('q4'); s.show('d4'); } },
    { text: 'Another option starts with P4. P4 needs 4 of A, but only 3 are free at the start. Not safe either.',
      run(s) { s.show('q5'); s.show('d5'); } },
    { text: 'So, unless the question says otherwise, <b>any valid safe sequence is accepted</b>. In a multiple-choice question, test each option with Work. And remember: a state is safe if at least one safe sequence exists.',
      run(s) { s.show('rule'); s.show('mcq'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'request',
  title: 'Resource-request algorithm: P1 asks for (1, 0, 2)',
  build(s) {
    s.tag('title', 400, 20, 'Resource-request algorithm: grant, or make the process wait?', 'title');
    const X = { p: 45, al: 135, nd: 240 };
    s.tag('hp', X.p, 56, 'Process', 'plain');
    s.tag('hal', X.al, 56, 'Allocation', 'plain');
    s.tag('hnd', X.nd, 56, 'Need', 'plain');
    s.bar('cur', 150, 90, 290, 30, '', '#1e3a8a');
    for (let i = 0; i < 5; i++) {
      const y = 90 + i * 34;
      s.tag('p' + i, X.p, y, 'P' + i);
      s.tag('al' + i, X.al, y, l24v(L24_ALLOC[i]));
      s.tag('nd' + i, X.nd, y, l24v(L24_NEED[i]));
    }
    s.tag('avail', 605, 56, 'Available = (3, 3, 2)', 'big');
    // the three generic checks
    s.tag('g1', 605, 104, '1. Request ≤ Need?  No → ERROR (more than its Max)', 'note');
    s.tag('g2', 605, 144, '2. Request ≤ Available?  No → WAIT (not enough free)', 'note');
    s.tag('g3', 605, 184, '3. Pretend to grant, run the safety check', 'note');
    s.tag('g4', 605, 220, 'Safe → GRANT · Unsafe → roll back and WAIT', 'note');
    // request A: P1 (1,0,2)
    s.tag('ra', 605, 104, 'P1 requests (1, 0, 2)', 'title');
    s.tag('a1', 605, 144, '1. (1, 0, 2) ≤ Need (1, 2, 2)  ✔', 'good');
    s.tag('a2', 605, 184, '2. (1, 0, 2) ≤ Available (3, 3, 2)  ✔', 'good');
    s.tag('a3', 605, 222, '3. Pretend: Available − Request = (2, 3, 0)', 'note');
    s.tag('aw1', 400, 284, 'Safety: Work (2, 3, 0) → P1 → (5, 3, 2) → P3 → (7, 4, 3) → P4 → (7, 4, 5)', 'good');
    s.tag('aw2', 400, 318, '→ P0 → (7, 5, 5) → P2 → (10, 5, 7): every process finishes', 'good');
    s.tag('ares', 400, 356, '✔ SAFE → GRANT P1\'s request', 'big');
    // request B: P4 (3,3,0)
    s.tag('rb', 605, 104, 'Next: P4 requests (3, 3, 0)', 'title');
    s.tag('b1', 605, 144, '1. (3, 3, 0) ≤ Need (4, 3, 1)  ✔', 'good');
    s.tag('b2', 605, 184, '2. (3, 3, 0) ≤ Available (2, 3, 0)?  ✖  3 > 2 of A', 'bad');
    s.tag('bres', 400, 284, '✖ P4 must WAIT: not enough A is free right now', 'bad');
    // request C: P0 (0,2,0)
    s.tag('rc', 605, 104, 'Then: P0 requests (0, 2, 0)', 'title');
    s.tag('c1', 605, 144, '1. (0, 2, 0) ≤ Need (7, 4, 3)  ✔', 'good');
    s.tag('c2', 605, 184, '2. (0, 2, 0) ≤ Available (2, 3, 0)  ✔', 'good');
    s.tag('c3', 605, 222, '3. Pretend: Available = (2, 1, 0)', 'note');
    s.tag('cw1', 400, 284, 'Work (2, 1, 0): P0 needs 7 A ✖ · P1 needs 2 B ✖ · P2 needs 6 A ✖', 'bad');
    s.tag('cw2', 400, 318, 'P3 needs 1 C ✖ · P4 needs 4 A ✖ → nobody can finish', 'bad');
    s.tag('cres', 400, 356, '✖ UNSAFE → roll back · P0 must WAIT (even though the resources were free)', 'bad');
    // summary
    s.tag('sum', 400, 284, 'Outcomes: ERROR (more than Need) · WAIT (more than Available)', 'plain');
    s.tag('sum2', 400, 318, 'WAIT (unsafe after pretending, roll back) · GRANT (safe after pretending)', 'plain');
    s.tag('key', 400, 360, 'Avoidance = refuse a dangerous request, even if it is free now', 'big');
  },
  steps: [
    { text: 'When a process asks for resources, the OS runs three checks. One: is the request within the process\'s <b>Need</b>? If not, it is an error. Two: is it within <b>Available</b>? If not, the process waits. Three: <b>pretend</b> to grant it and run the safety check. Safe means grant; unsafe means roll back and wait.',
      run(s) {
        l24Show(s, ['title', 'hp', 'hal', 'hnd', 'avail', 'g1', 'g2', 'g3', 'g4']);
        for (let i = 0; i < 5; i++) l24Show(s, ['p' + i, 'al' + i, 'nd' + i]);
      } },
    { text: 'Example from the textbook: P1 requests 1, 0, 2. Check one: it is within P1\'s Need, 1, 2, 2. Check two: it is within Available, 3, 3, 2. Both pass.',
      run(s) { l24Hide(s, ['g1', 'g2', 'g3', 'g4']); s.at('cur', [150, 124]); l24Show(s, ['cur', 'ra', 'a1', 'a2']); } },
    { text: 'Check three: pretend to grant it. Available becomes 3, 3, 2 minus 1, 0, 2, which is <b>2, 3, 0</b>. P1\'s Allocation becomes 3, 0, 2, and its Need becomes 0, 2, 0.',
      run(s) {
        s.show('a3'); s.setText('avail', 'Available = (2, 3, 0)');
        s.setText('al1', l24v([3, 0, 2])); s.setText('nd1', l24v([0, 2, 0]));
      } },
    { text: 'Now run the safety check on this pretend state. Work starts at 2, 3, 0. P1, P3, P4, P0 and P2 can all finish, in that order. The new state is <b>safe</b>, so the request is <b>granted</b>.',
      run(s) { s.hide('cur'); l24Show(s, ['aw1', 'aw2', 'ares']); } },
    { text: 'Next, in this new state, P4 requests 3, 3, 0. Check one passes: it is within P4\'s Need, 4, 3, 1. But check two fails: it wants 3 of A, and only 2 are free. So P4 must <b>wait</b>.',
      run(s) {
        l24Hide(s, ['ra', 'a1', 'a2', 'a3', 'aw1', 'aw2', 'ares']);
        s.at('cur', [150, 226]); l24Show(s, ['cur', 'rb', 'b1', 'b2', 'bres']);
      } },
    { text: 'Then P0 requests 0, 2, 0. Check one passes, and check two passes too: it wants 2 of B, and 3 are free. Pretend to grant it. Available drops to <b>2, 1, 0</b>.',
      run(s) {
        l24Hide(s, ['rb', 'b1', 'b2', 'bres']);
        s.at('cur', [150, 90]); l24Show(s, ['cur', 'rc', 'c1', 'c2', 'c3']);
        s.setText('avail', 'Available = (2, 1, 0)');
        s.setText('al0', l24v([0, 3, 0])); s.setText('nd0', l24v([7, 2, 3]));
      } },
    { text: 'Run the safety check. With only 2, 1, 0 free, nobody can finish. P0 needs 7 of A. P1 needs 2 of B. P2 needs 6 of A. P3 needs 1 of C. P4 needs 4 of A. The state is <b>unsafe</b>. So the OS rolls back, and P0 must <b>wait</b>, even though the resources were free.',
      run(s) { s.hide('cur'); l24Show(s, ['cw1', 'cw2', 'cres']); } },
    { text: 'So there are four possible outcomes: an error, if the request is more than Need. Wait, if it is more than Available. Wait, if pretending makes the state unsafe. And grant, if the state stays safe. This is what <b>avoidance</b> means.',
      run(s) {
        l24Hide(s, ['rc', 'c1', 'c2', 'c3', 'cw1', 'cw2', 'cres']);
        s.setText('avail', 'Available = (2, 3, 0)'); s.setText('al0', l24v([0, 1, 0])); s.setText('nd0', l24v([7, 4, 3]));
        l24Show(s, ['g1', 'g2', 'g3', 'g4', 'sum', 'sum2', 'key']);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'gate2014',
  title: 'Solved GATE numerical: GATE CSE 2014 (Set 1)',
  build(s) {
    s.tag('title', 400, 20, 'GATE CSE 2014 (Set 1): which request can be permitted?', 'title');
    const X = { p: 45, al: 135, mx: 235, nd: 335 };
    s.tag('hp', X.p, 56, 'Process', 'plain');
    s.tag('hal', X.al, 56, 'Allocation', 'plain');
    s.tag('hmx', X.mx, 56, 'Max', 'plain');
    s.tag('hnd', X.nd, 56, 'Need', 'note');
    s.tag('xyz', 235, 80, 'X Y Z in each column', 'plain');
    const A = [[0, 0, 1], [3, 2, 0], [2, 1, 1]], M = [[8, 4, 3], [6, 2, 0], [3, 3, 3]], N = [[8, 4, 2], [3, 0, 0], [1, 2, 2]];
    for (let i = 0; i < 3; i++) {
      const y = 110 + i * 34;
      s.tag('p' + i, X.p, y, 'P' + i);
      s.tag('al' + i, X.al, y, l24v(A[i]));
      s.tag('mx' + i, X.mx, y, l24v(M[i]));
      s.tag('nd' + i, X.nd, y, l24v(N[i]), 'good');
    }
    s.tag('avail', 195, 228, 'Available = (3, 2, 2)', 'big');
    s.tag('q1', 610, 56, 'REQ1: P0 asks for (0, 0, 2)', 'note');
    s.tag('q2', 610, 90, 'REQ2: P1 asks for (2, 0, 0)', 'note');
    s.tag('r1a', 610, 132, 'REQ1: (0, 0, 2) ≤ Need (8, 4, 2) ✔ and ≤ (3, 2, 2) ✔', 'good');
    s.tag('r1b', 610, 168, 'Pretend: Available = (3, 2, 0)', 'note');
    s.tag('r1c', 400, 284, 'Work (3, 2, 0): P1 needs (3, 0, 0) ✔ → Work (6, 4, 0)', 'good');
    s.tag('r1d', 400, 318, 'P0 needs 8 X, only 6 ✖ · P2 needs 2 Z, only 0 ✖ → UNSAFE', 'bad');
    s.tag('r1e', 400, 354, '✖ REQ1 cannot be permitted', 'bad');
    s.tag('r2a', 610, 132, 'REQ2: (2, 0, 0) ≤ Need (3, 0, 0) ✔ and ≤ (3, 2, 2) ✔', 'good');
    s.tag('r2b', 610, 168, 'Pretend: Available = (1, 2, 2), P1 Need = (1, 0, 0)', 'note');
    s.tag('r2c', 400, 284, 'Work (1, 2, 2): P1 → (6, 4, 2) → P2 → (8, 5, 3) → P0 → (8, 5, 4)', 'good');
    s.tag('r2d', 400, 318, 'Everyone finishes → SAFE → REQ2 can be permitted ✔', 'good');
    s.tag('ans', 400, 360, 'Answer: (B) Only REQ2 can be permitted', 'big');
    s.tag('again', 400, 397, 'The same question appeared again in a 2022 government recruitment exam (NIELIT Scientist B)', 'plain');
  },
  steps: [
    { text: 'A real gate question, from 2014. Three processes, P0, P1 and P2, and three resource types, X, Y and Z. Here are Allocation and Max. Available is 3, 2, 2. There are two separate requests. Request 1: P0 asks for 0, 0, 2. Request 2: P1 asks for 2, 0, 0.',
      run(s) {
        l24Show(s, ['title', 'hp', 'hal', 'hmx', 'xyz', 'avail', 'q1', 'q2']);
        for (let i = 0; i < 3; i++) l24Show(s, ['p' + i, 'al' + i, 'mx' + i]);
      } },
    { text: 'First, Need equals Max minus Allocation. P0 needs 8, 4, 2. P1 needs 3, 0, 0. P2 needs 1, 2, 2.',
      run(s) { s.show('hnd'); for (let i = 0; i < 3; i++) s.show('nd' + i); } },
    { text: 'Request 1. P0 asks for 0, 0, 2. It is within its Need and within Available, so both checks pass. Pretend to grant it: Available becomes <b>3, 2, 0</b>.',
      run(s) { s.show('r1a'); s.show('r1b'); s.setText('avail', 'Available = (3, 2, 0)'); s.setText('al0', l24v([0, 0, 3])); s.setText('nd0', l24v([8, 4, 0])); } },
    { text: 'Safety check. P1 needs 3, 0, 0, which fits, so Work becomes 6, 4, 0. But P0 needs 8 of X, and P2 needs 2 of Z, and no Z is free. Nobody else can finish. Unsafe, so request 1 <b>cannot</b> be permitted.',
      run(s) { l24Show(s, ['r1c', 'r1d', 'r1e']); } },
    { text: 'Request 2. Go back to the original state. P1 asks for 2, 0, 0. It is within its Need, 3, 0, 0, and within Available. Pretend: Available becomes <b>1, 2, 2</b>, and P1 now needs only 1, 0, 0.',
      run(s) {
        l24Hide(s, ['r1a', 'r1b', 'r1c', 'r1d', 'r1e']); s.setText('al0', l24v([0, 0, 1])); s.setText('nd0', l24v([8, 4, 2]));
        s.show('r2a'); s.show('r2b'); s.setText('avail', 'Available = (1, 2, 2)');
        s.setText('al1', l24v([5, 2, 0])); s.setText('nd1', l24v([1, 0, 0]));
      } },
    { text: 'Safety check. P1 fits and gives back 5, 2, 0, so Work is 6, 4, 2. P2 fits, so Work is 8, 5, 3. Then P0 fits. Everyone finishes. Safe, so request 2 <b>can</b> be permitted.',
      run(s) { s.show('r2c'); s.show('r2d'); } },
    { text: 'So the answer is option B: only request 2 can be permitted. The same question was asked again in a 2022 government recruitment exam. Banker\'s questions repeat, so practise this pattern.',
      run(s) { s.show('ans'); s.show('again'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'limits',
  title: 'Limitations, and where it is really used',
  build(s) {
    s.tag('title', 400, 20, 'Great on paper, hard in a real OS', 'title');
    s.tag('l1', 400, 62, '1. Every process must declare its Max in advance (most programs can\'t know it)', 'note');
    s.tag('l2', 400, 100, '2. The number of processes and resources must stay fixed', 'note');
    s.tag('l3', 400, 138, '3. A process must give its resources back in a finite time', 'note');
    s.tag('l4', 400, 176, '4. It runs on every request: about m × n² steps each time', 'note');
    s.tag('real', 400, 218, 'Windows and UNIX mostly ignore deadlocks → Banker\'s is mainly a textbook and exam algorithm', 'bad');
    s.area('one', 205, 290, 360, 80, 'ONE INSTANCE PER RESOURCE TYPE', '');
    s.area('many', 595, 290, 360, 80, 'MANY INSTANCES PER RESOURCE TYPE', '');
    s.tag('oneT', 205, 302, 'Resource Allocation Graph: no cycle → grant', 'good');
    s.tag('manyT', 595, 302, 'Banker\'s algorithm: safe → grant', 'good');
    s.tag('line', 400, 364, 'Banker\'s = deadlock AVOIDANCE, not prevention', 'big');
    s.tag('line2', 400, 400, 'It grants a request only if the system stays in a safe state', 'good');
  },
  steps: [
    { text: 'Banker\'s algorithm is great on paper, but it has limits. First, every process must declare its <b>maximum</b> need in advance. Most real programs cannot know that.',
      run(s) { s.show('title'); s.show('l1'); } },
    { text: 'Second, it assumes the number of processes and resources stays <b>fixed</b>. In a real computer, processes start and stop all the time.',
      run(s) { s.show('l2'); } },
    { text: 'Third, a process must give its resources back in a finite time. Waiting hours for that is not acceptable in a real system.',
      run(s) { s.show('l3'); } },
    { text: 'Fourth, it costs time. The safety check runs on every request, and takes roughly m times n squared steps, where n is the number of processes and m the number of resource types.',
      run(s) { s.show('l4'); } },
    { text: 'So general-purpose systems like Windows and UNIX mostly <b>ignore</b> deadlocks instead. Banker\'s algorithm is mainly a textbook and exam algorithm, and a favourite numerical in gate and placement tests.',
      run(s) { s.show('real'); } },
    { text: 'Which avoidance tool when? If each resource type has only one instance, a resource allocation graph is enough: grant only if no cycle forms. If there are many instances, use the Banker\'s algorithm.',
      run(s) { l24Show(s, ['one', 'many', 'oneT', 'manyT']); } },
    { text: 'Say it like this in an interview: Banker\'s algorithm is a deadlock <b>avoidance</b> algorithm, not prevention. It grants a request only if the system stays in a safe state.',
      run(s) { s.show('line'); s.show('line2'); } },
  ]
},
];
