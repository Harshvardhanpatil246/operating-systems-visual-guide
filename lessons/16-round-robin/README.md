<!-- Folder: Lesson 16 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The idea: friends sharing one game controller | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what) |
| 2. The queue rule: a new arrival and an ending quantum at the same moment | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how) |
| 3. Solved example 1: all arrive at time 0 (quantum 4) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1) |
| 4. Solved example 2: different arrival times (quantum 2), queue at every step | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2) |
| 5. Quantum too small vs too large | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum) |
| 6. All five scheduling algorithms side by side | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences) |
| 📋 **Question bank: 64 questions** (interview, numerical, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every numerical uses two stated conventions: (1) a process arriving at the same instant a quantum ends joins the ready queue before the preempted process; (2) a context switch = every change to a different process, not counting the first dispatch; context-switch time = 0. All numbers were checked with a small Round Robin simulator and by hand.

---

# Lesson 16: Round Robin (RR) Scheduling 🔴 MUST LEARN


## 0. In one line
**Round Robin (RR)** gives every process in the ready queue the CPU for a fixed small time, called the **time quantum**. If the process is not finished when its quantum ends, it is stopped and sent to the **back of the queue**, and the next process runs. It is **FCFS + preemption with a time limit**.

> **Quick recall (Lesson 13, 3 lines):** **AT** = Arrival Time, **BT** = Burst Time (CPU time the process needs), **CT** = Completion Time.
> **TAT = CT − AT** · **WT = TAT − BT** · **RT = (time it first gets the CPU) − AT**. **Gantt chart** = a time bar showing which process ran when.
> **Preemptive** = the OS can take the CPU away from a running process.

> **Recall (Lessons 14–15, 2 lines):** **FCFS** runs processes in arrival order (one long job makes everyone wait: the **convoy effect**). **SJF/SRTF** run the shortest job first (lowest average waiting time) and **Priority** runs the most important first; both can cause **starvation** (a process waits forever), fixed by **aging**.

---

## 1. What is it? 🔴

**Round Robin** is a **preemptive** CPU scheduling algorithm. Each process gets the CPU **in turn**, for at most **one time quantum** at a time.

| Word | Meaning |
|---|---|
| **Time quantum** (also called **time slice**) | The fixed maximum CPU time a process gets in one turn, e.g. 4 ms. Exams write it as **q** or **TQ**. |
| **Ready queue** | The line of processes that are ready to run and waiting for the CPU (Lesson 8). In RR it is a **FIFO queue** (First In, First Out): new or returning processes join at the **back**, the CPU takes from the **front**. |
| **Circular queue** | The queue goes round and round: front → CPU → back → front again. That is why it is called "round robin". Testbook's MCQ: best data structure for the RR ready queue = **circular queue**. |
| **Preempted** | Stopped by the OS before finishing, so another process can run. |

**The rule in one picture:**
```
          ┌──────────────── back of the queue ◄──────────────┐
          │                                                  │  not finished after q
  new ──► [ P3 | P2 | P1 ] ──► front ──► CPU (runs for at most q) ──► finished? → leaves
          ready queue (FIFO)
```

- GeeksforGeeks calls RR "the preemptive version of the First come First Serve CPU Scheduling algorithm".
- OSTEP (a free OS textbook) says RR "is sometimes called time-slicing".

---

## 2. Why do we need it? 🟡

- **Problem with FCFS:** a long job holds the CPU until it finishes. If you type in a text editor while a 10-second job runs first, your keypress waits 10 seconds. Bad for **interactive** use.
- **Problem with SJF / Priority:** long or low-priority jobs can **starve**.
- **RR fixes both:** nobody keeps the CPU longer than one quantum, and everybody gets a turn regularly.
  - Silberschatz's textbook slides: with **n** processes in the ready queue and quantum **q**, "No process waits more than **(n−1)q** time units" for its next turn.
  - So RR gives **good response time** (Lesson 13: RT = time until the first run) and **no starvation**.

This is exactly the "time slices" idea from **Lesson 1**: Chrome, Spotify and VS Code each get a few milliseconds in turn. RR is the simplest algorithm that does it.

---

## 3. How does it work? 🔴

### 3.1 The steps
1. All ready processes wait in a **FIFO ready queue**.
2. The scheduler picks the process at the **front** and the dispatcher gives it the CPU (Lesson 9).
3. A hardware **timer** is set to go off after **one quantum**.
4. Two cases:
   - **The process finishes (or waits for I/O) before the quantum ends** → it gives up the CPU at once. The CPU does **not** sit idle for the rest of the quantum; the next process starts immediately.
   - **The quantum ends first** → the **timer interrupt** fires (Lesson 9), the OS **preempts** the process, saves its state in its PCB (**context switch**) and puts it at the **back** of the queue.
5. Repeat until all processes finish.

> Silberschatz slides: "Timer interrupts every quantum to schedule next process." OSTEP: the time slice must be a multiple of the timer-interrupt period (e.g. timer every 10 ms → slice 10, 20, … ms).

### 3.2 The queue rule for ties 🔴 (exam trap)
**Question:** at the **same instant** a running process's quantum ends, a **new process arrives**. Who enters the ready queue first?

> ✅ **Convention used in this course:** the **new arrival joins first**, then the **preempted** process goes behind it.

- This is what the solved examples on **GeeksforGeeks** do (its example shows the queue at 4 ms as `[P2, P1]`: P2 arrived at 4, P1's quantum ended at 4) and what **Testbook's** solved RR MCQ (quantum 2 ms, answer 5.66 / 1.66) needs to get its answer.
- ⚠️ Not every source or exam uses this rule. Some put the preempted process first. **If the question states a rule, follow the question.** If it does not, use the rule above.
- If the ready queue is **empty** when the quantum ends, the same process simply **continues** (no other process to switch to).

### 3.3 Counting context switches 🔴
> ✅ **Convention used in this course:** count every time the CPU changes from one process to a **different** process, **including** when the next process starts after one finishes. **Do not count** the very first dispatch at time 0, and do not count the end. If the same process continues (queue empty), it is **not** a switch.

- Easy method: draw the Gantt chart, **merge** neighbouring blocks of the same process, then **switches = number of blocks − 1** (ignore idle gaps).
- GATE CS 2022 used the same idea: it said a switch to a ready process after another process **terminates** also counts.
- Some questions count only switches caused by **preemption**. Read the question.
- In numericals, **context-switch time = 0** unless the question gives a value.

> Related formula (Testbook MCQ): a process with burst BT, quantum q, no I/O, is **preempted ⌈BT/q⌉ − 1 times**. Example: BT 17, q 4 → turns of 4, 4, 4, 4, 1 → **4** preemptions.

---

### 3.4 Solved example 1: all processes arrive at time 0 🔴
(This is the classic example from Silberschatz's *Operating System Concepts* slides.)

**Quantum q = 4**

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 24 |
| P2 | 0 | 3 |
| P3 | 0 | 3 |

**Step by step (number in brackets = time still needed):**

| Time | What happens | Ready queue after this (front → back) |
|---|---|---|
| 0 | Queue is P1, P2, P3. P1 runs 0–4 | P2(3), P3(3), P1(20) |
| 4 | P1's quantum ends → back of queue. P2 runs 4–7 and **finishes** (needs only 3, so it leaves before the quantum ends) | P3(3), P1(20) |
| 7 | P3 runs 7–10 and **finishes** | P1(20) |
| 10 | Only P1 is left. It runs 10–14, 14–18, 18–22, 22–26, 26–30 (nobody else to switch to) | empty |

**Gantt chart:**
```
| P1 | P2 | P3 | P1 | P1 | P1 | P1 | P1 |
0    4    7    10   14   18   22   26   30
```

**Table:**

| Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT | RT |
|---|---|---|---|---|---|---|
| P1 | 0 | 24 | 30 | 30 | 6 | 0 |
| P2 | 0 | 3 | 7 | 7 | 4 | 4 |
| P3 | 0 | 3 | 10 | 10 | 7 | 7 |
| **Average** | | | | **47/3 = 15.67** | **17/3 = 5.67** | **11/3 = 3.67** |

- **Context switches = 3** (P1→P2, P2→P3, P3→P1). After time 10, P1 runs alone, so no more switches.
- Compare: with **FCFS** (P1 first) the WTs are 0, 24, 27 → average **17**. RR's **5.67** is much better here, because the short jobs did not wait behind the long one.

---

### 3.5 Solved example 2: different arrival times (queue at every step) 🔴
**Quantum q = 2**

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 5 |
| P2 | 1 | 4 |
| P3 | 2 | 2 |
| P4 | 4 | 1 |

**Step by step:**

| Time | Event | Runs | Ready queue after this step (front → back) |
|---|---|---|---|
| 0 | Only P1 has arrived | P1 runs 0–2 (3 left) | (P2 arrives at 1) → P2 |
| 2 | **Tie:** P3 arrives at 2 **and** P1's quantum ends at 2 → P3 joins first, then P1 | P2 runs 2–4 (2 left) | P3, P1 |
| 4 | **Tie:** P4 arrives at 4 **and** P2's quantum ends at 4 → P4 first, then P2 | P3 runs 4–6, **finishes at 6** | P1, P4, P2 |
| 6 | P3 done | P1 runs 6–8 (1 left) | P4, P2, P1 |
| 8 | P1 back of queue | P4 runs 8–9, **finishes at 9** (needed only 1) | P2, P1 |
| 9 | P4 done; next starts at once | P2 runs 9–11, **finishes at 11** | P1 |
| 11 | | P1 runs 11–12, **finishes at 12** | empty |

**Gantt chart:**
```
| P1 | P2 | P3 | P1 | P4 | P2 | P1 |
0    2    4    6    8    9    11   12
```

**Table:**

| Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT | RT = first run − AT |
|---|---|---|---|---|---|---|
| P1 | 0 | 5 | 12 | 12 | 7 | 0 − 0 = 0 |
| P2 | 1 | 4 | 11 | 10 | 6 | 2 − 1 = 1 |
| P3 | 2 | 2 | 6 | 4 | 2 | 4 − 2 = 2 |
| P4 | 4 | 1 | 9 | 5 | 4 | 8 − 4 = 4 |
| **Average** | | | | **31/4 = 7.75** | **19/4 = 4.75** | **7/4 = 1.75** |

- **Context switches = 6** (7 blocks in the Gantt chart − 1).
- ⚠️ With the **other** tie rule (preempted process first), the Gantt chart becomes P1, P2, P1, P3, P2, P4, P1 and the average WT becomes 5.5. This is why the tie rule matters.

**Shortcut check:** WT can also be found as **CT − AT − BT**. P1: 12 − 0 − 5 = 7 ✔.

---

### 3.6 Effect of the time quantum size 🔴 (asked very often)
Same three processes as example 1 (24, 3, 3; all at time 0):

| Quantum | Gantt chart (short form) | Context switches | Avg WT |
|---|---|---|---|
| q = 1 | P1 P2 P3 P1 P2 P3 P1 P2 P3, then P1 alone 9–30 | **9** | 5.67 |
| q = 4 | P1 P2 P3, then P1 alone 10–30 | **3** | 5.67 |
| q = 24 (≥ longest burst) | P1 0–24, P2 24–27, P3 27–30 → **same as FCFS** | **2** | **17** |

- **Very large quantum** → every process finishes in its first turn → RR **becomes FCFS** (Silberschatz slides: "q large ⇒ FIFO"). Short jobs wait behind long ones again.
- **Very small quantum** → too many **context switches**. Each switch is pure overhead (Lesson 9), so the CPU wastes time switching (Silberschatz slides: q must be large compared with the context-switch time, "otherwise overhead is too high").
  - OSTEP example: slice 10 ms with a 1 ms switch → about **10%** of time wasted; slice 100 ms → **less than 1%**.
- **Rule of thumb** (Silberschatz slides): **80% of CPU bursts should be shorter than q**. Typical q is **10–100 ms**; a context switch takes **less than 10 microseconds** (1 microsecond = one millionth of a second).
- 🎯 Average turnaround time does **not** always go down when q goes up (Testbook MCQ answer: it "varies irregularly").

---

## 4. Real-world example 🟡
**Friends sharing one game controller.** Five friends, one controller. If the first friend plays a 2-hour game (FCFS), others wait 2 hours. Rule: **each friend plays 2 minutes**, then passes the controller and goes to the **back of the line**. Everyone gets a turn every few minutes. The controller = **CPU**, friends = **processes**, 2 minutes = **time quantum**, the line = **ready queue**.

**On your laptop:** Chrome, Spotify and VS Code all feel "live" because each gets the CPU for a tiny slice in turn (Lesson 1).

---

## 5. Practical relevance: why a software engineer cares
- RR is the classic algorithm for **time-sharing systems** (many users or apps sharing one CPU and expecting quick replies). Testbook's MCQ: RR is most suitable for a **time-sharing OS**.
- **Linux** has a real-time policy called **SCHED_RR** (Linux manual page sched(7)): each thread may run only for a maximum time quantum, then "it will be put at the end of the list for its priority". Normal Linux threads use a different default scheduler (sched(7) names CFS, the Completely Fair Scheduler, since Linux 2.6.23), so do not say "Linux uses pure RR".
- The round-robin idea is used outside the CPU too: Wikipedia describes it as one of the algorithms used by "process and network schedulers".

---

## 6. Important differences

### 6.1 Summary of all CPU scheduling algorithms 🔴 (this closes the algorithms)
| Point | FCFS | SJF | SRTF | Priority | **Round Robin** |
|---|---|---|---|---|---|
| Picks next | Earliest arrival | Smallest burst | Smallest **remaining** time | Highest priority | Front of queue, **for one quantum** |
| Preemptive? | ❌ No | ❌ No | ✅ Yes | Both versions | ✅ **Yes** (timer) |
| Starvation? | No | Yes (long jobs) | Yes (long jobs) | Yes (fix: aging) | **No** |
| Average WT | Can be high (convoy effect) | Lowest (non-preemptive) | Lowest overall | Depends | Usually **higher than SJF** |
| Response time | Can be poor | Can be poor | Good for short jobs | Good for high priority | **Good for all** |
| Needs burst time known? | No | Yes | Yes | No (needs priorities) | **No** |
| Context switches | Fewest | Few | More | More | **Most** (depends on q) |
| Best for | Simple batch jobs | Batch, known lengths | Theory / short jobs | Important jobs first | **Time-sharing, interactive** |

> Silberschatz slides on RR: "Typically, higher average turnaround than SJF, but better response."

### 6.2 RR vs FCFS 🔴
| FCFS | Round Robin |
|---|---|
| Non-preemptive: runs a process to the end | Preemptive: at most one quantum per turn |
| One long job blocks all (convoy effect) | Long job is cut into slices; short jobs finish early |
| Poor response time | Good response time (GATE CS 2010: RR is better than FCFS in response time) |
| Fewest context switches | More switches (overhead) |
| RR with a **very large q** = FCFS | |

### 6.3 Pros and cons of RR
| ✅ Advantages | ❌ Disadvantages |
|---|---|
| Fair: every process gets an equal share | **More context switches** → overhead |
| **No starvation** | Average WT / TAT often **higher than SJF** |
| **Good response time** → interactive systems | Performance **depends heavily on q** |
| Simple; does not need to know burst times | No priorities (all processes treated the same) |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Round Robin is a preemptive CPU scheduling algorithm in which each process in the ready queue gets the CPU for a fixed time called the time quantum. If the process does not finish within its quantum, it is preempted and placed at the back of the ready queue, and the next process runs. It is like FCFS with a time limit, so it is fair, has no starvation and gives good response time, which makes it suitable for time-sharing systems."

### 🗣️ 30-second answer
> "Round Robin keeps the ready processes in a FIFO, circular queue. The scheduler gives the CPU to the process at the front for at most one time quantum, for example 10 milliseconds. A timer interrupt fires when the quantum ends; if the process hasn't finished, the OS does a context switch and moves it to the back of the queue. If it finishes early, the next process starts immediately. Every process gets a turn regularly, so there's no starvation and response time is good. The quantum size is the key: if it is very large, Round Robin behaves like FCFS; if it is very small, there are too many context switches and overhead becomes high. Its average waiting time is usually higher than SJF."

### ❓ Most asked questions
**Q1. What is the RR scheduling algorithm?**
A preemptive algorithm where each process gets the CPU for one fixed time quantum in cyclic order; unfinished processes go to the back of the ready queue.

**Q2. Explain CPU scheduling algorithms such as FCFS, SJF and Round Robin.** (Capgemini sample question, placementpreparation.io)
FCFS: run in arrival order, non-preemptive, convoy effect. SJF: run the shortest burst first, lowest average WT, long jobs may starve. RR: each process gets a time quantum in turn, preemptive, no starvation, good response time.

**Q3. What happens if the time quantum is very large? Very small?**
Very large → RR becomes FCFS. Very small → too many context switches, so high overhead and low useful CPU work.

**Q4. Is RR preemptive or non-preemptive?**
Preemptive: the timer interrupt takes the CPU away when the quantum ends.

**Q5. Does RR cause starvation?**
No. Each process waits at most (n − 1) × q for its next turn (n = number of ready processes).

**Q6. Which data structure is used for the ready queue in RR?**
A FIFO queue used in a circular way (circular queue).

**Q7. Which systems is RR best suited for?**
Time-sharing / interactive systems, where quick response matters.

**Q8. RR vs SJF: which has lower average waiting time?**
Usually SJF. RR has better response time and no starvation.

### 🔁 Follow-up questions interviewers may ask
- **What happens when a process finishes before its quantum ends?** → It leaves at once and the next process starts immediately; the CPU does not wait for the rest of the quantum.
- **Who stops a process when its quantum ends?** → The hardware timer interrupt; the OS then does a context switch (Lesson 9).
- **How do you choose the quantum?** → Much larger than the context-switch time; rule of thumb: about 80% of CPU bursts should be shorter than q (typical 10–100 ms).
- **What is the maximum time a process waits for its turn?** → (n − 1) × q.
- **If a new process arrives just as a quantum ends, who goes first in the queue?** → Common convention: the new arrival, then the preempted process. Follow the question if it says otherwise.
- **Does Linux use Round Robin?** → It offers SCHED_RR as a real-time policy; normal threads use a different default scheduler (CFS, per sched(7)).

### ⚠️ Common mistakes
- Letting the CPU **wait for the full quantum** when a process needs less. ❌ The next process starts as soon as the current one finishes.
- Putting the preempted process at the **front** of the queue. ❌ It goes to the **back**.
- Forgetting processes that **arrived during** the last quantum: they join the queue **before** the preempted process.
- Counting a context switch when the **same process continues** alone. ❌ No switch happens.
- Saying "a smaller quantum is always better". ❌ Too small = too much switching overhead.
- Saying "RR has the lowest average waiting time". ❌ That is SJF/SRTF. RR's strength is **response time and fairness**.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2020:** P1 = 8, P2 = 7, P3 = 2, P4 = 4 (all at 0). |avg TAT(SJF) − avg TAT(RR, q = 4)| = |10.5 − 15.75| = **5.25**. RR Gantt: P1 0–4, P2 4–8, P3 8–10, P4 10–14, P1 14–18, P2 18–21.
- **GATE CS 2022:** RR with q = 4, all at time 0, given counts of context switches between pairs of processes; find the impossible burst combination. Method: draw the Gantt chart for each option and **count switches between named pairs**. It counts a switch after a process terminates too.
- **GATE CS 1996:** A, B, C, D (bursts 4, 1, 8, 1) arrive at 0+ in that order, q = 1 → A completes at **9**. (Gantt: A B C D A C A C A.)
- **GATE CS 1993:** p, q, r, s, t (bursts 4, 1, 8, 1, 2), q = 1 → p departs at **11** (our working; no official key was seen).
- **GATE CS 2010:** "Round robin is better than FCFS in terms of response time" is **true** (all three statements in that question were true).
- **Testbook MCQ (no year shown):** a scheduler that gives priority proportional to waiting time (re-evaluated every T units), all processes arriving at 0, no I/O, behaves like **Round Robin**.
- ⚠️ **GATE CS 2012 (careful with the queue):** P1 (0, 5), P2 (1, 7), P3 (3, 4), q = 2, "completion order". FCFS: P1, P2, P3. RR: P1 0–2, P2 2–4, then **P1 again at 4**, because P1 re-joined the queue at time 2, *before* P3 arrived at time 3. Then P3 6–8, P2 8–10, P1 10–11, P3 11–13, P2 13–16 → RR order **P1, P3, P2**. Answer (C) (accepted answer on GATE Overflow and Testbook). The trap is putting P3 ahead of P1 at time 4.
- Waiting time check: **WT = CT − AT − BT** for every process, and **Σ BT + idle time = last CT**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/) | The ready queue and the Gantt chart growing together, step by step, for both solved examples, the tie rule, and q too small vs too large. |
| [OS Visualizer (interactive)](https://amirshakibafar.github.io/OS-Visualizer) | Add your own processes (arrival + duration), choose **RR**, set the **time quantum (TQ)** and even a **context-switch time (CS)**, press Play and watch the schedule. Also has FCFS, SRTF and others to compare. Great for checking your own answers. |
| [YouTube search: Round Robin scheduling with example (search link)](https://www.youtube.com/results?search_query=round+robin+cpu+scheduling+algorithm+with+example) | This is a **search link**, not a checked video. Pick a short video from a known channel and check it uses the same tie rule. |
| [GeeksforGeeks: Round Robin Scheduling in OS](https://www.geeksforgeeks.org/operating-systems/round-robin-scheduling-in-operating-system/) | Two solved examples (same and different arrival times) with the ready queue at each step. |
| [GeeksforGeeks: RR with different arrival times](https://www.geeksforgeeks.org/operating-systems/round-robin-scheduling-with-different-arrival-times/) | Program + table for RR when processes arrive at different times. |
| [OSTEP chapter: Scheduling Introduction (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf) | Free textbook chapter: section 7.7 explains RR, response time vs turnaround time, and why the time slice length is a trade-off. Optional. |

---

## 10. Quick revision
1. **RR = FCFS + preemption with a time quantum.** Each process runs at most **q**, then goes to the **back** of the FIFO (circular) ready queue.
2. Finishes early → next process starts **immediately**. Quantum ends → **timer interrupt** → context switch.
3. **Tie rule (this course):** new arrival joins the queue **before** the preempted process. Follow the question if it states its own rule.
4. **q very large → FCFS. q very small → too many context switches (overhead).** Rule of thumb: 80% of bursts shorter than q; typical 10–100 ms.
5. **No starvation, good response time, best for time-sharing**; average WT usually **higher than SJF**. Max wait for a turn = **(n − 1) × q**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
