<!-- Folder: Lesson 15 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is priority scheduling? The most important goes first | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what) |
| 2. Non-preemptive priority: solved example with a Gantt chart | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive) |
| 3. Preemptive priority: the same example, with preemption | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive) |
| 4. Starvation: the low-priority process never gets a turn | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation) |
| 5. Aging: raise the priority the longer a process waits | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging) |
| 6. Priority inversion and priority inheritance | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion) |
| 📋 **Question bank: 64 questions** (interview, numerical, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

> **Lesson notes:** convention used everywhere: **lower number = higher priority**, ties → **FCFS**, and in preemptive scheduling only a **strictly higher** priority preempts. Every numerical (lesson, animations, question bank) was checked with a small simulator and by hand; the simulator also reproduced GATE CS 2017's accepted answer (29 ms).

---

# Lesson 15: Priority Scheduling, Starvation, Aging 🔴 MUST LEARN

> ▶️ **Animated, voiced version of this lesson:** https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/

## 0. In one line
**Priority scheduling** gives the CPU to the ready process with the **highest priority**. Its big problem is **starvation** (a low-priority process may wait forever), and the fix is **aging** (slowly raise the priority of a process the longer it waits).

> **Quick recall (Lesson 13):** **Arrival Time (AT)** = when the process enters the ready queue. **Burst Time (BT)** = CPU time it needs. **Completion Time (CT)** = when it finishes. **TAT = CT − AT**, **WT = TAT − BT**, **RT = first CPU time − AT**. A **Gantt chart** is a time bar that shows which process runs when.
>
> **Quick recall (Lesson 14):** **FCFS** runs processes in arrival order. **SJF** picks the shortest burst. **SRTF** is the preemptive SJF (shortest *remaining* time).
>
> Words used again here: the **ready queue** is the list of processes that are ready and waiting for the CPU (Lesson 8). **Non-preemptive** = once a process gets the CPU, it keeps it until it finishes (or waits for I/O). **Preemptive** = the OS can take the CPU away from the running process (Lesson 13).

---

## 1. What is it? 🔴

### 1.1 Priority scheduling
- Every process gets a **priority number**.
- The scheduler always picks the ready process with the **highest priority**.
- **Equal priority → FCFS** (the one that arrived first goes first). This is the **tie-break rule** used in this lesson (GeeksforGeeks says the same: processes with the same priority "are scheduled in the order they arrived").

```
 Ready queue                         CPU
 ┌──────────────────────────────┐
 │ P1 (priority 3)              │
 │ P2 (priority 1)  ◄── highest │ ───────►  P2 runs first
 │ P4 (priority 2)              │
 └──────────────────────────────┘
        (lower number = higher priority)
```

### 1.2 ⚠️ The priority number convention (read the question!) 🔴
There is **no single rule** for whether a small number or a big number means "important".

| Where | Convention |
|---|---|
| **This lesson** (and most textbook and GATE questions) | **Lower number = higher priority** (priority 0 or 1 is the most important) |
| GATE CS 2017 question | Says "0 is the highest priority" |
| Linux `nice` value (man page sched(7)) | −20 = high priority, +19 = low priority → lower = higher |
| Linux real-time priority (same man page) | 1 = low, 99 = high → **higher = higher** |
| Windows (Microsoft docs) | 0 = lowest, 31 = highest → **higher = higher** |
| GeeksforGeeks priority page | Uses **both**, in different examples! |

> ✅ **Exam rule:** always read which convention the question uses. If it says nothing, use **lower number = higher priority** and write that assumption in your answer.

### 1.3 Two types 🔴
| Type | Rule |
|---|---|
| **Non-preemptive priority** | The highest-priority process gets the CPU and **runs to completion**. A higher-priority process that arrives meanwhile **waits**. |
| **Preemptive priority** | If a process **with higher priority arrives**, it **takes the CPU away** from the running process at once. The old process goes back to the ready queue with its remaining time. (Equal priority does **not** preempt.) |

### 1.4 SJF is a special case 🟡
If you set **priority = burst time** (smaller burst = higher priority), priority scheduling becomes **SJF**. So SJF is just one kind of priority scheduling (textbook point).

---

## 2. Why do we need it? 🟡
- **Not all work is equally urgent.** Your keyboard and mouse input should feel instant. A background backup can wait.
- **Real-time and system tasks** (handling a device, playing audio without breaks) must run before ordinary jobs.
- **FCFS** treats everyone the same, so an urgent job may wait behind a long, unimportant one. Priority scheduling fixes that.

---

## 3. How does it work? 🔴

**The steps to solve any priority numerical:**
1. Write the table: process, AT, BT, priority. Note the convention.
2. At each decision point, look **only at processes that have arrived**.
3. Pick the highest priority (tie → earlier arrival).
4. **Non-preemptive:** decisions happen only when a process **finishes**.
   **Preemptive:** also check **every time a new process arrives**.
5. Draw the Gantt chart, then fill CT, TAT, WT (and RT).

We use the **same 4 processes** for both examples, so you can compare.

| Process | AT | BT | Priority |
|---|---|---|---|
| P1 | 0 | 5 | 3 |
| P2 | 1 | 3 | 1 |
| P3 | 2 | 1 | 4 |
| P4 | 3 | 2 | 2 |

(Lower number = higher priority. Times in milliseconds, ms.)

### 3.1 Example 1: Non-preemptive priority 🔴 (fully solved)
**Step by step:**
- **t = 0:** only P1 has arrived → P1 runs. Non-preemptive, so it runs its **full burst**: 0 → 5.
- While P1 runs, P2 (pri 1), P3 (pri 4), P4 (pri 2) arrive. P2 has a higher priority than P1, but it **must wait**.
- **t = 5:** P1 finishes. Ready: P2 (1), P3 (4), P4 (2) → **P2** (priority 1) runs 5 → 8.
- **t = 8:** Ready: P3 (4), P4 (2) → **P4** runs 8 → 10.
- **t = 10:** only P3 left → P3 runs 10 → 11.

**Gantt chart:**
```
| P1            | P2       | P4    | P3 |
0               5          8       10   11
```

| Process | AT | BT | Pri | CT | TAT = CT − AT | WT = TAT − BT | RT |
|---|---|---|---|---|---|---|---|
| P1 | 0 | 5 | 3 | 5 | 5 | 0 | 0 |
| P2 | 1 | 3 | 1 | 8 | 7 | 4 | 4 |
| P3 | 2 | 1 | 4 | 11 | 9 | 8 | 8 |
| P4 | 3 | 2 | 2 | 10 | 7 | 5 | 5 |
| | | | | **Total** | **28** | **17** | **17** |

- **Average TAT = 28 / 4 = 7 ms**
- **Average WT = 17 / 4 = 4.25 ms**
- In non-preemptive scheduling, **RT = WT** for every process (each process runs only once, without a break).

### 3.2 Example 2: Preemptive priority 🔴 (fully solved)
Same table. Now a higher-priority arrival **interrupts** the running process.

**Step by step:**
- **t = 0:** only P1 → P1 starts.
- **t = 1:** P2 arrives with priority **1**, higher than P1's **3** → ⚡ **P2 preempts P1**. P1 goes back to the ready queue with **5 − 1 = 4** units left.
- **t = 2:** P3 arrives (pri 4). Not higher than P2 (1) → P2 continues.
- **t = 3:** P4 arrives (pri 2). Not higher than P2 (1) → P2 continues. P2 finishes at **4**.
- **t = 4:** Ready: P1 (3, 4 left), P3 (4), P4 (2) → **P4** runs 4 → 6.
- **t = 6:** Ready: P1 (3), P3 (4) → **P1** comes back and runs its remaining 4 units: 6 → 10.
- **t = 10:** P3 runs 10 → 11.

**Gantt chart:**
```
| P1 | P2       | P4    | P1            | P3 |
0    1          4       6               10   11
     ⚡ P2 preempts P1 here
```
P1 appears **twice**: that is preemption.

| Process | AT | BT | Pri | CT | TAT | WT | First CPU time | RT |
|---|---|---|---|---|---|---|---|---|
| P1 | 0 | 5 | 3 | 10 | 10 | 5 | 0 | 0 |
| P2 | 1 | 3 | 1 | 4 | 3 | 0 | 1 | 0 |
| P3 | 2 | 1 | 4 | 11 | 9 | 8 | 10 | 8 |
| P4 | 3 | 2 | 2 | 6 | 3 | 1 | 4 | 1 |
| | | | | **Total** | **25** | **14** | | **9** |

- **Average TAT = 25 / 4 = 6.25 ms**
- **Average WT = 14 / 4 = 3.5 ms**
- **Average RT = 9 / 4 = 2.25 ms**

**Compare:** preemptive gave a lower average WT here (3.5 vs 4.25), because the important P2 did not have to wait for P1. (This is true for this example; it is not a rule for every input.)

> ⚠️ **Shortcut check:** for preemptive problems, WT = CT − AT − BT still works. Don't try to add up "waiting pieces" by hand; use the formula.

### 3.3 Static vs dynamic priority 🟡
| Static priority | Dynamic priority |
|---|---|
| Fixed when the process is created; **never changes** | **Changes** while the process is in the system |
| Simple | Used to be fair, e.g. **aging** raises it while the process waits |
| Can cause starvation | Can prevent starvation |

🎯 **Internal vs external priority (textbook):** *internal* priority is computed by the OS from measurable things (e.g. memory needs, burst time); *external* priority is set from outside the OS (e.g. how important the user or job is).

---

### 3.4 Starvation 🔴
**Starvation** (also called **indefinite blocking**) = a ready process **waits for a very long time, possibly forever**, because other processes keep getting the CPU before it.

How it happens in priority scheduling:
```
 Low-priority process (pri 5) waiting...
 time:  0──2──4──6──8──10──12── ...
 CPU :  H  H  H  H  H  H   H        (H = a new priority-1 job, they keep arriving)
 Low process: never runs  ❌
```
- As long as higher-priority processes **keep arriving**, the low one is always skipped.
- GeeksforGeeks: starvation is when "a low-priority process keeps waiting indefinitely because higher-priority processes continuously get the CPU".
- **Which algorithms can starve a process?** Priority scheduling and SJF (GATE CS 2023). SRTF too (GATE CS 2010). **FCFS and Round Robin do not** (everyone gets a turn in order).

**Real-world analogy:** in a hospital emergency room, a patient with a small cut keeps waiting if serious cases keep arriving.

### 3.5 Aging 🔴 (the fix for starvation)
**Aging** = **gradually increase the priority of a process the longer it waits** in the ready queue. Sooner or later, it becomes the highest priority and gets the CPU.

**Worked illustration (made-up rule, only to show the idea):**
- Low process L: priority **5**, arrives at 0, burst 3.
- A new priority-**1** job arrives every 2 units (burst 2 each).
- **Aging rule:** for every **2 units of waiting**, L's priority number goes **down by 1** (lower number = higher priority).

| Time | L has waited | L's priority | Who runs next |
|---|---|---|---|
| 0 | 0 | 5 | new job (pri 1), 0 → 2 |
| 2 | 2 | 4 | new job (pri 1), 2 → 4 |
| 4 | 4 | 3 | new job (pri 1), 4 → 6 |
| 6 | 6 | 2 | new job (pri 1), 6 → 8 |
| 8 | 8 | **1** | tie with the new job → **L arrived first (FCFS tie rule)** → **L runs 8 → 11** ✅ |

Without aging, L would wait forever. With aging, it ran at time 8.

**Textbook example (also on Wikipedia "Aging (scheduling)" and GeeksforGeeks):** priorities 127 (low) to 0 (high). Raise a waiting process by 1 every 15 minutes → a priority-127 process reaches 0 in 127 × 15 = 1905 minutes, which is **less than 32 hours**.

### 3.6 Priority inversion 🟡 / 🎯
**Priority inversion** = a **high-priority** task is **waiting for a low-priority** task (because the low task holds a resource the high task needs), and meanwhile a **medium-priority** task runs. So the high task is effectively stuck behind lower-priority work.

A **lock** here means a "only one at a time" key for a shared resource (full lesson in Module 4).

```
 1. LOW takes the lock and starts using the resource.
 2. HIGH needs the same lock → blocked, waits for LOW.
 3. MEDIUM (doesn't need the lock) preempts LOW.
 4. LOW can't run → can't release the lock → HIGH keeps waiting for MEDIUM. ❌
```
**Fix: priority inheritance** = while LOW holds a lock that HIGH needs, LOW **temporarily gets HIGH's priority**, so MEDIUM cannot preempt it. LOW finishes, releases the lock, drops back to its own priority, and HIGH runs. (Unstop's answer gives the same fix.)
🎯 Another fix: **priority ceiling protocol** (the lock itself has a high priority, given to whoever holds it).

**Real case 🟢 (Mars Pathfinder, 1997):** NASA's Mars Pathfinder lander kept **resetting its computer** on Mars. Glenn Reeves, who led its flight software team, explained that a high-priority task was blocked by a much lower-priority task holding a shared resource (a lock used by the `select()` mechanism), while medium-priority tasks kept running. The team reproduced it on Earth and fixed it by **turning on priority inheritance** for that lock, sent to the spacecraft as a software patch. Wikipedia calls it "a classic example of problems caused by priority inversion in realtime systems".

---

## 4. Real-world example 🟡
**Hospital emergency room** = priority scheduling:
- Patients get a priority by how serious they are (triage).
- A heart-attack patient is treated before a sprained ankle, even if the ankle came first.
- **Preemptive:** a doctor may leave a minor case when an ambulance arrives.
- **Starvation:** the minor case waits forever if serious cases never stop.
- **Aging:** "anyone waiting more than 4 hours moves up the list".

**Your laptop:** when you type in VS Code while a big backup runs, the OS gives your typing a higher priority so it feels instant.

---

## 5. Practical relevance: why a software engineer cares
- **Linux:** the `nice` and `renice` commands set a process's nice value, from −20 (high priority) to +19 (low priority) (man page sched(7)). Example: run a heavy build with a high nice value so it doesn't slow other work.
- **Windows:** processes have priority classes (IDLE, BELOW_NORMAL, NORMAL, ABOVE_NORMAL, HIGH, REALTIME). Microsoft warns: "If a thread runs at the highest priority level for extended periods, other threads in the system will not get processor time." That is starvation, in official docs.
- **Priority inversion** is a real bug in multi-threaded and embedded (real-time) code that uses locks.

---

## 6. Important differences

### 6.1 Non-preemptive vs preemptive priority 🔴
| Point | Non-preemptive priority | Preemptive priority |
|---|---|---|
| When does the scheduler decide? | Only when the running process finishes (or blocks) | Also whenever a new process arrives |
| Higher-priority process arrives | Waits until the running one finishes | Takes the CPU at once |
| Response time for urgent work | Can be poor | Good |
| Context switches | Fewer | More |
| Starvation possible? | Yes | Yes |

### 6.2 Starvation vs deadlock 🔴 (teaser, full lesson in Module 5)
| Starvation | Deadlock |
|---|---|
| One process waits very long / forever, **others keep running** | A group of processes wait **for each other** forever, **none of them** can continue |
| Cause: unfair scheduling or allocation (e.g. low priority) | Cause: circular waiting for resources |
| Fix: **aging** | Fix: prevention / avoidance / detection (Module 5) |

### 6.3 Starvation vs priority inversion 🟡
| Starvation | Priority inversion |
|---|---|
| A **low**-priority process waits too long | A **high**-priority process waits for a lower-priority one |
| Fix: aging | Fix: priority inheritance |

### 6.4 Which algorithms can cause starvation? 🔴
| Algorithm | Starvation? | Why |
|---|---|---|
| FCFS | No | Everyone is served in arrival order |
| SJF / SRTF | **Yes** | Long jobs keep getting skipped if short ones keep coming |
| Priority (both types) | **Yes** | Low priority keeps getting skipped |
| Round Robin (Lesson 16) | No | Every process gets a time slice in turn |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Priority scheduling is a CPU scheduling algorithm in which each process is assigned a priority and the CPU is given to the ready process with the highest priority; equal priorities are usually served in FCFS order. It can be preemptive or non-preemptive. Its main problem is starvation, where low-priority processes may wait indefinitely, which is solved by aging: gradually increasing the priority of processes that wait for a long time."

### 🗣️ 30-second answer
> "In priority scheduling, every process has a priority number and the scheduler always runs the highest-priority ready process. Usually a lower number means higher priority, but I always check the question's convention. In the non-preemptive version, a running process keeps the CPU until it finishes. In the preemptive version, a newly arrived higher-priority process takes the CPU immediately. SJF is a special case where priority equals burst time. The problem is starvation: if high-priority processes keep arriving, a low-priority process may never run. The fix is aging, where the OS keeps increasing a process's priority the longer it waits, so eventually it runs. A related issue is priority inversion, where a high-priority task waits for a low-priority task holding a lock; priority inheritance fixes it."

### ❓ Most asked questions
**Q1. What is priority scheduling?**
Each process has a priority; the CPU goes to the highest-priority ready process. Ties are broken by FCFS.

**Q2. What are starvation and aging?** (GeeksforGeeks OS interview list, Q46)
Starvation: a process waits indefinitely because others keep getting the CPU. Aging: gradually raising the priority of waiting processes, so starvation cannot last.

**Q3. Explain the concept of priority inversion.** (Unstop, Advanced Q18)
A high-priority task waits for a resource held by a low-priority task, and a medium-priority task preempts the low one, so the high task is delayed by lower-priority work. Fix: priority inheritance.

**Q4. Preemptive vs non-preemptive priority scheduling?**
Preemptive: a higher-priority arrival takes the CPU at once. Non-preemptive: it waits until the running process finishes.

**Q5. Which scheduling algorithms can cause starvation?**
Priority and SJF/SRTF. FCFS and Round Robin do not.

**Q6. Does a lower number mean higher priority?**
It depends on the system or question. Many textbooks and GATE use lower = higher; Windows and Linux real-time priorities use higher = higher. Always read the question.

### 🔁 Follow-up questions interviewers may ask
- **How is SJF related to priority scheduling?** → SJF = priority scheduling with priority = burst time.
- **What if two processes have the same priority?** → Usually FCFS among them.
- **Starvation vs deadlock?** → Starvation: one waits, others progress. Deadlock: all in the group wait for each other, none progresses.
- **Does aging change the burst time?** → No. It changes only the **priority**.
- **Can preemptive priority also starve?** → Yes, both versions can.
- **Give a real example of priority inversion.** → Mars Pathfinder (1997), fixed by enabling priority inheritance.

### ⚠️ Common mistakes
- Assuming "bigger number = higher priority" without reading the question. ❌
- In **non-preemptive**, stopping the running process when a higher priority arrives. ❌ It runs to completion.
- In **preemptive**, letting an **equal** priority newcomer preempt. ❌ Only **strictly higher** priority preempts.
- Picking a process that **has not arrived yet**. ❌ Only arrived processes are in the ready queue.
- Saying "aging means the process gets older and slower". ❌ Aging **raises priority** with waiting time.
- Mixing up starvation (low waits) and priority inversion (high waits for low).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2017 (Set 2), numerical, preemptive priority, "0 is the highest priority":** P1 (AT 0, BT 11, pri 2), P2 (5, 28, 0), P3 (12, 2, 3), P4 (2, 10, 1), P5 (9, 16, 4). Gantt: P1 0–2, P4 2–5, P2 5–33, P4 33–40, P1 40–49, P3 49–51, P5 51–67. WT = 38, 0, 37, 28, 42 → **average WT = 145 / 5 = 29 ms** (accepted answer on Testbook).
- **GATE CS 2023:** which can cause starvation: FIFO, Round Robin, Priority, SJF? → **Priority and SJF**.
- **GATE CS 2010:** "SRTF may cause starvation; preemptive scheduling may cause starvation; RR gives better response time than FCFS" → **all three true**.
- **GATE CS 2013:** priority proportional to waiting time, all start at 0, re-evaluated every T units, all arrive at 0, no I/O → behaves like **Round Robin**. (Aging taken to the extreme: whoever waited longest runs next for T units.)
- Priority inversion fixes: **priority inheritance**, **priority ceiling protocol**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/) | Both Gantt charts built step by step (with the preemption shown), a process starving, aging rescuing it, and priority inversion with the fix. |
| [GeeksforGeeks: Priority Scheduling in OS](https://www.geeksforgeeks.org/operating-systems/priority-scheduling-in-operating-system/) | Text + solved examples of non-preemptive and preemptive priority. ⚠️ Its examples switch conventions (lower = higher in one, higher = higher in others): good practice in reading the question. |
| [GeeksforGeeks: Starvation and Aging](https://www.geeksforgeeks.org/operating-systems/starvation-and-aging-in-operating-systems/) | Short text: starvation example with a Gantt chart, the 127 → 0 aging example. |
| [Wikipedia: Priority inversion](https://en.wikipedia.org/wiki/Priority_inversion) | The high/medium/low example, priority inheritance, priority ceiling. |
| [Glenn Reeves: What really happened on Mars (university copy)](https://www.cs.unc.edu/~anderson/teach/comp790/papers/mars_pathfinder_long_version.html) | The Pathfinder software lead's own account of the priority-inversion bug. Optional story reading. |
| [YouTube search: priority scheduling preemptive non-preemptive (search link)](https://www.youtube.com/results?search_query=priority+scheduling+preemptive+non+preemptive+gantt+chart) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [YouTube search: starvation and aging in OS (search link)](https://www.youtube.com/results?search_query=starvation+and+aging+in+operating+system) | **Search link**, not a checked video. |

---

## 10. Quick revision
1. **Priority scheduling:** CPU → highest-priority ready process; **tie → FCFS**. Read the convention (here **lower number = higher priority**).
2. **Non-preemptive:** runs to completion. **Preemptive:** a **strictly higher** priority arrival takes the CPU.
3. Example answers: non-preemptive avg WT **4.25**, preemptive avg WT **3.5** (same 4 processes).
4. **Starvation** = low priority waits forever (priority, SJF, SRTF). **Aging** = raise priority with waiting time → fixes it.
5. **Priority inversion** = high waits for low (lock), medium runs. Fix: **priority inheritance**. Real case: Mars Pathfinder 1997.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
