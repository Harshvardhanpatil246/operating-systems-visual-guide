<!-- Folder: Lesson 20 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Producer–consumer: the story and what can go wrong | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc) |
| 2. The semaphore solution: watch empty, full and mutex change (buffer of 3) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution) |
| 3. The trap: swap wait(full) and wait(mutex) → deadlock | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock) |
| 4. Readers–writers: many readers together, a writer alone | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw) |
| 5. The weakness: the writer can starve | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw-starve) |
| 6. Dining philosophers: the naive solution deadlocks | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp) |
| 7. Three fixes that break the circle | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix) |
| 📋 **Question bank: 62 questions** (interview, trace, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#practice) |

📄 Text versions: [questions.md](questions.md) (all 62 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** semaphore rule used everywhere: wait(S) blocks when S = 0, otherwise S − 1; signal(S) adds 1 and wakes a waiting process. Every trace, and every "deadlock / no deadlock" claim (swapped waits, swapped signals, the three dining-philosophers fixes, "everyone right first"), was checked with a small simulation that tries every possible interleaving. GATE questions (2014, 2018, IT 2007, 1996) were copied from GATE Overflow with their accepted answers.

---

# Lesson 20: Classic Synchronization Problems: Producer-Consumer, Readers-Writers, Dining Philosophers 🟡 IMPORTANT (Producer-Consumer is 🔴 MUST LEARN)


## 0. In one line
Three famous "test puzzles" show how to use semaphores correctly: **Producer-Consumer** (a limited buffer between a maker and a user), **Readers-Writers** (many can read together, a writer needs the data alone) and **Dining Philosophers** (everyone needs two shared things, and a careless order causes **deadlock**).

> **Quick recall (Lesson 18):** a **race condition** happens when two processes change shared data at the same time and the result depends on who runs first. The code that touches shared data is the **critical section (CS)**. A good solution needs **Mutual exclusion** (only one in the CS), **Progress** (if the CS is free, someone who wants it gets in) and **Bounded waiting** (nobody waits forever).
>
> **Quick recall (Lesson 19):** a **semaphore** S is an integer changed only by two atomic operations. **wait(S)** (also **P(S)**): if S > 0, decrease it by 1 and go on; if S is 0, the process **waits (blocks)**. **signal(S)** (also **V(S)**): increase S by 1, which wakes a waiting process. A **binary semaphore** (0/1) works like a **mutex** (a lock). A **counting semaphore** counts free resources.
>
> **From Lesson 12 (IPC):** we met the producer–consumer problem there and said: with shared memory, *the programmer* must make the two processes wait and take turns. This lesson finishes that story.

Words used again: **starvation** = a process waits for a very long time, maybe forever, while others keep going (Lesson 15). **Deadlock** = a group of processes each waits for something another one in the group holds, so **none** of them can ever continue (full topic in Module 5).

---

## 1. What is it? 🟡

The **classic synchronization problems** are a small set of standard problems used to test any synchronization method (semaphores, mutex locks, monitors). Each one is a story that models a real situation.

| Problem | The story | Models |
|---|---|---|
| **Producer–Consumer** (also called **Bounded-Buffer**) 🔴 | A producer puts items into a buffer of size N; a consumer takes them out | Any pipeline with a waiting area: print queue, video buffer, message queue |
| **Readers–Writers** 🟡 | Many readers and some writers share one piece of data | Databases, files, shared settings |
| **Dining Philosophers** 🟡 | 5 philosophers, 5 chopsticks; each needs 2 to eat | Processes that need **several** shared resources at once → deadlock |

GeeksforGeeks' OS interview list (Q27 "Name the Classic Synchronization Problems") names exactly these three: Bounded-Buffer (Producer–Consumer), Readers–Writers and Dining Philosophers.

---

## 2. Why do we need it? 🟡
- Knowing *what* a semaphore is (Lesson 19) is not enough. You must know **where to put each wait() and signal()**. One wrong order and the program **freezes** (deadlock) or **corrupts data** (race condition).
- These three problems are the standard practice ground. They appear in interviews ("Describe common synchronization problems", Unstop), in fresher lists ("What is the producer-consumer problem?", "What is the dining philosophers problem?", Masai School) and in **GATE** (2014, 2018, IT 2007, 1996: see section 8).
- OSTEP, a free OS textbook, says of the bounded-buffer solution: understand it now, because you'll see it again "when the same question is asked on the final exam, or during a job interview."

---

## 3. How does it work?

We solve each problem the same way: **the story → what can go wrong → the semaphore solution → why it works.**

### 3.1 Producer–Consumer (Bounded-Buffer) problem 🔴

**The story**
- A **producer** makes items and puts them into a shared **buffer** (a temporary storage area) that has room for **N** items.
- A **consumer** takes items out of the buffer and uses them.

```
 Producer ──put──► [ A | B | C |   |   ] ──take──► Consumer
                    buffer, N = 5 slots
```

**What can go wrong (3 things)**
1. **Buffer full** → the producer must **wait** (no space to put the item).
2. **Buffer empty** → the consumer must **wait** (nothing to take).
3. **Both touch the buffer at the same moment** → race condition. Textbook example: a shared counter `count = 5`; the producer does `count++` while the consumer does `count--`. Each is really "read, change, write back", so if they mix, the result can be **4 or 6** instead of 5.

**The solution: 3 semaphores** 🔴 (initial values asked in MCQs)

| Semaphore | Initial value | Meaning |
|---|---|---|
| `mutex` | **1** | Binary semaphore (lock): only one process touches the buffer at a time |
| `empty` | **N** | Counting semaphore: number of **empty** slots (all N empty at start) |
| `full` | **0** | Counting semaphore: number of **filled** slots (none at start) |

```
Producer:                          Consumer:
do {                               do {
   produce an item                    wait(full);     // wait for an item
   wait(empty);    // wait for space  wait(mutex);    // lock the buffer
   wait(mutex);    // lock the buffer  take an item from buffer
   add item to buffer                 signal(mutex);  // unlock
   signal(mutex);  // unlock          signal(empty);  // one more empty slot
   signal(full);   // one more item   consume the item
} while (true);                    } while (true);
```
(Same code and initial values as GeeksforGeeks "Producer Consumer Problem using Semaphores" and OSTEP Figure 31.12.)

**Why it works**
- `empty` stops the producer when there is no space (empty = 0 → wait(empty) blocks).
- `full` stops the consumer when there is nothing to take (full = 0 → wait(full) blocks).
- `mutex` gives **mutual exclusion** on the buffer itself.
- The producer's `signal(full)` wakes a waiting consumer; the consumer's `signal(empty)` wakes a waiting producer.
- When no one is in the middle of an operation: **empty + full = N**.

**Trace (N = 3), step by step** (checked with a small simulation)

| Step | empty | full | mutex | Buffer |
|---|---|---|---|---|
| Start | 3 | 0 | 1 | [ ] |
| Producer: wait(empty), wait(mutex) for item A | 2 | 0 | **0** | [ ] |
| Producer: adds A, signal(mutex), signal(full) | 2 | 1 | 1 | [A] |
| Producer adds B the same way | 1 | 2 | 1 | [A, B] |
| Producer adds C | **0** | **3** | 1 | [A, B, C] |
| Producer tries item D: wait(empty) with empty = 0 → **blocked** | 0 | 3 | 1 | full buffer |
| Consumer: wait(full), wait(mutex) | 0 | 2 | 0 | [A, B, C] |
| Consumer: takes A, signal(mutex), signal(empty) | 1 | 2 | 1 | [B, C] |
| The blocked producer wakes; its wait(empty) completes | 0 | 2 | 1 | [B, C] |
| Producer: wait(mutex), adds D, signal(mutex), signal(full) | 0 | 3 | 1 | [B, C, D] |

### 3.2 ⚠️ The classic trap: swap the two wait() calls → deadlock 🔴
What if the consumer locks the buffer **first** and then checks for an item?

```
Consumer (WRONG order):
   wait(mutex);   // lock first ...
   wait(full);    // ... then wait for an item
```
Start with an **empty** buffer (empty = 3, full = 0, mutex = 1):

| Step | What happens | empty | full | mutex |
|---|---|---|---|---|
| 1 | Consumer: wait(mutex) → OK, it **holds the lock** | 3 | 0 | 0 |
| 2 | Consumer: wait(full) → full = 0 → consumer **blocks, still holding the lock** | 3 | 0 | 0 |
| 3 | Producer: wait(empty) → OK | 2 | 0 | 0 |
| 4 | Producer: wait(mutex) → mutex = 0 → producer **blocks** | 2 | 0 | 0 |

**Deadlock:** the consumer waits for the producer to `signal(full)`; the producer waits for the consumer to `signal(mutex)`. Neither can move. OSTEP calls this "a classic deadlock". This is exactly **GATE CS 2014 (Set 2)**.

The same happens on the producer side: if the producer does `wait(mutex)` before `wait(empty)` when the buffer is **full**, it sleeps holding the lock and the consumer can never take an item.

✅ **Rule:** first wait for the **resource count** (`empty` / `full`), **then** take the **lock** (`mutex`). Never sleep while holding the lock.
✅ **Swapping the two signal() calls is harmless:** signal never blocks, so it only holds the lock a moment longer. (Our simulation of every possible order confirmed: swapped waits → deadlock; swapped signals → no deadlock.)

---

### 3.3 Readers–Writers problem 🟡

**The story**
- One shared piece of data (a file, a database record).
- **Readers** only look at it. **Writers** change it.
- **Many readers may read together** (reading changes nothing).
- A **writer needs the data alone**: no other writer and no reader at the same time.

**What can go wrong**
- Without a lock: a reader may read half-updated data, or two writers may overwrite each other (race condition).
- With one simple lock for everyone: correct, but **slow**: only one reader at a time, though readers don't disturb each other.

**The first readers–writers solution (readers' preference)** 🟡

| Name | Initial value | Meaning |
|---|---|---|
| `rw_mutex` (often called `wrt`) | **1** | The "room lock": writers need it; the readers as a group hold it |
| `mutex` | **1** | Protects `read_count` (only readers use it) |
| `read_count` | **0** | Plain integer (not a semaphore): how many readers are reading now |

```
Writer:                      Reader:
wait(rw_mutex);              wait(mutex);
   write the data               read_count++;
signal(rw_mutex);               if (read_count == 1) wait(rw_mutex);  // FIRST reader locks out writers
                             signal(mutex);
                                read the data
                             wait(mutex);
                                read_count--;
                                if (read_count == 0) signal(rw_mutex); // LAST reader lets writers in
                             signal(mutex);
```
(Same structure as GeeksforGeeks' readers-preference page, OSTEP's reader-writer lock, and the GATE IT 2007 question. Initial values 1, 1, 0 as in OSTEP and the Gordon College course notes.)

**Why it works**
- A writer simply takes `rw_mutex`, so it is always alone.
- Only the **first** reader takes `rw_mutex` (for the whole group), and only the **last** reader gives it back. Readers in between just walk in.
- `mutex` makes `read_count++` / `read_count--` safe (otherwise `read_count` itself has a race condition).

**Trace** (checked with a simulation)

| Event | read_count | rw_mutex | Who is inside |
|---|---|---|---|
| Start | 0 | 1 | nobody |
| R1 enters (first reader takes rw_mutex) | 1 | 0 | R1 |
| R2 enters | 2 | 0 | R1, R2 |
| W arrives: wait(rw_mutex) → **blocked** | 2 | 0 | R1, R2 |
| R3 arrives → enters at once (W still waits) | 3 | 0 | R1, R2, R3 |
| R1, R2 leave | 1 | 0 | R3 |
| R3 leaves (last reader signals rw_mutex) | 0 | 1 | nobody |
| W wakes and writes alone | 0 | 0 | W |

**The problem: writers can starve** 🔴
If new readers keep arriving before the last one leaves, `read_count` never becomes 0, so the writer waits **forever**. That is **starvation** (Lesson 15).
- Silberschatz-based notes (UIC): the first readers–writers problem "gives priority to readers" and can lead to "starvation of the writers". The **second** readers–writers problem gives priority to **writers**; then **readers** may starve.
- 🎯 Wikipedia also lists a **third** version where nobody starves (fair ordering). Know only the name.
- **Reader–writer locks:** many systems give this as a ready-made lock (for example POSIX `pthread_rwlock_t`, Java `ReentrantReadWriteLock`). The UIC notes: they suit data that is "accessed frequently but which are changed infrequently".

---

### 3.4 Dining Philosophers problem 🟡

**The story**
- **5 philosophers** sit at a round table. Between each pair lies **one chopstick**, so **5 chopsticks** in total.
- A philosopher either **thinks** or **eats**. To eat, a philosopher needs **both** chopsticks: the one on the left and the one on the right.
- Each chopstick is a semaphore initialised to 1: `chopstick[0..4] = 1`.

```
            P0
       c0        c1
   P4                P1          Pi needs chopstick[i] (left)
     c4            c2            and chopstick[(i+1) % 5] (right)
        P3   c3   P2
```

**The naive solution**
```
Philosopher i:
do {
   think
   wait(chopstick[i]);            // pick up LEFT
   wait(chopstick[(i + 1) % 5]);  // pick up RIGHT
   eat
   signal(chopstick[i]);
   signal(chopstick[(i + 1) % 5]);
} while (true);
```
Two neighbours can never eat at the same time (good: mutual exclusion on each chopstick).

**What goes wrong: deadlock** 🔴
All five get hungry at the same moment and each picks up the **left** chopstick. Now all 5 chopsticks are taken, and every philosopher waits for the **right** chopstick, which the neighbour holds. Nobody eats, nobody puts a chopstick down: **deadlock**. Our simulation of every possible order found exactly this: P0 takes c0, P1 c1, P2 c2, P3 c3, P4 c4 → stuck.
- This is a **circular wait**: P0 waits for P1, P1 for P2, … P4 for P0 (one of the deadlock conditions in Module 5).
- Even without deadlock, an unlucky philosopher can keep losing the race for chopsticks: **starvation**.

**Fixes (from Silberschatz-based UIC notes; each checked with our simulation: no deadlock)**
1. **At most 4 philosophers at the table** (a counting semaphore `room = 4`). With 4 people and 5 chopsticks, at least one gets two chopsticks. (Wikipedia and GeeksforGeeks give the same "N − 1" idea.)
2. **Pick up both chopsticks only if both are free**, doing the check-and-take inside a critical section.
3. **Asymmetric order:** odd-numbered philosophers pick **left first**, even-numbered pick **right first**. The circle of waiting is broken.

Related (also verified): if just **one** philosopher picks in the opposite order from everyone else, deadlock is avoided too (OSTEP: this is how Dijkstra solved it; **GATE 1996** answer). Numbering the chopsticks and always taking the **lower number first** (Wikipedia: "resource hierarchy") is the same idea.

⚠️ Changing everybody to "right first" does **not** help: all pick right, all wait for left, same deadlock.
⚠️ Textbook point: a solution without deadlock does **not** automatically remove starvation.
🎯 **Fact:** with 5 philosophers, at most **2** can eat at the same time (each eater uses 2 of the 5 chopsticks).

---

### 3.5 Other classic problems 🎯 (names only)
**Sleeping Barber** and **Cigarette Smokers** are other famous problems. OSTEP: "Most of them are just excuses to think about concurrency". Knowing the names is enough.

---

## 4. Real-world example 🟡
| Problem | Everyday example |
|---|---|
| Producer–Consumer | **Print queue / spooling (Lesson 6):** apps add print jobs (producers), the printer takes them (consumer). **YouTube:** the player downloads video into a buffer while playing from it; empty buffer → "buffering…" (the consumer waits). |
| Readers–Writers | **Train-ticket seat page:** thousands of people view seat availability at once (readers); a booking updates it (writer) and must not be seen half-done. |
| Dining Philosophers | **Two bank transfers:** transfer 1 locks account A then wants B; transfer 2 locks B then wants A → both stuck. Fix: always lock the lower account number first (same as the "lower-numbered chopstick first" idea). |

---

## 5. Practical relevance: why a software engineer cares
- **Producer–consumer is everywhere:** a Linux pipe (`ls | grep`, Lesson 12) is a bounded buffer that the kernel synchronises for you. In Java, `ArrayBlockingQueue` (a `BlockingQueue`) gives you a ready-made bounded buffer: `put()` waits when full, `take()` waits when empty. Message queues between services work on the same idea.
- **Reader–writer locks** are used for caches and configuration that are read very often and changed rarely.
- **Dining philosophers = lock ordering.** Whenever code takes two locks, taking them in **one fixed global order** prevents this kind of deadlock.
- **The swapped-wait bug** is a real bug pattern: never block (wait for a condition) while holding a lock that the other side needs.

---

## 6. Important differences

### 6.1 The three problems side by side 🔴
| Point | Producer–Consumer | Readers–Writers | Dining Philosophers |
|---|---|---|---|
| What is shared | A buffer of N slots | One data item (file, record) | 5 chopsticks, each shared by 2 neighbours |
| The danger | Overflow / underflow + race on the buffer; **wrong wait order → deadlock** | Readers see half-written data; **writers starve** (readers' preference) | **Deadlock** (all pick left) + starvation |
| Key semaphores | `mutex = 1`, `empty = N`, `full = 0` | `rw_mutex = 1`, `mutex = 1`, `read_count = 0` (int) | `chopstick[5]`, each `= 1` (+ `room = 4` in one fix) |
| Main lesson | Order: count first, lock second | Let a group share, keep writers exclusive | Avoid circular wait |
| Real world | Print queue, video buffer, message queue | Database, cache, seat-availability page | Taking two locks in different orders |

### 6.2 First vs second readers–writers problem 🟡
| First (readers' preference) | Second (writers' preference) |
|---|---|
| A new reader never waits just because a writer is waiting | Once a writer is waiting, no new reader starts |
| **Writers may starve** | **Readers may starve** |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "The classic synchronization problems are standard problems used to test synchronization tools: the producer–consumer or bounded-buffer problem, the readers–writers problem and the dining philosophers problem. Producer–consumer is solved with three semaphores: mutex = 1, empty = N and full = 0."

### 🗣️ 30-second answer (producer–consumer)
> "In the producer–consumer problem, a producer puts items into a buffer of size N and a consumer removes them. The producer must wait when the buffer is full, the consumer must wait when it is empty, and both must not change the buffer at the same time. The standard solution uses three semaphores: mutex initialised to 1 for mutual exclusion, empty initialised to N to count free slots, and full initialised to 0 to count filled slots. The producer does wait(empty), wait(mutex), adds the item, then signal(mutex) and signal(full). The consumer does the mirror: wait(full), wait(mutex), removes, signal(mutex), signal(empty). The order matters: if you take the mutex before waiting on empty or full, a process can sleep while holding the lock and the system deadlocks."

### ❓ Most asked questions
**Q1. Name the classic synchronization problems.** (GeeksforGeeks OS interview list, Q27)
Bounded-buffer (producer–consumer), readers–writers and dining philosophers.

**Q2. Describe common synchronization problems.** (Unstop, Intermediate Q11)
⚠️ Unstop's own answer talks about *race conditions, deadlock and starvation*. A strong answer mentions both: those three **issues**, and the three classic **problems** that show them (producer–consumer → race; dining philosophers → deadlock; readers–writers → starvation).

**Q3. What is the producer–consumer problem?** (Masai School fresher list, Q20)
A producer adds items to a bounded buffer and a consumer removes them; the producer must wait when it is full, the consumer when it is empty, and they need mutual exclusion on the buffer. Solved with mutex = 1, empty = N, full = 0.

**Q4. What are the initial values of the semaphores in the bounded-buffer solution?**
mutex = 1, empty = N (buffer size), full = 0.

**Q5. What happens if you swap wait(empty) and wait(mutex) in the producer (or wait(full) and wait(mutex) in the consumer)?**
Deadlock is possible: the process takes the lock, then blocks on empty/full while still holding it; the other process needs the lock to change empty/full. (GATE CS 2014.)

**Q6. What is the readers–writers problem?**
Many readers may read shared data together, but a writer needs exclusive access. First solution: rw_mutex = 1, mutex = 1, read_count = 0; the first reader locks out writers, the last reader lets them in. Writers can starve.

**Q7. What is the dining philosophers problem?** (Masai School fresher list, Q23)
Five philosophers, five chopsticks, each needs two to eat. If all pick up the left chopstick at once, all wait forever for the right one: deadlock. Fixes: at most 4 at the table, pick both only if both free, or asymmetric order (odd left-first, even right-first).

### 🔁 Follow-up questions interviewers may ask
- **Why is `full` initialised to 0 and `empty` to N?** → At the start, the buffer has 0 items and N free slots.
- **Why do we need `mutex` if we already have `empty` and `full`?** → empty/full only count; they don't stop two processes changing the buffer at the same time (two producers could write the same slot; OSTEP shows this).
- **Does swapping the signal() calls cause deadlock?** → No. signal never blocks.
- **Which party starves in the first readers–writers solution?** → Writers. In the second, readers.
- **Why does `read_count` need its own mutex?** → `read_count++` by two readers at once is itself a race condition.
- **Why does allowing only 4 philosophers work?** → 4 people, 5 chopsticks: at least one gets both, eats and frees them; the circular wait cannot close.
- **Is a deadlock-free dining solution automatically starvation-free?** → No.
- **Which deadlock condition does the asymmetric solution break?** → Circular wait (Module 5).

### ⚠️ Common mistakes
- Writing `full = N, empty = 0`. ❌ It's **empty = N, full = 0** (count of free slots, count of items).
- Taking `wait(mutex)` before `wait(empty)` / `wait(full)`. ❌ Deadlock.
- Thinking signal order matters as much as wait order. ❌ Only the **wait** order can deadlock here.
- Saying "readers–writers: only one reader at a time". ❌ **Many readers** together; a **writer alone**.
- Saying "read_count is a semaphore". ❌ It is a plain integer protected by `mutex`.
- Saying "the first readers–writers solution starves readers". ❌ It starves **writers**.
- Fixing dining philosophers by "everyone picks right first". ❌ Still symmetric → same deadlock.
- Mixing up **deadlock** (nobody can move) and **starvation** (others move, one waits forever).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2014 (Set 2):** `semaphore n = 0; semaphore s = 1;` Producer: `produce(); semWait(s); addToBuffer(); semSignal(s); semSignal(n);` Consumer: `semWait(s); semWait(n); removeFromBuffer(); semSignal(s); consume();` → TRUE: **"Deadlock occurs if the consumer succeeds in acquiring semaphore s when the buffer is empty."** (Accepted answer (C) on GATE Overflow and Testbook.) It is the swapped-wait trap.
- **GATE CS 2018:** a twist in the names: `empty` starts at **0** and is described as filled slots, `full` starts at **N** and is described as free slots. Producer `wait(P) … signal(Q)`, consumer `wait(R) … signal(S)`. Answer **(C) P: full, Q: empty, R: empty, S: full** (Testbook, GATE Overflow). Lesson: go by the **initial values and meaning**, not the names.
- **GATE IT 2007:** fill S1–S4 in the reader code with `mutex` and `wrt` → **wait(wrt), signal(mutex), wait(mutex), signal(wrt)** (option C; GATE Overflow lists it as Question 56).
- **GATE CS 1996:** "A solution to the Dining Philosophers Problem which avoids deadlock is to" → **"ensure that one particular philosopher picks up the left fork before the right fork, and that all other philosophers pick up the right fork before the left fork"** (option C, accepted on GATE Overflow).
- **Semaphore values in GATE solutions:** many explanations use the textbook "blocking" semaphore whose value can go **below 0** (e.g. n = −1 means one process is waiting). This lesson uses "wait blocks at 0"; both give the same answer.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/) | The buffer filling with empty/full/mutex counters changing, the swapped-wait deadlock, readers sharing a room while a writer waits and starves, the philosophers' all-left deadlock and two fixes. |
| [OSTEP chapter 31: Semaphores (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf) | Free textbook chapter: the wrong and correct bounded buffer (31.4), reader-writer locks (31.5), dining philosophers (31.6). Optional reading. |
| [GeeksforGeeks: Producer Consumer Problem using Semaphores](https://www.geeksforgeeks.org/operating-systems/producer-consumer-problem-using-semaphores-set-1/) | Short text with the same mutex/empty/full solution. |
| [GeeksforGeeks: Readers-Writers Problem (readers' preference)](https://www.geeksforgeeks.org/operating-systems/readers-writers-problem-set-1-introduction-and-readers-preference-solution/) | The first readers–writers solution and the writer-starvation note. |
| [GeeksforGeeks: Dining Philosopher Problem using Semaphores](https://www.geeksforgeeks.org/operating-systems/dining-philosopher-problem-using-semaphores/) | Naive solution, the deadlock, the "N − 1 philosophers" fix. ⚠️ Read the explanation, not its program code (the code shown does not include the fix). |
| [YouTube search: producer consumer problem semaphore (search link)](https://www.youtube.com/results?search_query=producer+consumer+problem+using+semaphores) | A **search link**, not a checked video. Pick a short video from a known channel. |
| [YouTube search: dining philosophers problem (search link)](https://www.youtube.com/results?search_query=dining+philosophers+problem+operating+system) | **Search link**, not a checked video. |

---

## 10. Quick revision
1. **Producer–consumer:** `mutex = 1, empty = N, full = 0`. Producer: wait(empty), wait(mutex), add, signal(mutex), signal(full). Consumer: the mirror.
2. **Swap the waits → deadlock** (sleeping while holding the lock; GATE 2014). Swapping signals is harmless.
3. **Readers–writers:** many readers together, writer alone. `rw_mutex = 1, mutex = 1, read_count = 0`; first reader locks, last reader unlocks → **writers can starve**.
4. **Dining philosophers:** all pick left → **deadlock** (circular wait). Fixes: max 4 at the table, both-or-none, asymmetric (odd left-first, even right-first).
5. Other names: Sleeping Barber, Cigarette Smokers (names only).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
