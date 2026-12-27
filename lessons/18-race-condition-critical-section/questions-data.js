/* Lesson 18 question bank: Race Condition and Critical Section.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Convention in every numerical (unless a question says a statement is atomic):
 *   x = x + k is done as load → compute → store, and a switch can happen between any two steps.
 * Every final-value answer was checked with a small program that tries every possible order, and by hand.
 */
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_TB_RC = 'Testbook: "Race Condition MCQ Quiz" page';
const SRC_TB_CS = 'Testbook: "Critical Section MCQ Quiz" page';
const SRC_TB_ME = 'Testbook: "Mutual Exclusion MCQ Quiz" page';
const QBANK = {
  lesson: 'Lesson 18: Race Condition and Critical Section',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q15)', scene: 'race', q: 'What is a race condition, and how can it be avoided?',
        a: 'A race condition occurs when two or more threads/processes access the same shared data concurrently (at least one writes) and the final result depends on the timing/order in which they run. Avoid it by making the code that uses the shared data a critical section protected by mutual exclusion: a mutex lock, semaphore, monitor, or an atomic operation.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q58)', scene: 'cs', q: 'What is a Critical Section?',
        a: 'A part of a program where shared data or resources are accessed. Only one process or thread should execute its critical section at a time, to prevent data inconsistency and race conditions.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q17)', scene: 'requirements', q: 'What is mutual exclusion, and why is it important in process synchronization?',
        a: 'Mutual exclusion means that if one process is executing in its critical section, no other process can be executing in its critical section. It is important because without it two processes can update shared data at the same time and corrupt it (race condition, lost update).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q65)', scene: 'requirements', q: 'Define the term Bounded Waiting.',
        a: 'After a process has requested to enter its critical section, there is a limit (bound) on the number of times other processes are allowed to enter their critical sections before that request is granted. It prevents indefinite waiting (starvation).' },
      { type: 'w', tag: 'core', scene: 'requirements', q: 'What is the progress requirement of a critical-section solution?',
        a: 'If no process is in its critical section and some processes want to enter, then only the processes that are not in their remainder sections take part in deciding who enters next, and this decision cannot be postponed indefinitely. In short: if the CS is free and someone wants it, someone gets in; a process that is not interested cannot block others.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is synchronization, and why is it needed?',
        a: 'Synchronization means controlling when threads or processes use shared data so that they do not spoil each other\'s work. It is needed because threads share memory, the OS can preempt a thread between any two instructions, and on multicore CPUs threads run at the same instant; without coordination, shared data can become inconsistent.' },
      { type: 'w', tag: 'core', scene: 'cs', q: 'What are the entry section, exit section and remainder section?',
        a: 'Entry section: code before the critical section where the process asks permission to enter (it waits here if another is inside). Exit section: code after the critical section where it announces it has left (releases the lock), so a waiting process can enter. Remainder section: the rest of the code, which does not touch shared data.' },
      { type: 'w', tag: 'core', scene: 'cs', q: 'What is the critical section problem?',
        a: 'Designing the entry and exit sections (a protocol) so that processes sharing data can use their critical sections correctly: the solution must satisfy mutual exclusion, progress and bounded waiting.' },
      { type: 'w', tag: 'core', scene: 'race', q: 'What does "atomic" mean? Is count++ atomic?',
        a: 'An atomic operation runs completely without being interrupted in the middle: all of it or none of it. count++ is NOT atomic: the CPU does it as three steps (load count into a register, add 1, store it back), and a context switch can happen between the steps.' },
      { type: 'w', tag: 'core', scene: 'race', q: 'What is a "lost update"?',
        a: 'When two threads read the same old value of shared data, both compute a new value, and the second store overwrites the first, so one update disappears. Example: two count++ from 50 end at 51 instead of 52.' },
    ]},

    { title: 'B. Why / how and differences: interview follow-ups', note: 'Questions interviewers ask after the definition.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q66)', scene: 'interrupts', q: 'What are the solutions to the Critical Section Problem?',
        a: 'Software solutions such as Peterson\'s algorithm; hardware instructions such as test-and-set or compare-and-swap; and OS/language tools such as semaphores (wait/signal), mutex locks and monitors. They are taught in Lessons 19–21.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q71)', scene: 'relevance', q: 'What are the issues related to concurrency?',
        a: 'Non-atomic operations that can be interrupted midway; race conditions (the outcome depends on which process gets to a point first); blocking (processes waiting for resources); starvation (a process never gets service); deadlock (processes blocked waiting for each other).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q59)', scene: 'interrupts', q: 'Name the Synchronization Techniques.',
        a: 'Mutex (only one thread accesses a resource at a time), semaphores (control access using signalling), condition variables (wait until a condition becomes true) and file locks. Mutex and semaphore are Lesson 19; monitors and condition variables come in Lesson 21.' },
      { type: 'w', tag: 'core', scene: 'race', q: 'Explain with the three machine steps why two threads doing count++ can give a wrong result.',
        a: 'count++ = LOAD count into a register, ADD 1, STORE back. Suppose count = 50. T1 loads 50 and adds 1 (register 51), then a timer interrupt switches to T2. T2 loads 50 (memory still 50), adds 1 and stores 51. T1 resumes and stores its saved 51. Final 51 instead of 52: one update is lost.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Can a race condition happen on a single-core CPU?',
        a: 'Yes. Even with one core, the OS can preempt a thread between the load and the store (timer interrupt → context switch), and another thread can run in between. Multicore just makes overlaps more frequent.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Two threads only READ a shared variable and never change it. Is there a race condition?',
        a: 'No harmful race: the data is never changed, so every order gives the same result. The problem appears when at least one thread writes the shared data.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Why are race conditions hard to find and debug?',
        a: 'They depend on timing (where the switches happen), so the program may work in most runs and fail only sometimes; re-running or adding print statements changes the timing and can hide the bug. OSTEP\'s two-thread counter printed a different wrong total on each run (expected 20,000,000; got 19,345,221 and 19,221,041).' },
      { type: 'w', tag: 'new', scene: 'interrupts', q: 'Why is disabling interrupts not a general solution to the critical section problem?',
        a: 'On a single CPU it stops context switches, but on a multiprocessor it fails: disabling interrupts on one CPU does not stop a thread on another CPU from entering the same critical section. Also, it is a privileged (kernel-mode) operation; letting user programs do it is unsafe because a buggy program could keep the CPU forever.' },
      { type: 'w', tag: 'new', scene: 'cs', q: 'Why should a critical section be kept as short as possible?',
        a: 'While one thread is inside, every other thread that needs it must wait, so the critical sections run one by one. A long critical section reduces concurrency and slows everyone (e.g. 4 threads × 8 ms CS = at least 32 ms in total).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Race condition vs critical section vs mutual exclusion: what is the difference?',
        a: 'Race condition = the problem/bug (the result depends on timing). Critical section = the code that accesses shared data. Mutual exclusion = the rule that at most one thread is inside its critical section at a time. Without mutual exclusion in the critical section, you get a race condition.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Progress vs bounded waiting: what is the difference?',
        a: 'Progress is about the moment the CS is free: if some processes want to enter, one of them must be chosen without indefinite delay, and processes not interested cannot block. Bounded waiting is about a process that has already asked: there is a limit on how many times others can enter before it, so it cannot starve. Strict alternation breaks progress; always letting the same processes win breaks bounded waiting.' },
    ]},

    { title: 'C. Scenarios: apply the idea', note: 'Real-world situations. Find the shared data, the critical section and what goes wrong.', qs: [
      { type: 'w', tag: 'new', scene: 'realworld', q: 'A joint bank account has ₹1000. Person A withdraws ₹300 and Person B withdraws ₹200 at the same moment. Each request does: read balance, subtract, write balance. What final balances are possible? Which one is correct?',
        a: 'Possible: ₹500 (correct, one after the other), ₹800 (both read 1000; A writes 700, then B writes 800 last), ₹700 (both read 1000; B writes 800, then A writes 700 last). The fix: make read-subtract-write one critical section.' },
      { type: 'w', tag: 'new', scene: 'realworld', q: 'A train has one seat left. Two booking requests arrive at the same time and both get a ticket. Explain what happened and how to prevent it.',
        a: 'Both requests read "seats left = 1" before either updated it, both passed the check and both booked. The check and the update (read → check → write) must be one critical section protected by mutual exclusion, so the second request waits and then sees 0 seats left.' },
      { type: 'w', tag: 'new', scene: 'realworld', q: 'An e-commerce site has 1 phone left in stock. Two customers click "Buy" together and both orders succeed. Name the problem, the shared data and the critical section.',
        a: 'Race condition. Shared data: the stock count. Critical section: the code that reads the stock, checks it is > 0 and decrements it (and creates the order). Only one request at a time should run it.' },
      { type: 'w', tag: 'new', scene: 'race', q: 'A website counts visitors with a shared variable. Two threads each handled 1000 visits and did visits++ for each, but the counter shows 1987. Why?',
        a: 'visits++ is not atomic (load, add, store). Sometimes both threads loaded the same value before either stored, so one increment overwrote the other. 13 updates were lost. The increment must be protected (lock) or done with an atomic operation.' },
      { type: 'w', tag: 'new', scene: 'cs', q: 'In this function, which lines form the critical section? (1) read amount from user; (2) b = balance; (3) if (b >= amount) balance = b − amount; (4) print the receipt.',
        a: 'Lines 2 and 3: they read and update the shared balance. Line 1 and line 4 do not touch shared data, so they belong outside (entry/remainder side). Keeping the CS small means only lines 2–3 are protected.' },
      { type: 'w', tag: 'new', scene: 'cs', q: 'Your teammate fixes a race by putting the whole program (including file downloads and printing) inside one critical section. Is this a good idea?',
        a: 'It removes the race, but it is a bad design: everything now runs one thread at a time, so you lose concurrency and performance. Only the code that touches shared data should be in the critical section; keep it as short as possible.' },
      { type: 'w', tag: 'new', scene: 'requirements', q: 'Two processes share a variable turn (0 or 1). A process enters only when turn equals its own number, and sets turn to the other process when it leaves. Process 0 has finished its work and will never enter again. What happens to Process 1, and which requirement is violated?',
        a: 'After Process 1 leaves once, turn = 0. Process 1 can never enter again, even though the critical section is empty, because it must wait for Process 0. This is strict alternation; it violates progress (mutual exclusion still holds).' },
    ]},

    { title: 'D. Numericals: possible final values', note: 'Split every statement into load → compute → store. The final value is what the LAST store writes. Checked by a program that tries every order.', qs: [
      { type: 'w', tag: 'new', scene: 'race', q: 'count = 50. Thread T1 and thread T2 each run count++ once, with no synchronization. What final values are possible?',
        a: '51 or 52. 52 if one finishes all three steps before the other loads; 51 if both load 50 before either stores (one update lost). (All 20 orders checked.)' },
      { type: 'w', tag: 'new', scene: 'interleave', q: 'x = 10. T1 runs x = x + 5 and T2 runs x = x − 3, concurrently. List all possible final values of x.',
        a: '12, 7, 15. 12: one after the other. 7: both load 10, T1 stores 15, T2 stores 7 last. 15: both load 10, T2 stores 7, T1 stores 15 last.' },
      { type: 'w', tag: 'new', scene: 'interleave', q: 'count = 0. Three threads each run count++ once. What are the minimum and maximum possible final values?',
        a: 'Minimum 1 (all three load 0 before any store), maximum 3 (no overlap). 2 is also possible. So the possible values are 1, 2, 3.' },
      { type: 'mcq', tag: 'new', scene: 'interleave', q: 'x = 1. T1 runs x = x + 1 and T2 runs x = x * 2, concurrently (load → compute → store). Which set lists ALL possible final values?', opts: ['3 and 4 only', '2, 3 and 4', '2 and 4 only', '1, 2, 3 and 4'], ans: 1,
        a: '2, 3 and 4. T1 then T2: (1+1)×2 = 4. T2 then T1: 1×2+1 = 3. Both load 1: T1 computes 2, T2 computes 2; whichever stores last writes 2.' },
      { type: 'w', tag: 'new', scene: 'interleave', q: 'count = 0. T1 runs count++, T2 runs count++, T3 runs count−−, concurrently. List all possible final values.',
        a: '−1, 0, 1, 2. Correct (no overlap) = 1. 2: T3\'s decrement is lost (e.g. T3 loads 1 and stores 0, but T2 had loaded 1 earlier and stores 2 last). 0: one increment is lost. −1: both increments are lost (T3 loads 0 first and stores −1 last).' },
      { type: 'mcq', tag: 'new', scene: 'interleave', q: 'count = 5. T1 runs count = count + 2 and T2 runs count = count * 3, concurrently (load → compute → store). How many distinct final values are possible?', opts: ['2', '3', '4', '5'], ans: 2,
        a: '4 values: 21 (T1 then T2: 7×3), 17 (T2 then T1: 15+2), 15 (both load 5, T2 stores last), 7 (both load 5, T1 stores last).' },
      { type: 'w', tag: 'gate', scene: 'interleave', q: 'count = 0. Two threads each run count++ TWICE (a loop of 2), with no synchronization. What are the minimum and maximum possible final values?',
        a: 'Maximum 4, minimum 2 (not 1). Why not 1: each thread\'s last store is from its 2nd increment, and that load happens after its own 1st store, so it reads at least 1 and writes at least 2. Example for 2: T1 loads 0 and is preempted; T2 finishes increment 1 (count 1); T1 stores 1; T2 loads 1 and is preempted; T1 does increment 2 fully (count 2); T2 stores 2. (All orders checked by program: 2, 3, 4.)' },
      { type: 'w', tag: 'verified', src: SRC_TB_RC + ' (Question 14)', scene: 'interleave', q: 'The following two functions F1 and F2 that share a variable X, Y with an initial value 10 execute concurrently. F1() { Y = X – 5; S = 5 × Y; } F2() { Y = 5 × X; S = Y – 5; } Find the sum of the distinct values that S can possibly take after the execution? (Each statement is atomic; X stays 10.)',
        a: '320. S can be 25 (F2\'s Y = 50 first, then F1 sets Y = 5 and S = 25 last), 45 (F1 fully, then F2), 0 (F2 sets Y = 50, F1 sets Y = 5 and S = 25, then F2 sets S = 5 − 5 = 0) and 250 (F1 sets Y = 5, F2 sets Y = 50 and S = 45, then F1 sets S = 5 × 50 = 250). 25 + 45 + 0 + 250 = 320.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_CS + ' (Question 1)', scene: 'cs', q: 'A mutex protects a critical section that takes 8 ms to execute. Four threads require this critical section once each. Ignoring other overhead, what is the minimum serialized time?', opts: ['8 milliseconds', '16 milliseconds', '24 milliseconds', '32 milliseconds'], ans: 3,
        a: '32 ms. Mutual exclusion means only one thread at a time runs the critical section, so the four runs happen one after another: 4 × 8 = 32 ms.' },
    ]},

    { title: 'E. MCQs: placement-test pattern', note: 'Quick objective questions. Click an option.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB_RC + ' (Question 2)', scene: 'race', q: 'A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called', opts: ['Stack overflow', 'Aging', 'Race Condition', 'Buffer overflow'], ans: 2,
        a: 'Race condition. (Aging is the fix for starvation in scheduling, Lesson 15.)' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_CS + ' (Question 3)', scene: 'requirements', q: 'Which of the following conditions must be satisfied to solve the critical section problem?', opts: ['Semaphore, mutex, and locks', 'Mutual exclusion, progress, and bounded waiting', 'Priority inversion, deadlock, and throughput', 'Starvation, fairness, and scheduling'], ans: 1,
        a: 'Mutual exclusion, progress and bounded waiting. Semaphores, mutexes and locks are tools to achieve them, not the conditions.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_RC + ' (Question 9)', scene: 'requirements', q: 'To avoid the race condition, the number of processes that may be simultaneously inside their critical section is', opts: ['6', '8', '1', '0'], ans: 2,
        a: '1: mutual exclusion allows at most one process inside its critical section at a time.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_ME + ' (Question 7)', scene: 'requirements', q: 'Suppose P, Q and R are co-operating processes satisfying Mutual Exclusion condition. Then if the process Q is executing in its critical section then', opts: ['‘P’ executes in critical section', '‘R’ executes in critical section', 'Neither ‘P’ nor ‘R’ executes in their critical section', 'Both ‘P’ and ‘R’ executes in critical section'], ans: 2,
        a: 'Neither P nor R can be in its critical section while Q is in its own.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_CS + ' (Question 12)', scene: 'why', q: 'Mutual exclusion problem occurs', opts: ['Between two disjoint processes that do not interact', 'Among processes that share resources', 'Among processes that do not use the same resource', 'Between two processes that uses different resources of different machine'], ans: 1,
        a: 'Among processes that share resources. If nothing is shared, there is nothing to protect.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_RC + ' (Question 1)', scene: 'why', q: 'A process creates four threads that execute concurrently and share the same global variable. If all threads update the variable without synchronization, what is the main risk?', opts: ['Incorrect final variable value', 'Automatic process termination', 'Permanent memory allocation', 'Guaranteed sequential execution'], ans: 0,
        a: 'Incorrect final value: lost updates caused by the race condition.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_RC + ' (Question 12)', scene: 'interrupts', q: 'Which of the following is free from race condition?', opts: ['Preemptive kernels', 'Non-preemptive kernels', 'Monolithic kernels', 'None of the above', 'More than one of the above'], ans: 1,
        a: 'Non-preemptive kernels: a process running in kernel mode is not preempted until it leaves kernel mode, blocks or yields, so only one process is active in the kernel at a time (Testbook\'s explanation; this holds for kernel data structures).' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_RC + ' (Question 5)', scene: 'race', q: 'If three threads are trying to share a single object at the same time which condition will arise in the scenario?', opts: ['Race condition', 'Recursion', 'Time-lapse', 'Critical situation'], ans: 0,
        a: 'Race condition.' },
      { type: 'mcq', tag: 'mcq', scene: 'interrupts', q: 'Disabling interrupts during the critical section is NOT a suitable general solution mainly because:', opts: ['It is too slow on a single CPU', 'It does not work on multiprocessor systems', 'It violates bounded waiting on a single CPU', 'Interrupts cannot be disabled by hardware'], ans: 1,
        a: 'On a multiprocessor, disabling interrupts on one CPU does not stop threads on other CPUs from entering the critical section.' },
      { type: 'mcq', tag: 'mcq', scene: 'cs', q: 'Which part of a process\'s code does NOT access shared data and can run at the same time as another process\'s critical section?', opts: ['Entry section', 'Critical section', 'Exit section', 'Remainder section'], ans: 3,
        a: 'The remainder section.' },
    ]},

    { title: 'F. GATE previous-year questions', note: 'Question text and options copied from the exam pages; the accepted answer was seen on the source page named under each question.', qs: [
      { type: 'mcq', tag: 'verified', src: 'GATE CS 1998: examside question page (answer B shown)', scene: 'gate', q: 'GATE CS 1998: When the result of a computation depends on the speed of the processes involved there is said to be', opts: ['Cycle stealing', 'Race condition', 'A time clock', 'A deadlock'], ans: 1,
        a: 'Race condition: the result depends on the relative speeds (timing) of the processes. Cycle stealing is a DMA term; a deadlock is processes waiting forever for each other.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 1996: examside question page (answer C shown)', scene: 'gate', q: 'GATE CS 1996: A critical section is a program segment', opts: ['Which should run in certain specified amount of time', 'Which avoids deadlocks', 'Where shared resources are accessed', 'Which must be enclosed by a pair of semaphore operations, P and V'], ans: 2,
        a: 'Where shared resources are accessed. P and V (semaphores) are only one way to protect it; there is no timing requirement, and it does not by itself avoid deadlock.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 1987: examside question page (answer D shown)', scene: 'gate', q: 'GATE CS 1987: A critical region is:', opts: ['One which is enclosed by a pair of P and V operations on semaphores', 'A program segment that has not been proved bug-free', 'A program segment that often causes unexpected system crashes', 'A program segment where shared resources are accessed'], ans: 3,
        a: 'A program segment where shared resources are accessed (same idea as the critical section).' },
      { type: 'w', tag: 'verified', src: 'GATE CS 2015 Set 1: examside question page ("Correct answer is 3") and Testbook question page (answer 3)', scene: 'gate', q: 'GATE CS 2015 (Set 1): The following two functions P1 and P2 that share a variable B with an initial value of 2 execute concurrently. P1( ) { C = B - 1; B = 2 * C; } P2( ) { D = 2 * B; B = D - 1; } The number of distinct values that B can possibly take after the execution is ________.',
        a: '3 (B can be 2, 3 or 4). P1 fully then P2: C = 1, B = 2, D = 4, B = 3. P2 fully then P1: D = 4, B = 3, C = 2, B = 4. Both read B = 2 first: P1 writes 2 and P2 writes 3; the later write survives → 2 or 3.' },
      { type: 'w', tag: 'verified', src: 'GATE CS 2019: GATE Overflow question 302825 and Testbook question page (answer 80)', scene: 'gate', q: 'GATE CS 2019: Consider three concurrent processes P1, P2 and P3 as shown below, which access a shared variable D that has been initialized to 100. P1: D = D + 20; P2: D = D - 50; P3: D = D + 10. The processes are executed on a uniprocessor system running a time-shared operating system. If the minimum and maximum possible values of D after the three processes have completed execution are X and Y respectively, then the value of Y – X is ____.',
        a: '80 (Y = 130, X = 50). Max: P1 reads 100 and is preempted; P2 runs fully (50); P1 writes 120 (P2\'s update lost); P3 runs fully → 130. Min: P2 reads 100 and is preempted; P1 and P3 run fully (130); P2 writes 100 − 50 = 50. (All orders checked by program: possible values 50, 60, 70, 80, 110, 120, 130.)' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2024 Set 1: examside question page (answer A shown)', scene: 'gate', q: 'GATE CS 2024 (Set 1): Consider the following two threads T1 and T2 that update two shared variables a and b. Assume that initially a = 1 and b = 1. Though context switching between threads can happen at any time, each statement of T1 or T2 is executed atomically without interruption. T1: a = a + 1; b = b + 1; T2: b = 2 * b; a = 2 * a; Which one of the following options lists all the possible combinations of values of a and b after both T1 and T2 finish execution?', opts: ['(a = 4, b = 4); (a = 3, b = 3); (a = 4, b = 3)', '(a = 3, b = 4); (a = 4, b = 3); (a = 3, b = 3)', '(a = 4, b = 4); (a = 4, b = 3); (a = 3, b = 4)', '(a = 2, b = 2); (a = 2, b = 3); (a = 3, b = 4)'], ans: 0,
        a: '(A). T1 then T2: a = 2, b = 2, b = 4, a = 4 → (4, 4). T2 then T1: b = 2, a = 2, a = 3, b = 3 → (3, 3). Mixed: a = 2 (T1), b = 2 (T2), then b = 3 (T1) and a = 4 (T2) in either order → (4, 3). (3, 4) would need b doubled after T1\'s b = b + 1 and a incremented after T2\'s doubling, which is impossible. (Checked by program.)' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2016 Set 2: Testbook question page ("Option 3: This solution violates progress requirement")', scene: 'gate', q: 'GATE CS 2016 (Set 2): Consider the following two-process synchronization solution. Process 0: Entry: loop while (turn == 1); (critical section) Exit: turn = 1; Process 1: Entry: loop while (turn == 0); (critical section) Exit: turn = 0; The shared variable turn is initialized to zero. Which one of the following is TRUE?', opts: ['This is a correct two-process synchronization solution.', 'This solution violates mutual exclusion requirement.', 'This solution violates progress requirement.', 'This solution violates bounded wait requirement.'], ans: 2,
        a: 'Violates progress. It forces strict alternation: after Process 0 leaves (turn = 1), it cannot enter again until Process 1 has entered and left, even if Process 1 does not want to enter. Mutual exclusion holds (only one entry condition can be true), and with two processes bounded waiting holds.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2010: examside question page (answer A shown)', scene: 'gate', q: 'GATE CS 2010: Consider the methods used by processes P1 and P2 for accessing their critical sections whenever needed, as given below. The initial values of shared boolean variables S1 and S2 are randomly assigned. Method used by P1: while (S1 == S2); Critical Section; S1 = S2; Method used by P2: while (S1 != S2); Critical Section; S2 = not(S1); Which one of the following statements describes the properties achieved?', opts: ['Mutual exclusion but not progress', 'Progress but not mutual exclusion', 'Neither mutual exclusion nor progress', 'Both mutual exclusion and progress'], ans: 0,
        a: 'Mutual exclusion but not progress. P1 can enter only when S1 ≠ S2 and P2 only when S1 = S2, so both can never be inside together. But each exit hands the turn to the other process (strict alternation), so if P2 never wants to enter, P1 cannot enter again although the CS is free.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'race', q: 'count++ is a single atomic operation, so it is safe to use from two threads.', ans: false, a: 'False. It is load, add, store; a switch between them can lose an update.' },
      { type: 'tf', tag: 'new', scene: 'why', q: 'A race condition can happen even on a computer with only one CPU core.', ans: true, a: 'True. Preemption can switch threads between the load and the store.' },
      { type: 'tf', tag: 'new', scene: 'why', q: 'If all threads only read a shared variable and none writes it, there is no harmful race condition.', ans: true, a: 'True. Nothing changes, so every order gives the same result.' },
      { type: 'tf', tag: 'new', scene: 'interrupts', q: 'Disabling interrupts is a complete solution to the critical section problem on multiprocessor systems.', ans: false, a: 'False. It does not stop threads running on other CPUs.' },
      { type: 'tf', tag: 'new', scene: 'requirements', q: 'A solution that gives mutual exclusion is always a correct critical-section solution.', ans: false, a: 'False. It must also satisfy progress and bounded waiting (e.g. strict alternation gives mutual exclusion but violates progress).' },
      { type: 'tf', tag: 'new', scene: 'requirements', q: 'Bounded waiting guarantees that a process that has asked to enter its critical section will not starve.', ans: true, a: 'True. There is a limit on how many times others can enter before it.' },
      { type: 'tf', tag: 'new', scene: 'cs', q: 'The remainder section is where a process updates the shared data.', ans: false, a: 'False. Shared data is updated in the critical section; the remainder section does not touch shared data.' },
      { type: 'tf', tag: 'new', scene: 'relevance', q: 'If a program with a race condition gave the correct answer in 10 test runs, the race condition is not there.', ans: false, a: 'False. Race conditions depend on timing and may appear only in some runs.' },
    ]},
  ],
};
