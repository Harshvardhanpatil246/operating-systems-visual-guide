/* Lesson 21: Peterson's Solution, Hardware Instructions and Monitors: animated scenes
 * Every claim about which requirement holds was checked with a small program that explores
 * all interleavings of the two processes (strict alternation, flags only, Peterson, test-and-set).
 */
const L21 = { P0: '#38bdf8', P1: '#a78bfa', P2: '#4ade80', P3: '#fbbf24' };

/* show an item and move it to a point (instant when not animating) */
async function l21Put(s, a, id, to, ms = 900) {
  const it = s.items[id];
  const on = it.g.classList.contains('on');
  if (!on) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l21Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l21Show(s, ids) { ids.forEach(i => s.show(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'strict-alt',
  title: 'Attempt 1: one "turn" variable (strict alternation)',
  build(s) {
    s.tag('title', 400, 22, 'Attempt 1: a single shared variable "turn"', 'title');
    s.area('h0', 120, 150, 170, 110, 'P0: REMAINDER', '');
    s.area('room', 400, 150, 220, 110, 'CRITICAL SECTION', '');
    s.area('h1', 680, 150, 170, 110, 'P1: REMAINDER', '');
    s.packet('k0', 'P0', L21.P0);
    s.packet('k1', 'P1', L21.P1);
    s.tag('turn', 400, 240, 'turn = 0', 'big');
    s.tag('c0', 200, 285, 'P0:  while (turn == 1) ;   CS;   turn = 1;', 'plain');
    s.tag('c1', 600, 285, 'P1:  while (turn == 0) ;   CS;   turn = 0;', 'plain');
    s.tag('s0', 120, 72, 'P0 wants to enter again', 'note');
    s.tag('s1', 655, 72, 'P1: busy, does NOT want the CS', 'note');
    s.tag('me', 400, 335, '✔ Mutual exclusion: turn has one value, so only one can pass', 'good');
    s.tag('prog', 400, 335, '✘ The CS is EMPTY, but P0 must wait for P1 → Progress fails', 'bad');
    s.tag('sum', 400, 335, 'Strict alternation:  ✔ Mutual exclusion   ✘ Progress   ✔ Bounded waiting', 'note');
    s.tag('gate', 400, 380, 'GATE CS 2016 asked this exact code → answer: "violates progress"', 'big');
  },
  steps: [
    { text: 'Two processes share one critical section. Attempt one uses a single shared variable called <b>turn</b>. P0 may enter only when turn is 0, and P1 only when turn is 1.',
      run(s) {
        l21Show(s, ['title', 'h0', 'room', 'h1', 'turn', 'c0', 'c1']);
        s.at('k0', [120, 160]); s.show('k0');
        s.at('k1', [680, 160]); s.show('k1');
      } },
    { text: 'turn is 0, so P0 enters. If P1 tried now, it would have to wait, because turn is not 1. So <b>mutual exclusion holds</b>.',
      async run(s, a) {
        await l21Put(s, a, 'k0', [400, 160]);
        s.show('me');
      } },
    { text: 'P0 finishes. In its exit section it sets turn to 1. It hands the turn to P1.',
      async run(s, a) {
        s.hide('me');
        await l21Put(s, a, 'k0', [120, 160]);
        s.setText('turn', 'turn = 1'); s.hl('turn');
      } },
    { text: 'But P1 is busy with other work in its remainder section. It does <b>not</b> want the critical section right now.',
      run(s) { s.hl('turn', false); s.show('s1'); s.hl('h1'); } },
    { text: 'Now P0 wants to enter again. turn is 1, so P0 must wait, even though the critical section is <b>empty</b>. P1, who is not even interested, is blocking P0. <b>Progress fails</b>.',
      async run(s, a) {
        s.hl('h1', false); s.show('s0');
        await l21Put(s, a, 'k0', [248, 150]);
        s.show('prog');
      } },
    { text: 'This is called <b>strict alternation</b>: P0, P1, P0, P1, always taking turns. Mutual exclusion holds, bounded waiting holds, but progress fails. GATE 2016 asked exactly this code.',
      run(s) { s.hide('prog'); s.show('sum'); s.show('gate'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'peterson',
  title: "Peterson's solution: both processes try at the same time",
  build(s) {
    s.tag('title', 400, 22, "Peterson's solution = flags + turn", 'title');
    s.area('h0', 120, 170, 170, 110, 'P0', '');
    s.area('room', 400, 170, 220, 110, 'CRITICAL SECTION', '');
    s.area('h1', 680, 170, 170, 110, 'P1', '');
    s.packet('k0', 'P0', L21.P0);
    s.packet('k1', 'P1', L21.P1);
    s.tag('f0', 120, 70, 'flag[0] = false', '');
    s.tag('f1', 680, 70, 'flag[1] = false', '');
    s.tag('turn', 400, 70, 'turn = ?', 'big');
    s.tag('dead', 400, 300, 'Flags only (GATE 2007): both flags up → both wait forever = deadlock', 'bad');
    s.tag('idea', 400, 300, 'flag[i] = "I want to enter"   ·   turn = j: "if we both want it, you go first"', 'note');
    s.tag('code', 400, 262, 'flag[i] = true;   turn = j;   while (flag[j] && turn == j) ;   CS;   flag[i] = false;', 'plain');
    s.tag('ck0', 200, 262, 'P0: flag[1] up AND turn == 1?  NO → enter', 'good');
    s.tag('ck1', 600, 262, 'P1: flag[0] up AND turn == 0?  YES → wait', 'bad');
    s.tag('ck1b', 600, 262, 'P1: flag[0] is down → enter', 'good');
    s.tag('last', 400, 300, 'Rule: when both want in, the one who wrote turn LAST waits', 'note');
    s.tag('r1', 170, 300, '✔ Mutual exclusion', 'good');
    s.tag('r2', 400, 300, '✔ Progress', 'good');
    s.tag('r3', 630, 300, '✔ Bounded waiting', 'good');
    s.tag('why', 400, 340, 'turn can\'t be 0 and 1 together · wait only if the other wants in · wait at most one turn', 'plain');
    s.tag('lim', 400, 300, 'Limits: only 2 processes · busy waiting · may fail on modern CPUs (reordering)', 'bad');
    s.tag('fix', 400, 340, 'On real hardware it needs memory barriers, or atomic hardware instructions (next)', 'plain');
  },
  steps: [
    { text: 'First, a second simple attempt: <b>flags only</b>. Each process raises a flag that says "I want to enter", then waits while the other flag is up. If both raise their flags at the same moment, both wait forever. That is a <b>deadlock</b>, asked in GATE 2007.',
      async run(s, a) {
        l21Show(s, ['title', 'h0', 'room', 'h1', 'f0', 'f1']);
        s.setText('f0', 'flag[0] = true'); s.setText('f1', 'flag[1] = true');
        s.at('k0', [120, 180]); s.show('k0'); s.at('k1', [680, 180]); s.show('k1');
        await Promise.all([l21Put(s, a, 'k0', [248, 170]), l21Put(s, a, 'k1', [552, 170])]);
        s.show('dead');
      } },
    { text: '<b>Peterson\'s solution</b> keeps the flags and adds one more variable, <b>turn</b>. The flag means "I want to enter". turn decides who goes first when both want it. Each process politely gives the turn to the other.',
      async run(s, a) {
        s.hide('dead');
        s.setText('f0', 'flag[0] = false'); s.setText('f1', 'flag[1] = false');
        await Promise.all([l21Put(s, a, 'k0', [120, 180]), l21Put(s, a, 'k1', [680, 180])]);
        l21Show(s, ['turn', 'idea', 'code']);
      } },
    { text: 'Now both want to enter at the same time. P0 raises its flag, and P1 raises its flag.',
      async run(s, a) {
        s.hide('idea');
        s.setText('f0', 'flag[0] = true'); s.hl('f0');
        s.setText('f1', 'flag[1] = true'); s.hl('f1');
        await Promise.all([l21Put(s, a, 'k0', [248, 170]), l21Put(s, a, 'k1', [552, 170])]);
      } },
    { text: 'P0 sets turn to 1, saying "you go first". Then P1 sets turn to 0, saying "no, you go first". P1 wrote turn <b>last</b>, so turn is now 0.',
      async run(s, a) {
        s.hl('f0', false); s.hl('f1', false);
        s.setText('turn', 'turn = 1  (P0 wrote it)'); s.hl('turn');
        await s.wait(1400, a);
        s.setText('turn', 'turn = 0  (P1 wrote it last)');
      } },
    { text: 'P0 checks: is P1\'s flag up, and is it P1\'s turn? The flag is up, but turn is 0, so the answer is no, and P0 enters. P1 checks the same thing: P0\'s flag is up and turn is 0, so P1 must wait. It is busy waiting at the door.',
      async run(s, a) {
        s.hl('turn', false); s.hide('code');
        l21Show(s, ['ck0', 'ck1']);
        await l21Put(s, a, 'k0', [400, 180]);
        s.show('last');
      } },
    { text: 'P0 leaves and lowers its flag. Now P1\'s check becomes false, so P1 enters. The one who wrote turn last had to wait, but only for one turn.',
      async run(s, a) {
        l21Hide(s, ['ck0', 'ck1']);
        s.setText('f0', 'flag[0] = false'); s.hl('f0');
        await l21Put(s, a, 'k0', [120, 180]);
        s.show('ck1b');
        await l21Put(s, a, 'k1', [400, 180]);
        s.hl('f0', false);
      } },
    { text: 'All three requirements hold. <b>Mutual exclusion</b>: turn cannot be 0 and 1 at the same time. <b>Progress</b>: you wait only if the other also wants to enter. <b>Bounded waiting</b>: you wait for at most one turn of the other.',
      run(s) { l21Hide(s, ['ck1b', 'last']); l21Show(s, ['r1', 'r2', 'r3', 'why']); } },
    { text: 'The limits: it works for only <b>two</b> processes, it uses busy waiting, and modern CPUs may reorder memory operations, so it can fail on real hardware unless memory barriers are used. That is why real systems use hardware instructions.',
      run(s) { l21Hide(s, ['r1', 'r2', 'r3', 'why']); l21Show(s, ['lim', 'fix']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'atomic',
  title: 'Why hardware help? A plain lock fails; test-and-set is atomic',
  build(s) {
    s.tag('title', 400, 22, 'A lock variable: 0 = free, 1 = busy', 'title');
    s.tag('lock', 400, 72, 'lock = 0  (free)', 'big');
    s.area('h1', 120, 285, 170, 110, 'P1', '');
    s.area('room', 400, 285, 240, 110, 'CRITICAL SECTION', '');
    s.area('h2', 680, 285, 170, 110, 'P2', '');
    s.packet('k1', 'P1', L21.P0);
    s.packet('k2', 'P2', L21.P1);
    s.tag('r1', 140, 190, 'reads lock = 0 ✔', 'note');
    s.tag('r2', 660, 190, 'also reads lock = 0 ✔', 'note');
    s.tag('code', 400, 375, 'while (lock == 1) ;     lock = 1;     critical section;     lock = 0;', 'plain');
    s.tag('both', 400, 375, '✘ Both inside! "Check" and "take" were two separate steps', 'bad');
    s.tag('atom', 400, 132, 'ATOMIC = one indivisible step. Nobody can run in the middle of it', 'note');
    s.tag('tas', 400, 132, 'TestAndSet(lock): return the OLD value AND set lock = 1, in ONE step', 'note');
    s.tag('ok', 400, 375, '✔ Mutual exclusion: only one process can ever get back the 0', 'good');
    s.tag('cas', 400, 375, 'CompareAndSwap(lock, 0, 1): if lock is still 0, make it 1; return the old value (one step)', 'note');
  },
  steps: [
    { text: 'Before hardware help, try a simple <b>lock variable</b>. 0 means free and 1 means busy. To enter: wait while lock is 1, then set lock to 1.',
      run(s) {
        l21Show(s, ['title', 'lock', 'h1', 'room', 'h2', 'code']);
        s.at('k1', [120, 295]); s.show('k1'); s.at('k2', [680, 295]); s.show('k2');
      } },
    { text: 'P1 reads lock and sees 0, free. But before P1 can write 1, a context switch happens, or P2 is running on another CPU. P2 also reads lock and sees 0.',
      async run(s, a) {
        s.show('r1'); s.hl('h1');
        await s.wait(1200, a);
        s.hl('h1', false); s.show('r2'); s.hl('h2');
      } },
    { text: 'Both now set lock to 1, and both walk in. <b>Mutual exclusion is broken</b>, because checking the lock and taking it were two separate steps.',
      async run(s, a) {
        s.hl('h2', false); s.hide('code');
        s.setText('lock', 'lock = 1');
        await Promise.all([l21Put(s, a, 'k1', [365, 295]), l21Put(s, a, 'k2', [435, 295])]);
        s.show('both');
      } },
    { text: 'The fix comes from the hardware: an <b>atomic</b> instruction. Atomic means one indivisible step. Nobody can run in the middle of it, not even another CPU.',
      async run(s, a) {
        l21Hide(s, ['both', 'r1', 'r2']);
        s.setText('lock', 'lock = 0  (free)');
        await Promise.all([l21Put(s, a, 'k1', [120, 295]), l21Put(s, a, 'k2', [680, 295])]);
        s.show('atom');
      } },
    { text: '<b>Test and set</b> does two things in that one step: it returns the <b>old</b> value of lock, and it sets lock to 1. P1 calls it first. It gets back 0, so P1 enters, and lock is already 1.',
      async run(s, a) {
        s.hide('atom'); s.show('tas');
        s.setText('r1', 'TestAndSet → got 0 → enter'); s.show('r1');
        s.setText('lock', 'lock = 1  (busy)'); s.hl('lock');
        await l21Put(s, a, 'k1', [400, 295]);
      } },
    { text: 'Now P2 calls test and set. It gets back 1, which means someone is inside, so P2 keeps trying. Only one process can ever get back the 0.',
      run(s) {
        s.hl('lock', false);
        s.setText('r2', 'TestAndSet → got 1 → wait'); s.show('r2');
        s.show('ok');
      } },
    { text: '<b>Compare and swap</b> works the same way. In one step it says: if lock is still 0, make it 1, and tell me the old value. On Intel and AMD processors it is called compare and exchange.',
      run(s) { s.hide('ok'); s.show('cas'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'spinlock',
  title: 'A spinlock from test-and-set: busy waiting and no bounded waiting',
  build(s) {
    s.tag('title', 400, 22, 'Spinlock:  while (TestAndSet(&lock)) ;   critical section;   lock = 0;', 'title');
    s.tag('lock', 160, 70, 'lock = 1', 'big');
    s.area('room', 400, 165, 220, 100, 'CRITICAL SECTION', '');
    s.area('rem', 680, 165, 170, 100, 'REMAINDER', '');
    s.area('spin', 400, 288, 420, 70, 'SPINNING AT THE DOOR (busy waiting)', '');
    s.packet('k1', 'P1', L21.P0);
    s.packet('k2', 'P2', L21.P1);
    s.packet('k3', 'P3', L21.P2);
    s.tag('busy', 400, 360, 'Busy waiting: CPU time wasted. OK only for very short waits on multi-CPU systems', 'note');
    s.tag('race', 400, 360, 'No queue: whoever calls TestAndSet first wins → P3 (P2 waited longer!)', 'note');
    s.tag('race2', 400, 360, 'Again a race: P1 wins. P2 loses again', 'note');
    s.tag('starve', 400, 360, '✘ No bounded waiting: P2 may lose every race (starvation)', 'bad');
    s.tag('sum', 400, 396, '✔ Mutual exclusion   ✔ Progress   ✘ Bounded waiting  (GATE 2009)', 'plain');
    s.tag('di1', 400, 360, 'Disabling interrupts: works on a single CPU (no timer interrupt → no switch)', 'good');
    s.tag('di2', 400, 396, '✘ Fails on multi-core: other CPUs keep running. Unsafe for user programs', 'bad');
  },
  steps: [
    { text: 'Here is a <b>spinlock</b> built from test and set: keep calling test and set while it returns 1, enter when it returns 0, and set lock back to 0 when you leave. P1 holds the lock. P2 and P3 are spinning at the door.',
      run(s) {
        l21Show(s, ['title', 'lock', 'room', 'rem', 'spin']);
        s.at('k1', [400, 175]); s.show('k1');
        s.at('k2', [330, 300]); s.show('k2');
        s.at('k3', [400, 300]); s.show('k3');
      } },
    { text: 'Spinning means P2 and P3 keep looping and checking, burning CPU time while doing no useful work. This is <b>busy waiting</b>. It is fine only when the wait is very short, on a system with several CPUs.',
      run(s) { s.hl('spin'); s.show('busy'); } },
    { text: 'P1 leaves and sets lock to 0. Now P2 and P3 race. Whoever runs test and set first wins. Here P3 wins, even though P2 was waiting longer.',
      async run(s, a) {
        s.hl('spin', false); s.hide('busy');
        s.setText('lock', 'lock = 0');
        await l21Put(s, a, 'k1', [680, 175]);
        s.setText('lock', 'lock = 1');
        await l21Put(s, a, 'k3', [400, 175]);
        s.show('race');
      } },
    { text: 'P1 comes back and spins too. P3 leaves, and again it is a race. This time P1 wins. P2 lost again.',
      async run(s, a) {
        s.hide('race');
        await l21Put(s, a, 'k1', [470, 300]);
        s.setText('lock', 'lock = 0');
        await l21Put(s, a, 'k3', [680, 175]);
        s.setText('lock', 'lock = 1');
        await l21Put(s, a, 'k1', [400, 175]);
        s.show('race2');
      } },
    { text: 'P2 can lose this race again and again, forever. That is <b>starvation</b>. So the basic test and set lock gives mutual exclusion and progress, but <b>not bounded waiting</b>. GATE 2009 asked this.',
      run(s) { s.hide('race2'); s.hl('k2'); s.show('starve'); s.show('sum'); } },
    { text: 'What about simply turning off interrupts? On a single CPU it works: no timer interrupt means no context switch. But on a multi core system the other CPUs keep running and can still enter. And it is unsafe to let user programs do it.',
      run(s) { s.hl('k2', false); l21Hide(s, ['starve', 'sum']); l21Show(s, ['di1', 'di2']); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'monitor',
  title: 'A monitor: one room, one door, a waiting bench',
  build(s) {
    s.tag('title', 400, 22, 'Monitor = a room with ONE door and a waiting bench', 'title');
    s.area('mon', 475, 205, 430, 270, 'MONITOR', '');
    s.tag('data', 475, 112, 'shared data:  buffer[ ],  count', '');
    s.tag('procs', 475, 148, 'procedures:  insert( )   remove( )', '');
    s.area('eq', 115, 205, 160, 110, 'ENTRY QUEUE', '');
    s.tag('door', 260, 205, '🚪 door', 'note');
    s.area('bench', 475, 290, 300, 62, 'condition x: waiting bench', '');
    s.packet('k1', 'P1', L21.P0);
    s.packet('k2', 'P2', L21.P1);
    s.packet('k3', 'P3', L21.P2);
    s.tag('sem', 400, 380, 'Semaphores: swap wait/signal → two inside · forget a signal → wait forever', 'bad');
    s.tag('def', 400, 380, 'Monitor = shared data + the procedures that use it (like a class with private data)', 'note');
    s.tag('one', 400, 380, '✔ Only ONE process active inside → mutual exclusion is automatic', 'good');
    s.tag('wt', 400, 380, 'x.wait( ): sleep on the bench AND let go of the monitor', 'note');
    s.tag('sg', 400, 380, 'x.signal( ): wake up exactly ONE process sleeping on x', 'note');
    s.tag('java', 400, 380, 'Java: synchronized method = enter the monitor · wait( ) / notify( ) = condition wait / signal', 'note');
  },
  steps: [
    { text: 'Why monitors? With semaphores, one small mistake, like swapping wait and signal or forgetting a signal, breaks mutual exclusion or makes processes wait forever. A monitor moves the locking into the programming language.',
      run(s) { s.show('title'); s.show('sem'); } },
    { text: 'A <b>monitor</b> packs <b>shared data</b> together with the <b>procedures</b> that use it. The data can be used only through these procedures, like private data in a class.',
      run(s) { s.hide('sem'); l21Show(s, ['mon', 'data', 'procs', 'def']); } },
    { text: 'Rule one: <b>only one process can be active inside the monitor at a time</b>. P1 is inside. P2 and P3 wait at the door, in the entry queue. The language adds the lock for you, so mutual exclusion is automatic.',
      run(s) {
        s.hide('def'); l21Show(s, ['eq', 'door', 'one']);
        s.at('k1', [475, 210]); s.show('k1');
        s.at('k2', [150, 215]); s.show('k2');
        s.at('k3', [85, 215]); s.show('k3');
      } },
    { text: 'Rule two: <b>condition variables</b>. P1 needs something that is not ready yet, for example the buffer is empty. So P1 calls wait on condition x. P1 sleeps on the bench and gives up the monitor, so P2 can come in.',
      async run(s, a) {
        s.hide('one'); l21Show(s, ['bench', 'wt']);
        await l21Put(s, a, 'k1', [475, 300]);
        await l21Put(s, a, 'k2', [475, 210]);
        await l21Put(s, a, 'k3', [150, 215], 600);
      } },
    { text: 'P2 adds an item and calls signal on condition x. Exactly <b>one</b> sleeping process, P1, is woken up. When P2 finishes and leaves, P1 continues inside the monitor.',
      async run(s, a) {
        s.hide('wt'); s.show('sg'); s.hl('bench');
        await s.wait(900, a);
        s.hl('bench', false);
        await l21Put(s, a, 'k2', [745, 210]);
        await l21Put(s, a, 'k1', [475, 210]);
      } },
    { text: 'Java uses this idea. Every object has a <b>monitor lock</b>. A synchronized method takes that lock automatically and releases it when it returns. And wait and notify act like the condition variable\'s wait and signal.',
      run(s) { s.hide('sg'); s.show('java'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'cv-vs-sem',
  title: 'Signal with nobody waiting: semaphore remembers, condition variable forgets',
  build(s) {
    s.tag('title', 400, 22, 'A signal comes FIRST (nobody waiting). A wait comes LATER.', 'title');
    s.area('L', 205, 185, 360, 220, 'SEMAPHORE  S', '');
    s.area('R', 595, 185, 360, 220, 'CONDITION VARIABLE  x', '');
    s.tag('sv', 205, 130, 'S = 0', 'big');
    s.tag('xv', 595, 130, 'no value, no memory', 'big');
    s.tag('l1', 205, 190, 'signal(S): nobody waiting → S = 1', 'note');
    s.tag('l2', 205, 245, 'later wait(S): S 1 → 0, goes ahead ✔', 'good');
    s.tag('r1', 595, 190, 'x.signal( ): nobody waiting → LOST', 'bad');
    s.tag('r2', 595, 245, 'later x.wait( ): blocks… may wait forever ✘', 'bad');
    s.tag('rule', 400, 335, 'Semaphore REMEMBERS a signal · condition variable FORGETS it', 'big');
    s.tag('loop', 400, 380, 'So: check the condition in a while loop, and wait only if it is still false', 'plain');
  },
  steps: [
    { text: 'Same story on both sides. A signal comes first, when nobody is waiting yet. A wait comes later. Watch what each one remembers.',
      run(s) { l21Show(s, ['title', 'L', 'R', 'sv', 'xv']); } },
    { text: '<b>Semaphore</b>: signal is called and nobody is waiting. S goes up from 0 to 1. The signal is <b>remembered</b>.',
      run(s) { s.show('l1'); s.setText('sv', 'S = 1'); s.hl('sv'); } },
    { text: 'Later, a process calls wait on S. S is 1, so it becomes 0, and the process goes ahead without blocking.',
      run(s) { s.hl('sv', false); s.show('l2'); s.setText('sv', 'S = 0'); } },
    { text: '<b>Condition variable</b>: signal is called and nobody is waiting. Nothing happens. The signal is simply <b>lost</b>, because a condition variable has no value to store it.',
      run(s) { s.show('r1'); s.hl('xv'); } },
    { text: 'Later, a process calls wait on x. It blocks and sleeps, waiting for a new signal that may never come.',
      run(s) { s.hl('xv', false); s.show('r2'); } },
    { text: 'So remember: a semaphore signal is remembered, but a condition variable signal is lost if nobody is waiting. That is why you check the condition in a while loop before waiting, as the Java documentation recommends.',
      run(s) { s.show('rule'); s.show('loop'); } },
  ]
},

];
