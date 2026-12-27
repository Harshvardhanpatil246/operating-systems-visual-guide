<!-- Folder: Lesson 19 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Mutex: one washroom, one key | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#mutex) |
| 2. Semaphore: a counter with two atomic operations | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore) |
| 3. Counting semaphore: 3 printers, 5 processes (blocking version) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting) |
| 4. Two ways to wait: spinning (busy waiting) or sleeping in a queue | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs) |
| 5. Semaphore for ordering: run B only after A (S starts at 0) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering) |
| 6. The classic numerical: final value and blocked processes | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical) |
| 7. Mutex vs semaphore: the most asked question | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences) |
| 📋 **Question bank: 60 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every numerical uses final value = initial − (number of P) + (number of V); "how many blocked" uses the blocking version (S can go negative, |S| = number waiting) unless the question says otherwise. Both wait/signal definitions (busy waiting and blocking) are explained. All numbers were checked with a small semaphore simulator and by hand.

---

# Lesson 19: Mutex and Semaphore 🔴 MUST LEARN

## 0. In one line
A **mutex** is a **lock with one key**: a thread locks it before the critical section and the **same thread** unlocks it after. A **semaphore** is an **integer counter** that is changed only by two **atomic** operations, **wait(S)** (also called **P**) and **signal(S)** (also called **V**). It can let **one** process in (binary semaphore) or **up to N** processes in (counting semaphore), and it can also make one process **wait for a signal** from another.

> **Quick recall (Lesson 18, 3 lines):** A **race condition** happens when two threads change shared data at the same time and the result depends on who runs first. The code that touches shared data is the **critical section (CS)**. Every process wraps it as **entry section → CS → exit section → remainder section**, and a correct solution must give **Mutual exclusion** (only one in the CS), **Progress** (if the CS is free, someone who wants it gets in soon) and **Bounded waiting** (nobody waits forever).
>
> **Today's question:** what do we actually write in the **entry section** and the **exit section**? Answer: **lock / unlock** (mutex) or **wait / signal** (semaphore).

---

## 1. What is it? 🔴

### 1.1 Mutex (mutual exclusion lock)
**Mutex** is short for **MUTual EXclusion**. It is a lock with two states: **locked** and **unlocked**.

```
 entry section  →   lock(m)      // also called acquire()
 critical section   ... use the shared data ...
 exit section   →   unlock(m)    // also called release()
```

- If the mutex is **unlocked**, `lock()` locks it and the thread enters the CS.
- If it is **already locked**, the thread **waits** until the owner unlocks it.
- **Only the thread that locked it should unlock it.** This is called **ownership**. GeeksforGeeks: "only owner can release the lock."

**Analogy:** a washroom with **one key**. Whoever takes the key goes in; everybody else waits outside. The **same person** who took the key brings it back.

### 1.2 Semaphore
A **semaphore** is an **integer variable S** that, apart from being given a starting value, is touched **only** through two operations:

| Operation | Other names | What it does (simple idea) |
|---|---|---|
| **wait(S)** | **P(S)**, down, `acquire()`, `sem_wait()` | "I want to use one unit." Decreases S by 1. If nothing is free, the caller **waits**. |
| **signal(S)** | **V(S)**, up, `release()`, `sem_post()` | "I am giving one unit back." Increases S by 1, and **wakes up one waiting process** if there is any. |

- The names **P** and **V** come from Dutch words used by **Edsger Dijkstra**, who invented the semaphore (OSTEP, a free OS textbook, and the Python docs).
- **Atomic** = the operation runs as **one indivisible step**: nobody can interrupt it halfway, and two processes can never be inside wait(S) on the same S at the same moment. (The UIC course notes based on Silberschatz: "Key to the success of semaphores is that the wait and signal operations be atomic.")

**Why must they be atomic?** Imagine S = 1 and wait(S) were *not* atomic. P1 reads S = 1 … and is switched out. P2 also reads S = 1 and enters the CS. P1 comes back, still thinking S = 1, and also enters. **Two in the CS**: that is the race condition from Lesson 18 again, now inside the lock itself. (🎯 GATE 1990 fill-in: "Semaphore operations are atomic because they are implemented within the OS ___" → **kernel**.)

---

## 2. Why do we need it? 🟡

- Lesson 18 showed the problem: **shared data + threads = race condition**, so the CS needs a guard.
- Writing a correct guard by hand is tricky (you will see Peterson's solution in Lesson 21). The OS and libraries give us **ready-made tools** instead: **mutex** and **semaphore**.
- They solve **two different jobs**:
  1. **Mutual exclusion** → "only one at a time in the CS" (mutex, or a semaphore with S = 1).
  2. **Counting and ordering** → "at most 3 at a time" (counting semaphore), or "B must run only after A" (semaphore with S = 0).

This is also why IPC with **shared memory** (Lesson 12) needs semaphores or mutexes: the two processes must take turns.

---

## 3. How does it work?

### 3.1 Mutex step by step 🔴

```
 Thread T1                        Thread T2
 lock(m)   → m was free → T1 in   
 ...CS...                         lock(m) → m is locked → T2 WAITS
 unlock(m) → m free again   ───►  T2 gets the lock → T2 in CS
                                  ...CS...
                                  unlock(m)
```

Only one thread is in the CS at any moment → **Mutual exclusion** ✔.

### 3.2 How does a waiting thread wait? Spinlock vs blocking lock 🟡

| | **Spinlock** (busy waiting) | **Blocking / sleeping lock** |
|---|---|---|
| What the waiting thread does | Keeps checking "free yet? free yet?" in a loop | Goes to sleep in a **waiting queue**; the CPU runs someone else |
| CPU use while waiting | **Wastes CPU** (busy waiting) | No CPU wasted while it sleeps |
| Cost | No context switch | Needs a context switch to sleep and to wake up |
| Good when | The CS is **very short** and there are **multiple cores** | The wait may be **long** |

- **Busy waiting** = a process keeps using the CPU just to check a condition, doing no useful work. OSTEP: spinning "wastes time waiting for another thread to release a lock".
- The UIC notes: spinlocks "do not incur the overhead of a context switch", so they are used on multi-core machines when the lock is expected to be released soon.
- On a **single CPU**, a spinning thread only wastes its time slice, because the lock holder cannot even run while it spins (OSTEP).

### 3.3 Semaphore: the TWO definitions you will see 🔴 (read the question!)

Textbooks write wait() and signal() in two ways. Know both.

**(a) Busy-waiting version (value never goes below 0)**
```
wait(S):    while (S <= 0) ;   // do nothing, keep checking (busy waiting)
            S--;
signal(S):  S++;
```
- S is always **0 or more**. A process that finds S = 0 just **spins** (busy waits).
- POSIX semaphores (POSIX = the common standard for Unix-like systems such as Linux, Lesson 12) and Python's Semaphore also keep the value **≥ 0** (man7: "an integer whose value is never allowed to fall below zero"; Python: "The counter can never go below zero").

**(b) Blocking version with a waiting queue (value CAN go negative)**
```
wait(S):    S--;
            if (S < 0) { put this process in S's queue; block (sleep); }
signal(S):  S++;
            if (S <= 0) { remove one process from the queue; wake it up; }
```
- No busy waiting: a waiting process **sleeps** in the queue.
- Because S is decreased **before** the check, it can go **negative**. 🔴 **If S is negative, |S| = the number of processes waiting (blocked) on it.** (UIC notes: "its magnitude is the number of processes waiting for that semaphore"; OSTEP says the same.)
- GATE CS 2008 defined P and V exactly like this: "P(s): s = s − 1; if s < 0 then wait; V(s): s = s + 1; if s <= 0 then wakeup a process waiting on s".

**Which one in exams?** There is no single rule. The question usually tells you:
- "Final value after x P and y V operations" → the formula below works for **both** (the GATE 1992 answer even passes through −13).
- "**How many processes are blocked**" or a negative value → use **(b)**.
- GATE 2016 said "**non-negative** counting semaphore" → that is **(a)**-style: the value never drops below 0.
- ✅ **Rule for this course:** read the question; if it doesn't say, use **(b)** for "how many are blocked".

### 3.4 Binary vs counting semaphore 🔴

| | **Binary semaphore** | **Counting semaphore** |
|---|---|---|
| Values (ignoring negatives) | Only **0 or 1** | **0 to N** (any non-negative integer) |
| Start value | Usually **1** | **N** = number of identical resources |
| Used for | **Mutual exclusion** (one at a time), or simple signalling | Managing **N identical resources** |
| Example | One shared bank-account record | **3 printers**, 5 parking spots, a pool of 5 database connections |

**Counting semaphore example: 3 printers, S = 3** (blocking version (b)):

| Step | Operation | S after | In use | Waiting queue |
|---|---|---|---|---|
| 1 | P1: wait(S) | 2 | P1 | – |
| 2 | P2: wait(S) | 1 | P1, P2 | – |
| 3 | P3: wait(S) | 0 | P1, P2, P3 | – |
| 4 | P4: wait(S) | **−1** | P1, P2, P3 | **P4** |
| 5 | P5: wait(S) | **−2** | P1, P2, P3 | **P4, P5** |
| 6 | P1: signal(S) | −1 | P2, P3, **P4** (woken) | P5 |
| 7 | P2: signal(S) | 0 | P3, P4, **P5** (woken) | – |

- After step 5, S = −2 → **2 processes are waiting** (|−2| = 2) ✔.
- With the busy-waiting version (a), S would stay at **0** in steps 4–5, and P4, P5 would be **spinning** instead of sleeping. Same final answer here: S = 0.
- Python's docs give a real example: a `BoundedSemaphore` with value 5 to limit connections to a database server.

### 3.5 Two ways to USE a semaphore 🔴

**Use 1: mutual exclusion → start S at 1**
```
wait(mutex);        // entry section
   critical section
signal(mutex);      // exit section
```
Testbook MCQ: to let only one process into its critical section, a binary semaphore is initialised to **1**.

**Use 2: ordering / signalling → start S at 0** ("run B only after A")
```
Process P1:   A;  signal(S);
Process P2:   wait(S);  B;
```
- If P2 comes first: wait(S) finds S = 0 → P2 **waits**. When P1 finishes A, signal(S) wakes P2, and B runs. ✔
- If P1 comes first: signal(S) makes S = 1. Later P2's wait(S) makes it 0 and passes **immediately**. B still runs after A ✔.
- This is the classic textbook example (UIC notes: "Because synch was initialized to 0, process P2 will block on the wait until after P1 executes the call to signal"). OSTEP calls it "Semaphores for ordering".
- A mutex **cannot** do this job, because the thread that unlocks must be the one that locked. Here P1 signals and P2 waits: no ownership. That is exactly the difference.

⚠️ **Wrong start values break things:** S = 0 for mutual exclusion → nobody can ever enter (all wait). S = 2 for mutual exclusion → **two** processes can be in the CS → race condition again (GATE 2013 and 2023 test this).

### 3.6 The classic numerical 🔴 (asked in GATE and placement MCQs)

Each **P (wait)** subtracts 1 and each **V (signal)** adds 1. So:

> **Final value = Initial value − (number of P) + (number of V)**
>
> (blocking version) **If the final value is negative, |final value| processes are blocked.**

The order of the operations does not change the final value (each one is just −1 or +1).

**Solved example 1 (GATE CS 1992):** A counting semaphore is 7. Then 20 P operations and 15 V operations are completed. Final value?
```
Step 1: start                 S = 7
Step 2: 20 P operations       S = 7 − 20 = −13
Step 3: 15 V operations       S = −13 + 15 = 2
Answer: 2   (options were 42, 2, 7, 12)
```

**Solved example 2 (GATE CS 1998):** Initialised to 10; 6 P and 4 V. → 10 − 6 + 4 = **8**.

**Solved example 3 (blocked processes):** S = 2. Five different processes each do wait(S), and no one does signal(S).

| Operation | Version (b) blocking: S | Blocked | Version (a) busy-wait: S | Spinning |
|---|---|---|---|---|
| start | 2 | 0 | 2 | 0 |
| wait by A | 1 | 0 | 1 | 0 |
| wait by B | 0 | 0 | 0 | 0 |
| wait by C | −1 | C | 0 | C |
| wait by D | −2 | C, D | 0 | C, D |
| wait by E | **−3** | **C, D, E → 3** | **0** | **C, D, E → 3** |

Both versions: **2 got in, 3 are waiting**. Only the value of S looks different (−3 vs 0). So always check which version the question uses.

**Solved example 4: find the missing count (Testbook MCQ):** Value is 7; then 20 P and x V; final value 5.
```
5 = 7 − 20 + x   →   x = 5 − 7 + 20 = 18
```

**Solved example 5 (GATE CS 2016, harder):** "Consider a non-negative counting semaphore S … 20 P(S) operations and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is" ___
```
Think: S can never go below 0. Each P needs one unit. Units available in total
       = initial value x + 12 (one from each V).
Step 1: For ALL 20 P's to finish we need  x + 12 ≥ 20  →  x ≥ 8.
Step 2: So at least one P stays blocked when  x + 12 < 20  →  x ≤ 7.
Answer: 7     (same as Testbook's working: final value −1 ≥ x − 20 + 12 → x ≤ 7)
```
Check: x = 7 → 19 P's can finish, 1 stays blocked ✔. x = 8 → all 20 can finish ✔.

> All numbers in this lesson were checked with a small semaphore simulator (both versions) and by hand.

### 3.7 A common mistake: wrong order of wait() → deadlock (teaser) 🟡
```
P0: wait(S); wait(Q); ...        P1: wait(Q); wait(S); ...      (S = Q = 1)
```
If P0 gets S and P1 gets Q, each now waits forever for the other. This is a **deadlock**: Module 5. Also, forgetting signal() or unlock() makes everyone else wait forever.

---

## 4. Real-world example 🟡
- **Mutex = a single washroom key** at a café. One person at a time; the same person returns the key.
- **Counting semaphore = a parking lot with 5 spots and a display board.** The board shows free spots (S). A car entering = wait (S − 1). A car leaving = signal (S + 1). Board at 0 → the next car waits at the gate.
- **Signalling semaphore = a food-delivery app:** the "Out for delivery" step (B) can start only after the restaurant signals "Food ready" (A).

---

## 5. Practical relevance: where you will meet these as a software engineer
(Names checked on the official docs / man7.org pages.)
- **Java:** `synchronized` blocks/methods (built-in lock), `ReentrantLock` with `lock()` / `unlock()` (it is "owned by the thread last successfully locking"; if another thread calls `unlock()`, it throws `IllegalMonitorStateException`), and `java.util.concurrent.Semaphore` with `acquire()` / `release()` (a counting semaphore of "permits").
- **Python:** `threading.Lock` and `threading.Semaphore` / `BoundedSemaphore` (`acquire()` / `release()`, or `with lock:`). ⚠️ Python's plain `Lock` is "not owned by a particular thread"; its `RLock` is owned.
- **C (POSIX threads, Linux):** `pthread_mutex_lock()` / `pthread_mutex_unlock()` for a mutex; `sem_wait()` / `sem_post()` for a semaphore (POSIX = a common standard for Unix-like systems, Lesson 12).
- **Best practice (Java docs):** call `lock()`, then put the CS in `try`, and `unlock()` in `finally`, so the lock is released even if an error happens.
- **Real use:** a database **connection pool** (counting semaphore), a **rate limit** of "at most 10 downloads at once", protecting a shared counter or cache (mutex).

---

## 6. Important differences

### 6.1 Mutex vs binary semaphore vs counting semaphore 🔴 (the most asked question)

| Point | **Mutex** | **Binary semaphore** | **Counting semaphore** |
|---|---|---|---|
| What it is | A **lock** (locking mechanism) | An integer **0/1** (signalling mechanism) | An integer **0..N** (signalling mechanism) |
| Operations | lock() / unlock() (acquire / release) | wait() / signal() (P / V) | wait() / signal() (P / V) |
| **Ownership** | **Yes**: only the thread that locked it should unlock it | **No**: any process can signal | **No**: any process can signal |
| How many in at once | 1 | 1 | Up to N |
| Main purpose | Mutual exclusion on a CS | Mutual exclusion **or** signalling ("A done, B may go") | N identical resources (printers, connections) |
| Can do "run B after A"? | No (ownership) | **Yes** (start at 0) | Yes |
| Example | Protect one shared variable | Protect one record; or event signal | 3 printers, 5 DB connections |

**"Is a binary semaphore the same as a mutex?"** Sources disagree in wording, so answer carefully:
- They **behave alike** for mutual exclusion (both allow one at a time). OSTEP and the Java docs even say a semaphore initialised to 1 can serve as a lock, "more commonly known as a binary semaphore".
- But they are **not the same**: a mutex has **ownership** (only the locker unlocks), a semaphore does **not** (Java docs: "the 'lock' can be released by a thread other than the owner (as semaphores have no notion of ownership)"). GeeksforGeeks: "The purposes of mutex and semaphore are different."
- ✅ **Interview line:** "A mutex is a locking mechanism with ownership; a semaphore is a signalling mechanism without ownership. A binary semaphore can be used like a mutex, but anyone can signal it."

### 6.2 Spinlock vs blocking lock 🟡
See the table in 3.2: spin = busy waiting, no context switch, good for very short waits on multi-core; blocking = sleep in a queue, no CPU wasted, good for long waits.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A mutex is a mutual-exclusion lock: a thread locks it before entering the critical section and the same thread unlocks it after, so only one thread is inside at a time. A semaphore is an integer variable accessed only through two atomic operations, wait (P) and signal (V). A binary semaphore takes values 0 and 1; a counting semaphore can go up to N and controls access to N identical resources."

### 🗣️ 30-second answer (mutex vs semaphore)
> "Both are synchronization tools that protect shared resources, but they are different. A mutex is a locking mechanism with ownership: only the thread that locked it can unlock it, and only one thread can hold it. A semaphore is a signalling mechanism: it is a counter changed by wait, which decrements it and blocks if nothing is free, and signal, which increments it and wakes a waiting process. Any thread can signal it. A binary semaphore, with values 0 and 1, can be used like a mutex, and a counting semaphore initialised to N lets up to N threads use a resource, like a pool of 3 printers or 5 database connections. A semaphore initialised to 0 is also used for ordering, so one process waits until another signals."

### ❓ Most asked questions
**Q1. What are semaphores, and why are they used?** *(Unstop)*
An integer variable used through atomic wait() and signal() to control access to shared resources. Used for mutual exclusion (S = 1), for N identical resources (S = N) and for ordering (S = 0), to prevent race conditions.

**Q2. What is the difference between a mutex and a semaphore?** *(placementpreparation.io freshers list; Deloitte page lists "semaphores, mutex locks")*
Mutex = lock with ownership, one holder, lock/unlock. Semaphore = counter without ownership, wait/signal, binary or counting, also used for signalling.

**Q3. Binary semaphore vs counting semaphore?**
Binary: 0 or 1, one at a time. Counting: 0..N, up to N at a time, for N identical resources.

**Q4. What are wait() and signal() (P and V)?**
wait/P: S − 1, wait if no unit is free. signal/V: S + 1, wake one waiting process. Both are atomic.

**Q5. Why must wait() and signal() be atomic?**
Otherwise two processes could both read S = 1 and both enter the CS: a race condition inside the semaphore itself.

**Q6. What is busy waiting? What is a spinlock?**
Busy waiting = looping on the CPU while checking a condition. A spinlock is a lock whose waiters busy-wait. Fine for very short waits on multi-core; wasteful otherwise.

**Q7. What are the advantages and drawbacks of semaphores?** *(GeeksforGeeks Q38, Q62)*
Advantages: prevent race conditions, give mutual exclusion, count resources, order processes. Drawbacks: wrong order of wait/signal causes deadlock or broken mutual exclusion, hard to debug, priority inversion, busy waiting in the simple version.

### 🔁 Follow-up questions interviewers may ask
- **Can a thread unlock a mutex locked by another thread?** → It should not. Java's `ReentrantLock` throws `IllegalMonitorStateException`; POSIX error-checking mutexes return the error code EPERM; for a normal POSIX mutex it is undefined behaviour.
- **What happens if a thread locks the same (non-recursive) mutex twice?** → It blocks on itself: a self-deadlock (GeeksforGeeks Q99). A **recursive / reentrant** mutex (Java `ReentrantLock`, Python `RLock`) allows it.
- **What value should a semaphore start with for mutual exclusion? For ordering?** → 1. And 0.
- **If S = −3, what does it mean?** → (Blocking version) 3 processes are waiting on S.
- **Which is better, spinlock or blocking lock?** → Spin for very short critical sections on multi-core; block for longer waits.
- **How does a semaphore avoid starvation?** → Use a FIFO waiting queue, so the longest-waiting process is woken first (GeeksforGeeks Q63). (The semaphore itself does not guarantee it: it depends on the queue.)
- **What is priority inversion?** (Lesson 15) → A high-priority task waits for a lock held by a low-priority task; fixed by **priority inheritance**.

### ⚠️ Common mistakes
- "Mutex and binary semaphore are exactly the same." ❌ Ownership differs.
- "signal() always increases S and nothing else." ❌ In the blocking version it also **wakes one waiting process** when S ≤ 0.
- Starting a mutual-exclusion semaphore at 0 (nobody enters) or at 2 (two enter).
- Saying "a semaphore value can never be negative" without saying **which definition**. In the blocking version it can, and |S| = number waiting.
- Calling wait() in the wrong order on two semaphores → deadlock. Forgetting signal()/unlock() → everyone waits forever.
- Treating the formula as "order matters". It doesn't: final = initial − P + V.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 1992:** value 7, then 20 P and 15 V → **2**. **GATE CS 1998:** 10, then 6 P and 4 V → **8**.
- **GATE CS 2016 (Set 2):** non-negative counting semaphore, 20 P and 12 V in some order; largest initial value so that at least one P stays blocked → **7**.
- **GATE CS 1990:** semaphore operations are atomic because they are implemented in the OS **kernel**.
- **GATE CS 1997:** P1–P9 each do P(mutex) … CS … V(mutex); P10 wrongly does V(mutex) … CS … V(mutex) (mutex = 1). Largest number inside the CS at once → **"None of the above"**: all **10** can get in, because each extra V lets one more process in.
- **GATE CS 2013:** x = 0; W and X do x + 1, Y and Z do x − 2, each inside P(S) … V(S) with **S = 2**. Maximum final x → **2**. Lesson: S = 2 lets **two** processes into the CS, so updates can be lost (race condition).
- **GATE CS 2023:** 5 incr() and 3 decr() threads on X = 10, inside wait(s)/signal(s). Binary s = 1 → X is always **12**. Counting s = 2 → the minimum possible is **7** (all five increments can be lost). Answer (12, 7).
- **GATE CS 2021 (Set 1):** S = 5, each of 5 threads runs wait(S); wait(S); counter++; signal(S); signal(S). Possible: **deadlock of all threads** (all pass the first wait, S becomes 0, all block on the second), counter = 5, counter = 1. Not possible: counter = 0.
- **GATE CS 2008** defined P(s) as "s = s − 1; if s < 0 then wait" → the blocking version: negative values allowed.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/) | Washroom-key mutex, wait/signal on a counter, 3 printers with a waiting queue, spinning vs sleeping, "run B after A", the GATE numerical, mutex vs semaphore. |
| [Neso Academy: Semaphores (YouTube)](https://www.youtube.com/watch?v=XDIOC2EY5JE) | Lecture on semaphores and wait()/signal(). (Video checked: YouTube confirms this title and channel.) |
| [Jacob Sorber: What is a semaphore? How do they work? (Example in C) (YouTube)](https://www.youtube.com/watch?v=ukM_zzrIeXs) | Real C code with POSIX semaphores. Optional, for coders. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: mutex vs semaphore](https://www.youtube.com/results?search_query=mutex+vs+semaphore+operating+system) | This is a **search link**, not one specific video. Pick a short one from a known channel. |
| [GeeksforGeeks: Semaphores in Process Synchronization](https://www.geeksforgeeks.org/operating-systems/semaphores-in-process-synchronization/) | Text: wait/signal, binary vs counting, advantages and limitations. |
| [GeeksforGeeks: Mutex vs Semaphore](https://www.geeksforgeeks.org/operating-systems/mutex-vs-semaphore/) | Comparison table: locking vs signalling, ownership. |
| [OSTEP: Semaphores chapter (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf) | Free textbook chapter: binary semaphores as locks, semaphores for ordering. Optional. |

---

## 10. Quick revision
1. **Mutex** = lock with **ownership**: lock() before the CS, the **same thread** unlock()s after. One thread at a time.
2. **Semaphore** = integer S, changed only by **atomic wait(S) / P** (S − 1, wait if nothing free) and **signal(S) / V** (S + 1, wake one waiter).
3. **Binary** (0/1, start 1 → mutual exclusion) vs **counting** (0..N, start N → N identical resources). **Start 0 → ordering** ("B after A").
4. Two definitions: **busy-wait** (S ≥ 0, spinning) and **blocking** (queue; S can be negative; **|S| = number waiting**). Read the question.
5. **Final = initial − P + V.** Spinlock = busy waiting (short waits, multi-core); blocking lock = sleep in a queue. Wrong order of wait() → deadlock (Module 5).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
