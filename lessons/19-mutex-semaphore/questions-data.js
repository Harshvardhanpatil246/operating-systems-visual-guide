/* Lesson 19 question bank: Mutex and Semaphore.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page):
 *   - wait(S) = P(S) subtracts 1, signal(S) = V(S) adds 1: final = initial − (number of P) + (number of V)
 *   - "how many blocked" uses the blocking version (S can go negative; |S| = number waiting) unless the question says otherwise
 * Every numerical answer was checked with a small semaphore simulator (both versions) and by hand.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate)';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_DEL = 'placementpreparation.io: Deloitte interview questions page (Operating Systems topic lists "semaphores, mutex locks")';
const SRC_TBC = 'Testbook: "Counting Semaphores MCQ Quiz" page';
const SRC_TBB = 'Testbook: "Binary Semaphores MCQ Quiz" page';
const SRC_EX = 'questions.examside.com: GATE CSE ';
const QBANK = {
  lesson: 'Lesson 19: Mutex and Semaphore',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP, scene: 'semaphore', q: 'What are semaphores, and why are they used?',
        a: 'A semaphore is an integer variable that is accessed only through two atomic operations, wait() (P) and signal() (V). It is used to control access to shared resources and prevent race conditions: for mutual exclusion (start at 1), to manage N identical resources (start at N, counting semaphore) and to order processes (start at 0).' },
      { type: 'w', tag: 'verified', src: SRC_PP + '; also ' + SRC_DEL, scene: 'differences', q: 'What is the difference between a mutex and a semaphore?',
        a: 'A mutex is a locking mechanism with ownership: only the thread that locked it can unlock it, and only one thread holds it at a time (lock/unlock). A semaphore is a signalling mechanism without ownership: an integer changed by wait (−1, wait if nothing free) and signal (+1, wake one waiter); any process can signal it. Semaphores can be binary (0/1) or counting (0..N), and a semaphore starting at 0 can order processes.' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'semaphore', q: 'What are semaphores, and how are they used in process synchronization?',
        a: 'A semaphore S is a shared integer changed only by atomic wait/signal. Before the critical section a process calls wait(S) (entry section); after it, signal(S) (exit section). With S = 1 only one process is in the critical section; with S = N up to N processes use N identical resources; with S = 0 one process waits until another signals (ordering).' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'mutex', q: 'What is mutual exclusion, and why is it important in process synchronization?',
        a: 'Mutual exclusion means at most one process/thread is inside the critical section at a time. It is important because if two threads change shared data at once, the result can be wrong (race condition). A mutex, or a semaphore initialised to 1, provides it.' },
      { type: 'w', tag: 'core', scene: 'mutex', q: 'What is a mutex?',
        a: 'A mutex (MUTual EXclusion lock) is a lock with two states, locked and unlocked. A thread calls lock()/acquire() before the critical section and unlock()/release() after it. If it is already locked, other threads wait. Only the thread that locked it (the owner) should unlock it.' },
      { type: 'w', tag: 'core', scene: 'semaphore', q: 'What are wait() and signal()? What are P and V?',
        a: 'wait(S), also called P(S) or down: decrease S by 1; if no unit is free, the caller waits. signal(S), also called V(S) or up: increase S by 1 and wake one waiting process if there is any. P and V come from Dutch words used by Dijkstra. Both operations are atomic.' },
      { type: 'w', tag: 'core', scene: 'counting', q: 'What is the difference between a binary semaphore and a counting semaphore?',
        a: 'Binary semaphore: value only 0 or 1, usually starts at 1, used for mutual exclusion (one at a time) or simple signalling. Counting semaphore: value 0..N, starts at N = number of identical resources (e.g. 3 printers, 5 database connections), lets up to N processes in at once.' },
      { type: 'w', tag: 'core', scene: 'twodefs', q: 'What is busy waiting? What is a spinlock?',
        a: 'Busy waiting means a process keeps running a loop that checks a condition ("is the lock free yet?"), using CPU time but doing no useful work. A spinlock is a lock whose waiting threads busy-wait (spin) instead of sleeping.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q58 "What is a Critical Section?")', scene: 'mutex', q: 'What is a critical section, and how do a mutex and a semaphore protect it?',
        a: 'The critical section is the part of the code that accesses shared data; only one process/thread may run it at a time. Mutex: lock() in the entry section, unlock() in the exit section. Semaphore (S = 1): wait(S) in the entry section, signal(S) in the exit section.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q59 "Name the Synchronization Techniques.")', scene: 'differences', q: 'Name the synchronization techniques.',
        a: 'Mutex locks, semaphores (binary and counting), condition variables, and file locks; also monitors (Lesson 21) and software solutions such as Peterson\'s algorithm, plus hardware instructions such as test-and-set.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'semaphore', q: 'Why must wait() and signal() be atomic?',
        a: 'If wait() could be interrupted between reading S and changing it, two processes could both read S = 1 and both enter the critical section. That is a race condition inside the semaphore itself. Atomic means each operation runs as one indivisible step (the OS kernel guarantees it), so this cannot happen.' },
      { type: 'w', tag: 'core', scene: 'mutex', q: 'What does "ownership" of a mutex mean, and why does it matter?',
        a: 'The thread that locked the mutex owns it, and only that thread should unlock it. It prevents another thread from accidentally letting someone into the critical section. Java\'s ReentrantLock throws IllegalMonitorStateException if a non-owner calls unlock(); POSIX error-checking mutexes return EPERM. A semaphore has no owner.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q38 advantages, Q62 drawbacks)', scene: 'differences', q: 'What are the advantages and drawbacks of semaphores?',
        a: 'Advantages: prevent race conditions, give mutual exclusion, count identical resources, order processes, simple to use. Drawbacks: wrong order or a missing wait/signal can cause deadlock or break mutual exclusion; hard to debug in large programs; priority inversion; the simple (busy-waiting) version wastes CPU.' },
      { type: 'w', tag: 'core', scene: 'twodefs', q: 'Spinlock vs blocking (sleeping) lock: which is better, and when?',
        a: 'Spinlock: the waiter keeps checking on the CPU. No context switch, so it is good when the critical section is very short and there are multiple cores. Blocking lock: the waiter sleeps in a queue and the CPU runs other work; no CPU is wasted, but sleeping and waking cost a context switch, so it is better for longer waits. On a single CPU, spinning only wastes the time slice.' },
      { type: 'w', tag: 'core', scene: 'twodefs', q: 'Explain the two textbook definitions of wait() and signal().',
        a: '(a) Busy-waiting version: wait: while (S <= 0) do nothing; S--. signal: S++. S never goes below 0. (b) Blocking version: wait: S--; if (S < 0) put the process in the queue and block. signal: S++; if (S <= 0) wake one process from the queue. S can go negative, and |S| = number of waiting processes.' },
      { type: 'w', tag: 'core', scene: 'twodefs', q: 'In the blocking implementation, what does a negative semaphore value mean?',
        a: 'Its magnitude is the number of processes waiting (blocked) on the semaphore. Example: S = −3 means 3 processes are in its waiting queue. (Because wait() decreases S before checking.)' },
      { type: 'w', tag: 'core', scene: 'ordering', q: 'How do you use a semaphore so that statement B in P2 runs only after statement A in P1?',
        a: 'Use S initialised to 0. P1: A; signal(S). P2: wait(S); B. If P2 comes first, wait finds S = 0 and P2 waits until P1 signals. If P1 comes first, S becomes 1 and P2\'s wait passes at once. Either way, B runs after A.' },
      { type: 'w', tag: 'core', scene: 'ordering', q: 'Why can\'t a mutex be used for ordering ("B after A") like a semaphore can?',
        a: 'In ordering, one process (P1) releases/signals and a different process (P2) waits. A mutex must be unlocked by the same thread that locked it (ownership). A semaphore has no owner, so P1 can signal and P2 can wait.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q99)', scene: 'interview', q: 'What happens if a non-recursive mutex is locked more than once (by the same thread)?',
        a: 'The thread blocks waiting for itself, because the mutex is already locked (by itself): a self-deadlock. A recursive (reentrant) mutex, such as Java\'s ReentrantLock or Python\'s RLock, allows the owner to lock again; it must unlock once per lock.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q63)', scene: 'interview', q: 'How does the OS implement fairness in semaphore-based synchronization to avoid starvation?',
        a: 'It keeps waiting processes in a FIFO queue, so signal() wakes the process that has waited longest. That bounds the waiting time. The semaphore itself does not guarantee no starvation: it depends on how the queue is implemented (e.g. a LIFO queue could starve a process).' },
    ]},

    { title: 'C. Mutex vs semaphore: comparisons', note: 'The most asked area. Learn the ownership point perfectly.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Is a binary semaphore the same as a mutex?',
        a: 'Not exactly. Both allow one at a time, so a binary semaphore can be used like a mutex (OSTEP and the Java docs call a semaphore used as a lock a binary semaphore). But a mutex has ownership (only the locker unlocks) and a semaphore has none (Java docs: it "can be released by a thread other than the owner"). A binary semaphore can also be used for signalling.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare mutex, binary semaphore and counting semaphore on: values, ownership, how many at once, purpose.',
        a: 'Mutex: locked/unlocked; owned; 1 at a time; mutual exclusion. Binary semaphore: 0/1; not owned; 1 at a time; mutual exclusion or signalling. Counting semaphore: 0..N; not owned; up to N at a time; managing N identical resources.' },
      { type: 'w', tag: 'core', scene: 'counting', q: 'When would you choose a counting semaphore instead of a mutex? Give two examples.',
        a: 'When there are N identical resources and up to N users can use them at once. Examples: a pool of 5 database connections (S = 5), 3 printers (S = 3), at most 10 parallel downloads (S = 10), 5 parking spots.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Give one real-life analogy each for a mutex, a counting semaphore and a signalling semaphore.',
        a: 'Mutex: a single washroom key; whoever takes it goes in and the same person returns it. Counting semaphore: a parking lot board showing free spots; entering = wait (−1), leaving = signal (+1). Signalling semaphore: a food app\'s "out for delivery" step waits until the restaurant signals "food ready".' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Name the mutex and semaphore tools in Java, Python and C (POSIX).',
        a: 'Java: synchronized, ReentrantLock (lock/unlock), java.util.concurrent.Semaphore (acquire/release). Python: threading.Lock, RLock, Semaphore, BoundedSemaphore (acquire/release or "with"). C/POSIX: pthread_mutex_lock / pthread_mutex_unlock; sem_wait / sem_post.' },
    ]},

    { title: 'D. Numericals (final value and blocked processes)', note: 'Final value = initial − (number of P) + (number of V). Blocked count uses the blocking version unless the question says otherwise. Every answer was checked with a simulator and by hand.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1992 (answer B); also GATE Overflow Q564 (accepted answer B)', scene: 'numerical', q: 'GATE CS 1992. At a particular time of computation, the value of a counting semaphore is 7. Then 20 P operations and 15 V operations were completed on this semaphore. The resulting value of the semaphore is:', opts: ['42', '2', '7', '12'], ans: 1,
        a: '2. Start 7. 20 P → 7 − 20 = −13. 15 V → −13 + 15 = 2.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1998 (answer B)', scene: 'numerical', q: 'GATE CS 1998. A counting semaphore was initialized to 10. Then 6 P (wait) operations and 4 V (signal) operations were completed on this semaphore. The resulting value of the semaphore is:', opts: ['0', '8', '10', '12'], ans: 1,
        a: '8. 10 − 6 + 4 = 8.' },
      { type: 'w', tag: 'verified', src: 'Testbook: GATE CS 2016 Official Paper Shift 2 question page (answer 7); listed as GATE CSE 2016 Set 2 on examside', scene: 'numerical', q: 'GATE CS 2016. Consider a non-negative counting semaphore S. The operation P(S) decrements S, and V(S) increments S. During an execution, 20 P(S) operations and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ___',
        a: '7. S can never go below 0, so each P needs one unit. Units available in total = x + 12. All 20 P can finish only if x + 12 ≥ 20, i.e. x ≥ 8. So at least one P stays blocked when x ≤ 7. Largest = 7. (Testbook: final value −1 ≥ x − 20 + 12 → x ≤ 7.) Check: x = 7 → 19 finish, 1 blocked.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 8)', scene: 'numerical', q: 'At a particular time of computation, the value of a counting semaphore is 7. Then 20 P operation and x V operations were completed on this semaphore. If the final value of the semaphore is 5, x will be', opts: ['18', '22', '15', '13'], ans: 0,
        a: '18. 5 = 7 − 20 + x → x = 18.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 9)', scene: 'numerical', q: 'A counting semaphore was initialized to 8. Then 12 P (wait) operations and 7 V (signal) operations were completed on this semaphore. The resulting value of semaphore is -', opts: ['4', '3', '1', '5'], ans: 1,
        a: '3. 8 − 12 + 7 = 3.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 11)', scene: 'numerical', q: 'A counting semaphore is initialized to 8. 3 wait() operations and 4 signal() operations are applied. Find the current value of semaphore variable.', opts: ['9', '5', '1', '4'], ans: 0,
        a: '9. 8 − 3 + 4 = 9.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 15)', scene: 'numerical', q: 'At a particular time of computation, the value of a counting semaphore is 10. Then 12 P operations and "x" V operations were performed on this semaphore. If the final value of semaphore is 7, x will be:', opts: ['8', '9', '10', '11'], ans: 1,
        a: '9. 7 = 10 − 12 + x → x = 9.' },
      { type: 'w', tag: 'new', scene: 'counting', q: 'A counting semaphore S = 3 guards 3 printers. P1, P2, P3, P4, P5 call wait(S) in that order; then P1 and P2 call signal(S). Using the blocking version, give S after every operation and the waiting queue at the end of the 5 waits.',
        a: 'Waits: S = 2, 1, 0, −1 (P4 blocks), −2 (P5 blocks). Queue after the 5 waits: P4, P5 (|−2| = 2 waiting). P1 signal: S = −1, wakes P4. P2 signal: S = 0, wakes P5. Final S = 0, nobody waiting. (Busy-waiting version: S stays 0 during steps 4–5 and P4, P5 spin; final S = 0 too.)' },
      { type: 'w', tag: 'new', scene: 'twodefs', q: 'S = 2. Five different processes each call wait(S); nobody calls signal(S). (a) Blocking version: final S and number blocked? (b) Busy-waiting version: final S and number stuck?',
        a: '(a) 2 − 5 = −3 → 3 processes blocked. (b) S stays 0 (it never goes below 0); the same 3 processes are spinning. In both versions 2 got in and 3 wait; only the value of S looks different.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'A counting semaphore is initialised to 4. Then 9 P operations (each by a different process) and 3 V operations are done. (a) Final value (blocking version)? (b) How many processes are blocked? (c) Busy-waiting version, with all P\'s first: final S and number still spinning?',
        a: '(a) 4 − 9 + 3 = −2. (b) 2 blocked. (c) After 4 P\'s S = 0 and 5 spin; each V gives its unit to one spinner, so S stays 0; 2 are still spinning.' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'A semaphore (blocking version) starts at 5. Eight different processes call wait() and then two signal() operations are done. How many processes are still blocked?', opts: ['0', '1', '2', '3'], ans: 1,
        a: '1. 5 − 8 + 2 = −1 → |−1| = 1 blocked.' },
      { type: 'mcq', tag: 'new', scene: 'counting', q: 'A binary semaphore mutex = 1. P1, P2 and P3 call wait(mutex) in that order, then P1 calls signal(mutex). Blocking version: what is the value of mutex now, and who is still waiting?', opts: ['0, nobody', '−1, P3', '−2, P2 and P3', '1, nobody'], ans: 1,
        a: '−1, P3. Waits: 0 (P1 in), −1 (P2 waits), −2 (P3 waits). P1\'s signal: −1 and P2 is woken and enters. P3 is still waiting.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBB + ' (Question 11)', scene: 'numerical', q: 'The value of a counting semaphore goes from 10 to 7. Which operations could have done this?', opts: ['3 V operations', '3 P operations', '5 V and 2 P operations', '2 V and 6 P operations'], ans: 1,
        a: '3 P operations: each P subtracts 1, so a net change of −3 needs 3 more P than V. (Wording condensed from the Testbook page.)' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'counting', q: 'A website allows at most 3 file downloads at the same time. Which tool, which starting value? What happens to the 4th user? Should waiting users spin or sleep?',
        a: 'A counting semaphore initialised to 3. Each download does wait() before and signal() after. The 4th user\'s wait() finds nothing free and waits until a download finishes and signals. They should sleep (blocking), because a download can take seconds; spinning would waste CPU.' },
      { type: 'w', tag: 'new', scene: 'ordering', q: 'P1 prints "Hello", P2 prints "World". Make sure "Hello" is always printed first, using one semaphore. What goes wrong if S starts at 1?',
        a: 'S = 0. P1: print("Hello"); signal(S). P2: wait(S); print("World"). If P2 runs first, it waits; if P1 runs first, S becomes 1 and P2 passes. If S started at 1, P2\'s wait would pass immediately, so "World" could print before "Hello".' },
      { type: 'w', tag: 'new', scene: 'ordering', q: 'A programmer uses a semaphore initialised to 0 for mutual exclusion around a critical section. What happens? What about one initialised to 2?',
        a: 'Starting at 0: the first wait() already finds nothing free, so nobody ever enters (everyone waits). Starting at 2: two processes can be in the critical section together, so mutual exclusion is lost and the race condition returns. For mutual exclusion it must start at 1.' },
      { type: 'w', tag: 'new', scene: 'interview', q: 'Two processes use two semaphores S and Q (both 1). P0 does wait(S); wait(Q). P1 does wait(Q); wait(S). What can go wrong?',
        a: 'Deadlock: P0 gets S, P1 gets Q, then P0 waits for Q and P1 waits for S forever. The fix is to make every process take the semaphores in the same order (more in Module 5, Deadlocks).' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'In Java, why should unlock() be placed in a finally block?',
        a: 'If the critical section throws an exception, the code after it might not run, and the lock would stay locked forever, so every other thread would wait forever. The Java docs recommend: lock(); try { critical section } finally { unlock(); }.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Can any thread release a lock in Python and Java? Compare threading.Lock, RLock and ReentrantLock.',
        a: 'Python\'s plain threading.Lock is "not owned by a particular thread", and its release() "can be called from any thread". Python\'s RLock is owned and must be released by the thread that acquired it. Java\'s ReentrantLock is owned; a non-owner calling unlock() gets IllegalMonitorStateException. So "only the owner unlocks" is the mutex idea, but check each library.' },
      { type: 'w', tag: 'new', scene: 'interview', q: 'What is priority inversion, and how does it relate to locks?',
        a: '(Lesson 15) A high-priority task waits for a lock held by a low-priority task, while a medium-priority task keeps running, so the high-priority task is stuck. Fix: priority inheritance (the low task temporarily gets the high priority until it releases the lock). Example: Mars Pathfinder (1997).' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TBB + ' (Question 7)', scene: 'semaphore', q: 'The two atomic operations permitted on semaphores are ___ and ___.', opts: ['wait, stop', 'wait, hold', 'hold, signal', 'wait, signal'], ans: 3,
        a: 'wait and signal (also called P and V).' },
      { type: 'mcq', tag: 'verified', src: SRC_TBB + ' (Question 8)', scene: 'ordering', q: 'To allow only one process into its critical section, a binary semaphore is initialized to:', opts: ['0', '1', '2', '3'], ans: 1,
        a: '1. The first wait() makes it 0 and enters; the rest wait until signal(). (Wording condensed from the Testbook page.)' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 1)', scene: 'semaphore', q: 'Which operation typically increases a semaphore and can wake a waiting thread?', opts: ['wait()', 'signal()', 'sleep()', 'block()'], ans: 1,
        a: 'signal() (V): it adds 1 and wakes one waiting thread if there is any.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 2)', scene: 'semaphore', q: 'Which synchronization mechanism uses a counter?', opts: ['Semaphore', 'Mutex', 'Pipe', 'Register'], ans: 0,
        a: 'Semaphore: it is an integer counter. A mutex has only two states (locked/unlocked).' },
      { type: 'mcq', tag: 'verified', src: SRC_TBC + ' (Question 5; the page has a fifth option "both (1) and (2)", which is the keyed answer)', scene: 'semaphore', q: 'Semaphores are used to solve the problem of:', opts: ['Mutual exclusion only', 'Process synchronization only', 'Deadlock detection and recovery', 'Both mutual exclusion and process synchronization'], ans: 3,
        a: 'Both: mutual exclusion (S = 1) and process synchronization such as ordering (S = 0). They do not detect or recover from deadlock.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBB + ' (Question 2)', scene: 'interview', q: 'Which statements about semaphores are correct? I: Counting semaphores can represent multiple instances of a resource. II: Binary semaphores can enforce mutual exclusion. III: Wrong ordering of semaphore operations can cause deadlock. IV: Semaphores guarantee freedom from starvation.', opts: ['I, II and III only', 'I and IV only', 'II, III and IV only', 'I, II, III and IV'], ans: 0,
        a: 'I, II and III. IV is false: starvation depends on how the waiting queue is implemented. (Statements condensed from the Testbook page.)' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which statement is TRUE?', opts: ['Any thread can unlock a mutex, even if another thread locked it', 'A semaphore has an owner, just like a mutex', 'A counting semaphore initialised to N lets up to N processes use a resource at the same time', 'wait(S) increases the value of S'], ans: 2,
        a: 'A counting semaphore initialised to N allows up to N at once. A mutex should be unlocked only by its owner; a semaphore has no owner; wait() decreases S.' },
      { type: 'mcq', tag: 'mcq', scene: 'twodefs', q: 'In the blocking (waiting-queue) implementation, the value of a semaphore S is −3. This means:', opts: ['3 resources are free', '3 processes are waiting on S', 'The semaphore is broken', '3 processes are inside the critical section'], ans: 1,
        a: '3 processes are waiting: in the blocking version, |S| of a negative S = number of waiting processes.' },
      { type: 'mcq', tag: 'mcq', scene: 'twodefs', q: 'Busy waiting is best described as:', opts: ['A process sleeping in a queue until it is woken', 'A process repeatedly checking a condition while using the CPU', 'A process waiting for I/O to finish', 'A process waiting in the ready queue'], ans: 1,
        a: 'Repeatedly checking a condition in a loop, using CPU time without doing useful work. Spinlocks busy-wait.' },
      { type: 'mcq', tag: 'mcq', scene: 'twodefs', q: 'A spinlock is most suitable when:', opts: ['The critical section is long and there is one CPU', 'The critical section is very short and there are multiple cores', 'Processes must run in a fixed order', 'There are many identical resources'], ans: 1,
        a: 'Very short critical sections on multi-core machines: the lock is freed soon, and spinning avoids the cost of a context switch.' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.', qs: [
      { type: 'w', tag: 'verified', src: SRC_EX + '1990 (fill in the blank; answer "Kernel")', scene: 'gate', q: 'GATE CS 1990. Semaphore operations are atomic because they are implemented within the OS __________.',
        a: 'Kernel. The kernel runs wait/signal as indivisible operations (for example by briefly disabling interrupts on one CPU, or with atomic hardware instructions).' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1997 (answer D)', scene: 'gate', q: 'GATE CS 1997. Each process Pi, i = 1…9 is coded as: Repeat P(mutex) { critical section } V(mutex) Forever. The code for P10 is identical except that it uses V(mutex) in place of P(mutex). What is the largest number of processes that can be inside the critical section at any moment?', opts: ['1', '2', '3', 'None of the above'], ans: 3,
        a: 'None of the above: all 10 can be inside. The mutex starts at 1. P10 does V(mutex) when it enters, which lets one more process pass P(mutex) even though someone is inside. P10 keeps looping, so each of its V operations lets another process in.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2013 (answer D)', scene: 'gate', q: 'GATE CS 2013. A shared variable x, initialized to zero, is operated on by four concurrent processes W, X, Y, Z as follows. Each of the processes W and X reads x from memory, increments by one, stores it to memory, and then terminates. Each of the processes Y and Z reads x from memory, decrements by two, stores it to memory, and then terminates. Each process before reading x invokes the P operation (i.e., wait) on a counting semaphore S and invokes the V operation (i.e., signal) on the semaphore S after storing x to memory. Semaphore S is initialized to two. What is the maximum possible value of x after all processes complete execution?', opts: ['-2', '-1', '1', '2'], ans: 3,
        a: '2. S = 2 lets two processes be between P and V together, so updates can be lost. Schedule: W reads 0 (and waits before storing); Y and Z run fully (x = −4); W stores 1 (wiping out both decrements); X reads 1 and stores 2.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2023 (answer C)', scene: 'gate', q: 'GATE CS 2023. incr() { wait(s); X = X+1; signal(s); } and decr() { wait(s); X = X-1; signal(s); }. There are 5 threads each invoking incr once, and 3 threads each invoking decr once, on the same shared variable X. The initial value of X is 10. I-1: s is a binary semaphore initialized to 1. I-2: s is a counting semaphore initialized to 2. Let V1, V2 be the values of X at the end of execution of all the threads with implementations I-1, I-2, respectively. Which one of the following choices corresponds to the minimum possible values of V1, V2, respectively?', opts: ['15, 7', '7, 7', '12, 7', '12, 8'], ans: 2,
        a: '(12, 7). I-1: one at a time, so X = 10 + 5 − 3 = 12 always. I-2: two can be inside together. One decr reads 10 and pauses; all 5 incr run one by one beside it (X = 15); the paused decr writes 9, wiping out all 5 increments; the other 2 decr give 7. X cannot go lower, because a decrement can only be lost, never doubled.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2021 Set 1 (answer A, B, C)', scene: 'gate', q: 'GATE CS 2021 (Set 1), multiple correct. S is a semaphore initialized to 5 and counter is a shared variable initialized to 0; the increment is not atomic. void parop(void) { wait(S); wait(S); counter++; signal(S); signal(S); }. If five threads execute parop concurrently, which are possible? (A) There is a deadlock involving all the threads. (B) The value of counter is 5 after all the threads successfully complete the execution of parop. (C) The value of counter is 1 after all the threads successfully complete the execution of parop. (D) The value of counter is 0 after all the threads successfully complete the execution of parop.',
        a: 'A, B and C. (A) All five pass the first wait (S 5 → 0) and all block on the second: deadlock. (B) Run one after another: counter = 5. (C) T1 reads 0 and is paused; T2–T5 finish (counter = 4); T1 writes 1. (D) Impossible: every write stores (value read) + 1 ≥ 1.' },
    ]},
  ],
};
