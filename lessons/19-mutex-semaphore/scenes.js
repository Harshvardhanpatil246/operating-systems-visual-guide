/* Lesson 19: Mutex and Semaphore: animated scenes
 * Every semaphore value shown here was checked with a small simulator that supports both
 * definitions: (a) busy waiting (S never below 0) and (b) blocking with a waiting queue
 * (S can go negative; |S| = number of waiting processes).
 */
const L19_COL = { T1: '#38bdf8', T2: '#a78bfa', T3: '#f87171', P1: '#38bdf8', P2: '#a78bfa', P3: '#4ade80', P4: '#fbbf24', P5: '#f472b6' };

/* Put an item at a point: jump there if hidden, glide there if already visible */
async function l19Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}
function l19Hide(s, ids) { ids.forEach(i => s.hide(i)); }
function l19Show(s, ids) { ids.forEach(i => s.show(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'mutex-key',
  title: 'Mutex: one washroom, one key',
  build(s) {
    s.tag('title', 400, 24, 'Mutex = a lock with ONE key', 'title');
    s.area('out', 200, 170, 300, 150, 'WAITING OUTSIDE', '');
    s.area('room', 590, 170, 300, 150, 'CRITICAL SECTION (shared data)', '');
    s.tag('free', 590, 268, '🔓 mutex: unlocked', 'good');
    s.tag('lk1', 590, 268, '🔒 mutex: locked by T1', 'note');
    s.tag('lk2', 590, 268, '🔒 mutex: locked by T2', 'note');
    ['T1', 'T2', 'T3'].forEach(t => s.packet('k' + t, '🧵 ' + t, L19_COL[t]));
    s.tag('recall', 400, 320, 'Lesson 18: only ONE thread may be in the critical section at a time', 'plain');
    s.tag('code', 400, 320, 'Entry section: lock()  →  critical section  →  exit section: unlock()', 'plain');
    s.tag('n1', 400, 360, 'T1 calls lock(): the mutex is free, so T1 locks it and goes in', 'good');
    s.tag('n2', 400, 360, 'T2 calls lock(): already locked, so T2 must WAIT outside', 'bad');
    s.tag('n3', 400, 360, 'T1 calls unlock() and leaves → the waiting T2 gets the lock', 'good');
    s.tag('n4', 400, 360, 'T3 tries unlock() on T2\'s lock: ✖ not allowed. Only the OWNER unlocks.', 'bad');
    s.tag('sum', 400, 395, 'One key · lock → critical section → unlock · the same thread unlocks', 'big');
  },
  steps: [
    { text: 'Recall Lesson 18. Two threads, T1 and T2, want to change the same shared data. That code is the <b>critical section</b>, and only one thread may be inside it at a time. How do we guard the door?',
      async run(s, a) {
        l19Show(s, ['title', 'out', 'room', 'recall']);
        await l19Go(s, a, 'kT1', [150, 180]); await l19Go(s, a, 'kT2', [240, 180]);
      } },
    { text: 'With a <b>mutex</b>. The word comes from <b>mutual exclusion</b>. Think of a washroom with only <b>one key</b>. Before the critical section, a thread calls <b>lock</b>. After it, the thread calls <b>unlock</b>.',
      run(s) { s.hide('recall'); s.show('code'); s.show('free'); } },
    { text: 'T1 calls lock. The mutex is free, so T1 takes the key, the mutex becomes locked, and T1 enters the critical section.',
      async run(s, a) {
        s.show('n1'); s.hide('free'); s.show('lk1'); s.hl('room');
        await l19Go(s, a, 'kT1', [590, 180]);
      } },
    { text: 'Now T2 calls lock. The mutex is already locked, so T2 must <b>wait</b> outside. Only one thread is inside, so mutual exclusion holds.',
      run(s) { s.hl('room', false); s.hide('n1'); s.show('n2'); } },
    { text: 'T1 finishes and calls unlock. It leaves, and the key is free again. The waiting thread, T2, now gets the lock and goes in.',
      async run(s, a) {
        s.hide('n2'); s.show('n3');
        await s.move('kT1', [s.p('kT1'), [700, 180]], 600, a); s.hide('kT1');
        s.hide('lk1'); s.show('lk2');
        await l19Go(s, a, 'kT2', [590, 180]);
      } },
    { text: 'A mutex has an <b>owner</b>. Here T2 locked it, so only T2 should unlock it. If another thread, T3, tries to unlock it, that is wrong. In Java, for example, this throws an error. This idea of <b>ownership</b> is the key difference from a semaphore.',
      async run(s, a) {
        s.hide('n3'); s.show('n4');
        await l19Go(s, a, 'kT3', [200, 180]);
        s.hl('lk2');
      } },
    { text: 'Remember: a mutex is a lock with one key. Lock, then the critical section, then unlock, and the <b>same thread</b> that locked it unlocks it.',
      run(s) { s.hl('lk2', false); s.hide('n4'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'wait-signal',
  title: 'Semaphore: a counter with two atomic operations',
  build(s) {
    s.tag('title', 400, 24, 'A semaphore is an integer S, used only through wait and signal', 'title');
    s.tag('sv', 400, 75, 'S = 1', 'big');
    s.tag('wdef', 205, 135, 'wait(S) = P(S): S − 1, wait if nothing is free', 'note');
    s.tag('sdef', 600, 135, 'signal(S) = V(S): S + 1, wake one waiter', 'good');
    s.area('cs', 590, 255, 300, 90, 'CRITICAL SECTION', '');
    ['P1', 'P2'].forEach(p => s.packet('k' + p, p, L19_COL[p]));
    s.tag('n1', 400, 335, 'P1: wait → S goes from 1 to 0 → P1 enters', 'good');
    s.tag('n2', 400, 335, 'P2: wait → S is 0, nothing free → P2 waits', 'bad');
    s.tag('n3', 400, 335, 'P1: signal → S becomes 1 → the waiting P2 takes it (S back to 0) and enters', 'good');
    s.tag('r1', 200, 210, 'P1 reads S = 1 …(switched out)', 'note');
    s.tag('r2', 200, 250, 'P2 reads S = 1 → goes in', 'note');
    s.tag('r3', 200, 290, 'P1 comes back, still sees 1 → goes in', 'note');
    s.tag('both', 400, 345, '✖ TWO in the critical section: a race condition inside the lock itself!', 'bad');
    s.tag('atom', 400, 390, 'So wait and signal are ATOMIC: one step that cannot be cut in half (done by the OS kernel)', 'good');
  },
  steps: [
    { text: 'A <b>semaphore</b> is simply an integer, called S. It was invented by Edsger Dijkstra. We give it a starting value, here 1, and after that we touch it <b>only</b> through two operations.',
      run(s) { l19Show(s, ['title', 'sv']); } },
    { text: 'The first operation is <b>wait</b>, also called <b>P</b>, or down. It means "I want one unit". It decreases S by 1. If nothing is free, the caller has to wait.',
      run(s) { s.show('wdef'); } },
    { text: 'The second is <b>signal</b>, also called <b>V</b>, or up. It means "I am giving one unit back". It increases S by 1, and if someone is waiting, it wakes one of them up.',
      run(s) { s.show('sdef'); } },
    { text: 'Let\'s see it. P1 calls wait. S goes from 1 to 0, and P1 enters the critical section.',
      async run(s, a) {
        s.show('cs'); s.show('n1');
        await l19Go(s, a, 'kP1', [120, 255]); await l19Go(s, a, 'kP2', [200, 255]);
        s.setText('sv', 'S = 0');
        await l19Go(s, a, 'kP1', [590, 265]);
      } },
    { text: 'Now P2 calls wait. S is 0, so nothing is free, and P2 must wait. In the simple textbook version, S just stays at 0 while P2 waits. You will see a second version soon.',
      run(s) { s.hide('n1'); s.show('n2'); s.hl('kP2'); } },
    { text: 'P1 finishes and calls signal. S becomes 1, so the waiting P2 can finish its wait, which makes S 0 again, and P2 enters.',
      async run(s, a) {
        s.hl('kP2', false); s.hide('n2'); s.show('n3');
        await s.move('kP1', [s.p('kP1'), [720, 265]], 500, a); s.hide('kP1');
        s.setText('sv', 'S = 1'); await s.wait(400, a); s.setText('sv', 'S = 0');
        await l19Go(s, a, 'kP2', [590, 265]);
      } },
    { text: 'Why must wait be one unbreakable step? Suppose it were not. P1 reads S equals 1 and is switched out. P2 also reads 1 and goes in. P1 comes back, still thinking S is 1, and also goes in.',
      async run(s, a) {
        l19Hide(s, ['n3', 'cs', 'kP1', 'kP2']); s.setText('sv', 'S = 1');
        s.show('r1'); await s.wait(500, a); s.show('r2'); await s.wait(500, a); s.show('r3');
      } },
    { text: 'Now two processes are in the critical section: the race condition is back, inside the lock itself. That is why wait and signal are <b>atomic</b>: each runs as one step that nobody can interrupt halfway. The operating system kernel guarantees this.',
      run(s) {
        s.setText('sv', 'S = 0'); s.show('cs'); s.at('kP1', [545, 265]); s.show('kP1'); s.at('kP2', [635, 265]); s.show('kP2'); s.hl('cs');
        s.show('both'); s.show('atom');
      } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'printers',
  title: 'Counting semaphore: 3 printers, 5 processes (blocking version)',
  build(s) {
    s.tag('title', 400, 22, 'Counting semaphore S = number of free printers', 'title');
    s.tag('sv', 400, 62, 'S = 3', 'big');
    [480, 600, 720].forEach((x, i) => s.node('pr' + i, x, 170, '🖨️', 'Printer ' + (i + 1), { w: 90, h: 60, iconSize: 28 }));
    s.area('q', 230, 300, 380, 80, 'WAITING QUEUE (asleep)', '');
    ['P1', 'P2', 'P3', 'P4', 'P5'].forEach(p => s.packet('k' + p, p, L19_COL[p]));
    s.tag('n1', 600, 300, 'P1, P2, P3: wait → S = 2, 1, 0', 'good');
    s.tag('n2', 600, 300, 'P4: wait → S = −1 → no printer → sleeps', 'bad');
    s.tag('n3', 600, 300, 'P5: wait → S = −2 → sleeps too', 'bad');
    s.tag('n4', 600, 300, 'P1: signal → S = −1 → wake P4', 'good');
    s.tag('n5', 600, 300, 'P2: signal → S = 0 → wake P5', 'good');
    s.tag('rule', 400, 370, 'S = −2 → 2 processes waiting (ignore the minus sign)', 'note');
    s.tag('sum1', 400, 365, 'Start value N = number of identical resources (printers, parking spots, connections)', 'good');
    s.tag('sum2', 400, 400, 'A binary semaphore is the special case with only 0 or 1', 'plain');
  },
  steps: [
    { text: 'An office has <b>3 printers</b> and 5 processes that want to print. A <b>counting semaphore</b> S starts at 3, the number of free printers. We use the blocking version, with a waiting queue.',
      async run(s, a) {
        l19Show(s, ['title', 'sv', 'pr0', 'pr1', 'pr2', 'q']);
        for (let i = 1; i <= 5; i++) await l19Go(s, a, 'kP' + i, [60, 70 + i * 32]);
      } },
    { text: 'P1, P2 and P3 each call wait. S goes 3, 2, 1, 0. Each one takes a printer.',
      async run(s, a) {
        s.show('n1');
        const X = [480, 600, 720];
        for (let i = 0; i < 3; i++) { s.setText('sv', 'S = ' + (2 - i)); await l19Go(s, a, 'kP' + (i + 1), [X[i], 115], 700); }
      } },
    { text: 'Now P4 calls wait. S becomes <b>minus 1</b>. That is less than 0, so no printer is free. P4 goes to sleep in the waiting queue.',
      async run(s, a) {
        s.hide('n1'); s.show('n2'); s.setText('sv', 'S = −1');
        await l19Go(s, a, 'kP4', [130, 312]);
      } },
    { text: 'P5 calls wait. S becomes <b>minus 2</b>, and P5 also sleeps in the queue, behind P4.',
      async run(s, a) {
        s.hide('n2'); s.show('n3'); s.setText('sv', 'S = −2');
        await l19Go(s, a, 'kP5', [200, 312]);
      } },
    { text: 'Here is the rule to remember. In the blocking version, when S is negative, its size tells you how many processes are waiting. S is minus 2, and exactly 2 processes, P4 and P5, are waiting.',
      run(s) { s.show('rule'); s.hl('q'); } },
    { text: 'P1 finishes and calls signal. S goes up to minus 1. It is still 0 or less, which means someone is waiting, so the semaphore wakes the first one, P4. P4 takes printer 1.',
      async run(s, a) {
        s.hl('q', false); s.hide('rule'); s.hide('n3'); s.show('n4');
        await s.move('kP1', [s.p('kP1'), [480, 60]], 500, a); s.hide('kP1');
        s.setText('sv', 'S = −1');
        await l19Go(s, a, 'kP4', [480, 115]);
        await l19Go(s, a, 'kP5', [130, 312], 500);
      } },
    { text: 'P2 finishes and calls signal. S goes up to 0, P5 wakes up and takes printer 2. The queue is empty, and S is 0: all 3 printers are busy, and nobody is waiting.',
      async run(s, a) {
        s.hide('n4'); s.show('n5');
        await s.move('kP2', [s.p('kP2'), [600, 60]], 500, a); s.hide('kP2');
        s.setText('sv', 'S = 0');
        await l19Go(s, a, 'kP5', [600, 115]);
      } },
    { text: 'So a counting semaphore starts at <b>N</b>, the number of identical resources: printers, parking spots, or database connections. A <b>binary</b> semaphore is the special case that only holds 0 or 1.',
      run(s) { s.hide('n5'); s.show('sum1'); s.show('sum2'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'busy-vs-block',
  title: 'Two ways to wait: spinning (busy waiting) or sleeping in a queue',
  build(s) {
    s.tag('title', 400, 22, 'How does a process wait when nothing is free?', 'title');
    s.area('L', 200, 170, 370, 230, 'VERSION (A): BUSY WAITING (SPIN)', '');
    s.area('R', 600, 170, 370, 230, 'VERSION (B): BLOCKING (SLEEP IN A QUEUE)', '');
    s.packet('lT', 'T2', L19_COL.T2);
    s.tag('lspin', 225, 110, '🔁 free yet? free yet? free yet?', 'bad');
    s.tag('lcpu', 200, 155, 'Keeps the CPU busy doing no useful work', 'plain');
    s.packet('rT', 'T2', L19_COL.T2);
    s.tag('rzz', 625, 110, '😴 sleeps in the waiting queue', 'good');
    s.tag('rcpu', 600, 155, 'The CPU runs other work meanwhile', 'plain');
    s.tag('lcode', 200, 250, 'wait: while S ≤ 0 do nothing; then S − 1', 'note');
    s.tag('rcode', 600, 250, 'wait: S − 1; if S < 0, sleep in the queue', 'note');
    s.tag('lS', 200, 100, 'S = 0', 'big');
    s.tag('rS', 600, 100, 'S = −3', 'big');
    ['C', 'D', 'E'].forEach((p, i) => { s.packet('l' + p, p, '#fbbf24'); s.packet('r' + p, p, '#fbbf24'); });
    s.tag('lst', 200, 190, '3 processes spinning, S stays 0', 'plain');
    s.tag('rst', 600, 190, '3 processes asleep, S = −3', 'plain');
    s.tag('pro1', 400, 315, 'Spin: no context switch → good for VERY short waits on multi-core CPUs', 'note');
    s.tag('pro2', 400, 352, 'Sleep: no CPU wasted → better for longer waits (but costs a context switch)', 'good');
    s.tag('same', 400, 315, 'Textbooks write the semaphore wait operation in these same two styles', 'plain');
    s.tag('ex', 400, 315, 'Same example in both: S = 2, five processes call wait, nobody signals', 'plain');
    s.tag('rule', 400, 360, 'Blocking version: S = −3 means 3 processes are waiting', 'big');
    s.tag('read', 400, 400, 'Exam tip: check which version the question uses (e.g. "non-negative semaphore" = version A)', 'note');
  },
  steps: [
    { text: 'When a lock is taken, or a semaphore is 0, how does a process wait? There are two styles.',
      run(s) { l19Show(s, ['title', 'L', 'R']); } },
    { text: 'Style A is <b>busy waiting</b>. The process keeps checking: free yet? free yet? It stays on the CPU, doing nothing useful. A lock that waits like this is called a <b>spinlock</b>.',
      run(s) { s.at('lT', [55, 110]); s.show('lT'); s.show('lspin'); s.show('lcpu'); } },
    { text: 'Style B is <b>blocking</b>. The process goes to sleep in a <b>waiting queue</b>, and the CPU runs other work. When the lock is released, the process is woken up.',
      run(s) { s.at('rT', [455, 110]); s.show('rT'); s.show('rzz'); s.show('rcpu'); } },
    { text: 'Which is better? Spinning needs no context switch, so it is good for <b>very short</b> waits on a multi-core computer. Sleeping wastes no CPU time, so it is better for <b>longer</b> waits, but going to sleep and waking up costs a context switch.',
      run(s) { s.show('pro1'); s.show('pro2'); } },
    { text: 'Textbooks write the semaphore wait operation in the same two styles. Version A: keep looping while S is 0 or less, then subtract 1. Version B: subtract 1 first, and if S drops below 0, sleep in the queue.',
      run(s) { l19Hide(s, ['pro1', 'pro2']); s.show('same'); s.show('lcode'); s.show('rcode'); } },
    { text: 'Same example in both. S starts at 2. Five processes call wait, and nobody signals. Two get in. In version A, S stays at 0 and three processes spin. In version B, S goes down to <b>minus 3</b>, and three processes sleep in the queue.',
      run(s) {
        l19Hide(s, ['same', 'lT', 'lspin', 'lcpu', 'rT', 'rzz', 'rcpu']); s.show('ex');
        s.show('lS'); s.show('rS'); s.show('lst'); s.show('rst');
        ['C', 'D', 'E'].forEach((p, i) => { s.at('l' + p, [130 + i * 70, 145]); s.show('l' + p); s.at('r' + p, [530 + i * 70, 145]); s.show('r' + p); });
      } },
    { text: 'So, in the blocking version, a negative value tells you how many are waiting: minus 3 means 3 waiting. Always check which version a question uses. If it says "non-negative semaphore", that is version A.',
      run(s) { s.hide('ex'); s.show('rule'); s.show('read'); s.hl('rS'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'ordering',
  title: 'Semaphore for ordering: run B only after A (S starts at 0)',
  build(s) {
    s.tag('title', 400, 22, 'P2\'s step B must run only AFTER P1\'s step A', 'title');
    s.tag('sv', 400, 66, 'S = 0', 'big');
    s.tag('ex', 400, 66, 'Example: print the file (B) only after the download finishes (A)', 'plain');
    s.bar('l1', 90, 150, 100, 44, 'P1', '#0369a1');
    s.bar('l2', 90, 260, 100, 44, 'P2', '#6d28d9');
    s.bar('a', 270, 150, 140, 44, 'A', '#334155');
    s.bar('sig', 450, 150, 150, 44, 'signal(S)', '#15803d');
    s.bar('wt', 270, 260, 150, 44, 'wait(S)', '#b45309');
    s.bar('b', 450, 260, 140, 44, 'B', '#334155');
    s.tag('c1', 400, 330, 'Case 1: P2 arrives first', 'plain');
    s.tag('c2', 400, 330, 'Case 2: P1 arrives first', 'plain');
    s.tag('s2a', 660, 260, '😴 S is 0 → P2 waits', 'note');
    s.tag('s1a', 660, 150, '✔ A done → signal', 'good');
    s.tag('s2b', 660, 260, '✔ woken → B runs', 'good');
    s.tag('s1b', 660, 150, '✔ A done → signal → S = 1', 'good');
    s.tag('s2c', 660, 260, '✔ S 1 → 0, passes at once → B', 'good');
    s.tag('ok', 400, 365, 'Either way, B runs after A ✔', 'good');
    s.tag('mx', 400, 345, 'A mutex can\'t do this: here P1 signals and P2 waits (no single owner)', 'note');
    s.tag('sum', 400, 395, 'Start 1 → one at a time · start N → N resources · start 0 → ordering', 'big');
  },
  steps: [
    { text: 'A semaphore can do a second job: <b>ordering</b>. Process P2 has a step B that must run only <b>after</b> process P1 finishes step A. For example, print a file only after its download finishes.',
      run(s) { l19Show(s, ['title', 'ex', 'l1', 'l2', 'a', 'b']); } },
    { text: 'Use a semaphore S that starts at <b>0</b>. P1 does A, then signal. P2 does wait first, then B.',
      run(s) { s.hide('ex'); l19Show(s, ['sv', 'sig', 'wt']); } },
    { text: 'Case 1: P2 arrives first. It calls wait, but S is 0, so P2 has to wait.',
      run(s) { s.show('c1'); s.hl('wt'); s.show('s2a'); } },
    { text: 'P1 runs A, then calls signal. That wakes P2, and B runs. B came after A.',
      async run(s, a) {
        s.hl('wt', false); s.hl('a'); await s.wait(400, a); s.hl('a', false); s.hl('sig'); s.show('s1a');
        await s.wait(400, a); s.hl('sig', false); s.hide('s2a'); s.show('s2b'); s.hl('b');
      } },
    { text: 'Case 2: P1 arrives first. It runs A and calls signal, so S becomes 1. Nobody is waiting yet.',
      run(s) { l19Hide(s, ['c1', 's1a', 's2b']); s.hl('b', false); s.show('c2'); s.setText('sv', 'S = 1'); s.show('s1b'); } },
    { text: 'Later, P2 calls wait. S goes from 1 to 0, so P2 passes immediately and runs B. Again, B ran after A. Either way, the order is guaranteed.',
      run(s) { s.setText('sv', 'S = 0'); s.show('s2c'); s.show('ok'); s.hl('b'); } },
    { text: 'A mutex cannot do this job, because here one process signals and a different process waits. There is no single owner. Remember the starting values: 1 for one at a time, N for N resources, and 0 for ordering.',
      run(s) { s.hl('b', false); l19Hide(s, ['ok', 'c2']); s.show('mx'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'numerical',
  title: 'The classic numerical: final value and blocked processes',
  build(s) {
    s.tag('title', 400, 22, 'GATE 1992: a counting semaphore is 7. Then 20 P and 15 V operations complete.', 'title');
    s.tag('f', 400, 62, 'Final value = initial − (number of P) + (number of V)', 'note');
    s.tag('ord', 400, 98, 'Each P is −1 and each V is +1, so the order does not matter', 'plain');
    s.tag('sv', 400, 145, 'S = 7', 'big');
    s.tag('s1', 400, 195, 'Step 1: start → S = 7');
    s.tag('s2', 400, 232, 'Step 2: 20 P → 7 − 20 = −13   (at that moment 13 would be waiting)');
    s.tag('s3', 400, 269, 'Step 3: 15 V → −13 + 15 = 2');
    s.tag('ans', 400, 312, 'Answer: 2   (the options were 42, 2, 7, 12)', 'good');
    s.tag('e1', 400, 195, 'Example 2: S = 2. Five processes call wait. Nobody signals.');
    s.tag('e2', 400, 232, '2 − 5 = −3 → blocking version: 3 processes are blocked');
    s.tag('e3', 400, 269, 'Busy-waiting version: S stays 0, and the same 3 are spinning', 'plain');
    s.tag('g1', 400, 195, 'GATE 2016: non-negative S. 20 P and 12 V in some order.');
    s.tag('g2', 400, 232, 'Largest start value x so that at least one P stays blocked?');
    s.tag('g3', 400, 269, 'Units available = x + 12. All 20 P finish only if x + 12 ≥ 20, so x ≥ 8');
    s.tag('g4', 400, 312, 'So at least one P stays blocked when x ≤ 7 → answer 7', 'good');
    s.tag('chk', 400, 352, 'Check: x = 7 → 19 P finish, 1 blocked ✔ · x = 8 → all 20 finish', 'plain');
  },
  steps: [
    { text: 'The most common semaphore numerical. This one is from gate 1992. A counting semaphore has the value 7. Then 20 P operations and 15 V operations are completed. What is the final value?',
      run(s) { s.show('title'); s.show('sv'); } },
    { text: 'Every P, or wait, subtracts 1. Every V, or signal, adds 1. So the final value is the initial value, minus the number of P operations, plus the number of V operations. The order does not matter.',
      run(s) { s.show('f'); s.show('ord'); } },
    { text: 'Step 1: we start at 7. Step 2: twenty P operations take it to 7 minus 20, which is <b>minus 13</b>. In the blocking version, 13 processes would be waiting at that moment.',
      async run(s, a) { s.show('s1'); await s.wait(500, a); s.show('s2'); s.setText('sv', 'S = −13'); } },
    { text: 'Step 3: fifteen V operations take it to minus 13 plus 15, which is <b>2</b>. The answer is 2.',
      run(s) { s.show('s3'); s.setText('sv', 'S = 2'); s.show('ans'); s.hl('sv'); } },
    { text: 'Now the "how many are blocked" pattern. S is 2, five processes call wait, and nobody signals. 2 minus 5 is minus 3. In the blocking version, that means <b>3 processes are blocked</b>. In the busy-waiting version, S stays 0, and the same 3 are spinning.',
      run(s) {
        s.hl('sv', false); l19Hide(s, ['s1', 's2', 's3', 'ans', 'title']);
        s.setText('sv', 'S = −3'); l19Show(s, ['e1', 'e2', 'e3']);
      } },
    { text: 'A harder one, from gate 2016. The semaphore can never go below 0. There are 20 P and 12 V operations in some order. What is the largest starting value x so that at least one P stays blocked?',
      run(s) { l19Hide(s, ['e1', 'e2', 'e3']); s.setText('sv', 'S = x ?'); s.show('g1'); s.show('g2'); } },
    { text: 'Each P needs one unit. The total units available are x, plus one from each of the 12 V operations. All 20 P operations can finish only if x plus 12 is at least 20, so x is at least 8. So at least one P stays blocked when x is 7 or less. The answer is <b>7</b>.',
      run(s) { s.show('g3'); s.show('g4'); s.show('chk'); s.setText('sv', 'x = 7'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'mutex-vs-sem',
  title: 'Mutex vs semaphore: the most asked question',
  build(s) {
    s.tag('title', 400, 22, 'Mutex vs semaphore', 'title');
    s.area('M', 205, 175, 370, 250, 'MUTEX  🔑', '');
    s.area('S', 595, 175, 370, 250, 'SEMAPHORE  🔢', '');
    const rows = [
      ['A lock with one key', 'A counter (S) with wait and signal'],
      ['Locking mechanism', 'Signalling mechanism'],
      ['Owner: only the locker unlocks', 'No owner: any process can signal'],
      ['One thread at a time', 'Binary: 1 at a time · counting: up to N'],
      ['Cannot do "B only after A"', 'Start at 0 → "B only after A"'],
    ];
    rows.forEach(([m, sm], i) => { s.tag('m' + i, 205, 102 + i * 40, m); s.tag('s' + i, 595, 102 + i * 40, sm); });
    s.tag('bin', 400, 335, 'A binary semaphore CAN be used like a mutex, but it has NO owner', 'note');
    s.tag('line', 400, 385, 'Interview line: mutex = locking with ownership · semaphore = signalling, no ownership', 'good');
  },
  steps: [
    { text: 'The most asked question: what is the difference between a mutex and a semaphore? A mutex is a lock with one key. A semaphore is a counter, used through wait and signal.',
      run(s) { l19Show(s, ['title', 'M', 'S', 'm0', 's0']); } },
    { text: 'A mutex is a <b>locking</b> mechanism. A semaphore is a <b>signalling</b> mechanism.',
      run(s) { s.show('m1'); s.show('s1'); } },
    { text: 'The biggest difference is <b>ownership</b>. Only the thread that locked a mutex should unlock it. A semaphore has no owner: any process can call signal.',
      run(s) { s.show('m2'); s.show('s2'); s.hl('M'); s.hl('S'); } },
    { text: 'A mutex lets one thread in at a time. A binary semaphore also lets one in, and a counting semaphore lets up to N in.',
      run(s) { s.hl('M', false); s.hl('S', false); s.show('m3'); s.show('s3'); } },
    { text: 'Because it has no owner, a semaphore that starts at 0 can order two processes: B only after A. A mutex cannot do that.',
      run(s) { s.show('m4'); s.show('s4'); } },
    { text: 'So is a binary semaphore the same as a mutex? Not exactly. It <b>can be used like</b> a mutex, since it lets one in at a time, but it has <b>no owner</b>, so any process can signal it.',
      run(s) { s.show('bin'); } },
    { text: 'Say it like this in an interview: a mutex is a locking mechanism with ownership. A semaphore is a signalling mechanism without ownership.',
      run(s) { s.show('line'); } },
  ]
},
];
