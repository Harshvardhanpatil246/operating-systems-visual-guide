<!-- Folder: Lesson 18 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why synchronization? Shared data + switching at any moment | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why) |
| 2. The classic race: two threads run count++ and one update is lost | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race) |
| 3. Finding all possible final values: count++ and count-- together | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave) |
| 4. Real world: a joint bank account and the last train seat | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#realworld) |
| 5. Critical section and its structure: entry, critical, exit, remainder | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs) |
| 6. The 3 requirements: mutual exclusion, progress, bounded waiting (and how each breaks) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements) |
| 7. Why not just disable interrupts? And what comes next | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts) |
| 📋 **Question bank: 63 questions** (interview, numerical, MCQ, GATE, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** this is the first lesson of Module 4 (Synchronization). Notation used in all Module 4 lessons: "critical section (CS)", "entry section", "exit section", "remainder section"; requirements "Mutual exclusion", "Progress", "Bounded waiting". In numericals, a statement like x = x + k is split into load → compute → store, and a switch can happen between any two steps unless the question says a statement is atomic. Every final-value answer was checked with a small program that tries every possible order, and by hand.

---

# Lesson 18: Race Condition and Critical Section 🔴 MUST LEARN

## 0. In one line
A **race condition** happens when two or more threads (or processes) use the **same shared data at the same time** and the **final result depends on who runs when**. The **critical section (CS)** is the part of the code that touches that shared data, and the fix is to let **only one thread at a time** run its critical section.

> **Recall (Lessons 9, 10, 12, 3 lines):** All **threads** of a process **share** its global variables and heap (Lesson 10). Two **processes** can also share data through a **shared memory** region, and Lesson 12 warned "they must synchronize". The OS can **preempt** a running thread at **any moment**: a **timer interrupt** fires, the OS saves its registers in its PCB/TCB and runs someone else (**context switch**, Lesson 9).
>
> Put these three facts together and you get today's problem. This is the first lesson of **Module 4: Synchronization**.

---

## 1. What is it? 🔴

### Three words first
| Word | Meaning |
|---|---|
| **Shared data** | A variable, file or record that two or more threads/processes can read and change (e.g. a global `count`, a bank balance). |
| **Register** | A tiny, very fast storage slot **inside the CPU**. The CPU must bring a value from memory into a register before it can do maths on it. Each thread has its **own** register values (Lesson 10). |
| **Atomic** | An operation that runs **completely, without being interrupted in the middle**. Either all of it happens or none of it, as one step. |

### Race condition 🔴
> **Race condition:** a situation where several processes or threads access and change the same shared data **concurrently**, and the **outcome depends on the order (timing)** in which the accesses happen.

- Testbook's MCQ wording: "A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called" → **Race Condition**.
- GATE CS 1998 asked the same idea: "When the result of a computation depends on the speed of the processes involved there is said to be" → **race condition**.
- OSTEP (a free OS textbook) says: "the results depend on the timing of the code's execution". It also calls this a **data race**.

### Critical section (CS) 🔴
> **Critical section (CS):** the part of a program where **shared data or resources are accessed**. Only **one** process or thread should run its critical section at a time.

- GeeksforGeeks interview answer (Q58): "A critical section is a part of a program where shared data or resources are accessed." It adds: only one process or thread should execute it at a time "to prevent data inconsistency and race conditions."
- GATE CS 1996 MCQ: "A critical section is a program segment" → **"Where shared resources are accessed"**.

---

## 2. Why do we need synchronization? 🔴

**Synchronization** = controlling **when** threads or processes use shared data, so they don't spoil each other's work.

Three facts from earlier lessons cause the problem:
1. **Threads share memory** (Lesson 10). Processes can share memory too (Lesson 12, shared memory IPC).
2. **Preemption can happen between any two instructions.** A timer interrupt can stop a thread in the **middle** of its work (Lessons 9, 13).
3. **On a multicore CPU, two threads can run at the exact same instant** (Lesson 10, parallelism).

So two threads can both be "in the middle of" changing the same variable. If **at least one of them writes** (changes) the data, the result can be wrong. If both only **read**, nothing gets spoiled.

> One more fact (standard textbook): we **cannot assume** anything about the relative speed of threads, or about when the scheduler will switch. A correct program must work for **every** possible order.

---

## 3. How does a race condition happen? 🔴

### 3.1 `count++` is NOT one step
In C or Java you write one line: `count++` (add 1 to `count`). But the CPU does it in **three machine steps**:

```
count++   is really:
   1. LOAD   register ← count        (read count from memory into a CPU register)
   2. ADD    register ← register + 1 (add 1 inside the CPU)
   3. STORE  count ← register        (write the register back to memory)
```
University course slides (CUNY Hunter College, CSCI 340) write it as `register1 = counter; register1 = register1 + 1; counter = register1`. OSTEP shows the real x86 code: `mov` (load), `add`, `mov` (store).

The timer interrupt can come **between** any two of these steps. So `count++` is **not atomic**.

### 3.2 The classic example: one update is lost 🔴
(This is OSTEP's example: start value 50.)

Two threads, T1 and T2, both run `count++` once. `count` starts at **50**. Correct answer: **52**.

| Step | Thread 1 | Thread 2 | T1's register | T2's register | `count` in memory |
|---|---|---|---|---|---|
| 1 | LOAD count | | 50 | – | 50 |
| 2 | ADD 1 | | 51 | – | 50 |
| – | ⏱ **timer interrupt → context switch** (T1's register 51 is saved) | | | | |
| 3 | | LOAD count | 51 (saved) | **50** | 50 |
| 4 | | ADD 1 | 51 | 51 | 50 |
| 5 | | STORE count | 51 | 51 | **51** |
| – | ⏱ context switch back to T1 | | | | |
| 6 | STORE count (its old 51) | | 51 | 51 | **51** ❌ |

```
Correct (one after the other):   T1: L A S  →  T2: L A S          count = 52 ✔
Interleaved (above):             T1: L A | T2: L A S | T1: S       count = 51 ✘  (one update LOST)
```

- `count++` ran **twice**, but `count` went up only **once**. This is called a **lost update**.
- OSTEP: "the code to increment counter has been run twice, but counter, which started at 50, is now only equal to 51."
- With these two threads, the only possible final values are **51 or 52** (we checked all 20 possible orders with a small program).

### 3.3 How to find ALL possible final values (GATE / MCQ pattern) 🔴
**Method:**
1. Break each statement into **load → compute → store**.
2. The **final value = whatever the LAST store writes**.
3. A thread's store depends on the value it **loaded**. So ask: "What could each thread have read before it stored?"

**Solved example:** `count = 5`. T1 does `count++`, T2 does `count--`. Correct answer: 5.

| Order | What happens | Final `count` |
|---|---|---|
| T1 fully, then T2 (or T2 then T1) | No overlap | **5** ✔ |
| T1 loads 5, T2 loads 5, T1 stores 6, **T2 stores 4 last** | T1's +1 is lost | **4** ❌ |
| T1 loads 5, T2 loads 5, T2 stores 4, **T1 stores 6 last** | T2's −1 is lost | **6** ❌ |

So the possible final values are **4, 5 and 6** (3 distinct values). This is the textbook producer–consumer example: the producer does `counter++` while the consumer does `counter--` (the producer–consumer problem from Lesson 12; its full solution is in Lesson 20).

> Every final-value answer in this lesson and its question bank was checked by a small program that tries **every** possible order of the load/add/store steps, and by hand.

### 3.4 The fix (idea only)
Make the three steps of `count++` run as **one unit**: while T1 is doing load-add-store, T2 must **wait**. That "only one at a time" rule is **mutual exclusion**, and the code it protects is the **critical section**. Sections 3.5–3.6 explain this.

---

### 3.5 Critical section: structure 🔴

Every thread that uses shared data runs a loop like this:

```
while (true) {
    ┌──────────────────────┐
    │   ENTRY SECTION      │  ← ask permission: "Can I go in?" (wait if someone is inside)
    ├──────────────────────┤
    │   CRITICAL SECTION   │  ← use the shared data (e.g. count++, update the balance)
    ├──────────────────────┤
    │   EXIT SECTION       │  ← announce: "I am out", so a waiting thread can enter
    ├──────────────────────┤
    │   REMAINDER SECTION  │  ← all other code; does not touch shared data
    └──────────────────────┘
}
```

| Part | Meaning (GeeksforGeeks wording) |
|---|---|
| **Entry section** | "The process requests permission to enter the critical section." |
| **Critical section (CS)** | "The actual code where shared resources are accessed or modified." |
| **Exit section** | "The process releases the lock or semaphore, allowing other processes to enter the critical section." |
| **Remainder section** | "The rest of the program that does not involve shared resource access." |

- The **critical section problem** = design the **entry section** and **exit section** so that the critical section is used correctly by all threads. Locks, semaphores and the other solutions (Lessons 19–21) are simply different ways to write the entry and exit sections.
- Keep the critical section **short**: while one thread is inside, everyone else who wants it waits. (Testbook MCQ: a CS that takes 8 ms, needed once by each of 4 threads → at least **4 × 8 = 32 ms** in total, because they must go one by one.)

---

### 3.6 The 3 requirements of a correct solution 🔴 (asked very often)

Any solution to the critical section problem must satisfy all three (Testbook MCQ: "Mutual exclusion, progress, and bounded waiting"). Wording below is from university course slides (CUNY Hunter College, CSCI 340) and course notes (University of Illinois Chicago).

| # | Requirement | Exact wording | In simple words | Example of breaking it |
|---|---|---|---|---|
| 1 | **Mutual exclusion** | "If a process is executing in its critical section, then no other processes can be executing in their critical sections." | Only **one** inside at a time. | T1 and T2 are both inside, both doing `count++` → lost update (section 3.2). |
| 2 | **Progress** | "If no process is executing in its critical section and there exist some processes that wish to enter their critical section, then the selection of the processes that will enter the critical section next cannot be postponed indefinitely." Also: "only the processes not in their remainder sections can participate in the decision". | If the CS is **free** and someone wants it, someone must get in **soon**. A process that does **not** want to enter (it is in its remainder section) must **not block** others. | **Strict alternation:** a shared variable `turn` says whose turn it is. `turn = P0`, but P0 is busy in its remainder section and doesn't want to enter. P1 wants to enter, the CS is empty, yet P1 must wait. (GATE CS 2016: this violates progress.) |
| 3 | **Bounded waiting** | "A bound must exist on the number of times that other processes are allowed to enter their critical sections after a process has made a request to enter its critical section and before that request is granted." | Once you ask, there is a **limit** on how many times others can go before you. **No starvation.** | P1 and P2 keep entering again and again; P3 asked long ago but is never chosen → P3 **starves**. |

**Memory trick:**
- **Mutual exclusion** → "**not two** inside" (safety).
- **Progress** → "**no useless waiting** when the room is empty".
- **Bounded waiting** → "**no one waits forever**" (no starvation; recall starvation from Lesson 15).

> 🟡 Two assumptions used when checking a solution (Hunter slides): "each process executes at a nonzero speed", and "We cannot assume that processes execute at any particular relative speeds".

> 🟡 Mutual exclusion is **compulsory**. A "solution" without it is simply wrong. Progress and bounded waiting are about **not waiting unnecessarily** and **not waiting forever**.

---

### 3.7 Why not just disable interrupts? 🎯

**Idea:** on a computer with **one CPU**, a thread could **turn off interrupts** before its critical section and turn them back on after. No timer interrupt → no context switch → no other thread can run → no race.

Why it is **not** the general answer:
- 🎯 **It does not work on multiprocessors.** Turning off interrupts on CPU 1 does not stop a thread on CPU 2 from entering the same critical section. Hunter slides: "On multiprocessors, this does not suffice, because the shared data can be modified by two different processes on separate cores." OSTEP says the same: threads on other CPUs "could enter the critical section".
- 🟢 It is dangerous to let a normal program do it: a buggy or greedy program could turn interrupts off and keep the CPU forever (OSTEP: it "requires too much trust in applications"). Turning interrupts off is a privileged (kernel-mode) operation (Lesson 3).

🎯 Related exam fact: a **non-preemptive kernel** (one that does not preempt a process while it runs kernel code) is essentially free from race conditions on kernel data on a single CPU (Testbook MCQ answer: "Non-preemptive kernels"). A **preemptive kernel** "must be carefully written to avoid race conditions" (UIC notes).

---

## 4. Real-world example 🔴

### 4.1 Joint bank account
Balance = **₹1000**. At the same moment, Person A withdraws **₹300** at an ATM and Person B withdraws **₹200** on the bank app. Each request runs: **read balance → subtract → write balance**.

| Step | A's request | B's request | Balance in database |
|---|---|---|---|
| 1 | reads 1000 | | 1000 |
| 2 | | reads 1000 | 1000 |
| 3 | writes 1000 − 300 = **700** | | 700 |
| 4 | | writes 1000 − 200 = **800** | **800** ❌ |

Correct balance: 1000 − 300 − 200 = **₹500**. The bank paid out ₹500 but the balance dropped by only ₹200: **₹300 lost**. (Possible final values: 500, 700 or 800, checked by program.) GeeksforGeeks gives the same example: "Two simultaneous withdrawals could result in an incorrect final balance due to race conditions."

### 4.2 Last train seat (IRCTC-style booking)
Seats left = **1**. Two booking requests arrive together. Both **check** "seats left = 1 → OK", then both **book**. Result: **two tickets for one seat**. The check and the update must be **one critical section**.

**Fix in both cases:** make "read → check/compute → write" a critical section, so the second request waits until the first one has finished.

---

## 5. Practical relevance: why a software engineer cares 🟡
- **Multithreaded servers** (Lesson 10: a thread per request) update shared things all the time: counters, caches, stock in an e-commerce site, seat counts. Every such update is a critical section.
- **Databases** face the same problem with many users at once (Testbook MCQ: coordinating concurrent database processes = **concurrency management**). You will meet this again as "transactions" in DBMS.
- **The OS kernel itself** has critical sections: OSTEP notes that page tables, process lists and file system structures must be accessed with proper synchronization.
- 🟡 **Debugging note:** race conditions depend on **timing**, so they are **hard to reproduce**. The program may work 99 times and fail once. OSTEP ran its two-thread counter program (expected 20,000,000) and got **19,345,221** on one run and **19,221,041** on the next. OSTEP calls such output **indeterminate**: it "is likely to be different across runs".

---

## 6. Important differences

### 6.1 Race condition vs critical section vs mutual exclusion 🔴
| Term | What it is | One-liner |
|---|---|---|
| **Race condition** | The **problem / bug** | Result depends on timing because threads use shared data together. |
| **Critical section (CS)** | The **code** | The part of the program that accesses shared data. |
| **Mutual exclusion** | The **rule / property** | At most one thread inside its critical section at a time. |
| **Synchronization** | The **overall technique** | Coordinating threads so the rule holds (locks, semaphores: Lesson 19). |

> Chain: shared data → accessed in a **critical section** → without **mutual exclusion** → **race condition**.

### 6.2 Progress vs bounded waiting 🟡 (common confusion)
| Progress | Bounded waiting |
|---|---|
| About the moment the CS is **free** | About a process that has **already asked** to enter |
| "Someone who wants it must get in; don't postpone the decision forever" | "There's a limit on how many times others can go before me" |
| Broken by: strict alternation (empty CS, yet the willing process waits) | Broken by: the same processes always winning → **starvation** |

### 6.3 "Mutual exclusion" in deadlock vs here 🟢
The word also appears in the **four deadlock conditions** (Module 5): "only one process can use a resource at a time". Same idea (exclusive use), different context: here it is a **requirement we want**; in deadlock it is one of the **conditions that make deadlock possible**.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A race condition is when two or more threads or processes access the same shared data at the same time and at least one of them modifies it, so the final result depends on the order in which they happen to run. The part of the code that accesses the shared data is called the critical section. To avoid race conditions we ensure mutual exclusion, meaning only one thread can be inside its critical section at a time, using tools like mutex locks or semaphores."

### 🗣️ 30-second answer
> "Threads of a process share memory, and the OS can switch between them at any instruction. Even count plus plus is three machine steps: load, add, store. If thread 1 loads count, gets preempted, and thread 2 loads the same old value, both store the same result, and one increment is lost. That's a race condition: the output depends on timing. The code that touches shared data is the critical section. Each thread runs an entry section to ask permission, the critical section, an exit section to release it, and then its remainder section. A correct solution must give mutual exclusion, progress, and bounded waiting. Disabling interrupts doesn't work on multiprocessors, so we use locks, semaphores or monitors."

### ❓ Most asked questions
**Q1. What is a race condition, and how can it be avoided?** (placementpreparation.io freshers list, Q15)
When the outcome depends on the timing/order of threads accessing shared data. Avoid it by making the code that uses shared data a critical section protected by mutual exclusion (mutex lock, semaphore, monitor, atomic operations).

**Q2. What is a critical section?** (GeeksforGeeks Q58)
A part of a program where shared data or resources are accessed; only one process/thread should execute it at a time.

**Q3. What are the requirements of a solution to the critical section problem?**
Mutual exclusion, progress, bounded waiting (see section 3.6).

**Q4. What is mutual exclusion, and why is it important?** (placementpreparation.io Q17)
Only one process at a time can be in its critical section. Without it, simultaneous updates corrupt shared data (race condition).

**Q5. Define bounded waiting.** (GeeksforGeeks Q65)
After a process asks to enter its CS, there is a limit on how many times others may enter before it. It prevents starvation.

**Q6. Why is `count++` not safe with two threads?**
It is three machine steps (load, add, store). A switch between them lets two threads read the same old value, so one update is lost.

**Q7. What are the solutions to the critical section problem?** (GeeksforGeeks Q66)
Software (Peterson's algorithm), hardware instructions (test-and-set, compare-and-swap), and OS/language tools (mutex locks, semaphores, monitors). Taught in Lessons 19–21.

**Q8. What are the issues related to concurrency?** (GeeksforGeeks Q71)
Non-atomic operations, race conditions, blocking, starvation, deadlock.

### 🔁 Follow-up questions interviewers may ask
- **Can a race condition happen on a single-core CPU?** → Yes. Preemption can switch threads in the middle of load-add-store. Multicore only makes it more likely.
- **If two threads only read a shared variable, is there a race?** → No harmful race; the data is not changed. The problem needs at least one writer.
- **Why not just disable interrupts?** → Does not work on multiprocessors, and user programs can't be trusted with it.
- **Which requirement is broken by strict alternation?** → Progress (GATE CS 2016).
- **Which requirement prevents starvation?** → Bounded waiting.
- **Why are race conditions hard to debug?** → They depend on timing, so the bug may not appear when you re-run or add print statements.

### ⚠️ Common mistakes
- Saying "`count++` is a single instruction, so it is safe". ❌ It is load, add, store.
- Saying "race conditions need multiple CPUs". ❌ Preemption on one CPU is enough.
- Mixing up the terms: the race condition is the **bug**, the critical section is the **code**, mutual exclusion is the **rule**.
- Calling the **whole program** the critical section. ❌ Only the part that touches shared data; keep it short.
- Confusing **progress** with **bounded waiting** (see 6.2).
- Saying "disable interrupts solves it everywhere". ❌ Not on multiprocessors.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 1998:** "When the result of a computation depends on the speed of the processes involved there is said to be" → **(B) Race condition**.
- **GATE CS 1996:** "A critical section is a program segment" → **(C) Where shared resources are accessed**. (GATE CS 1987 asked the same about a "critical region": answer "A program segment where shared resources are accessed".)
- **GATE CS 2015 (Set 1):** B = 2. P1: `C = B − 1; B = 2 * C;` P2: `D = 2 * B; B = D − 1;` run concurrently. Number of distinct final values of B = **3** (2, 3, 4).
  - P1 then P2 → 3. P2 then P1 → 4. Both read B = 2 first: P1 writes 2, P2 writes 3; the last write wins → 2 or 3.
- **GATE CS 2019:** D = 100. P1: `D = D + 20`, P2: `D = D − 50`, P3: `D = D + 10`, uniprocessor, time-shared. Y − X = **80**.
  - **Max Y = 130:** P1 reads 100 and is preempted; P2 runs fully (D = 50); P1 writes 120 (P2's −50 is lost); P3 runs fully → 130.
  - **Min X = 50:** P2 reads 100 and is preempted; P1 and P3 run fully (D = 130); P2 writes 100 − 50 = 50.
- **GATE CS 2024 (Set 1):** a = 1, b = 1; each statement atomic. T1: `a = a + 1; b = b + 1;` T2: `b = 2 * b; a = 2 * a;` All possible (a, b): **(4, 4), (3, 3), (4, 3)** → option (A).
  - T1 then T2 → (4, 4). T2 then T1 → (3, 3). Mixed orders → (4, 3). (3, 4) is impossible.
- **GATE CS 2016 (Set 2):** `turn = 0`. Process 0: `loop while (turn == 1); CS; turn = 1;` Process 1: `loop while (turn == 0); CS; turn = 0;` → **violates progress** (strict alternation). Mutual exclusion holds; bounded waiting holds.
- **GATE CS 2010:** P1: `while (S1 == S2); CS; S1 = S2;` P2: `while (S1 != S2); CS; S2 = not(S1);` → **mutual exclusion but not progress** (again strict alternation).
- **Trick for "possible final values":** split each statement into load → compute → store; the **last store wins**; list what each process could have read.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/) | `count++` split into load, add, store, with a timer interrupt in the middle and the lost update; all final values of `count++` vs `count--`; the bank and train-seat races; entry/critical/exit/remainder sections; each of the 3 requirements being broken; why disabling interrupts fails on two CPUs. |
| [Gate Smashers L-3.4: Critical Section Problem, Mutual Exclusion, Progress and Bounded Waiting (YouTube, Hindi)](https://www.youtube.com/watch?v=qMQsd7Iy5jo) | Whiteboard explanation of the critical section problem and the three requirements. (Checked: YouTube confirms title and channel. Content not reviewed in detail.) |
| [YouTube search: race condition critical section OS (search link)](https://www.youtube.com/results?search_query=race+condition+critical+section+operating+system) | This is a **search link**, not a checked video. Useful if you want an English video. |
| [OSTEP chapter 26: Concurrency, An Introduction (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf) | Free textbook chapter. Section 26.3–26.4 shows the real counter program giving different wrong totals, and the instruction-by-instruction trace (count 50 → 51). Optional. |
| [GeeksforGeeks: Critical Section in Synchronization](https://www.geeksforgeeks.org/operating-systems/critical-section-in-synchronization/) | Text: structure (entry, critical, exit, remainder) and the three requirements. |

---

## 10. Quick revision
1. **Race condition** = shared data + concurrent access (at least one write) → result **depends on timing**. Classic: two `count++` from 50 give **51** instead of 52 (lost update).
2. `count++` = **load, add, store**: not atomic, so a switch can happen in the middle. **Final value = last store.**
3. **Critical section (CS)** = code that accesses shared data. Structure: **entry section → critical section → exit section → remainder section**.
4. **3 requirements:** **Mutual exclusion** (one inside at a time), **Progress** (if the CS is free, a willing process gets in; non-interested ones can't block), **Bounded waiting** (limit on waiting → no starvation).
5. **Disabling interrupts** fails on **multiprocessors**. Real solutions: mutex & semaphore (**Lesson 19**), classic problems (**Lesson 20**), Peterson's solution, test-and-set & monitors (**Lesson 21**). Races are **hard to reproduce**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
