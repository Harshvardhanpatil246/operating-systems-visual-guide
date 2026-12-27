<!-- Folder: Lesson 21 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Attempt 1: one "turn" variable (strict alternation) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#turn) |
| 2. Peterson's solution: both processes try at the same time | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson) |
| 3. Why hardware help? A plain lock fails; test-and-set is atomic | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware) |
| 4. A spinlock from test-and-set: busy waiting and no bounded waiting | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock) |
| 5. A monitor: one room, one door, a waiting bench | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor) |
| 6. Signal with nobody waiting: semaphore remembers, condition variable forgets | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#cv-vs-sem) |
| 📋 **Question bank: 57 questions** (interview, GATE PYQs, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#practice) |

📄 Text versions: [questions.md](questions.md) (all 57 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every claim about which requirement (mutual exclusion, progress, bounded waiting, deadlock) a 2-process protocol satisfies was checked with a small program that explores all interleavings of the two processes: strict alternation, flags only, Peterson's solution (and two broken variants), the GATE 2001/2007/2009/2010/2015/2016 codes, and test-and-set / compare-and-swap locks. GATE questions were copied from pages that show the accepted answer (examside, Testbook, GATE Overflow).

---

# Lesson 21: Peterson's Solution, Hardware Instructions and Monitors 🟢 AWARENESS (🎯 GATE)


## 0. In one line
There are three ways to protect a critical section: **in software** (Peterson's solution: two variables `flag` and `turn`, works for 2 processes), **with hardware help** (an **atomic** instruction such as **test-and-set** or **compare-and-swap**, used to build a **spinlock**), and **with a language construct** (a **monitor**: only one process inside at a time, plus **condition variables** to wait for something).

> **Recall (Lesson 18, 3 lines):** A **race condition** happens when two processes change shared data at the same time and the result depends on who runs first. The code that touches shared data is the **critical section (CS)**. Around it are the **entry section** (ask permission), the **exit section** (give it back) and the **remainder section** (all other code).
> A correct solution must give **Mutual exclusion** (only one process in its CS at a time), **Progress** (if the CS is free and someone wants it, the choice is made soon, and a process in its remainder section cannot block others) and **Bounded waiting** (a waiting process gets in after a limited number of turns of the others).

> **Recall (Lessons 19–20, 2 lines):** A **mutex** is a lock; a **semaphore** is an integer used with **wait(S)** (also called **P**) and **signal(S)** (also called **V**). **Busy waiting** = looping and checking again and again while waiting; a lock that waits like this is a **spinlock**. Lesson 20 used semaphores for Producer-Consumer, Readers-Writers and Dining Philosophers.

**How interviews and tests ask this (research, Dec 2026):**
- **Interviews (fresher lists):** GeeksforGeeks' OS interview list asks *"What is Peterson's Approach?"* (Q64), *"What are the solutions to the Critical Section Problem?"* (Q66: software, hardware such as test-and-set / compare-and-swap, semaphores) and *"Name the Synchronization Techniques"* (Q59: includes condition variables). Unstop's Top 50 and placementpreparation.io's freshers list do **not** ask Peterson, test-and-set or monitors. So for service companies, know the **1–2 line definitions** and the **monitor vs semaphore** difference.
- **GATE:** many past papers give a short 2-process entry/exit code and ask which requirement fails (GATE 2016, 2010, 2007, 2015, 2001), or ask about test-and-set (GATE 2009) and monitors (GATE 1991). Section 8 has them.

---

## 1. What is it? 🟢

| Word | Meaning |
|---|---|
| **Software solution** | Protect the CS using only normal variables and normal code (read and write memory). No special hardware, no OS help. **Peterson's solution** is the famous one. |
| **Peterson's solution** 🎯 | A software solution for **2 processes** using two shared variables: `flag[2]` ("I want to enter") and `turn` ("whose turn it is to go first"). It satisfies all three requirements. Gary L. Peterson published it in **1981** (Wikipedia). |
| **Atomic** | Done as **one indivisible step**. Nobody can run in the middle of it, not even a process on another CPU. Either it fully happens or it has not started. |
| **Test-and-set** (TestAndSet, also called test-and-set lock, TSL) | A hardware instruction that, **atomically**, returns the old value of a variable and sets it to `true` (1). |
| **Compare-and-swap** (CAS) | A hardware instruction that, **atomically**, checks "is the value equal to what I expect?" and only if yes, writes a new value. It returns the old value. |
| **Spinlock** | A lock where a waiting process keeps looping ("spinning") until the lock is free. That is busy waiting (Lesson 19). |
| **Monitor** 🟡 | A high-level construct provided by a programming language: **shared data + the procedures (functions) that use it**, packed together. **Only one process can be active inside a monitor at a time**, so mutual exclusion is automatic. |
| **Condition variable** 🟡 | A waiting place inside a monitor. `x.wait()` = "I will sleep here until someone signals x". `x.signal()` = "wake up one process sleeping on x". |

---

## 2. Why do we need it? 🟡

- Lesson 18 showed the problem: without protection, two processes corrupt shared data (race condition).
- **Can we solve it with plain code?** Yes, for 2 processes: Peterson's solution. But it is tricky, uses busy waiting, and modern CPUs can break it (section 3.3).
- **So hardware helps.** CPUs give **atomic** instructions (test-and-set, compare-and-swap). With them a lock is just 3–4 lines, for any number of processes. Locks and semaphores (Lesson 19) are built on top of these.
- **But semaphores are easy to misuse.** Swap `wait` and `signal` by mistake and two processes enter together (a Testbook MCQ asks exactly this: answer "violation of mutual exclusion"); forget a `signal` and processes wait forever. **Monitors** move the locking into the language, so the programmer cannot forget it.

```
  Level:   Software only        →   Hardware help          →   High-level (language)
           Peterson (2 procs)       test-and-set, CAS            Monitor + condition variables
                                    → spinlock, mutex,           (Java synchronized,
                                      semaphore                    wait/notify)
```

---

## 3. How does it work?

### 3.1 First attempt: a single `turn` variable (strict alternation) 🎯
**Idea:** a shared variable `turn`. P0 may enter only when `turn == 0`, P1 only when `turn == 1`. When you leave, give the turn to the other one.

```
shared int turn = 0;

P0:                              P1:
while (turn == 1) ;   // wait    while (turn == 0) ;   // wait
  critical section                 critical section
turn = 1;             // exit    turn = 0;             // exit
  remainder section                remainder section
```

| Requirement | Result | Why |
|---|---|---|
| Mutual exclusion | ✅ Holds | `turn` has only one value at a time, so only one process can pass its `while`. |
| Progress | ❌ **Fails** | P0 leaves and sets `turn = 1`. P1 is busy in its remainder section and does not want the CS. Now P0 wants to enter again, but `turn` is 1, so **P0 waits even though the CS is empty**. A process outside its CS (P1) is blocking P0. |
| Bounded waiting | ✅ Holds | A waiting process waits for at most one entry of the other. |

The processes are forced to take turns strictly (P0, P1, P0, P1, …). That is why it is called **strict alternation**. **GATE CS 2016** asked this exact code: answer **"violates progress requirement"**.

**Second attempt: flags only** (GATE CS 2007): each process sets `wants[i] = true` and waits while the other's flag is true. Mutual exclusion holds, but if **both set their flags at the same moment, both wait forever** (deadlock). Peterson fixes this by adding `turn`.

### 3.2 Peterson's solution 🎯 (know this code)
**Shared variables:** `boolean flag[2]` (both `false` at the start) and `int turn`.
- `flag[i] = true` means "Pi wants to enter".
- `turn = j` means "if we both want it, **you** go first" (being polite).

```
// Code for process Pi  (i = 0 or 1, j = the other one: j = 1 - i)
do {
    flag[i] = true;                 // I want to enter
    turn = j;                       // but you may go first
    while (flag[j] && turn == j) ;  // wait while the other wants it AND it is the other's turn
        critical section
    flag[i] = false;                // exit: I no longer want it
        remainder section
} while (true);
```
(Same as the GeeksforGeeks, Wikipedia, Silberschatz and OSTEP versions; GATE 2001 asked you to fill in the `while` condition: answer `flag[j] = true and turn = j`.)

**Both try at the same time: step by step**

| Step | P0 | P1 | flag[0] | flag[1] | turn |
|---|---|---|---|---|---|
| 1 | `flag[0] = true` | | T | F | – |
| 2 | | `flag[1] = true` | T | T | – |
| 3 | `turn = 1` | | T | T | 1 |
| 4 | | `turn = 0` (written **last**) | T | T | **0** |
| 5 | checks `flag[1] && turn == 1` → turn is 0 → **false → enters CS** | checks `flag[0] && turn == 0` → **true → waits** | T | T | 0 |
| 6 | leaves: `flag[0] = false` | check is now false → **enters CS** | F | T | 0 |

Rule to remember: **when both want to enter, the one who wrote `turn` LAST waits.** (Silberschatz notes: "the last process to execute turn = j will be blocked.")

**Why all three requirements hold**

| Requirement | Why Peterson satisfies it |
|---|---|
| **Mutual exclusion** ✅ | To both be inside, both `while` checks must be false. With both flags `true`, that needs `turn == 0` and `turn == 1` at the same time. Impossible. |
| **Progress** ✅ | A process waits **only if the other one also wants to enter** (`flag[j]` is true). If the other is in its remainder section, its flag is `false`, so you enter at once. |
| **Bounded waiting** ✅ | After you set `turn = j`, the other can enter **at most once** before you. When it tries again, it sets `turn` to you and waits. Wikipedia: a process "will never wait longer than one turn". |

**Limits of Peterson's solution**
- Works for **2 processes only** (GeeksforGeeks Q64). For n processes there are other software algorithms, for example **Lamport's Bakery algorithm** 🎯 (one-line awareness only). **Dekker's algorithm** is an older 2-process software solution; OSTEP says Peterson refined Dekker's approach.
- Uses **busy waiting**: the waiting process keeps the CPU busy checking the `while`.
- ⚠️ **May fail on modern computers.** Modern compilers and CPUs can **reorder** memory reads and writes for speed, so Peterson's code as written is "not guaranteed to work on modern hardware" (Silberschatz notes; Wikipedia and OSTEP say the same). It needs **memory barriers** (special instructions that stop reordering) or atomic instructions. That is one big reason real systems use hardware instructions instead.

### 3.3 Hardware support: atomic instructions 🟡
**Why software alone is not enough:** a simple lock variable fails without atomicity:

```
while (lock == 1) ;   // wait until free     ← P1 reads lock = 0
lock = 1;             // take it             ← before P1 writes 1, P2 also reads 0 → both enter!
```
Reading and writing are two separate steps, and the other process can run in between (a context switch on one CPU, or truly at the same time on another CPU).

**The fix: make "check and take" ONE atomic hardware instruction.**

**Test-and-set** (meaning, written as code; the hardware does all of it in one step):
```
boolean TestAndSet(boolean *target) {
    boolean old = *target;   // remember the old value
    *target = true;          // set it to true
    return old;              // return the old value
}
```

**Spinlock using test-and-set** (`lock` is `false` at the start):
```
while (TestAndSet(&lock)) ;   // old value true = someone is inside → keep spinning
    critical section
lock = false;                 // release
```
- If `lock` was `false`: the call returns `false` (you leave the loop and enter) **and** sets it to `true` in the same step, so nobody else can sneak in.
- If `lock` was `true`: it returns `true`, so you keep looping (busy waiting).

**Compare-and-swap** (same idea, one atomic step):
```
int CompareAndSwap(int *value, int expected, int new_value) {
    int old = *value;
    if (old == expected) *value = new_value;   // only if it still has the expected value
    return old;
}
// lock: while (CompareAndSwap(&lock, 0, 1) != 0) ;   critical section;   lock = 0;
```
OSTEP: on x86 this is called **compare-and-exchange**; test-and-set is the locked atomic **exchange** (`xchg`).

**Does the basic test-and-set spinlock satisfy the three requirements?**

| Requirement | Result |
|---|---|
| Mutual exclusion | ✅ Yes |
| Progress | ✅ Yes |
| Bounded waiting | ❌ **No.** There is no queue. When the lock is released, **whoever runs test-and-set first wins**. An unlucky process can lose every time and starve. |

GeeksforGeeks: "bounded waiting is not ensured". Silberschatz notes: these examples "do not guarantee bounded waiting". OSTEP: simple spin locks "are not fair and may lead to starvation". (The textbook fixes it with an extra `waiting[]` array that hands the lock to the next waiting process in order; awareness only.) **GATE CS 2009** asked exactly this: the test-and-set solution is deadlock-free, but **not** starvation-free and **not** FIFO.

**What about disabling interrupts?** (Lesson 6: interrupts; Lesson 18: this idea)
- On a **single CPU**, a process can switch interrupts off before its CS: no timer interrupt → no context switch → nobody else runs. It works.
- On **multiple CPUs** it fails: the other CPUs keep running and can enter the CS (OSTEP; Silberschatz notes: "does not work well in multiprocessor environments").
- It is also dangerous to let user programs do it (a buggy program could keep the CPU forever), so only the kernel uses it, for very short code.

**Spinlocks in real life:** spinning wastes CPU time, so it is good only when the wait is **very short** and there are **multiple CPUs** (then spinning is cheaper than a context switch; Silberschatz notes).

### 3.4 Monitors 🟡
**Picture:** a room with **one door** and a **waiting bench** inside.

```
            ┌─────────────── MONITOR ───────────────┐
 entry      │  shared data:  count, buffer[]        │
 queue      │  procedures:   insert(), remove()     │
 P3 P2 ──►  door  (only ONE process active inside)  │
            │                                       │
            │  condition x: [bench]  x.wait()  /    │
            │                        x.signal()     │
            └───────────────────────────────────────┘
```

- **Shared data + procedures together.** The data can be used **only** through the monitor's procedures. Silberschatz notes: "A monitor is essentially a class, in which all data is private."
- **Only one process active inside at a time.** Others wait at the door (the entry queue). The compiler/language adds the locking, so **mutual exclusion is automatic**.
- **Condition variables** handle "wait until something is true" (for example "wait until the buffer is not empty"):
  - `x.wait()`: the process is suspended and **lets go of the monitor**, so another process can come in.
  - `x.signal()`: wakes up **exactly one** process waiting on `x`. **If no process is waiting, it has no effect.**

**Who runs after a signal?** 🎯 Two styles: **signal-and-wait** (Hoare: the woken process runs at once, the signaller waits) and **signal-and-continue** (Mesa: the signaller keeps running; the woken process runs later, so it must **re-check** its condition). OSTEP: virtually every real system uses the Mesa style.

### 3.5 Condition variable signal vs semaphore signal 🔴 (for this lesson)
This is the most common confusion. Same names, different behaviour.

| Situation | Semaphore `signal(S)` | Condition variable `x.signal()` |
|---|---|---|
| Nobody is waiting | `S` goes up by 1. **It is remembered.** The next `wait(S)` passes at once. | **Nothing happens. The signal is lost.** The next `x.wait()` will block. |
| Has a value? | Yes, an integer | **No value, no memory.** Just a queue of sleeping processes. |
| `wait` | Blocks only if `S` is 0 | **Always** blocks (until a new signal) |

Silberschatz notes: the condition signal "does nothing if there are no processes waiting", unlike semaphores, which "always affect the semaphore on a signal call".
**So:** before `x.wait()`, always check the condition in a **`while` loop** (the Java docs recommend exactly this).

---

## 4. Real-world example
- **Peterson = two polite people at a door.** Both say "you first". The one who said it **last** waits; the other walks in.
- **Test-and-set = grabbing the only bathroom key from a hook.** Looking at the hook and taking the key is one quick grab, so two people can never both get it. Others keep checking the hook (spinning).
- **Monitor = a doctor's cabin.** One patient inside at a time (mutual exclusion). If the doctor needs a test report, the patient goes to sit on the bench (`wait`) so the next patient can come in. When the report arrives, the nurse calls one patient back (`signal`). If nobody is on the bench, the nurse's call is wasted (signal lost).

---

## 5. Practical relevance (for a software engineer)
- **Java:** every object has an **intrinsic lock**, also called a **monitor lock** (Oracle Java Tutorial). A `synchronized` method "automatically acquires the intrinsic lock for that method's object and releases it when the method returns". `obj.wait()` and `obj.notify()` are the condition-variable operations; the thread must own the object's monitor, or Java throws `IllegalMonitorStateException`. So **Java's `synchronized` + `wait()/notify()` is monitor-style synchronization** (Wikipedia's Monitor article: in Java every object works as a monitor, with one wait queue per object instead of named condition variables).
- **Always wait in a `while` loop:** Java's `Object.wait()` docs warn about **spurious wakeups** (waking up without a notify) and recommend checking the condition in a `while` loop around `wait()`.
- **Atomic classes:** CPUs' compare-and-swap is what makes "atomic" variables and lock-free counters possible (awareness).
- Peterson's solution is mainly for **understanding and exams**; real code uses hardware-based locks or monitors.

---

## 6. Important differences

### Peterson vs test-and-set spinlock vs semaphore vs monitor
| Point | Peterson's solution | Test-and-set / CAS spinlock | Semaphore (Lesson 19) | Monitor |
|---|---|---|---|---|
| Level | Software only (plain reads/writes) | Hardware instruction | OS / library tool (built on hardware) | Programming-language construct |
| Number of processes | **2 only** | Any | Any | Any |
| Busy waiting? | **Yes** | **Yes** (spins) | Can be implemented without it (process sleeps) | No (waiting processes are suspended) |
| Bounded waiting | ✅ Yes | ❌ No (basic version) | Depends on the queue | Depends on the implementation |
| Mutual exclusion | By the algorithm | By the atomic instruction | Programmer must call wait/signal correctly | **Automatic** |
| Ease of use | Tricky | Easy for short locks | Error-prone (wrong order → bugs) | **Easiest** |
| Works on modern CPUs as written? | ⚠️ Not guaranteed (reordering) | Yes | Yes | Yes |
| Where used | Teaching, GATE | Inside OS kernels, short critical sections on multi-CPU | OS and libraries | Java `synchronized`, C# |

### Monitor vs semaphore 🟡 (interview favourite of this lesson)
| Monitor | Semaphore |
|---|---|
| High-level construct (language) | Lower-level tool (an integer + wait/signal) |
| Mutual exclusion is automatic | Programmer must place wait/signal correctly |
| Has condition variables | No condition variables |
| `x.signal()` with nobody waiting is **lost** | `signal(S)` is **remembered** (S increases) |
| Easier, fewer timing errors | Flexible but error-prone |
(Points from GeeksforGeeks "Monitor vs Semaphore" and Silberschatz notes.)

---

## 7. Interview preparation

**✅ Interview definition (say it like this)**
> "Peterson's solution is a software solution to the critical-section problem for two processes. It uses a flag array, where flag[i] true means process i wants to enter, and a turn variable. A process sets its flag, gives the turn to the other, and waits only while the other wants to enter and it is the other's turn. It satisfies mutual exclusion, progress and bounded waiting."

> "A monitor is a high-level synchronization construct that groups shared data with the procedures that operate on it, and allows only one process to be active inside at a time, so mutual exclusion is automatic. Condition variables with wait and signal let a process wait inside the monitor for a condition."

**🗣️ 30-second answer: "What are the solutions to the critical section problem?"**
> "There are three kinds. First, software solutions such as Peterson's algorithm, which uses a flag array and a turn variable for two processes, but it uses busy waiting and may not work on modern CPUs without memory barriers. Second, hardware solutions: atomic instructions like test-and-set and compare-and-swap, which check and set a lock in one indivisible step; a spinlock is built from them, but the simple version does not guarantee bounded waiting. Third, OS and language tools built on top: mutexes, semaphores with wait and signal, and monitors, where mutual exclusion is automatic and condition variables handle waiting. Java's synchronized and wait/notify are monitor-style."

**❓ Most asked questions**
1. **What is Peterson's approach / solution?** (GeeksforGeeks Q64) → Software solution for 2 processes with `flag[2]` and `turn`; satisfies all three requirements.
2. **What are the solutions to the critical section problem?** (GeeksforGeeks Q66) → Software (Peterson), hardware (test-and-set, compare-and-swap), semaphores; plus monitors at the language level.
3. **What is test-and-set?** → An atomic instruction that returns the old value and sets the variable to true in one step; used to build a spinlock.
4. **What is a monitor?** → Shared data + procedures; one process active inside at a time; condition variables for waiting.
5. **Monitor vs semaphore?** → See the table above: automatic vs manual mutual exclusion, condition variables, signal lost vs remembered.
6. **Name the synchronization techniques.** (GeeksforGeeks Q59) → Mutex, semaphores, condition variables (monitors), file locks; at a lower level, atomic hardware instructions.

**🔁 Follow-up questions**
- *Why does strict alternation fail?* → It violates progress: a process that does not want the CS still blocks the other.
- *In Peterson's, if both try at once, who enters?* → The one who did **not** write `turn` last.
- *Does the test-and-set spinlock satisfy bounded waiting?* → No; no queue, so a process may starve.
- *Why not just disable interrupts?* → Works only on a single CPU, and it is unsafe for user programs.
- *What does `x.signal()` do if nobody is waiting?* → Nothing; it is lost (unlike a semaphore).
- *Is Java's `synchronized` a monitor?* → Yes, monitor-style: each object has a monitor lock; `wait()`/`notify()` act like condition variables.
- *Does a monitor prevent deadlock?* → No (GATE 1991): two processes can each hold one monitor and wait for the other's.

**⚠️ Common mistakes**
- Saying strict alternation fails **mutual exclusion**. It holds; it fails **progress**.
- Writing Peterson's `while` with your **own** flag (`flag[i]`) or with `turn == i`. It is `flag[j] && turn == j`.
- Saying Peterson works for **n** processes. Only **2**.
- Saying test-and-set gives **bounded waiting / FIFO order**. It does not.
- Treating condition-variable `signal` like semaphore `signal`. A condition signal with nobody waiting is **lost**.
- Saying a monitor **prevents deadlock**. It gives mutual exclusion only.
- Saying "disabling interrupts works on multi-core". It does not.

---

## 8. GATE / Govt exam corner 🎯
Method for "which requirement fails?" questions: (1) Can both pass their wait loops together? → mutual exclusion. (2) If one process stays in its remainder forever, can the other still enter? → progress. (3) Can both get stuck waiting? → deadlock. (4) Can one be overtaken again and again? → bounded waiting.

| Exam | Code / question (short) | Answer |
|---|---|---|
| **GATE CS 2016 (Set 2)** | `turn = 0`; P0: `loop while (turn == 1)` … exit `turn = 1`; P1: `loop while (turn == 0)` … exit `turn = 0` | **Violates progress** (strict alternation) |
| **GATE CS 2010** | S1, S2 random. P1: `while (S1 == S2); CS; S1 = S2;` P2: `while (S1 != S2); CS; S2 = not(S1);` | **Mutual exclusion but not progress** |
| **GATE CS 2007** | `wants1 = true; while (wants2 == true); CS; wants1 = false;` (P2 symmetric) | **Does not prevent deadlocks, but ensures mutual exclusion** |
| **GATE CS 2015 (Set 3)** | `varP = true; while (varQ == true) { CS; varP = false; }` (Y symmetric) | **Prevents deadlock but fails to guarantee mutual exclusion** (careful: here the CS is *inside* the while) |
| **GATE CS 2001** | Peterson for i, j: `flag[i]=true; turn=j; while (P) do no-op;` — what is P? | **flag[j] = true and turn = j** |
| **GATE CS 2009** | `enter_CS: while (test-and-set(X));` `leave_CS: X = 0;` Which are true: deadlock-free / starvation-free / FIFO / more than one inside? | **Deadlock-free only** (I only) |
| **GATE CS 1991** | "Any implementation of a critical section requires an indivisible instruction such as test-and-set." | **False** (Peterson uses only loads and stores) |
| **GATE CS 1991** | "The use of monitors ensures that no deadlocks will be caused." | **False** |

All of these answers were also checked with a small program that tries every possible interleaving of the two processes.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/) | Strict alternation failing progress, Peterson's with both trying at once, test-and-set step by step, a spinlock starving a process, a monitor as a room with a bench, and a lost signal vs a remembered one. |
| [YouTube search: Peterson's solution explained (search link)](https://www.youtube.com/results?search_query=peterson%27s+solution+critical+section+operating+system) | This is a **search link**, not a checked video. Pick a short video from a known channel; check it uses `flag[j] && turn == j`. |
| [GeeksforGeeks: Peterson's Algorithm in Process Synchronization](https://www.geeksforgeeks.org/dsa/petersons-algorithm-in-process-synchronization/) | The flag/turn pseudocode with comments and a C version. |
| [GeeksforGeeks: Hardware Synchronization Algorithms (Test and Set, Swap, Unlock and Lock)](https://www.geeksforgeeks.org/operating-systems/hardware-synchronization-algorithms-unlock-and-lock-test-and-set-swap/) | Test-and-set and swap locks, with which requirement each satisfies (bounded waiting: no). |
| [Silberschatz-based course notes (UIC), Chapter 6](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_Synchronization.html) | Textbook-level notes: Peterson's proof, hardware, monitors, signal-and-wait vs signal-and-continue. |
| [OSTEP: Locks (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf) | Free textbook chapter: disabling interrupts, test-and-set, compare-and-swap, spin-lock fairness, Peterson's aside. Optional. |

---

## 10. Quick revision
1. **Strict alternation (`turn` only):** mutual exclusion ✅, **progress ❌** (GATE 2016). **Flags only:** mutual exclusion ✅, **deadlock** possible (GATE 2007).
2. **Peterson:** `flag[i] = true; turn = j; while (flag[j] && turn == j);` … `flag[i] = false`. All three requirements ✅. **2 processes only**, busy waiting, may fail on modern CPUs without memory barriers. Last to write `turn` waits.
3. **Atomic** = one indivisible step. **Test-and-set** returns old value + sets true; **compare-and-swap** sets new value only if the old one matches. Spinlock: `while (TestAndSet(&lock));` … `lock = false`. **No bounded waiting** (GATE 2009).
4. **Disabling interrupts** works only on a **single CPU**.
5. **Monitor** = shared data + procedures, one process inside at a time (automatic mutual exclusion) + condition variables. **`x.signal()` with nobody waiting is lost; semaphore `signal` is remembered.** Java `synchronized` + `wait()/notify()` = monitor-style.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Previous:** Lesson 20: Producer-Consumer, Readers-Writers, Dining Philosophers · **Next:** Lesson 22: Deadlock and its 4 Necessary Conditions (Module 5).
