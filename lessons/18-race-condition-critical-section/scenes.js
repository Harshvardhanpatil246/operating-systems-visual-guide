/* Lesson 18: Race Condition and Critical Section: animated scenes
 * Every final value shown here was checked with a small program that tries every
 * possible order of the load / add / store steps (and by hand):
 *   two count++ from 50            → 51 or 52
 *   count++ and count-- from 5     → 4, 5 or 6
 *   balance 1000, withdraw 300 and withdraw 200 → 500, 700 or 800
 */
const L18_T1 = '#2563eb', L18_T2 = '#7c3aed', L18_CODE = '#334155';

/* show only `ids` out of `group` */
function l18Only(s, group, ids = []) { group.forEach(g => s.hide(g)); [].concat(ids).forEach(i => s.show(i)); }
/* highlight only `ids` out of `group` */
function l18Hl(s, group, ids = []) { group.forEach(g => s.hl(g, false)); [].concat(ids).forEach(i => s.hl(i)); }
function l18On(s, id) { return s.items[id].g.classList.contains('on'); }
/* put a packet at pos: appear there if hidden, else glide there */
function l18Go(s, a, id, pos, ms = 800) {
  if (!l18On(s, id)) { s.at(id, pos); s.show(id); return Promise.resolve(); }
  return s.move(id, [s.p(id), pos], ms, a);
}
/* fly a temporary value packet from one point to another, then hide it */
async function l18Fly(s, a, id, label, from, to, ms = 900) {
  s.setText(id, label); s.at(id, from); s.show(id);
  await s.move(id, [from, to], ms, a);
  s.hide(id);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why-sync',
  title: 'Why synchronization? Shared data + switching at any moment',
  build(s) {
    s.tag('title', 400, 22, 'Why do we need synchronization?', 'title');
    s.area('mem', 400, 100, 300, 84, 'SHARED DATA (one copy in memory)', '');
    s.tag('memv', 400, 114, 'count = 50', 'big');
    s.node('t1', 150, 250, '🧵', 'Thread 1');
    s.node('t2', 650, 250, '🧵', 'Thread 2');
    s.link('l1', [200, 228], [262, 142]);
    s.link('l2', [600, 228], [538, 142]);
    s.tag('f1', 400, 205, 'Threads of one process share memory (Lesson 10)', 'note');
    s.tag('f2', 400, 245, 'Processes can share a memory region too (Lesson 12)', 'note');
    s.tag('f3', 400, 285, '⏱ A switch can happen between ANY two instructions', 'note');
    s.tag('f4', 400, 345, 'On a multicore CPU, both threads can run at the SAME instant (Lesson 10)', 'note');
    s.tag('rw', 400, 345, 'Both only READ → safe.  At least one WRITES → danger!', 'bad');
    s.tag('res', 400, 392, 'Synchronization = controlling who uses shared data, and when', 'big');
  },
  steps: [
    { text: 'All threads of a process <b>share</b> the same global variables and heap. You saw this in Lesson 10. Here, Thread 1 and Thread 2 can both read and change one shared variable, count.',
      run(s) { ['title', 'mem', 'memv', 't1', 't2', 'l1', 'l2', 'f1'].forEach(n => s.show(n)); } },
    { text: 'Processes can share data too. In Lesson 12, two processes attached to one <b>shared memory</b> region, and we said they must synchronize. Today we see why.',
      run(s) { s.show('f2'); } },
    { text: 'The OS can stop a running thread at <b>any moment</b>. A timer interrupt fires, the OS saves the thread\'s registers and runs another thread. This context switch can happen <b>between any two instructions</b>, even in the middle of a calculation.',
      run(s) { s.show('f3'); s.hl('t1'); } },
    { text: 'And on a multicore CPU, two threads can run at the <b>exact same instant</b>, on different cores. So two threads can both be in the middle of changing the same variable.',
      run(s) { s.hl('t1', false); s.hl('t2', false); s.hide('rw'); s.show('f4'); s.hl('t1'); s.hl('t2'); } },
    { text: 'If both threads only <b>read</b> the data, nothing gets spoiled. The danger starts when at least one of them <b>writes</b>, that is, changes the data.',
      run(s) { s.hl('t1', false); s.hl('t2', false); s.hide('f4'); s.show('rw'); } },
    { text: 'So we need rules. <b>Synchronization</b> means controlling which thread uses the shared data, and when, so they do not spoil each other\'s work. This is Module 4.',
      run(s) { s.show('res'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'count-race',
  title: 'The classic race: two threads run count++ and one update is lost',
  build(s) {
    s.tag('title', 400, 22, 'Two threads each run count++ once. Start: count = 50', 'title');
    s.area('mem', 400, 82, 240, 74, 'SHARED MEMORY', '');
    s.tag('memv', 400, 96, 'count = 50', 'big');
    [['1', 165], ['2', 635]].forEach(([n, x]) => {
      s.area('t' + n, x, 262, 270, 200, 'THREAD ' + n, '');
      s.tag('r' + n, x, 210, 'register: –');
      s.bar('a' + n, x, 252, 240, 30, '1. LOAD count → register', L18_CODE);
      s.bar('b' + n, x, 292, 240, 30, '2. ADD 1 to register', L18_CODE);
      s.bar('c' + n, x, 332, 240, 30, '3. STORE register → count', L18_CODE);
    });
    s.packet('pv', '50', '#fbbf24');
    s.tag('sw', 400, 250, '⏱ Timer interrupt', 'note');
    s.tag('sw2', 400, 284, 'context switch', 'plain');
    s.tag('swb', 400, 250, '⏱ Switch back', 'note');
    s.tag('ok', 400, 232, 'Correct: 52', 'good');
    s.tag('got', 400, 272, 'Got: 51', 'bad');
    const N = [
      ['n1', 'count++ looks like one step, but the CPU does it in THREE steps', 'note'],
      ['n2', 'Thread 1 copies count (50) into its own register', 'note'],
      ['n3', 'Memory still says 50! The new value 51 is only inside the register', 'note'],
      ['n4', 'OS saves Thread 1 (its register holds 51) and runs Thread 2', 'note'],
      ['n5', 'Thread 2 reads count: still 50, the OLD value', 'bad'],
      ['n6', 'Thread 2 adds 1 and stores: count = 51', 'note'],
      ['n7', 'Thread 1 stores its old 51. count = 51, but it should be 52!', 'bad'],
      ['n8', 'Ran twice, went up once: a LOST UPDATE. This is a race condition', 'big'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 393, t, c));
    this.notes = N.map(n => n[0]);
  },
  steps: [
    { text: 'Two threads share a variable, count, which starts at 50. Each thread runs count plus plus once, so the correct answer is 52. But the CPU does count plus plus in <b>three machine steps</b>: <b>load</b> count into a register, <b>add</b> one, and <b>store</b> the register back to memory.',
      run(s) {
        ['title', 'mem', 'memv', 't1', 't2', 'r1', 'r2', 'a1', 'b1', 'c1', 'a2', 'b2', 'c2'].forEach(n => s.show(n));
        s.setText('memv', 'count = 50'); s.setText('r1', 'register: –'); s.setText('r2', 'register: –');
        l18Only(s, SCENES[1].notes, 'n1');
      } },
    { text: 'Thread 1 starts. Step 1: it <b>loads</b> count, which is 50, into its own CPU register.',
      async run(s, a) {
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], 'a1');
        l18Only(s, SCENES[1].notes, 'n2');
        await l18Fly(s, a, 'pv', '50', [400, 96], [165, 210]);
        s.setText('r1', 'register: 50');
      } },
    { text: 'Step 2: it <b>adds one</b> inside the register. The register now holds 51. But memory still says 50, because nothing has been stored yet.',
      run(s) {
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], 'b1');
        s.setText('r1', 'register: 51');
        l18Only(s, SCENES[1].notes, 'n3');
      } },
    { text: 'Now a <b>timer interrupt</b> fires, before Thread 1 can store. The OS saves Thread 1\'s registers, including the 51, and switches to Thread 2. This is a normal context switch, from Lesson 9.',
      run(s) {
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']);
        s.setText('r1', 'register: 51 (saved)');
        s.show('sw'); s.show('sw2');
        l18Only(s, SCENES[1].notes, 'n4');
      } },
    { text: 'Thread 2 loads count. Memory still says <b>50</b>, the old value. So Thread 2\'s register also gets 50.',
      async run(s, a) {
        s.hide('sw'); s.hide('sw2');
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], 'a2');
        l18Only(s, SCENES[1].notes, 'n5');
        await l18Fly(s, a, 'pv', '50', [400, 96], [635, 210]);
        s.setText('r2', 'register: 50');
      } },
    { text: 'Thread 2 adds one, making 51, and stores it. Now count in memory is 51. So far, so good.',
      async run(s, a) {
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], ['b2', 'c2']);
        s.setText('r2', 'register: 51');
        l18Only(s, SCENES[1].notes, 'n6');
        await l18Fly(s, a, 'pv', '51', [635, 210], [400, 96]);
        s.setText('memv', 'count = 51');
      } },
    { text: 'The OS switches back to Thread 1. Thread 1 does not know anything changed. It does its step 3 and <b>stores its old 51</b>. Count is 51 again. It should have been 52!',
      async run(s, a) {
        s.show('swb');
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'], 'c1');
        s.setText('r1', 'register: 51');
        l18Only(s, SCENES[1].notes, 'n7');
        await l18Fly(s, a, 'pv', '51', [165, 210], [400, 96]);
        s.setText('memv', 'count = 51');
      } },
    { text: 'Count plus plus ran twice, but count went up only once. One update was <b>lost</b>. If one thread had finished all three steps before the other started, we would get 52. The result depends on timing. That is a <b>race condition</b>.',
      run(s) {
        s.hide('swb');
        l18Hl(s, ['a1', 'b1', 'c1', 'a2', 'b2', 'c2']);
        s.show('ok'); s.show('got');
        l18Only(s, SCENES[1].notes, 'n8');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'final-values',
  title: 'Finding all possible final values: count++ and count-- together',
  build(s) {
    s.tag('title', 400, 22, 'All possible final values: count++ and count-- together', 'title');
    s.tag('setup', 400, 55, 'count = 5  ·  Thread 1: count + 1  ·  Thread 2: count − 1  ·  correct answer = 5');
    const rows = [
      ['A', 120, 'One after the other (no overlap)', ['T1 load 5', 'T1 +1 → 6', 'T1 store 6', 'T2 load 6', 'T2 −1 → 5', 'T2 store 5'], '= 5 ✔', 'good'],
      ['B', 200, 'Overlap: Thread 2 stores LAST', ['T1 load 5', 'T1 +1 → 6', 'T2 load 5', 'T2 −1 → 4', 'T1 store 6', 'T2 store 4'], '= 4 ✘', 'bad'],
      ['C', 280, 'Overlap: Thread 1 stores LAST', ['T1 load 5', 'T1 +1 → 6', 'T2 load 5', 'T2 −1 → 4', 'T2 store 4', 'T1 store 6'], '= 6 ✘', 'bad'],
    ];
    rows.forEach(([r, y, label, cells, res, cls]) => {
      s.tag('lab' + r, 335, y - 28, label, 'plain');
      cells.forEach((c, i) => s.bar(r + i, 85 + i * 100, y, 92, 30, c, c.startsWith('T1') ? L18_T1 : L18_T2));
      s.tag('res' + r, 705, y, res, cls);
    });
    s.tag('tip', 400, 337, 'Final value = what the LAST store writes. Ask: what did each thread read?', 'note');
    s.tag('ans', 400, 386, 'Possible final values: 4, 5, 6  (3 distinct values)', 'big');
  },
  steps: [
    { text: 'Exams love this question: "list all possible final values". Count starts at 5. Thread 1 adds one, and Thread 2 subtracts one, at the same time. The correct answer is 5. Remember, each one is load, change, store.',
      run(s) { s.show('title'); s.show('setup'); } },
    { text: 'Case 1: no overlap. Thread 1 does all three steps, then Thread 2 does all three. 5 becomes 6, then 5 again. Final value <b>5</b>, correct. The other order, Thread 2 first, also gives 5.',
      async run(s, a) {
        s.show('labA');
        for (let i = 0; i < 6; i++) { s.show('A' + i); await s.wait(220, a); }
        s.show('resA');
      } },
    { text: 'Case 2: both threads load 5 before either stores. Thread 1 stores 6, then Thread 2 stores 4 <b>last</b>. Final value <b>4</b>. Thread 1\'s plus one is lost.',
      async run(s, a) {
        s.hl('C5', false); s.show('labB');
        for (let i = 0; i < 6; i++) { s.show('B' + i); await s.wait(220, a); }
        s.hl('B5'); s.show('resB');
      } },
    { text: 'Case 3: same start, but now Thread 1 stores <b>last</b>. Thread 2 stores 4, then Thread 1 overwrites it with 6. Final value <b>6</b>. Thread 2\'s minus one is lost.',
      async run(s, a) {
        s.hl('B5', false); s.show('labC');
        for (let i = 0; i < 6; i++) { s.show('C' + i); await s.wait(220, a); }
        s.hl('C5'); s.show('resC');
      } },
    { text: 'The trick: the final value is whatever the <b>last store</b> writes. So for each thread, ask what value it could have read before it stored. That gives every possible answer.',
      run(s) { s.hl('B5'); s.hl('C5'); s.show('tip'); } },
    { text: 'So the possible final values are <b>4, 5 and 6</b>, three distinct values. GATE asks this pattern often, for example GATE 2015 and GATE 2019.',
      run(s) { s.hl('B5', false); s.hl('C5', false); s.show('ans'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'bank-race',
  title: 'Real world: a joint bank account and the last train seat',
  build(s) {
    s.tag('title', 400, 22, 'Real world: two requests at the same moment', 'title');
    s.node('db', 400, 105, '🏦', 'Bank database', { w: 110, h: 70 });
    s.tag('bal', 400, 200, 'Balance: ₹1000', 'big');
    s.node('pa', 130, 250, '🏧', 'Person A (ATM)\nwithdraws ₹300');
    s.node('pb', 670, 250, '📱', 'Person B (app)\nwithdraws ₹200');
    s.link('la', [178, 226], [345, 125]);
    s.link('lb', [622, 226], [455, 125]);
    s.tag('ar', 270, 255, 'A reads 1000', 'note');
    s.tag('br', 530, 255, 'B reads 1000', 'note');
    s.tag('aw', 270, 295, 'A writes 700');
    s.tag('bw', 530, 295, 'B writes 800', 'bad');
    s.node('train', 400, 105, '🚆', 'Train: one seat left', { w: 110, h: 70 });
    s.tag('seat', 400, 200, 'Seats left: 1', 'big');
    s.node('ra', 130, 250, '🧑', 'Booking\nrequest 1');
    s.node('rb', 670, 250, '🧑', 'Booking\nrequest 2');
    s.tag('ca', 270, 255, 'sees 1 left → OK', 'note');
    s.tag('cb', 530, 255, 'sees 1 left → OK', 'note');
    s.tag('ka', 270, 295, 'books seat ✔');
    s.tag('kb', 530, 295, 'books seat ✔');
    const N = [
      ['n1', 'Correct final balance: 1000 − 300 − 200 = ₹500', 'good'],
      ['n2', 'Each request: read balance → subtract → write balance', 'note'],
      ['n3', 'B overwrote A! Balance ₹800, but ₹500 was paid out: ₹300 lost', 'bad'],
      ['n4', 'Two tickets sold for ONE seat!', 'bad'],
      ['n5', '✔ Fix: make read → check → write ONE critical section. The 2nd request waits.', 'good'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 390, t, c));
    this.notes = N.map(n => n[0]);
    this.bank = ['db', 'bal', 'pa', 'pb', 'la', 'lb', 'ar', 'br', 'aw', 'bw'];
  },
  steps: [
    { text: 'A joint bank account has 1000 rupees. At the same moment, Person A withdraws 300 rupees at an ATM, and Person B withdraws 200 rupees on the bank app. The correct final balance is 500 rupees.',
      run(s) {
        ['title', 'db', 'bal', 'pa', 'pb', 'la', 'lb'].forEach(n => s.show(n));
        s.setText('bal', 'Balance: ₹1000');
        l18Only(s, SCENES[3].notes, 'n1');
      } },
    { text: 'Each request does three steps: read the balance, subtract, and write the new balance. Both requests <b>read</b> the balance first. Both see 1000.',
      run(s) { s.show('ar'); s.show('br'); l18Only(s, SCENES[3].notes, 'n2'); } },
    { text: 'A\'s request writes 1000 minus 300, which is 700.',
      run(s) { s.show('aw'); s.setText('bal', 'Balance: ₹700'); } },
    { text: 'Then B\'s request writes 1000 minus 200, which is 800. It <b>overwrites</b> A\'s update. The bank paid out 500 rupees, but the balance went down by only 200. The bank lost 300 rupees. This is the same lost update as count plus plus.',
      run(s) { s.show('bw'); s.setText('bal', 'Balance: ₹800'); l18Only(s, SCENES[3].notes, 'n3'); } },
    { text: 'Second example: train booking. Only one seat is left. Two booking requests arrive together. Both <b>check</b> the seat count, and both see "1 seat left, OK".',
      run(s) {
        SCENES[3].bank.forEach(n => s.hide(n));
        ['train', 'seat', 'ra', 'rb', 'ca', 'cb'].forEach(n => s.show(n));
        s.setText('seat', 'Seats left: 1');
        l18Only(s, SCENES[3].notes);
      } },
    { text: 'Then both <b>book</b>. Two tickets are sold for one seat. The check and the booking were not done as one unit.',
      run(s) { s.show('ka'); s.show('kb'); s.setText('seat', 'Seats left: 0 · tickets sold: 2'); l18Only(s, SCENES[3].notes, 'n4'); } },
    { text: 'The fix in both cases: treat "read, check, and write" as one <b>critical section</b>. While one request is inside, the other must wait. Then the second request sees the updated value.',
      run(s) { l18Only(s, SCENES[3].notes, 'n5'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cs-structure',
  title: 'Critical section and its structure: entry, critical, exit, remainder',
  build(s) {
    s.tag('title', 400, 22, 'Every thread that uses shared data runs this loop', 'title');
    s.tag('loop', 230, 64, 'repeat forever:', 'plain');
    const B = [
      ['entry', 110, 'ENTRY SECTION', '#b45309', '"May I go in?" Wait if someone is inside'],
      ['cs', 170, 'CRITICAL SECTION (CS)', '#b91c1c', 'Reads or writes the shared data'],
      ['exit', 230, 'EXIT SECTION', '#15803d', '"I am out": let a waiting thread in'],
      ['rem', 290, 'REMAINDER SECTION', '#475569', 'Other work, no shared data: runs freely'],
    ];
    B.forEach(([id, y, label, col, ex]) => { s.bar(id, 230, y, 260, 46, label, col); s.tag('e' + id, 585, y, ex); });
    s.tag('rep', 230, 336, '↻ then back to the entry section', 'plain');
    s.packet('T1', 'T1', '#38bdf8');
    s.packet('T2', 'T2', '#c4b5fd');
    const N = [
      ['n1', 'Critical section (CS) = the part of the code that touches shared data', 'note'],
      ['n2', 'Rule: only ONE thread at a time inside its critical section', 'big'],
      ['n3', 'T1 is inside its CS. T2 must wait in its entry section', 'note'],
      ['n4', 'T1 runs its exit section, so T2 may now enter', 'good'],
      ['n5', 'Critical section problem: design entry and exit sections that work', 'big'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 390, t, c));
    this.notes = N.map(n => n[0]);
  },
  steps: [
    { text: 'The part of a program that reads or writes <b>shared data</b> is called the <b>critical section</b>. For example, the count plus plus line, or the code that reads and updates the bank balance.',
      run(s) {
        ['title', 'loop', 'cs', 'ecs'].forEach(n => s.show(n)); s.hl('cs');
        l18Only(s, SCENES[4].notes, 'n1');
      } },
    { text: 'The golden rule: <b>only one thread at a time</b> may be inside its critical section. Then load, add and store of one thread can never mix with another thread\'s, and the race disappears.',
      run(s) { l18Only(s, SCENES[4].notes, 'n2'); } },
    { text: 'Before the critical section comes the <b>entry section</b>. Here the thread asks permission: may I go in? If another thread is inside, it waits here.',
      run(s) { s.hl('cs', false); s.show('entry'); s.show('eentry'); s.hl('entry'); } },
    { text: 'After the critical section comes the <b>exit section</b>. Here the thread announces, I am out, so that a waiting thread can enter.',
      run(s) { s.hl('entry', false); s.show('exit'); s.show('eexit'); s.hl('exit'); } },
    { text: 'Everything else is the <b>remainder section</b>. It does not touch shared data, so it can run at the same time as other threads. Then the loop repeats.',
      run(s) { s.hl('exit', false); s.show('rem'); s.show('erem'); s.show('rep'); s.hl('rem'); } },
    { text: 'Let\'s watch it work. Thread 1 is inside its critical section. Thread 2 also wants the shared data, so it <b>waits</b> in its entry section.',
      async run(s, a) {
        s.hl('rem', false);
        l18Only(s, SCENES[4].notes, 'n3');
        await Promise.all([l18Go(s, a, 'T1', [70, 170]), l18Go(s, a, 'T2', [70, 110])]);
        s.hl('cs');
      } },
    { text: 'Thread 1 finishes, runs its exit section, and moves on to its remainder section. Now Thread 2 is allowed into the critical section.',
      async run(s, a) {
        l18Only(s, SCENES[4].notes, 'n4');
        await l18Go(s, a, 'T1', [70, 230], 600);
        await Promise.all([l18Go(s, a, 'T1', [70, 290], 600), l18Go(s, a, 'T2', [70, 170], 600)]);
      } },
    { text: 'The <b>critical section problem</b> is: how do we write the entry and exit sections so this always works? Locks, semaphores and the other solutions in Lessons 19 to 21 are different ways to write them.',
      run(s) { s.hl('cs', false); l18Only(s, SCENES[4].notes, 'n5'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'three-rules',
  title: 'The 3 requirements: mutual exclusion, progress, bounded waiting (and how each breaks)',
  build(s) {
    s.tag('title', 400, 22, 'The 3 requirements of a correct solution', 'title');
    s.bar('r1', 150, 62, 210, 34, '1. Mutual exclusion', '#1d4ed8');
    s.bar('r2', 400, 62, 210, 34, '2. Progress', '#1d4ed8');
    s.bar('r3', 650, 62, 210, 34, '3. Bounded waiting', '#1d4ed8');
    s.area('room', 430, 190, 200, 130, 'CRITICAL SECTION', '');
    s.area('remA', 110, 190, 150, 130, 'REMAINDER', '');
    s.tag('wl', 257, 226, 'waiting', 'plain');
    s.packet('P1', 'P1', '#38bdf8');
    s.packet('P2', 'P2', '#c4b5fd');
    s.packet('P3', 'P3', '#fbbf24');
    s.tag('turn', 665, 190, 'turn = P1', 'note');
    s.tag('cnt', 665, 190, 'others entered: 1', 'note');
    const D = [
      ['d1', 'Mutual exclusion: if one process is in its CS, no other can be in its CS'],
      ['d2', 'Progress: CS free + someone wants in → the choice cannot be postponed forever'],
      ['d3', 'Bounded waiting: after a process asks, a LIMIT on how many others go first'],
    ];
    D.forEach(([id, t]) => s.tag(id, 400, 300, t));
    const K = [
      ['k1', 'Broken: both inside, both do count++ → lost update (race condition)'],
      ['k2', 'Broken: turn = P1, but P1 does not want to enter. CS is empty, P2 still waits'],
      ['k3', 'Broken: P1 and P2 keep winning. P3 waits forever = starvation'],
    ];
    K.forEach(([id, t]) => s.tag(id, 400, 345, t, 'bad'));
    s.tag('s1', 400, 300, 'Mutual exclusion → never two inside', 'good');
    s.tag('s2', 400, 340, 'Progress → no useless waiting when the CS is free', 'good');
    s.tag('s3', 400, 380, 'Bounded waiting → nobody waits forever (no starvation)', 'good');
    this.txt = ['d1', 'd2', 'd3', 'k1', 'k2', 'k3', 's1', 's2', 's3', 'turn', 'cnt'];
  },
  steps: [
    { text: 'Any correct solution to the critical section problem must satisfy <b>three requirements</b>: mutual exclusion, progress, and bounded waiting. Here, the box is the critical section, and P1, P2 and P3 are processes.',
      async run(s, a) {
        ['title', 'r1', 'r2', 'r3', 'room', 'remA', 'wl'].forEach(n => s.show(n));
        l18Hl(s, ['r1', 'r2', 'r3']); l18Only(s, SCENES[5].txt);
        await Promise.all([l18Go(s, a, 'P1', [75, 180]), l18Go(s, a, 'P2', [145, 180]), l18Go(s, a, 'P3', [110, 225])]);
      } },
    { text: '<b>Mutual exclusion</b>: if one process is executing in its critical section, no other process can be executing in its critical section. P1 is inside, so P2 must wait.',
      async run(s, a) {
        l18Hl(s, ['r1', 'r2', 'r3'], 'r1'); l18Only(s, SCENES[5].txt, 'd1');
        await Promise.all([l18Go(s, a, 'P1', [430, 200]), l18Go(s, a, 'P2', [257, 192])]);
      } },
    { text: 'How it breaks: if P2 also gets in while P1 is inside, both run count plus plus together, and we get the lost update. Without mutual exclusion, the solution is simply wrong.',
      async run(s, a) {
        l18Only(s, SCENES[5].txt, ['d1', 'k1']);
        await Promise.all([l18Go(s, a, 'P1', [395, 200]), l18Go(s, a, 'P2', [465, 200])]);
      } },
    { text: '<b>Progress</b>: if the critical section is free and some processes want to enter, the choice of who enters next cannot be postponed forever. And only processes that want to enter take part in that choice. A process busy in its remainder section must not block the others.',
      async run(s, a) {
        l18Hl(s, ['r1', 'r2', 'r3'], 'r2'); l18Only(s, SCENES[5].txt, 'd2');
        await Promise.all([l18Go(s, a, 'P1', [75, 180]), l18Go(s, a, 'P2', [257, 192])]);
      } },
    { text: 'How it breaks: strict alternation. A shared variable called turn says it is P1\'s turn. But P1 is in its remainder section and does not want to enter. The critical section is empty, yet P2 must wait. GATE 2016 asked exactly this: it violates progress.',
      run(s) { l18Only(s, SCENES[5].txt, ['d2', 'k2', 'turn']); s.hl('P1'); } },
    { text: '<b>Bounded waiting</b>: after a process asks to enter, there must be a limit on how many times other processes can enter before it. Here P3 has asked and is waiting.',
      async run(s, a) {
        l18Hl(s, ['r1', 'r2', 'r3'], 'r3'); l18Only(s, SCENES[5].txt, ['d3', 'cnt']);
        s.setText('cnt', 'others entered: 1');
        await Promise.all([l18Go(s, a, 'P2', [145, 180]), l18Go(s, a, 'P3', [257, 192]), l18Go(s, a, 'P1', [430, 200])]);
      } },
    { text: 'How it breaks: P1 and P2 keep going in again and again, and P3 is never chosen. P3 waits forever. That is <b>starvation</b>, which you met in Lesson 15. Bounded waiting forbids it.',
      async run(s, a) {
        l18Only(s, SCENES[5].txt, ['d3', 'k3', 'cnt']);
        const seq = [['P1', [75, 180], 'P2', [430, 200], 'others entered: 2'], ['P2', [145, 180], 'P1', [430, 200], 'others entered: 3'], ['P1', [75, 180], 'P2', [430, 200], 'others entered: 4 … ∞']];
        for (const [o, op, i, ip, c] of seq) {
          await Promise.all([l18Go(s, a, o, op, 500), l18Go(s, a, i, ip, 500)]);
          s.setText('cnt', c);
        }
      } },
    { text: 'Summary. Mutual exclusion: never two inside. Progress: no useless waiting when the critical section is free. Bounded waiting: nobody waits forever.',
      run(s) { l18Hl(s, ['r1', 'r2', 'r3']); l18Only(s, SCENES[5].txt, ['s1', 's2', 's3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'interrupts',
  title: 'Why not just disable interrupts? And what comes next',
  build(s) {
    s.tag('title', 400, 22, 'Idea: turn off interrupts during the critical section?', 'title');
    s.node('cpu1', 200, 110, '🖥️', 'CPU 1', { w: 110, h: 66 });
    s.node('cpu2', 600, 110, '🖥️', 'CPU 2', { w: 110, h: 66 });
    s.tag('off', 200, 200, 'interrupts OFF', 'note');
    s.area('room', 400, 300, 220, 80, 'CRITICAL SECTION', '');
    s.packet('T1', 'T1', '#38bdf8');
    s.packet('T2', 'T2', '#c4b5fd');
    s.tag('pt', 400, 62, 'The real solutions come next', 'title');
    s.tag('p1', 400, 110, 'Lesson 19: Mutex and Semaphore', 'good');
    s.tag('p2', 400, 155, 'Lesson 20: Classic problems (producer–consumer, readers–writers, dining philosophers)', 'good');
    s.tag('p3', 400, 200, 'Lesson 21: Peterson\'s solution, test-and-set, monitors', 'good');
    s.tag('g1', 400, 260, 'OSTEP test: 2 threads each add 1 to a counter 10 million times. Expected 20,000,000');
    s.tag('g2', 400, 300, 'Run 1 printed 19,345,221 · Run 2 printed 19,221,041', 'bad');
    s.tag('g3', 400, 340, 'Race conditions depend on timing → hard to reproduce and debug', 'note');
    const N = [
      ['n1', 'One CPU: no timer interrupt → no switch → nobody else runs', 'good'],
      ['n2', 'Risky: a buggy program could keep the CPU forever. Only the kernel may do it', 'note'],
      ['n3', 'Interrupts are off only on CPU 1. CPU 2 runs T2 → both inside!', 'bad'],
    ];
    N.forEach(([id, t, c]) => s.tag(id, 400, 392, t, c));
    this.notes = N.map(n => n[0]);
    this.parts = ['title', 'cpu1', 'cpu2', 'off', 'room', 'T1', 'T2'];
  },
  steps: [
    { text: 'A simple idea: on a computer with one CPU, a thread could <b>turn off interrupts</b> before its critical section. No timer interrupt means no context switch, so no other thread can run until it turns them back on.',
      async run(s, a) {
        ['title', 'cpu1', 'off', 'room'].forEach(n => s.show(n));
        l18Only(s, SCENES[6].notes, 'n1');
        s.at('T1', [200, 160]); s.show('T1');
        await l18Go(s, a, 'T1', [370, 310]);
      } },
    { text: 'This idea was invented for single-processor systems. But it is risky to let a normal program do it. A buggy or greedy program could turn interrupts off and keep the CPU forever. Turning interrupts off is a privileged, kernel-mode instruction, from Lesson 3.',
      run(s) { l18Only(s, SCENES[6].notes, 'n2'); } },
    { text: 'The big problem: <b>multiprocessors</b>. Turning off interrupts on CPU 1 does nothing to CPU 2. A thread on CPU 2 can walk into the same critical section at the same time. So disabling interrupts does <b>not</b> work on multiprocessors.',
      async run(s, a) {
        s.show('cpu2');
        l18Only(s, SCENES[6].notes, 'n3');
        if (!l18On(s, 'T2')) { s.at('T2', [600, 160]); s.show('T2'); }
        await l18Go(s, a, 'T2', [430, 310]);
      } },
    { text: 'So we need better tools. Lesson 19: mutex and semaphore. Lesson 20: the classic synchronization problems. Lesson 21: Peterson\'s solution, hardware instructions like test and set, and monitors.',
      run(s) {
        SCENES[6].parts.forEach(n => s.hide(n)); l18Only(s, SCENES[6].notes);
        ['pt', 'p1', 'p2', 'p3'].forEach(n => s.show(n));
      } },
    { text: 'One last warning. Race conditions depend on timing, so they are <b>hard to reproduce</b>. The OSTEP textbook ran a two-thread counter program that should print 20 million. It printed a different wrong number on each run.',
      run(s) { ['g1', 'g2', 'g3'].forEach(n => s.show(n)); } },
  ]
},

];
