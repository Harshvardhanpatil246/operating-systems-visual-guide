# Lesson 14: FCFS and SJF / SRTF 🔴 MUST LEARN

> ▶️ **Animated, voiced version of this lesson:** https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/

## 0. In one line
**FCFS** runs processes in the order they arrive. **SJF** runs the shortest job next. **SRTF** is SJF that can **stop** (preempt) the running process when a shorter one arrives. SJF/SRTF give the **lowest average waiting time**; FCFS is the simplest but suffers from the **convoy effect**.

> **Quick recall (Lesson 13, 3 lines):** **AT** = Arrival Time, **BT** = Burst Time (CPU time the process needs), **CT** = Completion Time.
> **TAT = CT − AT** · **WT = TAT − BT** · **RT = (time it first gets the CPU) − AT**.
> **Gantt chart** = a time bar showing which process ran when. **Preemptive** = the OS can take the CPU away from a running process; **non-preemptive** = the process keeps the CPU until it finishes (or waits for I/O).

---

## 1. What is it? 🔴

Three CPU scheduling algorithms. A **scheduling algorithm** is the rule the OS uses to pick **which process in the ready queue runs next** on the CPU. (The **ready queue** = the line of processes that are ready to run and waiting for the CPU, Lesson 8.)

| Algorithm | Full name | The rule | Preemptive? |
|---|---|---|---|
| **FCFS** | First Come First Served | Whoever arrived first runs first | ❌ No |
| **SJF** | Shortest Job First | Among the processes that have **arrived**, run the one with the **smallest burst time** | ❌ No (this lesson: the non-preemptive version) |
| **SRTF** | Shortest Remaining Time First | Always run the process with the **smallest remaining time**; a shorter new arrival **preempts** the running one | ✅ Yes (= preemptive SJF) |

> SJF is also called **SJN** (Shortest Job Next) or "shortest-next-CPU-burst". GeeksforGeeks writes SJN; Testbook writes "shortest-next-CPU-burst". Same thing.

---

## 2. Why do we need it? 🟡

The CPU can run only one process at a time (on one core). When many processes are waiting, the **order** decides how long everybody waits.

- Same three jobs, different order → average waiting time can change from **17 ms to 3 ms** (section 3.2). The work is the same; only the order changed.
- So the OS needs a rule. FCFS is the simplest rule. SJF/SRTF are the rules that make the **average wait as small as possible**.
- These are also the most asked **numericals** in placement MCQ tests and GATE: "draw the Gantt chart and find the average waiting time".

---

## 3. How does it work?

### How to solve ANY scheduling numerical (5 steps) 🔴
1. Write the table: Process, AT, BT.
2. Start at time 0. At each decision point, look **only at processes that have arrived** (AT ≤ current time).
3. Pick one using the algorithm's rule; draw it on the Gantt chart.
4. If no process has arrived yet, the CPU is **idle** (draw a gap) until the next arrival.
5. From the Gantt chart read **CT** for each process, then TAT = CT − AT, WT = TAT − BT, and take averages.

**Check yourself:** WT can never be negative, and for each process TAT ≥ BT.

---

### 3.1 FCFS: First Come First Served 🔴

**Rule:** the ready queue is a **FIFO queue** (First In, First Out, like a line at a ticket counter). The process at the front gets the CPU and **keeps it until it finishes**. Non-preemptive.

**Solved example (with an idle gap).** Times in ms.

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 4 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |
| P4 | 10 | 2 |

Step by step:
- t = 0: only P1 has arrived → P1 runs 0–4.
- t = 4: P2 (AT 1) and P3 (AT 2) are waiting. P2 came first → P2 runs 4–7.
- t = 7: P3 runs 7–8.
- t = 8: nobody is waiting (P4 arrives at 10) → **CPU idle 8–10**.
- t = 10: P4 runs 10–12.

```
Gantt chart:
| P1        | P2      | P3 | idle  | P4    |
0           4         7    8       10      12
```

| Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT | RT |
|---|---|---|---|---|---|---|
| P1 | 0 | 4 | 4 | 4 | 0 | 0 |
| P2 | 1 | 3 | 7 | 6 | 3 | 3 |
| P3 | 2 | 1 | 8 | 6 | 5 | 5 |
| P4 | 10 | 2 | 12 | 2 | 0 | 0 |
| **Average** | | | | **18/4 = 4.5** | **8/4 = 2** | 2 |

- P4 waits **0**: the CPU was free when it arrived. The idle time is **nobody's** waiting time.
- In any non-preemptive algorithm, **RT = WT** (a process starts once and never stops).

### 3.2 Convoy effect 🔴 (asked by name)

**Convoy effect** = in FCFS, **short processes get stuck behind one long process**, like small cars stuck behind a slow truck on a one-lane road. Average waiting time becomes large. Cause: FCFS is non-preemptive, so nobody can overtake the long job.

Classic numerical: all arrive at time 0, BT: P1 = 24, P2 = 3, P3 = 3.

**Order A: P1, P2, P3 (long job first)**
```
| P1                              | P2  | P3  |
0                                 24    27    30
```
WT: P1 = 0, P2 = 24, P3 = 27 → **average = 51/3 = 17 ms**

**Order B: P2, P3, P1 (short jobs first)**
```
| P2  | P3  | P1                              |
0     3     6                                 30
```
WT: P2 = 0, P3 = 3, P1 = 6 → **average = 9/3 = 3 ms**

Same jobs, same total time (30 ms), but average WT drops from **17 to 3**. That gap is the convoy effect. (This example is the standard textbook one; GeeksforGeeks' convoy page uses the same idea.)

**How to avoid it:** run short jobs first (SJF/SRTF) or use a preemptive algorithm like **Round Robin** (Lesson 16), which gives each process a small time slice.

### 3.3 FCFS: pros and cons 🟡
| ✅ Pros | ❌ Cons |
|---|---|
| Simplest to understand and code (just a queue) | **Convoy effect**: high average waiting time |
| Fair in arrival order; **no starvation** (everyone runs eventually) | Non-preemptive: bad for interactive/time-sharing systems (a long job blocks everyone) |
| Very low overhead (few context switches) | Average WT depends heavily on arrival order |

---

### 3.4 SJF: Shortest Job First (non-preemptive) 🔴

**Rule:** when the CPU becomes free, pick, **among the processes that have arrived**, the one with the **smallest burst time**. It then runs **to completion** (non-preemptive).

**Tie-break rule used in this course** (state it in your answer): equal BT → **earlier arrival** first → if still equal, **lower process number** first. ⚠️ Exams usually state their own tie rule; always follow the question.

**Solved example.** Times in ms (we use this same data for SRTF and the comparison).

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

Step by step:
- t = 0: only P1 has arrived → P1 runs 0–7 (non-preemptive, so nobody can stop it, even though shorter jobs arrive at 2, 4, 5).
- t = 7: waiting: P2 (4), P3 (1), P4 (4). Shortest = **P3** → runs 7–8.
- t = 8: waiting: P2 (4), P4 (4). **Tie!** Both BT 4 → earlier arrival = **P2** → runs 8–12.
- t = 12: P4 runs 12–16.

```
Gantt chart (SJF):
| P1                  | P3 | P2         | P4         |
0                     7    8            12           16
```

| Process | AT | BT | CT | TAT | WT (= RT) |
|---|---|---|---|---|---|
| P1 | 0 | 7 | 7 | 7 | 0 |
| P2 | 2 | 4 | 12 | 10 | 6 |
| P3 | 4 | 1 | 8 | 4 | 3 |
| P4 | 5 | 4 | 16 | 11 | 7 |
| **Average** | | | | **32/4 = 8** | **16/4 = 4** |

⚠️ **Most common mistake:** picking a process that has **not arrived yet**. At t = 0, P3 is the shortest job, but it arrives at 4, so it cannot run at 0.

### 3.5 Why SJF gives the minimum average waiting time 🔴
**Known result (state it, no proof needed):** SJF gives the **minimum average waiting time** for a given set of processes. Running a short job first makes **fewer** processes wait for it; running a long job first makes **everyone** behind it wait longer.
- Precisely: non-preemptive SJF is optimal among non-preemptive schedules when all jobs are available together; **SRTF** (preemptive) gives the minimum average waiting time when jobs arrive at different times. GATE CS 2016 asked which algorithm minimizes average waiting time; the official answer was **Shortest Remaining Time First**.

### 3.6 The big problems with SJF 🔴
1. **Burst time must be known in advance**, and the OS cannot know the future. In practice it can only **predict** the next burst from past bursts. 🎯 The textbook method is **exponential averaging**: next prediction = α × (last actual burst) + (1 − α) × (last prediction), with 0 ≤ α ≤ 1.
2. **Starvation** of long jobs: if short jobs keep arriving, a long job may wait **indefinitely**. (**Starvation** = a ready process waits forever because others are always picked first. Fix: **aging**, Lesson 15.)

### 3.7 SJF: pros and cons 🟡
| ✅ Pros | ❌ Cons |
|---|---|
| **Minimum average waiting time** (optimal) | Burst time must be known/predicted |
| Good throughput (throughput = jobs finished per unit time; many short jobs finish quickly) | **Starvation** of long jobs |
| | Non-preemptive: a long job that already started still blocks short ones |

---

### 3.8 SRTF: Shortest Remaining Time First (preemptive SJF) 🔴

**Rule:** at every **arrival** and every **completion**, compare remaining times. The process with the **smallest remaining time** runs. If a new process arrives with a remaining time **smaller** than what the running process still needs, the running process is **preempted** (sent back to the ready queue) and the new one runs.

**Tie-break rule used in this course:** if the new arrival's time is **equal** to the running process's remaining time → **no preemption**, the running process continues. Among waiting processes with equal remaining time → earlier arrival, then lower number. (Again, follow the question's rule if it gives one.)

**Solved example (same data as SJF).**

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

Step by step (remaining time in brackets):
| Time | Event | Remaining times | Decision |
|---|---|---|---|
| 0 | P1 arrives | P1 (7) | P1 runs |
| 2 | P2 arrives | P1 (**5**), P2 (4) | 4 < 5 → **P2 preempts P1** |
| 4 | P3 arrives | P1 (5), P2 (**2**), P3 (1) | 1 < 2 → **P3 preempts P2** |
| 5 | P3 done; P4 arrives | P1 (5), P2 (2), P4 (4) | smallest = P2 → P2 resumes |
| 7 | P2 done | P1 (5), P4 (4) | P4 runs |
| 11 | P4 done | P1 (5) | P1 resumes |
| 16 | P1 done | | all finished |

```
Gantt chart (SRTF):
| P1    | P2    | P3 | P2    | P4         | P1             |
0       2       4    5       7            11               16
          ▲ P2 preempts P1   ▲ P3 preempts P2
```

| Process | AT | BT | CT | TAT | WT | RT |
|---|---|---|---|---|---|---|
| P1 | 0 | 7 | 16 | 16 | 9 | 0 |
| P2 | 2 | 4 | 7 | 5 | 1 | 0 |
| P3 | 4 | 1 | 5 | 1 | 0 | 0 |
| P4 | 5 | 4 | 11 | 6 | 2 | 2 |
| **Average** | | | | **28/4 = 7** | **12/4 = 3** | **2/4 = 0.5** |

**RT vs WT is visible here:** P1 got the CPU at time 0, so its **RT = 0**, but it was then preempted and waited in pieces, so its **WT = 9**. In preemptive scheduling, RT ≤ WT and they can be very different. Shortcut: **WT = CT − AT − BT** works even when a process ran in pieces.

### 3.9 SRTF: pros and cons 🟡
| ✅ Pros | ❌ Cons |
|---|---|
| **Lowest average waiting time** of all (optimal) | Needs remaining burst time (prediction problem again) |
| Very good response for short jobs | **Starvation** of long jobs (even worse than SJF) |
| | More **context switches** (each preemption = save one process, load another, Lesson 9) → overhead |

---

## 4. Real-world example 🟡

**Supermarket billing:** one counter (the CPU), customers (processes), items in the cart (burst time).
- **FCFS:** strict line. You have 1 item but you are behind someone with 100 items → convoy effect.
- **SJF:** the cashier serves whoever has the fewest items next, but never stops a customer who is already being billed.
- **SRTF:** a customer with 1 item arrives and the cashier pauses the big cart to bill them first. The person with a huge cart may keep getting pushed back → starvation.
- That is why many shops have an "express counter for up to 5 items": short jobs stop waiting behind long ones.

**Printer queue:** a shared office printer printing jobs in the order they were sent is FCFS. A 200-page report sent first makes everyone's 1-page print wait.

---

## 5. Practical relevance: why a software engineer cares
- Real operating systems (Windows, Linux) don't use pure FCFS or SJF for normal programs; they use preemptive, time-sliced schedulers (Lessons 16–17). But the ideas show up everywhere: **"short jobs first"** in task queues, and **"one slow request blocks everyone"** (the convoy effect) in single-threaded servers and queues.
- FCFS = a simple **FIFO queue**: message queues, print spoolers (Lesson 6), job runners.
- Coding interviews sometimes ask you to **write a program** for FCFS or SJF scheduling: sort by arrival (FCFS) or pick the minimum burst among arrived jobs (SJF, often with a min-heap).

---

## 6. Important differences 🔴

| Point | FCFS | SJF (non-preemptive) | SRTF (preemptive SJF) |
|---|---|---|---|
| Picks | Earliest arrival | Smallest burst time (among arrived) | Smallest **remaining** time |
| Preemptive? | No | No | **Yes** |
| Average WT | Usually **highest** | Low (optimal among non-preemptive) | **Lowest** (optimal) |
| Convoy effect? | **Yes** | Less (but a started long job still blocks) | No |
| Starvation? | **No** | **Yes** (long jobs) | **Yes** (long jobs) |
| Needs burst time in advance? | No | **Yes** | **Yes** |
| Context switches | Fewest | Few | **Most** |
| RT vs WT | RT = WT | RT = WT | RT ≤ WT |
| Our example: avg WT | **4.75** | **4** | **3** |
| Our example: avg TAT | 8.75 | 8 | 7 |

(Our example = P1(0,7), P2(2,4), P3(4,1), P4(5,4). FCFS Gantt: P1 0–7, P2 7–11, P3 11–12, P4 12–16 → WT 0, 5, 7, 7.)

> Priority scheduling (Lesson 15) runs the highest-priority process first; Round Robin (Lesson 16) gives each process a fixed time slice in turn.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "FCFS is a non-preemptive scheduling algorithm that runs processes in the order they arrive in the ready queue. SJF picks the process with the smallest CPU burst time next, and it gives the minimum average waiting time. SRTF is the preemptive version of SJF: if a new process arrives with less remaining time than the running one, the running process is preempted."

### 🗣️ 30-second answer
> "FCFS, first come first served, is the simplest algorithm: the ready queue is a FIFO queue, and each process runs to completion in arrival order. It has no starvation, but it suffers from the convoy effect: short jobs wait behind a long job, so the average waiting time is high. SJF, shortest job first, picks the shortest burst among the arrived processes. It gives the minimum average waiting time, but it needs to know burst times in advance, which is only possible by prediction, and long jobs can starve. SRTF is preemptive SJF: whenever a shorter job arrives, it takes the CPU. It gives the lowest average waiting time, but has more context switches and can starve long jobs. Fixes for starvation are aging, and Round Robin avoids the convoy effect."

### ❓ Most asked questions
**Q1. Briefly explain FCFS.** (GeeksforGeeks interview list, Q17)
Non-preemptive; the process that arrives first in the ready queue runs first, to completion. Simple, but short processes can wait a long time behind long ones.

**Q2. Explain CPU scheduling algorithms such as FCFS, SJF and Round Robin.** (listed on placementpreparation.io's Capgemini page)
FCFS: arrival order, non-preemptive. SJF: shortest burst next, minimum average WT, needs burst prediction, can starve long jobs. Round Robin: each process gets a fixed time slice in turn (Lesson 16).

**Q3. What is the convoy effect?**
In FCFS, short processes wait behind one long process, which makes the average waiting time high (and can leave I/O devices idle). Fix: SJF or a preemptive algorithm like Round Robin.

**Q4. Which algorithm gives the minimum average waiting time?**
SJF (for jobs available together, non-preemptive); in general its preemptive form SRTF. (GATE CS 2016 answer: SRTF.)

**Q5. What is the difference between SJF and SRTF?**
SJF is non-preemptive: once a job starts it finishes. SRTF is preemptive: a newly arrived job with smaller remaining time takes the CPU.

**Q6. Why is SJF hard to implement in a real OS?**
The OS cannot know the next CPU burst in advance; it can only predict it (exponential averaging).

**Q7. Which of these can cause starvation?**
SJF and SRTF (long jobs). FCFS has no starvation.

**Q8. Is FCFS preemptive or non-preemptive? SJF?**
Both non-preemptive (Unstop's list names FCFS and SJF as non-preemptive examples). SRTF is preemptive.

### 🔁 Follow-up questions interviewers may ask
- **How do you avoid the convoy effect?** → Run short jobs first (SJF/SRTF) or use preemption with time slices (Round Robin).
- **How do you fix starvation in SJF?** → Aging: slowly increase the priority of processes that have waited long (Lesson 15).
- **Why does SRTF have more overhead?** → Every preemption is a context switch (save one PCB, load another).
- **When is FCFS good enough?** → Batch jobs of similar length, or when simplicity matters more than waiting time.
- **In non-preemptive scheduling, why is RT = WT?** → A process starts once and never stops, so all its waiting happens before it first runs.
- **How would you code SJF?** → At each completion, among arrived jobs pick the smallest burst (a min-heap keyed by burst time); if none has arrived, jump time to the next arrival.

### ⚠️ Common mistakes
- Running a process **before it has arrived** (looking at all BTs at t = 0). ❌ Only arrived processes can be picked.
- Counting **idle time** as waiting time. ❌ Idle CPU = nobody is waiting.
- In SRTF, comparing the new process with the running process's **original** burst. ❌ Compare with its **remaining** time.
- Using **WT = start time − AT** for a preempted process. ❌ Use **WT = CT − AT − BT**.
- Saying "FCFS can cause starvation". ❌ FCFS has no starvation (but it has the convoy effect).
- Saying "SJF is preemptive". ❌ Plain SJF is non-preemptive; the preemptive one is SRTF.

---

## 8. GATE / Govt exam corner 🎯 (read once)
PYQs below were opened on Testbook / ExamSide and re-checked with our own simulator.
- **GATE CS 2011:** P0(0, 9), P1(1, 4), P2(2, 9), preemptive SJF, scheduling only at arrival/completion → avg WT = **5.0 ms** (P0 0–1, P1 1–5, P0 5–13, P2 13–22).
- **GATE CS 2014 (Set 1, Shift 1):** A(0,6), B(3,2), C(5,4), D(7,6), E(10,3), SRTF → avg **TAT** = **7.2 ms**.
- **GATE CS 2014 (Shift 3):** P1(0,12), P2(2,4), P3(3,6), P4(8,5), SRTF → avg WT = **5.5 ms**.
- **GATE CS 2017 (Shift 1):** P1(0,7), P2(3,3), P3(5,5), P4(6,2), SRTF → avg WT = **3 ms**.
- **GATE CSE 2024 (Set 2):** A(0,10), B(2,6), C(4,3), D(6,7) → SRTF avg WT = **6**, non-preemptive SJF avg WT = **7.5**.
- **GATE CS 2016 (Shift 1):** jobs submitted together, unequal bursts → algorithm with minimum average waiting time = **SRTF**.
- **Burst prediction (exponential averaging):** τₙ₊₁ = α·tₙ + (1 − α)·τₙ. α = 0 → ignore recent history; α = 1 → only the last burst counts.
- Watch the wording: "waiting time" vs "turnaround time", and whether the scheduler decides "only at arrival or completion" (that is exactly what SRTF does).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/) | Gantt charts building bar by bar for FCFS, the convoy effect, SJF and SRTF with preemptions, and the averages compared. |
| [OS Visualizer: CPU scheduling (interactive)](https://amirshakibafar.github.io/OS-Visualizer) | Add your own processes, choose FCFS, SRTF, SPN (Shortest Process Next = SJF) and more, and watch an animated run with average wait and response time. Use it to check your practice answers. |
| [Gate Smashers: L-2.3 FCFS CPU Scheduling Algorithm with Example (YouTube, Hindi)](https://www.youtube.com/watch?v=MZdVAVMgNpA) | Solving an FCFS numerical with a Gantt chart, exam style. (Checked: YouTube confirms title and channel.) |
| [Gate Smashers: L-2.4 Shortest Job First (SJF) Scheduling Algorithm with Example (YouTube, Hindi)](https://www.youtube.com/watch?v=VCIVXPoiLpU) | Solving an SJF numerical step by step. (Checked: YouTube confirms title and channel.) |
| [YouTube search: SRTF scheduling solved example (search link)](https://www.youtube.com/results?search_query=SRTF+shortest+remaining+time+first+scheduling+example) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [GeeksforGeeks: FCFS scheduling](https://www.geeksforgeeks.org/operating-systems/first-come-first-serve-cpu-scheduling-non-preemptive/) | Text: FCFS examples with and without arrival times, pros/cons, convoy effect. |
| [GeeksforGeeks: SRTF (preemptive SJF)](https://www.geeksforgeeks.org/operating-systems/shortest-remaining-time-first-preemptive-sjf-scheduling-algorithm/) | Text: SRTF examples with Gantt charts. |

---

## 10. Quick revision
1. **FCFS** = arrival order, FIFO queue, non-preemptive. Simple, **no starvation**, but **convoy effect** (24, 3, 3 → avg WT 17 vs 3 if short jobs go first).
2. **SJF** = smallest burst among **arrived** processes, non-preemptive. **Minimum average WT**, but needs burst prediction (exponential averaging) and can **starve** long jobs.
3. **SRTF** = preemptive SJF: a new arrival with **smaller remaining time** preempts. **Lowest average WT**, most context switches, starvation possible.
4. Tie rule (ours): equal time → earlier arrival → lower process number; in SRTF, equal remaining → no preemption. Follow the exam's rule if given.
5. **WT = CT − AT − BT** always works. RT = WT for non-preemptive; RT ≤ WT for SRTF. Idle CPU time is nobody's waiting time.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
