<!-- Folder: Lesson 22 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Deadlock: one pen, one notebook, two people | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what) |
| 2. The 4 necessary (Coffman) conditions | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions) |
| 3. Resources, instances and the resource allocation graph | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag) |
| 4. A cycle with several instances: maybe a deadlock | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#cycle) |
| 5. Deadlock in code: two threads, two locks, opposite order | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#code) |
| 6. The classic numerical: minimum instances = n(k − 1) + 1 | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical) |
| 7. Deadlock vs starvation (and livelock) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences) |
| 📋 **Question bank: 64 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** numericals assume one resource type with identical instances, requested one at a time; a process with its full need finishes and releases everything. Then minimum instances for no deadlock = n(k − 1) + 1 (different needs: sum of (kᵢ − 1), plus 1). Every numerical was checked by a brute-force search over every order of requests, and every resource allocation graph with a cycle finder plus the "let a process finish" check, and by hand.

---

# Lesson 22: Deadlock and its 4 Necessary Conditions 🔴 MUST LEARN

## 0. In one line
A **deadlock** happens when a group of processes are **all stuck forever**, because **each one is waiting for a resource that another one in the same group is holding**. It can happen **only if all four** conditions are true together: **Mutual exclusion, Hold and wait, No preemption, Circular wait**.

> **Quick recall (Lessons 19–21):** a **mutex** is a lock (`lock()` / `unlock()`), and a **semaphore** is a counter changed by **wait(S)** and **signal(S)**. You already met "everybody stuck" three times: P0 doing wait(S); wait(Q) while P1 does wait(Q); wait(S) (Lesson 19), the **swapped waits** in producer–consumer and the **dining philosophers** who all picked up the left chopstick (Lesson 20), and the "flags only" attempt in Lesson 21.
>
> **Quick recall (Lesson 15):** **starvation** = one process waits for a very long time (maybe forever) while **other processes keep running**.
>
> **Today's question:** what exactly is a deadlock, and **when** can it happen? (How to stop it is Lesson 23.)

---

## 1. What is it? 🔴

### 1.1 Definition
**Deadlock** = a set of processes in which **every process is waiting for a resource held by another process in the same set**. Nobody can continue, so nobody ever releases anything.

- UIC course notes (based on the Silberschatz textbook): "A set of processes is deadlocked when every process in the set is waiting for a resource" that is held by another process in the set.
- Java documentation: "Deadlock describes a situation where two or more threads are blocked forever, waiting for each other."
- Unstop (fresher interview list): "Deadlock occurs when two or more processes are waiting for resources that are held by one another. So, none of them can proceed."

**Everyday picture: one pen, one notebook.** Riya and Aman both need the pen **and** the notebook to write a note. Riya picks up the pen; at the same moment Aman picks up the notebook. Riya waits for the notebook, Aman waits for the pen, and neither puts down what they hold. Both wait forever.

```
        holds                     holds
 Riya ───────► 🖊️ pen       Aman ───────► 📓 notebook
   ▲                                          │
   │  waits for notebook      waits for pen   │
   └──────────────────────────────────────────┘
        In OS words: P1 holds R1 and waits for R2; P2 holds R2 and waits for R1.
```

### 1.2 Resource and instance 🟡
- A **resource** is anything a process needs and must **ask for** before using: a printer, a file, a **mutex lock**, a semaphore, a database row, memory, the CPU.
- Resources come in **types**. Each type can have one or more identical copies, called **instances**.
  - 3 identical printers = **1 resource type with 3 instances**. Any one of them will do (UIC notes: "all the resources within a category are equivalent").
  - A mutex lock = a resource with **exactly 1 instance**.

### 1.3 Request → use → release 🔴
Every process uses a resource in three steps (UIC notes, Silberschatz model):

| Step | What happens | In code (Lessons 19–20) |
|---|---|---|
| 1. **Request** | Ask for the resource. If it is not free, the process **waits** (it goes to the Waiting state, Lesson 8). | `lock(m)`, `wait(S)`, `open(file)` |
| 2. **Use** | Work with it (print, change the shared data). | the critical section |
| 3. **Release** | Give it back so others can use it. | `unlock(m)`, `signal(S)`, `close(file)` |

A deadlock is stuck between step 1 and step 2: everybody has **requested** and is **waiting**, and nobody reaches **release**.

---

## 2. Why do we need it? 🟡
- **A deadlock never fixes itself.** The stuck processes keep holding their resources, the program **hangs** (freezes), and any other process that needs those resources gets stuck too.
- **It is a real bug, not just theory.** OSTEP (a free OS textbook) reports a study by Lu et al. of four big programs (MySQL, Apache, Mozilla, OpenOffice): **31 of 105** concurrency bugs were deadlocks. Databases such as PostgreSQL and MySQL detect deadlocks between transactions and cancel one of them (section 5).
- **It is asked everywhere.** Unstop's basic list has "What is meant by deadlock?" and "What are the conditions for deadlock?"; TCS NQT (FacePrep) lists "deadlocks" in the OS interview topics; Capgemini, Deloitte and Cognizant GenC pages (placementpreparation.io) all name deadlock; examside lists 30 GATE CS deadlock questions from 1992 to 2026.
- **The 4 conditions are the key to every fix.** Lesson 23 prevents deadlock by **breaking one** of them.

---

## 3. How does it work?

### 3.1 The classic example, step by step 🔴
Two processes, two resources, each resource has 1 instance.

| Time | P1 | P2 | R1 | R2 |
|---|---|---|---|---|
| 1 | requests R1 → **gets it** | – | held by P1 | free |
| 2 | – | requests R2 → **gets it** | held by P1 | held by P2 |
| 3 | requests R2 → **waits** (P2 has it) | – | held by P1 | held by P2 |
| 4 | waiting | requests R1 → **waits** (P1 has it) | held by P1 | held by P2 |
| 5 | waiting **forever** | waiting **forever** | | |

At time 4, P1 waits for P2 and P2 waits for P1: **deadlock**.
If P1 had requested **both** before P2 started (times 1 and 3 back to back), there would be no deadlock. So a deadlock **depends on timing**. It may happen on one run and not on the next.

### 3.2 The 4 necessary conditions (Coffman conditions) 🔴 (the most asked part)
They are named after **Edward G. Coffman Jr.**, who described them in a **1971** paper (Wikipedia; OSTEP cites the same paper).

| # | Condition | Simple meaning | In the pen–notebook story |
|---|---|---|---|
| 1 | **Mutual exclusion** | At least one resource can be used by **only one process at a time** (it is **non-sharable**). | Only one person can write with the pen. |
| 2 | **Hold and wait** | A process **holds** at least one resource **and waits** for another one held by someone else. | Riya holds the pen **and** waits for the notebook. |
| 3 | **No preemption** | A resource **cannot be taken away by force**. Only the holder can release it, when it chooses to. (**Preemption** = taking something away from its holder; you met it for the CPU in Lesson 13.) | Nobody can snatch the pen from Riya. |
| 4 | **Circular wait** | There is a **circle** of waiting processes: P1 waits for P2, P2 waits for P3, …, Pn waits for P1. | Riya waits for Aman, Aman waits for Riya. |

**Short forms to remember:** *only one at a time* · *hold one, want another* · *can't snatch* · *a circle of waiting*.

**What "necessary" means** 🔴
- **All four must be true at the same time.** If **even one** is false, a deadlock **cannot** happen. OSTEP: "If any of these four conditions are not met, deadlock cannot occur." GeeksforGeeks (Q70): deadlock can occur "only if all four Coffman conditions are satisfied simultaneously."
- That is exactly how **deadlock prevention** works (Lesson 23): make sure one condition can never hold. Example: if every thread takes locks in the **same order**, a circle of waiting can never form.
- 🎯 Small point: **circular wait already includes hold and wait** (everyone in the circle holds something and waits). The UIC notes say this. The four are still listed separately.

### 3.3 The Resource Allocation Graph (RAG) 🔴
A **resource allocation graph** is a picture of **who holds what** and **who is waiting for what**. A **graph** here just means dots (called **nodes**) joined by **arrows** (called **edges**).

| Drawing | Meaning |
|---|---|
| ◯ **circle** | a **process** (P1, P2, …) |
| ▭ **rectangle** | a **resource type** (R1, R2, …) |
| • **dot inside the rectangle** | one **instance** of that resource |
| **Request edge**: arrow **P → R** (to the rectangle) | process P has **asked for** R and is **waiting** for it |
| **Assignment edge**: arrow **R → P** (from one dot) | one instance of R has been **given to** P; P **holds** it |

- A request edge points to the **box**; an assignment edge starts from a **particular dot** (UIC notes).
- When a request is granted, the request edge **turns into** an assignment edge (the arrow flips). When the process releases the resource, the edge is **removed**. So the graph shows request → use → release.
- ⚠️ GATE CS 2026 tested the direction: "An assignment edge … is marked from a process to a resource" is **FALSE**. Assignment = **resource → process**.

The classic example from 3.1 as a RAG (each resource has one dot):

```
              ┌──────┐
              │R1  • │
              └──────┘
       assigned ╱      ▲ requests
               ↙        ╲
           (P1)          (P2)
       requests ╲      ↗ assigned
                 ↘    ╱
              ┌──────┐
              │R2  • │
              └──────┘
   R1 → P1  (P1 holds R1)        P1 → R2  (P1 waits for R2)
   R2 → P2  (P2 holds R2)        P2 → R1  (P2 waits for R1)
   Follow the arrows: P1 → R2 → P2 → R1 → P1  = a CYCLE
```

A **cycle** = a path of arrows that comes back to where it started.

### 3.4 Reading a RAG: the three cycle rules 🔴
| What you see | Deadlock? |
|---|---|
| **No cycle** | **No deadlock.** Some process is not waiting, so it can finish and free its resources. |
| **A cycle, and every resource in it has 1 instance** | **Deadlock**, for sure. |
| **A cycle, and some resource has several instances** | **Maybe.** A cycle is needed for deadlock but is **not enough**. You must check. |

(UIC notes; GeeksforGeeks RAG page: with single instances a cycle is "sufficient" for deadlock; with several instances it is "necessary … but not sufficient". GATE CS 2022 asked this.)

**How to check when there are several instances (simple method):**
1. Find a process that is **not waiting**, or whose request can be met from the **free** instances.
2. Let it **finish** and **release everything** it holds.
3. Repeat. If **every** process can finish, there is **no deadlock**. If you get stuck with some processes left, **those processes are deadlocked**.

**Example B: a cycle but NO deadlock.** R1 has 1 instance, R2 has **2** instances.
- R1 is held by P1. R2's two instances are held by P2 and P3.
- P1 requests R2. P2 requests R1. P3 requests nothing.
- Cycle? Yes: P1 → R2 → P2 → R1 → P1.
- Check: P3 is not waiting → P3 finishes and releases its R2 instance → P1 gets R2, finishes, releases R1 and R2 → P2 gets R1 and finishes. **Everyone finishes. No deadlock.**

```
               ┌──────┐
               │R1  • │
               └──────┘
      assigned ╱        ▲ requests
              ↙          ╲
          (P1)   (P3)    (P2)
      requests ╲   ▲     ↗ assigned
                ↘  │    ╱
               ┌────────┐
               │R2  • • │       R2 has 2 instances (2 dots)
               └────────┘
   The cycle:  R1 → P1,  P1 → R2,  R2 → P2,  P2 → R1
   Extra:      R2 → P3  (P3 holds the other R2 instance and wants nothing)
```

**Example C: the same graph, but P3 also requests R1.** Now P1 waits for R2, P2 and P3 both wait for R1, and no instance is free. Nobody can finish: **deadlock**.

> Both examples (and every other graph in this lesson) were checked with a small program that finds cycles and runs the "let someone finish" check.

🎯 **Wait-for graph (one line):** if every resource has one instance, you can remove the resource boxes and draw **Pi → Pj** when Pi waits for Pj. A cycle in this **wait-for graph** = deadlock. It is used for deadlock **detection** (Lesson 23).

### 3.5 Deadlock in code: two threads, two locks 🔴
OSTEP gives this exact example:
```
Thread 1:              Thread 2:
lock(L1);              lock(L2);
lock(L2);              lock(L1);     ← opposite order!
... use both ...       ... use both ...
unlock(L2);            unlock(L1);
unlock(L1);            unlock(L2);
```
- If Thread 1 gets L1, then a **context switch** happens (Lesson 9) and Thread 2 gets L2, then each one blocks on the lock the other holds: **deadlock**.
- OSTEP: "if this code runs, deadlock does not necessarily occur; rather, it may occur". That is why deadlock bugs are hard to find in testing.
- **Fix (preview of Lesson 23):** make every thread take the locks in the **same order** (always L1 before L2). Then a circle of waiting cannot form. The PostgreSQL and MySQL docs give the same advice for database rows.
- **Self-deadlock:** a thread that locks the same **non-reentrant** (non-recursive) mutex twice waits for itself forever (Lesson 19; GeeksforGeeks Q99). GATE CS 2017 asked for the minimum threads and locks that can deadlock: **1 thread, 1 lock**.

**Links back:**
- Lesson 19: P0 wait(S); wait(Q) and P1 wait(Q); wait(S) is the same two-lock deadlock.
- Lesson 20: the **swapped waits** in producer–consumer (sleeping while holding the mutex) and **dining philosophers** (all pick left → a circular wait of 5).
- Lesson 21: the "flags only" attempt deadlocks when both set their flags together.

### 3.6 The classic numerical 🔴 (placement MCQs + GATE)
**Question type:** "There are **n** processes. Each needs **at most k** instances of one resource type. Instances are requested one at a time. What is the **minimum** number of instances so that deadlock can **never** happen?"

**Think of the worst case.** A process that has all k instances finishes and releases them. So in a deadlock, every process holds **at most k − 1** and waits for one more, and **no instance is free**.
- Worst case: every process holds **k − 1** and waits. That uses **n(k − 1)** instances. If that is all the system has, nothing is free → deadlock is possible.
- Add **one** more instance: now at least one instance is always free in that worst case. Some process gets it, reaches k, finishes, and releases k instances. The others then finish one by one.

> **Minimum instances for no deadlock = n(k − 1) + 1**
>
> Different needs k₁, k₂, …, kₙ: **minimum = (k₁ − 1) + (k₂ − 1) + … + (kₙ − 1) + 1**
>
> Same thing turned around (R = number of instances):
> - **Deadlock is possible** if R ≤ n(k − 1). The largest R that can still deadlock is **n(k − 1)**.
> - **Maximum processes** that are always safe: n(k − 1) + 1 ≤ R → **n ≤ (R − 1) / (k − 1)**, take the whole number part.
> - **Largest k** that is always safe: n(k − 1) + 1 ≤ R → **k ≤ (R − 1) / n + 1**, take the whole number part.

(Same formula as the GeeksforGeeks pages "Program for Deadlock free condition" and "Relation between number of processes and number of resources".)

**Solved example 1 (GATE CS 2014 Set 3):** "A system contains three programs and each requires three tape units for its operation. The Minimum number of tape units which the system must have such that deadlocks never arise is ___."

| Program | Needs | Holds in the worst case | Waiting for |
|---|---|---|---|
| P1 | 3 | 2 | 1 more |
| P2 | 3 | 2 | 1 more |
| P3 | 3 | 2 | 1 more |
| **Total** | | **6 held, 0 free** | → deadlock possible with 6 |

```
Step 1: worst case held = n(k − 1) = 3 × (3 − 1) = 6
Step 2: add one         = 6 + 1 = 7
Answer: 7 tape units
Check:  with 7, one unit is free → P1 gets it (3 units) → finishes → frees 3 → P2, P3 finish ✔
```

**Solved example 2 (GATE CS 1997):** 3 processes, each needs 2 units → 3 × (2 − 1) + 1 = **4** (options were 3, 5, 4, 6).

**Solved example 3: maximum processes (GATE CS 1992):** 6 tape drives, each process may need 3. Maximum n that is guaranteed deadlock free?
```
n(3 − 1) + 1 ≤ 6  →  2n ≤ 5  →  n ≤ 2.5  →  n = 2
Check: n = 3 → each holds 2 → all 6 used, all wait → deadlock ✖.   n = 2 → fine ✔
```

**Solved example 4 (GATE CS 1998):** 6 tape drives, each process may need 2. n(2 − 1) + 1 ≤ 6 → **n = 5**.

**Solved example 5: largest k (GATE CS 2018):** 3 processes share 4 instances; each can request at most K, one at a time. Largest K that always avoids deadlock?
```
3(K − 1) + 1 ≤ 4  →  3K ≤ 6  →  K ≤ 2   → Answer 2
Check: K = 3 → P1 and P2 hold 2 each (all 4 used) and P3 waits too → deadlock ✖
```

**Solved example 6: different needs (GATE CS 1993):** 3 processes with peak demands 3, 4 and 6. For what m will deadlock not occur? Options 7, 9, 10, 13.
```
Worst case held = (3 − 1) + (4 − 1) + (6 − 1) = 2 + 3 + 5 = 10  → deadlock possible up to 10
Minimum safe m = 11  → among the options only 13 works → Answer 13
```
⚠️ Trap: 10 is in the options. With exactly 10 a deadlock is still possible.

**Solved example 7 (GATE CS 2026 Set 1):** 5 processes, each needs at most 2 → 5 × 1 + 1 = **6**.

**Watch out for the wording:**
- "**guaranteed** deadlock free / deadlock **never** arises" → use n(k − 1) + 1 (or more).
- "**could** lead to a deadlock" → any R **≤ n(k − 1)**. (GATE CS 2015 Set 2 asked this with 6 resources and "at most 2" each: deadlock needs **N ≥ 6**. Its printed options were disputed: examside says the official key gave option (D) N = 4, which the correct working does not support; Testbook changed that option to 6. Learn the method, not the key.)
- 🎯 GATE CS 2005 asked the general rule: Σ Sᵢ < m + n is a **sufficient** condition for no deadlock (same idea: Σ(Sᵢ − 1) + 1 ≤ m).

> Every answer above was checked by a small program that tries **every possible order** of one-at-a-time requests and looks for a stuck state, and by hand.

---

## 4. Real-world example 🟡
| Situation | Why it is a deadlock |
|---|---|
| **One pen, one notebook** (Riya and Aman) | Each holds one, wants the other, nobody gives up. |
| **Traffic gridlock** at a crossroads: four lines of cars, each blocking the road the next line needs | Each road space holds one car (mutual exclusion); each car holds its space and waits for the next (hold and wait); you cannot lift a car away (no preemption); the waiting goes round the crossroads (circular wait). |
| **Two bank transfers** (PostgreSQL docs): transfer 1 locks account 11111 then wants 22222; transfer 2 locks 22222 then wants 11111 | The same two-lock deadlock. PostgreSQL detects it and aborts one transaction. |

---

## 5. Practical relevance: where you will meet it as a software engineer
- **Multithreaded code:** Java `synchronized` blocks and `ReentrantLock`, Python `threading.Lock`, C `pthread_mutex_lock`. The Java tutorial's "Alphonse and Gaston" example: two threads call synchronized methods on each other's objects, and "each thread is waiting for the other".
- **Databases:**
  - PostgreSQL: "automatically detects deadlock situations and resolves them by aborting one of the transactions involved". Its advice: acquire locks on multiple objects "in a consistent order".
  - MySQL InnoDB: "detects the condition and rolls back one of the transactions (the victim)". Its advice: "use the same order of operations" in each transaction.
- **Inside the OS itself:** OSTEP's example: the virtual-memory code may need the file system, and the file system may need memory, so locks must be designed carefully.
- **Symptom:** the app **hangs**. With normal (blocking) locks the stuck threads are asleep, so they use **no CPU**. This helps tell deadlock apart from **livelock** (section 6.2), where the threads keep running. (With spinlocks, Lesson 19, even deadlocked threads burn CPU.)
- **Rules of thumb:** take multiple locks in **one fixed order**; do not wait for something slow while holding a lock; release locks in `finally`; when using try-lock with retry, add a small random delay to avoid livelock (OSTEP).
- 🎯 **Do operating systems prevent all deadlocks?** No. The UIC notes say UNIX and Windows mostly **ignore** the problem and leave it to programs (rebooting is cheaper than constant checking). Wikipedia calls this the **ostrich algorithm**. More in Lesson 23.

---

## 6. Important differences

### 6.1 Deadlock vs starvation 🔴 (very common follow-up)
| Point | **Deadlock** | **Starvation** (Lesson 15) |
|---|---|---|
| What happens | A **group** of processes all wait **for each other** | **One** (or a few) process waits a very long time; **others keep running** |
| Does the system make progress? | Not for the stuck group | **Yes**, other processes progress |
| Cause | All 4 Coffman conditions at the same time (a circle of waiting) | An **unfair policy**: priority scheduling, SJF, readers' preference (Lesson 20) |
| Can it end by itself? | **No**, never without outside action | **Possibly**, if the higher-priority work stops coming |
| Fix | Prevention, avoidance, detection + recovery (Lessons 23–24) | **Aging**, fair (FIFO) queues |
| Example | Two threads, two locks in opposite order | A low-priority job that never gets the CPU |

- Colorado State University OS slides: "Deadlock is a form of starvation, BUT with a stronger condition"; "Deadlock implies starvation"; "Starvation DOES NOT imply deadlock".
- ⚠️ One GeeksforGeeks comparison table calls starvation "lived lock". Do not repeat that: **livelock** is a different thing (next).

### 6.2 Livelock (one line) 🎯
**Livelock** = the processes are **not blocked**; they keep **reacting to each other** and changing state, but **nobody makes progress**. Java docs: like two people in a corridor who keep stepping aside the same way. OSTEP: two threads that keep trying to take two locks, failing, and retrying, forever.

| | Deadlock | Livelock |
|---|---|---|
| Processes | Blocked, waiting | Running, busy reacting to each other |
| State | Does not change | Keeps changing |
| Progress | None | None |

### 6.3 "Mutual exclusion" in Lesson 18 vs here 🟢
In Lesson 18, mutual exclusion is a **requirement we want** for the critical section. Here it is one of the **conditions that make deadlock possible**. Same idea (one at a time), different role.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A deadlock is a situation where a set of processes are blocked forever, because each process is holding a resource and waiting for another resource held by some other process in the same set. It can occur only if four conditions hold at the same time: mutual exclusion, hold and wait, no preemption and circular wait."

### 🗣️ 30-second answer
> "A deadlock is when two or more processes wait for each other forever. For example, process P1 holds resource R1 and wants R2, while P2 holds R2 and wants R1, so neither can continue. Four conditions, the Coffman conditions, must all hold together: mutual exclusion, meaning a resource is used by only one process at a time; hold and wait, meaning a process holds one resource while waiting for another; no preemption, meaning a resource can't be taken away by force; and circular wait, meaning there is a circle of processes each waiting for the next. If any one of them is broken, deadlock cannot happen, which is the idea behind deadlock prevention. We can model it with a resource allocation graph: with one instance per resource, a cycle means deadlock; with several instances, a cycle only means a deadlock is possible."

### ❓ Most asked questions
**Q1. What is meant by deadlock?** *(Unstop, Basic Q6; GeeksforGeeks Q74)*
A set of processes each waiting for a resource held by another process in the set, so none can proceed.

**Q2. What are the conditions for deadlock?** *(Unstop Basic Q7; GeeksforGeeks Q70; placementpreparation.io Q13; Deloitte page "Coffman's conditions")*
Mutual exclusion, hold and wait, no preemption, circular wait. All four must hold at the same time.

**Q3. Explain the concept of deadlock with an example.** *(Deloitte page)*
P1 holds the printer and wants the scanner; P2 holds the scanner and wants the printer. Or two threads locking two locks in opposite order.

**Q4. Explain the Resource Allocation Graph.** *(GeeksforGeeks Q73)*
Processes are circles, resource types are rectangles with one dot per instance. Request edge P → R, assignment edge R → P. No cycle → no deadlock. A cycle with single-instance resources → deadlock. A cycle with multi-instance resources → maybe.

**Q5. What is a deadlock, and how can it be prevented?** *(Capgemini page)*
Definition as above. Prevention = make sure one of the four conditions can never hold, for example take all locks in a fixed order (breaks circular wait) or request everything at once (breaks hold and wait). Other approaches: avoidance with the Banker's algorithm, detection and recovery, or ignoring it. Details: Lessons 23–24.

**Q6. Deadlock vs starvation?**
Deadlock: a group waits for each other, nobody moves, never ends by itself. Starvation: one process waits very long while others run; fixed by aging.

### 🔁 Follow-up questions interviewers may ask
- **Does a cycle in a RAG always mean deadlock?** → Only if every resource in the cycle has one instance. With several instances, it may not be.
- **Can deadlock happen with only one process?** → With a normal resource, no. But a thread that locks the same non-reentrant mutex twice deadlocks with itself (GATE 2017: 1 thread, 1 lock).
- **Can deadlock happen with a single resource that each process uses alone?** → No (ISRO 2016): a process holding the only resource is not waiting for anything else, so it finishes and releases it.
- **Why "necessary" conditions?** → All four must hold; break any one and deadlock is impossible.
- **How do you find a deadlock in a running Java program?** → The app hangs; a thread dump shows threads in the BLOCKED state, each waiting for a lock another one holds. (Detection algorithms: Lesson 23.)
- **What is livelock?** → Processes keep changing state in response to each other but make no progress; not blocked.
- **Minimum instances so that n processes needing at most k each never deadlock?** → n(k − 1) + 1.

### ⚠️ Common mistakes
- Saying "any **one** of the four conditions causes deadlock". ❌ **All four** together are needed.
- Drawing the assignment edge **P → R**. ❌ Request = **P → R**, assignment = **R → P** (GATE 2026 trap).
- "A cycle always means deadlock." ❌ Only with single-instance resources.
- "No preemption" written as "**preemption**" in a list of conditions. ❌ Preemption is what *breaks* the condition.
- Using **n × k** instead of **n(k − 1) + 1** in the numerical. ❌ n × k is enough, but it is not the minimum.
- In "maximum processes" questions, rounding **up** (2.5 → 3). ❌ Round **down**: 3 processes can deadlock.
- Mixing up deadlock (nobody moves) and starvation (others move, one waits).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2014 Set 3:** three programs, each requires three tape units; minimum units so deadlocks never arise → **7**.
- **GATE CS 1997:** 3 processes each requiring 2 units → **4**. **GATE CS 2026 Set 1:** 5 processes, each needs at most 2 → **6**.
- **GATE CS 1992:** 6 tape drives, each process may need 3; maximum n guaranteed deadlock free → **2**. **GATE CS 1998:** 6 drives, each needs 2 → **5**.
- **GATE CS 2018:** 3 processes share 4 instances; largest K that always avoids deadlock → **2**.
- **GATE CS 1993:** peak demands 3, 4, 6; options 7, 9, 10, 13 → **13** (minimum is 11).
- **GATE CS 2005:** n processes, m identical units, maximum need Sᵢ; sufficient condition for no deadlock → **Σ Sᵢ < (m + n)**.
- **GATE CS 2022:** TRUE → "Circular wait is a necessary condition" and "if every edge is an assignment edge, the system is not in deadlock". FALSE → "a cycle in the wait-for graph with multi-instance resources indicates deadlock" and "an unsafe state means deadlock will necessarily occur".
- **GATE CS 2026 Set 1:** FALSE → "Banker's algorithm is used to prevent deadlocks" (it **avoids** them, Lesson 24) and "An assignment edge … is marked from a process to a resource".
- **GATE CS 2017 Set 1:** non-reentrant locks; minimum threads x and locks y that can deadlock → **x = 1, y = 1**.
- **GATE CS 2010:** processes request Rᵢ and Rᵢ₊₂ (even i) or Rₙ₋ᵢ and Rₙ₋ᵢ₋₂ (odd i); deadlock possible for **n = 21, k = 12** (an even and an odd process can wait for each other in opposite order).
- **GATE CS 2021 Set 2:** a scheme that **kills the owner and takes its resource** (forced preemption) → no deadlock, but **starvation and livelock are possible**; mutual exclusion is not violated.
- **Govt-exam style (Testbook):** "Which is NOT a necessary condition for deadlock? Hold and wait / No pre-emption / Circular wait / **Mutual conclusion**" (NVS JSA 2017). "With single resource, deadlock occurs …" → **None of these** (ISRO Scientist CS 2016). "What is a deadlock?" (UPSSSC JE 2021). "A situation where two or more processes are blocked, waiting for resources held by each other is called" → **Deadlock** (CUET PG 2025).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/) | The pen-and-notebook deadlock, the 4 conditions appearing one by one, a resource allocation graph built edge by edge, a cycle with and without deadlock, two threads with two locks, and the n(k − 1) + 1 numerical with tape units. |
| [Gate Smashers: L-4.1 DEADLOCK concept, Example, Necessary condition (YouTube)](https://www.youtube.com/watch?v=rWFH6PLOIEI) | Lecture on the definition, an example and the four necessary conditions. (Video checked: YouTube confirms this title and channel.) |
| [GeeksforGeeks: Deadlock in Operating System (YouTube)](https://www.youtube.com/watch?v=onkWXaXAgbY) | Short explainer of deadlock. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: resource allocation graph deadlock](https://www.youtube.com/results?search_query=resource+allocation+graph+deadlock+operating+system) | This is a **search link**, not one specific video. Pick a short one from a known channel. |
| [GeeksforGeeks: Resource Allocation Graph](https://www.geeksforgeeks.org/operating-systems/resource-allocation-graph-rag-in-operating-system/) | Text with single- and multi-instance examples, with and without deadlock. |
| [UIC course notes: Deadlocks (Silberschatz-based)](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/7_Deadlocks.html) | System model, the four conditions, RAG rules. Sections 7.1–7.2 are this lesson; the rest is Lessons 23–24. |
| [OSTEP: Common Concurrency Problems (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf) | Free textbook chapter: the two-lock deadlock, the four conditions, livelock. Optional. |

---

## 10. Quick revision
1. **Deadlock** = a set of processes, each waiting for a resource held by another in the set → nobody ever continues.
2. A resource type has one or more **instances**; a process does **request → use → release**.
3. **4 necessary (Coffman) conditions, all together:** Mutual exclusion · Hold and wait · No preemption · Circular wait. Break any one → no deadlock (Lesson 23).
4. **RAG:** process = circle, resource = rectangle with dots; **request P → R**, **assignment R → P**. No cycle → no deadlock; cycle + single instances → deadlock; cycle + multiple instances → maybe.
5. **Numerical:** n processes, each needs at most k → minimum instances = **n(k − 1) + 1**; max processes = ⌊(R − 1)/(k − 1)⌋. **Deadlock ≠ starvation** (others keep running; fixed by aging). Livelock = busy but no progress.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Previous:** Lesson 21: Peterson's Solution, Monitors · **Next:** Lesson 23: Deadlock Prevention, Avoidance, Detection, Recovery (how to break each condition, the safe state, and what the OS does when a deadlock has already happened).
