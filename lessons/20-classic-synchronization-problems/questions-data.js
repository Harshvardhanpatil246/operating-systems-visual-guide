/* Lesson 20 question bank: Classic Synchronization Problems.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Semaphore rule: wait(S) blocks when S = 0, else S - 1; signal(S) adds 1 and wakes a waiter.
 * Every trace and every "deadlock / no deadlock" answer was checked with a small simulation
 * that tries every possible interleaving (model checking).
 */
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_MASAI = 'Masai School: "OS interview questions" (the page says its "most asked" picks are its own reading, not company data)';
const SRC_OSTEP = 'OSTEP textbook, chapter 31 "Semaphores"';
const QBANK = {
  lesson: 'Lesson 20: Classic Synchronization Problems',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q27 "Name the Classic Synchronization Problems")', scene: 'what', q: 'Name the classic synchronization problems.',
        a: 'The bounded-buffer (producer–consumer) problem, the readers–writers problem and the dining philosophers problem. (Others, names only: sleeping barber, cigarette smokers.)' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate: "Describe common synchronization problems.")', scene: 'what', q: 'Describe common synchronization problems.',
        a: 'Unstop\'s own answer lists the issues: race conditions (simultaneous changes to shared data give wrong results), deadlock (processes wait for each other forever) and starvation (a process never gets the resource). A strong answer adds the three classic problems that show them: producer–consumer (race on a shared buffer, must wait when full/empty), dining philosophers (deadlock when all pick the left chopstick) and readers–writers (writers can starve).' },
      { type: 'w', tag: 'verified', src: SRC_MASAI + ', Q20', scene: 'pc', q: 'What is the producer-consumer problem?',
        a: 'A producer adds items to a bounded (fixed-size) buffer and a consumer removes them. The producer must wait when the buffer is full, the consumer must wait when it is empty, and both must not change the buffer at the same time. Standard solution: semaphores mutex = 1, empty = N, full = 0.' },
      { type: 'w', tag: 'verified', src: SRC_MASAI + ', Q23', scene: 'dp', q: 'What is the dining philosophers problem?',
        a: 'Five philosophers sit at a round table with one chopstick between each pair (5 chopsticks). Each needs both neighbouring chopsticks to eat. If every philosopher picks up the left chopstick at the same time, all wait forever for the right one: deadlock. It shows deadlock and starvation when processes need several shared resources.' },
      { type: 'w', tag: 'core', scene: 'rw', q: 'What is the readers–writers problem?',
        a: 'Many processes share one piece of data. Readers only read it, so many readers may read together. Writers change it, so a writer needs exclusive access: no reader and no other writer at the same time.' },
      { type: 'w', tag: 'core', scene: 'pc', q: 'Why is the producer–consumer problem also called the bounded-buffer problem?',
        a: 'Because the buffer between the producer and the consumer has a fixed, limited size N (it is "bounded"). That limit is why the producer must wait when it is full.' },
      { type: 'w', tag: 'core', scene: 'pc-solution', q: 'Name the three semaphores of the bounded-buffer solution, their initial values and what each one counts.',
        a: 'mutex = 1: binary semaphore, only one process touches the buffer at a time. empty = N: number of empty slots. full = 0: number of filled slots.' },
      { type: 'w', tag: 'core', scene: 'rw', q: 'In the first readers–writers solution, what are rw_mutex (wrt), mutex and read_count, and their initial values?',
        a: 'rw_mutex (also written wrt) = 1: the lock on the shared data; a writer takes it, and the readers as a group take it. mutex = 1: protects read_count. read_count = 0: a plain integer counting the readers currently reading.' },
      { type: 'w', tag: 'core', scene: 'dp-fix', q: 'Name two other classic synchronization problems besides the big three.',
        a: 'The sleeping barber problem and the cigarette smokers problem (OSTEP mentions both). Names are enough for interviews.' },
    ]},

    { title: 'B. Producer–Consumer: how and why', note: 'The most asked of the three. Be able to write the code from memory.', qs: [
      { type: 'w', tag: 'core', scene: 'pc-solution', q: 'Write the producer and consumer code of the bounded-buffer solution using semaphores.',
        a: 'Producer: do { produce item; wait(empty); wait(mutex); add item; signal(mutex); signal(full); } while (true). Consumer: do { wait(full); wait(mutex); remove item; signal(mutex); signal(empty); consume item; } while (true). Initial: mutex = 1, empty = N, full = 0.' },
      { type: 'w', tag: 'core', scene: 'pc', q: 'What three things can go wrong in the producer–consumer problem without synchronization?',
        a: '(1) The producer adds to a full buffer (overflow) — it must wait. (2) The consumer takes from an empty buffer (underflow) — it must wait. (3) Both change the buffer or a shared counter at the same time — race condition (e.g. count++ and count-- mixing gives 4 or 6 instead of 5).' },
      { type: 'w', tag: 'core', scene: 'pc-solution', q: 'Why is full initialised to 0 and empty to N?',
        a: 'At the start the buffer has no items (0 filled slots) and N free slots. full counts filled slots and empty counts free slots.' },
      { type: 'w', tag: 'new', scene: 'pc-solution', q: 'Why do we need mutex when empty and full already make the producer and consumer wait?',
        a: 'empty and full only count slots; they do not stop two processes from changing the buffer at the same moment. With several producers, two could both pass wait(empty) and write into the same slot, losing data (OSTEP shows this). mutex gives mutual exclusion on the buffer itself.' },
      { type: 'w', tag: 'new', scene: 'pc-deadlock', q: 'What happens if the consumer does wait(mutex) before wait(full)? Explain step by step.',
        a: 'Start with an empty buffer (full = 0). The consumer takes the lock (mutex = 0), then does wait(full) and blocks while still holding the lock. The producer does wait(empty) (fine), then wait(mutex) and blocks because the consumer holds it. The consumer waits for the producer to signal full; the producer waits for the consumer to release mutex: deadlock.' },
      { type: 'w', tag: 'new', scene: 'pc-deadlock', q: 'What happens if the producer does wait(mutex) before wait(empty)?',
        a: 'When the buffer is full (empty = 0), the producer takes the lock and then blocks on wait(empty) while holding it. The consumer needs the lock to remove an item (which would signal empty), so it blocks too: deadlock.' },
      { type: 'w', tag: 'new', scene: 'pc-deadlock', q: 'Does swapping signal(mutex) and signal(full) in the producer cause deadlock?',
        a: 'No. signal() never blocks, so the producer only holds the lock a moment longer. Only the order of the wait() calls can cause this deadlock. (Checked by trying every interleaving in a simulation.)' },
      { type: 'w', tag: 'new', scene: 'pc-solution', q: 'Buffer size N = 5. At some moment no process is in the middle of an operation and full = 2. What are empty and mutex?',
        a: 'empty = 5 − 2 = 3 (empty + full = N between operations) and mutex = 1 (nobody holds the lock).' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Give two real-world examples of the producer–consumer pattern.',
        a: 'A print queue / spooling (apps add jobs, the printer takes them; Lesson 6). A video player: the network fills a buffer while the player plays from it; empty buffer → "buffering". Also a Linux pipe like ls | grep (Lesson 12) and Java\'s ArrayBlockingQueue.' },
      { type: 'w', tag: 'new', scene: 'pc', q: 'Lesson 12 said a pipe needs no extra synchronization but shared memory does. Connect this to producer–consumer.',
        a: 'A pipe is a bounded buffer managed by the kernel: write blocks when it is full and read blocks when it is empty, so the kernel solves producer–consumer for you. With shared memory, the programmer must solve it, for example with the three semaphores mutex, empty and full.' },
    ]},

    { title: 'C. Readers–Writers', note: 'Know the rule (many readers OR one writer), the first-reader/last-reader trick and who starves.', qs: [
      { type: 'w', tag: 'core', scene: 'rw', q: 'Write the reader and writer code of the first readers–writers solution.',
        a: 'Writer: wait(rw_mutex); write; signal(rw_mutex). Reader: wait(mutex); read_count++; if (read_count == 1) wait(rw_mutex); signal(mutex); read; wait(mutex); read_count--; if (read_count == 0) signal(rw_mutex); signal(mutex). Initial: rw_mutex = 1, mutex = 1, read_count = 0.' },
      { type: 'w', tag: 'core', scene: 'rw', q: 'Why does only the first reader do wait(rw_mutex), and only the last reader do signal(rw_mutex)?',
        a: 'The readers hold the data lock as a group. The first reader takes it to keep writers out; readers in between just enter; the last reader to leave gives it back so a writer can enter.' },
      { type: 'w', tag: 'new', scene: 'rw', q: 'Why does read_count need its own semaphore (mutex)?',
        a: 'read_count is shared by all readers. read_count++ and read_count-- are read-change-write steps, so two readers changing it at once is a race condition. mutex makes these updates one at a time.' },
      { type: 'w', tag: 'core', scene: 'rw-starve', q: 'In the first (readers\' preference) readers–writers solution, who can starve and why?',
        a: 'Writers. A new reader never waits just because a writer is waiting. If readers keep arriving before the last one leaves, read_count never reaches 0, rw_mutex is never released, and the writer waits forever.' },
      { type: 'w', tag: 'core', scene: 'rw-starve', q: 'What is the difference between the first and the second readers–writers problem?',
        a: 'First: readers have priority; no reader waits unless a writer is already writing; writers may starve. Second: writers have priority; once a writer is waiting, no new reader starts; readers may starve. (A third, fair version avoids starvation of both.)' },
      { type: 'w', tag: 'new', scene: 'rw', q: 'Why not just use one simple lock for every reader and writer?',
        a: 'It would be correct but slow: only one reader could read at a time, although readers do not disturb each other. The readers–writers solution lets many readers read together while still keeping writers exclusive.' },
      { type: 'w', tag: 'new', scene: 'rw', q: 'R1 and R2 are reading. Writer W arrives, then reader R3 arrives. In the first solution, who goes next, and what is read_count?',
        a: 'W waits on rw_mutex (held by the readers). R3 enters at once, making read_count = 3. W enters only after R1, R2 and R3 have all left and read_count is back to 0.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Give a real-world example of readers–writers, and name a ready-made lock for it.',
        a: 'A seat-availability page: thousands read the seat count, a booking updates it. Ready-made reader–writer locks: POSIX pthread_rwlock_t, Java ReentrantReadWriteLock. They suit data read often and changed rarely.' },
    ]},

    { title: 'D. Dining Philosophers', note: 'The deadlock example. Know why the naive version deadlocks and three fixes.', qs: [
      { type: 'w', tag: 'core', scene: 'dp', q: 'Write the naive dining philosophers solution with semaphores. Why does it deadlock?',
        a: 'chopstick[0..4] = 1. Philosopher i: think; wait(chopstick[i]); wait(chopstick[(i+1) % 5]); eat; signal(chopstick[i]); signal(chopstick[(i+1) % 5]). If all five pick up the left chopstick at the same time, every chopstick is taken and each waits for the right one held by the neighbour: circular wait → deadlock.' },
      { type: 'w', tag: 'core', scene: 'dp-fix', q: 'Give three ways to avoid deadlock in the dining philosophers problem.',
        a: '(1) Allow at most 4 philosophers at the table (counting semaphore room = 4). (2) Pick up chopsticks only if both are available, doing it in a critical section. (3) Asymmetric order: odd philosophers pick left first, even pick right first. (Related: number the chopsticks and always take the lower number first.)' },
      { type: 'w', tag: 'new', scene: 'dp-fix', q: 'Why does allowing only 4 philosophers at the table prevent deadlock?',
        a: '4 philosophers and 5 chopsticks: even if each holds one chopstick, one chopstick is still free, so at least one philosopher can get two, eat and release them. The circle of waiting can never close.' },
      { type: 'w', tag: 'new', scene: 'dp-fix', q: 'Your friend "fixes" the deadlock by making every philosopher pick up the right chopstick first. Does it work?',
        a: 'No. It is still symmetric: if all pick up the right chopstick at once, all wait for the left one held by the neighbour — the same deadlock in the other direction. The order must differ for at least one philosopher.' },
      { type: 'w', tag: 'new', scene: 'dp', q: 'With 5 philosophers and 5 chopsticks, how many can eat at the same time at most? Why?',
        a: '2. Each eater uses 2 chopsticks, and two neighbours cannot eat together; 3 eaters would need 6 chopsticks.' },
      { type: 'w', tag: 'new', scene: 'dp', q: 'Is a deadlock-free dining philosophers solution automatically starvation-free?',
        a: 'No. Deadlock-free means the whole group never gets stuck; one unlucky philosopher may still keep losing the race for chopsticks and rarely or never eat (starvation).' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'How does the dining philosophers problem appear in real code?',
        a: 'Whenever a task needs two locks. Example: transfer 1 locks account A then wants B, transfer 2 locks B then wants A → deadlock. Fix: always take locks in one fixed global order (e.g. lower account number first), the same idea as numbering the chopsticks.' },
      { type: 'w', tag: 'new', scene: 'dp', q: 'Which deadlock condition does the dining philosophers deadlock show, and which fix breaks it?',
        a: 'Circular wait: P0 waits for P1, P1 for P2, …, P4 for P0. The asymmetric order (or lower-number-first) breaks the circle. Deadlock conditions are covered fully in Module 5.' },
    ]},

    { title: 'E. Comparison and follow-ups', note: 'Questions that check whether you can connect the three problems.', qs: [
      { type: 'w', tag: 'new', scene: 'differences', q: 'Compare the three classic problems: what is shared, the main danger, and the key semaphores.',
        a: 'Producer–consumer: shared buffer of N slots; overflow/underflow/race, and deadlock if the waits are swapped; mutex = 1, empty = N, full = 0. Readers–writers: one data item; inconsistent reads and writer starvation; rw_mutex = 1, mutex = 1, read_count = 0. Dining philosophers: 5 chopsticks shared by neighbours; deadlock (circular wait) and starvation; chopstick[i] = 1 (+ room = 4 in one fix).' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Which classic problem is the standard example of deadlock, and which of starvation?',
        a: 'Deadlock: dining philosophers (all pick the left chopstick). Starvation: readers–writers (writers starve in the first solution). Producer–consumer shows race conditions, and deadlock if the wait order is wrong.' },
      { type: 'w', tag: 'new', scene: 'pc-deadlock', q: 'State the general rule the swapped-wait trap teaches.',
        a: 'Never block (wait for a condition or resource count) while holding a lock that the other side needs to make that condition true. Wait on the count first, then take the lock, and keep the lock only around the critical section.' },
      { type: 'w', tag: 'new', scene: 'dp', q: 'Deadlock vs starvation in one line each, with an example from this lesson.',
        a: 'Deadlock: a group waits for each other and none can ever proceed (all philosophers holding the left chopstick). Starvation: others keep making progress but one process waits indefinitely (a writer while readers keep coming).' },
    ]},

    { title: 'F. MCQs (placement-test and GATE style)', note: 'Click an option. Read the explanation even when you are right.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'pc-solution', q: 'In the bounded-buffer problem with buffer size n, the initial values of mutex, empty and full are:', opts: ['1, 0, n', '1, n, 0', '0, n, 1', 'n, 1, 0'], ans: 1, a: 'mutex = 1 (lock free), empty = n (all slots free), full = 0 (no items).' },
      { type: 'mcq', tag: 'mcq', scene: 'pc-solution', q: 'A bounded buffer of size 10 currently holds 4 items and no process is inside an operation. The values of full and empty are:', opts: ['full = 4, empty = 6', 'full = 6, empty = 4', 'full = 4, empty = 10', 'full = 10, empty = 4'], ans: 0, a: 'full counts items (4); empty counts free slots (10 − 4 = 6).' },
      { type: 'mcq', tag: 'mcq', scene: 'pc-deadlock', q: 'In the producer, wait(empty) and wait(mutex) are swapped. What can happen?', opts: ['Nothing changes', 'Deadlock when the buffer is full', 'The consumer can read an empty buffer', 'Two producers can write the same slot'], ans: 1, a: 'With a full buffer the producer takes the lock and then sleeps on empty while holding it; the consumer can never get the lock to free a slot.' },
      { type: 'mcq', tag: 'mcq', scene: 'pc-solution', q: 'In the bounded-buffer solution, which semaphore makes the consumer wait when the buffer is empty?', opts: ['mutex', 'empty', 'full', 'none; the consumer checks in a loop'], ans: 2, a: 'full = number of filled slots. When it is 0, wait(full) blocks the consumer.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2014 (Set 2), Q31: accepted answer (C) on GATE Overflow (gateoverflow.in/1990) and Testbook', scene: 'gate', q: 'GATE CS 2014: semaphore n = 0; semaphore s = 1; Producer: while(true) { produce(); semWait(s); addToBuffer(); semSignal(s); semSignal(n); } Consumer: while(true) { semWait(s); semWait(n); removeFromBuffer(); semSignal(s); consume(); } Which one of the following is TRUE?', opts: ['The producer will be able to add an item to the buffer, but the consumer can never consume it.', 'The consumer will remove no more than one item from the buffer.', 'Deadlock occurs if the consumer succeeds in acquiring semaphore s when the buffer is empty.', 'The starting value for the semaphore n must be 1 and not 0 for deadlock-free operation.'], ans: 2, a: '(C). The consumer locks s first, then blocks on n (buffer empty) while holding s; the producer blocks on semWait(s), so it can never signal n. This is the swapped-wait trap.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2018, Q40: accepted answer (C) on Testbook ("GATE CS 2018 Official Paper") and GATE Overflow (gateoverflow.in/204114)', scene: 'gate', q: 'GATE CS 2018: Consider the following solution to the producer-consumer synchronization problem. The shared buffer size is N. Three semaphores empty, full and mutex are defined with respective initial values of 0, N and 1. Semaphore empty denotes the number of available slots in the buffer, for the consumer to read from. Semaphore full denotes the number of available slots in the buffer, for the producer to write to. The placeholder variables, denoted by P, Q, R and S, in the code below can be assigned either empty or full. The valid semaphore operations are: wait() and signal(). Producer: do { wait (P); wait (mutex); //Add item to buffer; signal (mutex); signal (Q); } while (1); Consumer: do { wait (R); wait (mutex); //consume item from buffer; signal (mutex); signal (S); } while (1); Which one of the following assignments to P, Q, R and S will yield the correct solution?', opts: ['P: full, Q: full, R: empty, S: empty', 'P: empty, Q: empty, R: full, S: full', 'P: full, Q: empty, R: empty, S: full', 'P: empty, Q: full, R: full, S: empty'], ans: 2, a: '(C). Here the names are swapped: "full" (starts at N) counts free slots, so the producer waits on full and signals empty; "empty" (starts at 0) counts items, so the consumer waits on empty and signals full. Go by the initial values and meanings, not the names.' },
      { type: 'mcq', tag: 'mcq', scene: 'rw', q: 'In the readers–writers problem, which combination is allowed at the same time?', opts: ['Two writers', 'One writer and one reader', 'Many readers and no writer', 'One writer and many readers'], ans: 2, a: 'Many readers may read together; a writer needs exclusive access.' },
      { type: 'mcq', tag: 'mcq', scene: 'rw-starve', q: 'In the first (readers\' preference) readers–writers solution:', opts: ['Only one reader can read at a time', 'A writer can write while readers read', 'Writers may starve if readers keep arriving', 'Readers may starve if writers keep arriving'], ans: 2, a: 'Readers never wait for a waiting writer, so a continuous stream of readers keeps read_count above 0 and the writer waits forever.' },
      { type: 'mcq', tag: 'mcq', scene: 'rw', q: 'In the first readers–writers solution, the initial values of rw_mutex, mutex and read_count are:', opts: ['0, 0, 1', '1, 1, 0', '1, 0, 0', '0, 1, 1'], ans: 1, a: 'rw_mutex = 1 and mutex = 1 (both locks free); read_count = 0 (no readers yet).' },
      { type: 'mcq', tag: 'verified', src: 'GATE IT 2007 (GATE Overflow lists it as Question 56; GeeksforGeeks as Q54): accepted answer (C) on GATE Overflow (gateoverflow.in/3498)', scene: 'gate', q: 'GATE IT 2007: Writer: wait (wrt); writing is performed; signal (wrt). Reader: wait (mutex); readcount = readcount + 1; if readcount = 1 then S1; S2; reading is performed; S3; readcount = readcount - 1; if readcount = 0 then S4; signal (mutex). The values of S1, S2, S3, S4 (in that order) are:', opts: ['signal (mutex), wait (wrt), signal (wrt), wait (mutex)', 'signal (wrt), signal (mutex), wait (mutex), wait (wrt)', 'wait (wrt), signal (mutex), wait (mutex), signal (wrt)', 'signal (mutex), wait (mutex), signal (mutex), wait (mutex)'], ans: 2, a: '(C). S1: the first reader locks out writers with wait(wrt). S2: release mutex after updating readcount. S3: take mutex before decrementing. S4: the last reader lets writers in with signal(wrt).' },
      { type: 'mcq', tag: 'mcq', scene: 'dp', q: 'Five philosophers each pick up the left chopstick, then the right one. If all pick up the left chopstick at the same moment, the result is:', opts: ['Starvation of exactly one philosopher', 'Deadlock', 'Two philosophers eat, the rest wait', 'Nothing goes wrong'], ans: 1, a: 'All five chopsticks are held and each waits for the neighbour\'s: circular wait → deadlock.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 1996, Q2.19: accepted answer (C) on GATE Overflow (gateoverflow.in/2748)', scene: 'gate', q: 'GATE CS 1996: A solution to the Dining Philosophers Problem which avoids deadlock is to', opts: ['ensure that all philosophers pick up the left fork before the right fork', 'ensure that all philosophers pick up the right fork before the left fork', 'ensure that one particular philosopher picks up the left fork before the right fork, and that all other philosophers pick up the right fork before the left fork', 'None of the above'], ans: 2, a: '(C). Making one philosopher different breaks the symmetry, so the circular wait cannot form. (A) and (B) are both symmetric and can deadlock.' },
      { type: 'mcq', tag: 'mcq', scene: 'dp-fix', q: 'With 5 philosophers and 5 chopsticks, what is the largest number of philosophers that can be allowed at the table at once and still guarantee no deadlock (with the left-then-right rule)?', opts: ['2', '3', '4', '5'], ans: 2, a: '4. With 4 philosophers and 5 chopsticks, one chopstick is always free, so someone can eat. With 5, the all-left deadlock is possible.' },
      { type: 'mcq', tag: 'mcq', scene: 'dp', q: 'With 5 philosophers and 5 chopsticks, the maximum number that can eat simultaneously is:', opts: ['1', '2', '3', '5'], ans: 1, a: '2. Each eater needs 2 chopsticks and neighbours cannot eat together.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which classic problem is mainly used to illustrate deadlock?', opts: ['Producer–consumer', 'Readers–writers', 'Dining philosophers', 'Sleeping barber'], ans: 2, a: 'Dining philosophers: the naive solution deadlocks when everyone picks up the left chopstick.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'pc-solution', q: 'In the bounded-buffer solution, full starts at N and empty starts at 0.', ans: false, a: 'False. empty = N (all slots free) and full = 0 (no items).' },
      { type: 'tf', tag: 'new', scene: 'pc-deadlock', q: 'Swapping the two wait() calls in the producer can cause deadlock.', ans: true, a: 'True. The producer may sleep on wait(empty) while holding mutex.' },
      { type: 'tf', tag: 'new', scene: 'pc-deadlock', q: 'Swapping the two signal() calls in the producer causes deadlock.', ans: false, a: 'False. signal never blocks; only the wait order matters here.' },
      { type: 'tf', tag: 'new', scene: 'rw', q: 'In the readers–writers problem, only one reader may read at a time.', ans: false, a: 'False. Many readers may read together; only writers need exclusive access.' },
      { type: 'tf', tag: 'new', scene: 'rw', q: 'read_count in the readers–writers solution is a semaphore.', ans: false, a: 'False. It is a plain integer, protected by the semaphore mutex.' },
      { type: 'tf', tag: 'new', scene: 'rw-starve', q: 'The first readers–writers solution can starve readers.', ans: false, a: 'False. It can starve writers. The second (writers\' preference) solution can starve readers.' },
      { type: 'tf', tag: 'new', scene: 'dp-fix', q: 'Making every philosopher pick up the right chopstick first removes the deadlock.', ans: false, a: 'False. It is still symmetric; all can pick up the right one and wait for the left.' },
      { type: 'tf', tag: 'new', scene: 'dp', q: 'A dining philosophers solution that is deadlock-free is always starvation-free.', ans: false, a: 'False. A philosopher can still starve even when the group never deadlocks.' },
    ]},
  ],
};
