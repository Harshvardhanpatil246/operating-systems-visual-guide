/* Lesson 20: Classic Synchronization Problems: animated scenes
 * Every semaphore value shown here was checked with a small simulation
 * (step traces + an exhaustive search over all interleavings):
 *  - bounded buffer, correct order: no deadlock; waits swapped: deadlock; signals swapped: no deadlock
 *  - readers-writers (first solution): a writer is always alone; two readers can read together
 *  - dining philosophers: naive (all left first) deadlocks; room = 4, both-or-none and odd/even order do not
 * Semaphore rule used in captions: wait(S) blocks when S is 0; signal(S) adds 1 and wakes a waiter.
 */

/* ---------- shared helpers ---------- */
const SLOT_X = [330, 400, 470];
function pcStage(s, y) {
  s.node('prod', 110, y, '🏭', 'Producer', { w: 92, h: 66 });
  s.node('cons', 690, y, '🛒', 'Consumer', { w: 92, h: 66 });
  s.area('buf', 400, y, 250, 96, 'BUFFER (3 slots)', '');
  SLOT_X.forEach((x, i) => s.bar('slot' + i, x, y + 10, 58, 40, '', '#1e293b'));
  ['A', 'B', 'C', 'D'].forEach(k => s.packet('i' + k, k, '#38bdf8'));
}
/* counters: values {e, f, m} → tags vE, vF, vM */
function pcCounters(s, y) {
  s.tag('vE', 220, y, 'empty = 3');
  s.tag('vF', 400, y, 'full = 0');
  s.tag('vM', 580, y, 'mutex = 1');
}
function setC(s, e, f, m) {
  s.setText('vE', 'empty = ' + e); s.setText('vF', 'full = ' + f); s.setText('vM', 'mutex = ' + m + (m === 0 ? ' 🔒' : ''));
}
function only(s, ids, on) { ids.forEach(i => s.hide(i)); if (on) [].concat(on).forEach(i => s.show(i)); }

/* dining-philosophers geometry */
const DPC = [300, 212];
const PA = i => -90 + 72 * i;                      // angle of philosopher i (clockwise on screen)
const pol = (r, deg) => [DPC[0] + r * Math.cos(deg * Math.PI / 180), DPC[1] + r * Math.sin(deg * Math.PI / 180)];
const CREST = i => pol(80, -90 + 72 * i - 36);      // chopstick i lies between P(i-1) and Pi
/* Pi's "left" = chopstick i, "right" = chopstick (i+1) % 5 */
const HELD = (p, c) => pol(110, PA(p) + (c === p ? -19 : 19));
function dpStage(s) {
  s.ring('table', DPC[0], DPC[1], 104, '', '#a78bfa');
  for (let i = 0; i < 5; i++) {
    const [x, y] = pol(152, PA(i));
    s.bar('p' + i, x, y, 56, 34, 'P' + i, '#475569');
    s.bar('pe' + i, x, y, 64, 34, 'P' + i + ' 🍜', '#16a34a');
    s.bar('pw' + i, x, y, 64, 34, 'P' + i + ' ⏳', '#b91c1c');
    s.packet('c' + i, 'c' + i, '#fbbf24');
  }
}
function dpShowAll(s) {
  s.show('table');
  for (let i = 0; i < 5; i++) { s.show('p' + i); s.at('c' + i, CREST(i)); s.show('c' + i); }
}
/* state: holder[c] = philosopher index or -1; mood[p] = 'eat' | 'wait' | '' */
async function dpSet(s, a, holder, mood, ms = 800) {
  const mv = [];
  for (let c = 0; c < 5; c++) {
    const target = holder[c] >= 0 ? HELD(holder[c], c) : CREST(c);
    mv.push(s.move('c' + c, [s.p('c' + c), target], ms, a));
  }
  await Promise.all(mv);
  for (let p = 0; p < 5; p++) {
    s.show('pe' + p, mood[p] === 'eat');
    s.show('pw' + p, mood[p] === 'wait');
  }
}
const FREE = [-1, -1, -1, -1, -1], CALM = ['', '', '', '', ''];

/* readers-writers room */
const ROOM = [400, 215];
const DOOR = [240, 215];
const RW_IN = { R1: [370, 185], R2: [440, 185], R3: [405, 245], W: [405, 215] };
const RW_OUT = { R1: [90, 150], R2: [90, 200], R3: [90, 250], W: [175, 300] };
const RW_LEAVE = [720, 330];
function rwStage(s) {
  s.area('room', ROOM[0], ROOM[1], 300, 170, 'SHARED DATA (one room)', '');
  s.bar('door', 250, 215, 14, 80, '', '#a16207');
  s.tag('doorL', 250, 278, 'door', 'plain');
  ['R1', 'R2', 'R3'].forEach(r => s.packet('k' + r, r, '#38bdf8'));
  s.packet('kW', 'W', '#f87171');
  s.tag('vRC', 300, 60, 'read_count = 0');
  s.tag('vRW', 520, 60, 'room lock (rw_mutex) = 1');
}
function rwVals(s, rc, rw) {
  s.setText('vRC', 'read_count = ' + rc);
  s.setText('vRW', 'room lock (rw_mutex) = ' + rw + (rw === 0 ? ' 🔒' : ''));
}
async function rwPlace(s, a, where, ms = 850) {
  // where: {R1:'in'|'out'|'gone'|null, ...}
  const mv = [];
  for (const k of Object.keys(where)) {
    const id = 'k' + k, w = where[k];
    if (w === null) { s.hide(id); continue; }
    const target = w === 'in' ? RW_IN[k] : w === 'out' ? RW_OUT[k] : RW_LEAVE;
    if (!s.items[id].g.classList.contains('on')) { s.at(id, w === 'gone' ? RW_LEAVE : RW_OUT[k]); s.show(id); }
    mv.push(s.move(id, [s.p(id), target], ms, a));
  }
  await Promise.all(mv);
  for (const k of Object.keys(where)) if (where[k] === 'gone') s.hide('k' + k);
}

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'pc',
  title: 'Producer–consumer: the story and what can go wrong',
  build(s) {
    s.tag('title', 400, 24, 'Producer–Consumer (Bounded-Buffer) problem', 'title');
    pcStage(s, 150);
    s.tag('full', 400, 262, 'Buffer FULL → the producer must wait', 'bad');
    s.tag('empty', 400, 262, 'Buffer EMPTY → the consumer must wait', 'bad');
    s.tag('dWait', 110, 272, '⏸ waits', 'bad');
    s.tag('cWait', 690, 272, '⏸ waits', 'bad');
    s.tag('cnt', 400, 262, 'Shared counter: count = 5', 'note');
    s.tag('r1', 400, 300, 'Producer: count++ → reads 5, will write 6');
    s.tag('r2', 400, 336, 'Consumer: count-- → reads 5, will write 4');
    s.tag('r3', 400, 374, 'Mixed up → final count is 6 or 4, but the right answer is 5 ✗', 'bad');
    s.tag('need', 400, 300, 'We need 3 things: wait when full · wait when empty · one at a time', 'good');
    s.tag('l12', 400, 345, 'Lesson 12 promised this: with shared memory, the programmer must synchronise', 'plain');
    s.tag('sol', 400, 385, 'Solution: three semaphores (next scene)', 'big');
  },
  steps: [
    { text: 'A <b>producer</b> makes items and puts them into a shared <b>buffer</b>. A <b>consumer</b> takes items out and uses them. The buffer is limited. Here it has only 3 slots. That is why this is also called the <b>bounded buffer</b> problem.',
      run(s) { ['title', 'prod', 'cons', 'buf', 'slot0', 'slot1', 'slot2'].forEach(i => s.show(i)); } },
    { text: 'The producer is fast. It adds A, B and C. Now the buffer is <b>full</b>. When it makes item D, there is no space, so the producer <b>must wait</b>.',
      async run(s, a) {
        const mv = ['A', 'B', 'C'].map((k, i) => { s.at('i' + k, [110, 150]); s.show('i' + k); return s.move('i' + k, [[110, 150], [SLOT_X[i], 160]], 900 + i * 250, a); });
        await Promise.all(mv);
        s.at('iD', [110, 238]); s.show('iD'); s.show('full'); s.show('dWait');
      } },
    { text: 'Now the consumer takes A, B and C, one by one. The buffer becomes <b>empty</b>. If the consumer wants another item, it <b>must wait</b> too.',
      async run(s, a) {
        only(s, ['full', 'dWait', 'iD']);
        const mv = ['A', 'B', 'C'].map((k, i) => s.move('i' + k, [s.p('i' + k), [690, 150]], 900 + i * 250, a));
        await Promise.all(mv);
        ['A', 'B', 'C'].forEach(k => s.hide('i' + k));
        s.show('empty'); s.show('cWait');
      } },
    { text: 'The third danger is a <b>race condition</b>, from Lesson 18. Say both share a counter, count equals 5. The producer does count plus plus, the consumer does count minus minus. Each step is really read, change, and write back.',
      run(s) { only(s, ['empty', 'cWait'], ['cnt', 'r1', 'r2']); } },
    { text: 'If the two get mixed up, both read 5. One writes 6, the other writes 4. The final value is 6 or 4, but the right answer is 5. So the buffer must be touched by <b>only one process at a time</b>.',
      run(s) { s.show('r3'); } },
    { text: 'So we need three things. The producer waits when the buffer is full. The consumer waits when it is empty. And only one of them touches the buffer at a time. In Lesson 12 we said the programmer must do this with shared memory. Now we will do it with <b>three semaphores</b>.',
      run(s) { only(s, ['cnt', 'r1', 'r2', 'r3'], ['need', 'l12', 'sol']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pc-solution',
  title: 'The semaphore solution: watch empty, full and mutex change (buffer of 3)',
  build(s) {
    s.tag('title', 400, 22, 'Bounded buffer, N = 3 · mutex = 1, empty = N, full = 0', 'title');
    pcCounters(s, 62);
    pcStage(s, 175);
    s.tag('op', 400, 290, '');
    s.tag('op2', 400, 326, '', 'plain');
    s.tag('blk', 110, 118, '⏸ blocked: empty = 0', 'bad');
    s.tag('code', 400, 372, 'Producer: wait(empty) · wait(mutex) · add · signal(mutex) · signal(full)', 'plain');
    s.tag('code2', 400, 398, 'Consumer: wait(full) · wait(mutex) · take · signal(mutex) · signal(empty)', 'plain');
    s.tag('sum', 400, 290, 'Between operations: empty + full = 3 (the buffer size)', 'good');
    s.tag('sum2', 400, 326, 'empty stops the producer · full stops the consumer · mutex = one at a time', 'note');
  },
  steps: [
    { text: 'The standard solution uses three semaphores. <b>mutex</b> starts at 1: the buffer lock is free. <b>empty</b> starts at 3, the buffer size: all 3 slots are free. <b>full</b> starts at 0: there are no items yet.',
      run(s) {
        ['title', 'vE', 'vF', 'vM', 'prod', 'cons', 'buf', 'slot0', 'slot1', 'slot2', 'code', 'code2'].forEach(i => s.show(i));
        setC(s, 3, 0, 1);
      } },
    { text: 'The producer makes item A. First it does wait on empty: empty goes from 3 to 2, so one slot is reserved. Then wait on mutex: mutex goes from 1 to 0, and the buffer is <b>locked</b>.',
      async run(s, a) {
        setC(s, 2, 0, 0); s.hl('vM');
        s.setText('op', 'Producer: wait(empty) 3→2 · wait(mutex) 1→0 (locked)'); s.show('op');
        s.at('iA', [110, 175]); s.show('iA');
        await s.move('iA', [[110, 175], [SLOT_X[0], 185]], 900, a);
      } },
    { text: 'It puts A into the buffer. Then signal on mutex unlocks it, back to 1. And signal on full adds one: full becomes 1. That tells the consumer, there is one item.',
      run(s) {
        s.hl('vM', false); setC(s, 2, 1, 1);
        s.setText('op', 'Producer: add A · signal(mutex) → 1 · signal(full) → 1');
      } },
    { text: 'The producer adds B and C the same way. Now <b>empty is 0</b> and <b>full is 3</b>. The buffer is full.',
      async run(s, a) {
        setC(s, 0, 3, 1);
        s.setText('op', 'After B and C: empty = 0, full = 3');
        const mv = ['B', 'C'].map((k, i) => { s.at('i' + k, [110, 175]); s.show('i' + k); return s.move('i' + k, [[110, 175], [SLOT_X[i + 1], 185]], 900 + i * 250, a); });
        await Promise.all(mv);
      } },
    { text: 'The producer makes item D and does wait on empty. But empty is 0, so the producer is <b>blocked</b>. It sleeps until a slot becomes free. No busy checking, no overwriting.',
      run(s) {
        s.at('iD', [110, 252]); s.show('iD'); s.show('blk'); s.hl('vE');
        s.setText('op', 'Producer: wait(empty) with empty = 0 → BLOCKED');
      } },
    { text: 'The consumer runs. Wait on full: 3 becomes 2. Wait on mutex: locked. It takes A. Then signal on mutex unlocks, and signal on empty makes empty 1. One slot is free again.',
      async run(s, a) {
        s.hl('vE', false); setC(s, 1, 2, 1);
        s.setText('op', 'Consumer: wait(full) 3→2 · wait(mutex) · take A'); s.setText('op2', 'then signal(mutex) · signal(empty) 0→1'); s.show('op2');
        await s.move('iA', [s.p('iA'), [690, 175]], 900, a);
        s.hide('iA');
      } },
    { text: 'That signal on empty <b>wakes the blocked producer</b>. Its wait on empty now completes, so empty goes back to 0. It locks the buffer, puts D into the free slot, unlocks, and signals full. Full is 3 again.',
      async run(s, a) {
        s.hide('blk'); setC(s, 0, 3, 1);
        s.setText('op', 'Producer wakes: wait(empty) 1→0 · add D · signal(full) → 3');
        s.setText('op2', 'Circular buffer: D goes into the slot A left');
        await s.move('iD', [s.p('iD'), [SLOT_X[0], 185]], 900, a);
      } },
    { text: 'Notice: between operations, empty plus full always equals 3, the buffer size. <b>empty</b> stops the producer when there is no space, <b>full</b> stops the consumer when there is nothing to take, and <b>mutex</b> lets only one touch the buffer at a time.',
      run(s) { only(s, ['op', 'op2'], ['sum', 'sum2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'pc-deadlock',
  title: 'The trap: swap wait(full) and wait(mutex) → deadlock',
  build(s) {
    s.tag('title', 400, 22, 'Consumer written in the WRONG order (buffer starts empty)', 'title');
    pcCounters(s, 60);
    s.node('prod', 110, 150, '🏭', 'Producer', { w: 92, h: 66 });
    s.node('cons', 690, 150, '🛒', 'Consumer', { w: 92, h: 66 });
    s.area('buf', 400, 150, 250, 96, 'BUFFER (empty)', '');
    SLOT_X.forEach((x, i) => s.bar('slot' + i, x, 160, 58, 40, '', '#1e293b'));
    s.tag('cc1', 690, 236, '1. wait(mutex) ⚠');
    s.tag('cc2', 690, 268, '2. wait(full)');
    s.tag('pc1', 110, 236, '1. wait(empty)');
    s.tag('pc2', 110, 268, '2. wait(mutex)');
    s.tag('lock', 690, 98, '🔒 holds the lock', 'note');
    s.tag('cB', 690, 302, '⏸ blocked: full = 0', 'bad');
    s.tag('pB', 110, 302, '⏸ blocked: mutex = 0', 'bad');
    s.tag('w1', 400, 312, 'Consumer waits for the producer to signal full', 'note');
    s.tag('w2', 400, 346, 'Producer waits for the consumer to signal mutex', 'note');
    s.tag('dl', 400, 388, 'DEADLOCK: both wait forever', 'big');
    s.tag('fix', 400, 312, '✔ Rule: first wait on the count (empty / full), THEN take the lock (mutex)', 'good');
    s.tag('sig', 400, 346, 'Swapping the two signal() calls is harmless: signal never blocks', 'plain');
    s.tag('gate', 400, 388, 'Exactly this was asked in GATE 2014', 'big');
  },
  steps: [
    { text: 'Here is a classic trap. Someone writes the consumer in the wrong order. It locks the buffer first with wait on mutex, and only then does wait on full. The buffer starts <b>empty</b>: empty is 3, full is 0, mutex is 1.',
      run(s) {
        ['title', 'vE', 'vF', 'vM', 'prod', 'cons', 'buf', 'slot0', 'slot1', 'slot2', 'cc1', 'cc2', 'pc1', 'pc2'].forEach(i => s.show(i));
        setC(s, 3, 0, 1);
      } },
    { text: 'The consumer runs first. Wait on mutex works: mutex becomes 0. The consumer now <b>holds the lock</b>.',
      run(s) { setC(s, 3, 0, 0); s.hl('cons'); s.show('lock'); s.hl('vM'); } },
    { text: 'Next it does wait on full. But full is 0, because there are no items. So the consumer <b>blocks</b>, and it goes to sleep <b>still holding the lock</b>.',
      run(s) { s.hl('vM', false); s.hl('vF'); s.show('cB'); } },
    { text: 'Now the producer runs. Wait on empty is fine: empty goes from 3 to 2.',
      run(s) { s.hl('vF', false); setC(s, 2, 0, 0); s.hl('prod'); s.hl('vE'); } },
    { text: 'Then wait on mutex. But mutex is 0: the sleeping consumer holds it. So the producer <b>blocks</b> too.',
      run(s) { s.hl('vE', false); s.hl('vM'); s.show('pB'); } },
    { text: 'Look at the waiting. The consumer waits for the producer to signal full. The producer waits for the consumer to release the mutex. Neither can ever move. This is a <b>deadlock</b>. The OSTEP textbook calls it a classic deadlock.',
      run(s) { s.hl('vM', false); ['w1', 'w2', 'dl'].forEach(i => s.show(i)); } },
    { text: 'The fix: <b>first</b> wait on the count, empty or full, and <b>only then</b> take the lock. Never sleep while holding the lock. Swapping the two signal calls is harmless, because signal never blocks. This exact trap was asked in GATE 2014.',
      run(s) {
        s.hl('cons', false); s.hl('prod', false);
        only(s, ['w1', 'w2', 'dl', 'cB', 'pB', 'lock'], ['fix', 'sig', 'gate']);
        s.setText('title', 'Fixed: the consumer waits on full first, then takes mutex');
        s.setText('cc1', '1. wait(full) ✔'); s.setText('cc2', '2. wait(mutex) ✔');
        setC(s, 3, 0, 1);
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rw',
  title: 'Readers–writers: many readers together, a writer alone',
  build(s) {
    s.tag('title', 400, 22, 'Readers–Writers problem (first solution: readers\' preference)', 'title');
    rwStage(s);
    s.tag('rule', 680, 150, 'Readers: many at once', 'good');
    s.tag('rule2', 680, 184, 'Writer: alone', 'bad');
    s.tag('first', 400, 335, 'First reader locks the room for all readers', 'note');
    s.tag('mid', 400, 335, 'Later readers just walk in: read_count goes up', 'note');
    s.tag('wwait', 400, 335, 'Writer: wait(rw_mutex) → it is 0 → the writer waits', 'bad');
    s.tag('last', 400, 335, 'Last reader out unlocks the room → the writer goes in', 'good');
    s.tag('alone', 400, 335, 'The writer is alone: no reader, no other writer', 'good');
    s.tag('mx', 400, 335, 'A second semaphore, mutex = 1, protects read_count itself', 'note');
    s.tag('sum', 400, 382, 'First reader in → lock · last reader out → unlock', 'big');
  },
  steps: [
    { text: 'One shared piece of data, like a database record, is the room. <b>Readers</b> only look at it, so many readers can be inside together. A <b>writer</b> changes it, so a writer needs the room <b>alone</b>: no readers and no other writer.',
      run(s) { ['title', 'room', 'door', 'doorL', 'vRC', 'vRW', 'rule', 'rule2'].forEach(i => s.show(i)); rwVals(s, 0, 1); } },
    { text: 'Reader R1 arrives. read count becomes 1. Because R1 is the <b>first</b> reader, it does wait on the room lock. The room lock goes from 1 to 0. Now writers are kept out.',
      async run(s, a) { s.show('first'); rwVals(s, 1, 0); await rwPlace(s, a, { R1: 'out' }, 10); await rwPlace(s, a, { R1: 'in' }); } },
    { text: 'Reader R2 arrives. read count becomes 2. It is not the first reader, so it does not touch the room lock. It just walks in and reads <b>together</b> with R1.',
      async run(s, a) { only(s, ['first'], 'mid'); rwVals(s, 2, 0); await rwPlace(s, a, { R2: 'out' }, 10); await rwPlace(s, a, { R2: 'in' }); } },
    { text: 'Now a writer, W, arrives. It does wait on the room lock. The lock is 0, held by the readers. So the writer <b>waits at the door</b>.',
      async run(s, a) { only(s, ['mid'], 'wwait'); await rwPlace(s, a, { W: 'out' }, 10); await s.move('kW', [s.p('kW'), [175, 215]], 700, a); } },
    { text: 'R1 finishes and leaves: read count becomes 1. Then R2 leaves: read count becomes 0. R2 is the <b>last</b> reader, so it does signal on the room lock. The lock is free again.',
      async run(s, a) {
        only(s, ['wwait'], 'last');
        await rwPlace(s, a, { R1: 'gone' }); rwVals(s, 1, 0);
        await rwPlace(s, a, { R2: 'gone' }); rwVals(s, 0, 1);
      } },
    { text: 'The waiting writer wakes up. Its wait on the room lock completes, the lock goes back to 0, and the writer goes in. It writes <b>alone</b>.',
      async run(s, a) { only(s, ['last'], 'alone'); rwVals(s, 0, 0); await s.move('kW', [s.p('kW'), RW_IN.W], 800, a); } },
    { text: 'One more detail. read count is a plain shared number, so changing it is itself a race condition. A second semaphore, called mutex, starting at 1, protects it. Remember the rule: the <b>first reader in locks</b> the room, the <b>last reader out unlocks</b> it.',
      run(s) { s.hide('alone'); s.show('mx'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'rw-starve',
  title: 'The weakness: the writer can starve',
  build(s) {
    s.tag('title', 400, 22, 'Readers keep coming → the writer may wait forever', 'title');
    rwStage(s);
    s.tag('wt', 175, 254, '⏳ waiting', 'bad');
    s.tag('n1', 610, 335, 'read_count never reaches 0', 'note');
    s.tag('n2', 400, 335, 'STARVATION of the writer (Lesson 15)', 'big');
    s.tag('f1', 400, 330, 'Second readers–writers problem: writers first → then READERS may starve', 'note');
    s.tag('f2', 400, 362, 'A fair (third) version exists where nobody starves (names only)', 'plain');
    s.tag('f3', 400, 394, 'Real use: a seat-availability page: thousands read, a booking writes', 'plain');
  },
  steps: [
    { text: 'Here is the weak point of this solution. Reader R1 is inside, so the room is locked for writers. Writer W is waiting at the door.',
      async run(s, a) {
        ['title', 'room', 'door', 'doorL', 'vRC', 'vRW'].forEach(i => s.show(i));
        rwVals(s, 1, 0);
        await rwPlace(s, a, { R1: 'in', W: 'out' }, 10); s.at('kW', [175, 215]); s.show('wt');
      } },
    { text: 'Before R1 leaves, a new reader, R2, arrives. A reader never waits just because a writer is waiting. So R2 walks straight in. read count is 2.',
      async run(s, a) { rwVals(s, 2, 0); await rwPlace(s, a, { R2: 'out' }, 10); await rwPlace(s, a, { R2: 'in' }); } },
    { text: 'R1 leaves. read count drops to 1, not 0. So the room stays locked, and the writer keeps waiting.',
      async run(s, a) { await rwPlace(s, a, { R1: 'gone' }); rwVals(s, 1, 0); s.show('n1'); } },
    { text: 'Then R3 arrives before R2 leaves, and walks in. R2 leaves. read count is still 1. Again, it never reaches 0.',
      async run(s, a) {
        await rwPlace(s, a, { R3: 'out' }, 10); await rwPlace(s, a, { R3: 'in' }); rwVals(s, 2, 0);
        await rwPlace(s, a, { R2: 'gone' }); rwVals(s, 1, 0);
      } },
    { text: 'If readers keep overlapping like this, the last reader never leaves, and the writer waits <b>forever</b>. That is <b>starvation</b>, from Lesson 15. In this first solution, it is the <b>writers</b> who can starve.',
      run(s) { s.hide('n1'); s.show('n2'); s.hl('vRC'); } },
    { text: 'The <b>second</b> readers writers problem gives writers priority instead. Then the <b>readers</b> may starve. A fair version, where nobody starves, also exists. Real example: a train seat page. Thousands of people read the seat count, and a booking writes it.',
      run(s) { s.hl('vRC', false); only(s, ['n2'], ['f1', 'f2', 'f3']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dp',
  title: 'Dining philosophers: the naive solution deadlocks',
  build(s) {
    s.tag('title', 400, 22, 'Dining Philosophers: 5 philosophers, 5 chopsticks', 'title');
    dpStage(s);
    s.tag('t1', 640, 70, 'Each chopstick = a semaphore, value 1');
    s.tag('t2', 640, 102, 'To eat: BOTH neighbouring chopsticks', 'plain');
    s.tag('code1', 640, 150, 'Naive: wait(left) → wait(right) → eat', 'note');
    s.tag('code2', 640, 182, 'then signal(left), signal(right)', 'plain');
    s.tag('ok1', 640, 240, 'P0 eats with c0 and c1', 'good');
    s.tag('ok2', 640, 272, 'Its neighbours P1 and P4 cannot eat now', 'plain');
    s.tag('two', 640, 240, 'P0 and P2 eat together: at most 2 of 5', 'good');
    s.tag('all', 640, 240, 'All hungry at once: each takes LEFT', 'bad');
    s.tag('h0', 640, 230, 'P0 holds c0, waits for c1 (P1 has it)', 'plain');
    s.tag('h1', 640, 256, 'P1 holds c1, waits for c2 (P2 has it)', 'plain');
    s.tag('h2', 640, 282, 'P2 holds c2, waits for c3 (P3 has it)', 'plain');
    s.tag('h3', 640, 308, 'P3 holds c3, waits for c4 (P4 has it)', 'plain');
    s.tag('h4', 640, 334, 'P4 holds c4, waits for c0 (P0 has it)', 'plain');
    s.tag('dl', 640, 380, 'DEADLOCK: circular wait', 'big');
    s.tag('st', 640, 240, 'Also possible: STARVATION', 'note');
    s.tag('st2', 640, 272, 'one philosopher keeps losing the race', 'plain');
    s.tag('m5', 640, 304, 'Deadlock in full: Module 5', 'plain');
  },
  steps: [
    { text: 'Five philosophers sit at a round table. Between each pair lies one chopstick, so there are five chopsticks. A philosopher thinks, then gets hungry. To eat, a philosopher needs <b>both</b> chopsticks, the left one and the right one.',
      run(s) { s.show('title'); dpShowAll(s); s.show('t1'); s.show('t2'); } },
    { text: 'Each chopstick is a semaphore that starts at 1. The naive solution: wait on the left chopstick, then wait on the right one, eat, then signal both. Here, P0 picks up c0 and c1 and eats. Its neighbours cannot eat now, because they share those chopsticks.',
      async run(s, a) {
        s.show('code1'); s.show('code2'); s.show('ok1'); s.show('ok2');
        const h = FREE.slice(); h[0] = 0; h[1] = 0; const m = CALM.slice(); m[0] = 'eat';
        await dpSet(s, a, h, m);
      } },
    { text: 'Two philosophers who are not neighbours can eat together, like P0 and P2. With five chopsticks, at most two can eat at the same time.',
      async run(s, a) {
        only(s, ['ok1', 'ok2'], 'two');
        const h = FREE.slice(); h[0] = 0; h[1] = 0; h[2] = 2; h[3] = 2; const m = CALM.slice(); m[0] = 'eat'; m[2] = 'eat';
        await dpSet(s, a, h, m);
      } },
    { text: 'Everyone puts the chopsticks down. Now, the danger. All five get hungry at the <b>same moment</b>, and each one picks up the <b>left</b> chopstick.',
      async run(s, a) {
        s.hide('two'); await dpSet(s, a, FREE, CALM, 600);
        s.show('all');
        await dpSet(s, a, [0, 1, 2, 3, 4], CALM, 900);
      } },
    { text: 'Now every chopstick is taken. Each philosopher waits for the right chopstick, but the neighbour is holding it. P0 waits for P1, P1 for P2, and so on, until P4 waits for P0.',
      run(s) { s.hide('all'); for (let i = 0; i < 5; i++) { s.show('h' + i); s.show('pw' + i); } } },
    { text: 'Nobody can eat, and nobody will put a chopstick down. Everyone waits forever. This is a <b>deadlock</b>, caused by a <b>circular wait</b>: a closed circle of processes, each waiting for the next.',
      run(s) { s.show('dl'); s.hl('table'); } },
    { text: 'Even without a deadlock, there is a second danger. An unlucky philosopher may keep losing the race for chopsticks, and almost never eat. That is <b>starvation</b>. You will study deadlock fully in Module 5.',
      async run(s, a) {
        for (let i = 0; i < 5; i++) s.hide('h' + i);
        s.hide('dl');
        await dpSet(s, a, FREE, CALM, 600);
        ['st', 'st2', 'm5'].forEach(i => s.show(i));
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'dp-fix',
  title: 'Three fixes that break the circle',
  build(s) {
    s.tag('title', 400, 22, 'Fixes for the dining philosophers deadlock', 'title');
    dpStage(s);
    s.tag('f1', 640, 70, 'Fix 1: at most 4 at the table', 'good');
    s.tag('f1b', 640, 102, 'a counting semaphore: room = 4', 'plain');
    s.tag('out4', 640, 150, 'P4 waits outside the room', 'note');
    s.tag('free4', 640, 182, 'c4 is still free!', 'plain');
    s.tag('eat3', 640, 214, 'P3 takes c4 and eats', 'good');
    s.tag('next3', 640, 246, 'P3 finishes → P2 takes c3 and eats', 'good');
    s.tag('f2', 640, 70, 'Fix 2: take both chopsticks or none', 'good');
    s.tag('f2b', 640, 102, 'check + take both in a critical section', 'plain');
    s.tag('f3', 640, 70, 'Fix 3: odd left first, even right first', 'good');
    s.tag('f3b', 640, 102, 'even: right first · odd: left first', 'plain');
    s.tag('a1', 640, 150, 'P0 and P1 both want c1 → P0 gets it', 'plain');
    s.tag('a2', 640, 182, 'P1 and P3 wait holding nothing', 'plain');
    s.tag('a3', 640, 214, 'P2 gets c3 then c2, P4 gets c0 then c4', 'plain');
    s.tag('a4', 640, 246, 'P2 and P4 eat. The circle is broken', 'good');
    s.tag('g96', 640, 150, 'Also OK: reverse just ONE philosopher', 'note');
    s.tag('g96b', 640, 182, '(GATE 1996 answer; Dijkstra\'s own fix)', 'plain');
    s.tag('bad', 640, 230, '✗ "Everyone right first" does NOT help', 'bad');
    s.tag('bad2', 640, 262, 'still symmetric → same deadlock', 'plain');
    s.tag('sum', 640, 330, 'All fixes break the circular wait', 'good');
    s.tag('sum2', 640, 366, 'No deadlock ≠ no starvation', 'note');
  },
  steps: [
    { text: 'Fix one: allow at most <b>four</b> philosophers at the table at the same time. A counting semaphore called room, starting at 4, does this. Here, P4 must wait outside.',
      run(s) { s.show('title'); dpShowAll(s); s.show('f1'); s.show('f1b'); s.show('out4'); s.hide('p4'); } },
    { text: 'The four inside all grab their left chopstick at once: c0, c1, c2 and c3. But with four people and five chopsticks, one chopstick, c4, is <b>still free</b>.',
      async run(s, a) { await dpSet(s, a, [0, 1, 2, 3, -1], CALM, 900); s.show('free4'); } },
    { text: 'So P3 can take c4 as its right chopstick, and P3 <b>eats</b>. The circle can never close.',
      async run(s, a) { s.show('eat3'); const m = CALM.slice(); m[3] = 'eat'; await dpSet(s, a, [0, 1, 2, 3, 3], m); } },
    { text: 'When P3 finishes, it puts both chopsticks down. Now P2 can take c3 and eat, and so on. The group never gets stuck.',
      async run(s, a) { s.show('next3'); const m = CALM.slice(); m[2] = 'eat'; await dpSet(s, a, [0, 1, 2, 2, -1], m); } },
    { text: 'Fix two: a philosopher picks up chopsticks only if <b>both</b> are free, and does the check and pick up inside a critical section. Nobody ever holds just one chopstick while waiting.',
      async run(s, a) {
        only(s, ['f1', 'f1b', 'out4', 'free4', 'eat3', 'next3'], ['f2', 'f2b']); s.show('p4');
        await dpSet(s, a, FREE, CALM, 600);
      } },
    { text: 'Fix three: an <b>asymmetric</b> order. Odd philosophers pick up the left chopstick first, and even philosophers pick up the right chopstick first. So P0 and P1 both reach for c1 first. Only one gets it, and the other waits holding nothing.',
      async run(s, a) {
        only(s, ['f2', 'f2b'], ['f3', 'f3b', 'a1', 'a2']);
        const m = CALM.slice(); m[1] = 'wait'; m[3] = 'wait';
        await dpSet(s, a, [4, 0, -1, 2, -1], m, 900);
      } },
    { text: 'P2 gets c3 and then c2. P4 gets c0 and then c4. So P2 and P4 eat. Someone can always eat, because the circle of waiting is broken.',
      async run(s, a) {
        s.show('a3'); s.show('a4');
        const m = CALM.slice(); m[1] = 'wait'; m[3] = 'wait'; m[2] = 'eat'; m[4] = 'eat';
        await dpSet(s, a, [4, 0, 2, 2, 4], m);
      } },
    { text: 'Even reversing just <b>one</b> philosopher works. That was the answer in GATE 1996. But making everyone take the right chopstick first does not help: it is still symmetric, so it deadlocks the same way. All the fixes break the circular wait. And remember: no deadlock does not mean no starvation.',
      async run(s, a) {
        only(s, ['f3b', 'a1', 'a2', 'a3', 'a4', 'f3'], ['g96', 'g96b', 'bad', 'bad2', 'sum', 'sum2']);
        await dpSet(s, a, FREE, CALM, 600);
      } },
  ]
},
];
