<!-- Folder: Lesson 17 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why one ready queue is not enough | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#why) |
| 2. Multilevel queue: fixed queues and scheduling between them | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq) |
| 3. Multilevel feedback queue: the classic 3-queue example | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq) |
| 4. Solved trace: three processes in the 8 / 16 / FCFS feedback queue | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example) |
| 5. MLQ vs MLFQ: the comparison interviewers ask for | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences) |
| 📋 **Question bank: 50 questions** (interview, numerical, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#practice) |

📄 Text versions: [questions.md](questions.md) (all 50 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** 🟢 awareness topic (🎯 GATE). Numerical rules: new jobs enter the top queue; a job that uses its full quantum moves down one queue; a lower queue runs only when all higher queues are empty; a higher-queue arrival preempts; context-switch time = 0. Sources rarely say where a preempted lower-queue job waits, so every numerical was chosen to give the same answer under every convention. All numbers were checked with a small MLQ/MLFQ simulator and by hand.

---

# Lesson 17: Multilevel Queue & Multilevel Feedback Queue Scheduling 🟢 AWARENESS (🎯 GATE)

## 0. In one line
**Multilevel Queue (MLQ)** splits the ready queue into **several queues** (for example interactive and batch), each with **its own algorithm**, and a process **stays in its queue forever**. **Multilevel Feedback Queue (MLFQ)** is the same idea, but a process **can move between queues**: CPU-hungry processes move **down**, and long-waiting ones can be moved **up** (aging).

> **Recall (Lessons 13–16, 2 lines):** **FCFS** = arrival order (convoy effect) · **SJF/SRTF** = shortest job first (lowest average waiting, can starve long jobs) · **Priority** = most important first (starvation, fixed by **aging**) · **Round Robin (RR)** = everyone gets one **time quantum** in turn (good response, no starvation).
> **Recall (Lessons 9, 13):** a **CPU-bound** process has **long** CPU bursts (video rendering); an **I/O-bound** / **interactive** process has **short** CPU bursts and waits a lot for input or disk (a text editor).

> **How much to learn:** this is an 🟢 awareness topic for interviews. Know the **definitions**, the **MLQ vs MLFQ table** 🔴 and the **classic 3-queue example**. Numericals are rare (GATE-style practice only).

---

## 1. What is it? 🟢

Until now, every algorithm had **one ready queue** and **one rule** for the whole system.

| Word | Meaning |
|---|---|
| **Multilevel Queue (MLQ)** | The ready queue is **split into several separate queues**. Each process is **permanently** put in one queue, based on its type (for example foreground or background). Each queue has **its own scheduling algorithm**. |
| **Foreground (interactive) process** | A process a user is interacting with right now: typing, clicking (editor, browser). It needs **quick response**. |
| **Background (batch) process** | A process that runs without the user waiting on it (a long report, a backup). It needs to **finish eventually**, not quickly. |
| **Multilevel Feedback Queue (MLFQ)** | Like MLQ, but a process **can move between queues**, based on how it actually behaves ("feedback" = the OS watches the process and adjusts its queue). |

Silberschatz's textbook slides, word for word:
- MLQ: "Ready queue is partitioned into separate queues, eg: foreground (interactive), background (batch)" · "Process permanently in a given queue" · "Each queue has its own scheduling algorithm: foreground – RR, background – FCFS".
- MLFQ: "A process can move between the various queues; aging can be implemented this way".

---

## 2. Why do we need it? 🟢

- Real systems run **different kinds of processes at the same time**: your **editor** (interactive, short bursts) and a **video export** (batch, long bursts).
- **One algorithm cannot suit both:**
  - RR is great for the editor (quick response), but cutting a long batch job into tiny slices only adds context switches.
  - FCFS is fine for batch jobs, but terrible for the editor (convoy effect).
- **Idea:** keep them in **different queues** and give each queue the algorithm that suits it. That is **MLQ**.
- **But** the OS often does **not know** in advance whether a new process is interactive or CPU-hungry (same problem as SJF: burst times are unknown). **MLFQ** solves this by **learning from behaviour**: a process that keeps using its full quantum is treated as CPU-bound and moved down. OSTEP (a free OS textbook): MLFQ "observes the execution of a job and prioritizes it accordingly".

---

## 3. How does it work?

### 3.1 Multilevel Queue (MLQ) 🟡

```
 HIGH priority   ┌──────────────────────────────────┐
  Queue 0  ────► │ foreground (interactive) : RR     │ ──┐
                 └──────────────────────────────────┘   │
                 ┌──────────────────────────────────┐   ├──► CPU
  Queue 1  ────► │ background (batch)       : FCFS   │ ──┘
 LOW priority    └──────────────────────────────────┘
   A process is put in ONE queue when it starts and never changes queue.
```

Two things must be decided:
1. **Algorithm inside each queue** (e.g. RR for foreground, FCFS for background).
2. **Scheduling between the queues.** Silberschatz's slides give two ways:
   - **Fixed priority:** "serve all from foreground then from background". A lower queue runs **only when all higher queues are empty**, and a newly arrived higher-queue process **preempts** a running lower-queue process (GeeksforGeeks MLQ page). Slides: "Possibility of **starvation**": if foreground work never stops, background processes never run.
   - **Time slice between queues:** "each queue gets a certain amount of CPU time ... i.e., **80% to foreground in RR, 20% to background in FCFS**". No queue is starved completely.

**Problem with MLQ:** it is **inflexible**. A process that is in the wrong queue (or changes behaviour) can never move.

### 3.2 Multilevel Feedback Queue (MLFQ) 🟡

The **classic example** (Silberschatz's slides, "Example of Multilevel Feedback Queue"):

| Queue | Algorithm | Priority |
|---|---|---|
| **Q0** | RR, time quantum **8 ms** | highest |
| **Q1** | RR, time quantum **16 ms** | middle |
| **Q2** | **FCFS** | lowest |

```
 new job ──► [ Q0 : RR, q = 8  ] ── finished? leaves
                   │ used the full 8 ms, not finished
                   ▼
             [ Q1 : RR, q = 16 ] ── finished? leaves
                   │ used the full 16 ms, not finished
                   ▼
             [ Q2 : FCFS ]       ── runs till done (only when Q0 and Q1 are empty)

             ▲ aging: a job waiting too long in a low queue is moved UP
```

The rules, step by step:
1. **A new job enters Q0** (the top queue). Slides: "A new job enters queue Q0 ... When it gains CPU, job receives 8 milliseconds".
2. **Used the full quantum, not finished → move down.** "If it does not finish in 8 milliseconds, job is moved to queue Q1." In Q1 it gets "16 additional milliseconds"; "If it still does not complete, it is preempted and moved to queue Q2".
3. **Finished (or gave up the CPU for I/O) before the quantum ended → stays high.** So short and interactive jobs stay in the top queues (GeeksforGeeks: MLFQ "leaves I/O bound and interactive processes in higher priority queue"; Wikipedia: a process that gives up the CPU for I/O goes back to "the tail of the same queue").
4. **Lower queues run only when higher queues are empty**, and a job arriving in a higher queue **preempts** a job running in a lower queue (GeeksforGeeks MLFQ page).
5. **Aging moves a long-waiting job up.** Wikipedia: "If a process is waiting too long in a low-priority queue and starving, it will be aged to a higher-priority queue." This is the **aging** idea from **Lesson 15**, done by changing queues. OSTEP's version is a **priority boost**: every so often, move all jobs to the top queue.

**Result:** a job needing **8 ms or less** finishes in Q0 (fast, like SJF for short jobs). Long CPU-bound jobs sink to Q2 and use the CPU when nothing short is waiting.

### 3.3 The parameters that define an MLFQ 🟢 (Silberschatz's list)
1. **Number of queues.**
2. **Scheduling algorithm for each queue.**
3. **When to upgrade** (move up) a process.
4. **When to demote** (move down) a process.
5. **Which queue a process enters** when it needs service.

Because so many things can be tuned, the UIC course notes call MLFQ "the most flexible" scheduler, and also the most complex to set up.

### 3.4 Solved MLFQ trace 🎯 (checked with a script and by hand)
Queues as in the classic example: **Q0 = RR q 8, Q1 = RR q 16, Q2 = FCFS**. Lower queue runs only when higher ones are empty; a higher-queue arrival preempts.

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 30 (CPU-bound) |
| P2 | 0 | 6 (short) |
| P3 | 32 | 4 (short, arrives late) |

| Time | What happens | Why |
|---|---|---|
| 0–8 | **P1** runs in Q0 (8 ms). 22 left → **moved down to Q1** | used its full quantum |
| 8–14 | **P2** runs in Q0, needs only 6 → **done at 14** | short job finishes in the top queue |
| 14–30 | Q0 empty → **P1** runs in Q1 (16 ms). 6 left → **moved down to Q2** | used its full quantum again |
| 30–32 | Q0, Q1 empty → **P1** runs in Q2 (FCFS) | |
| 32 | **P3 arrives in Q0** → **preempts P1** (P1 waits in Q2 with 4 left) | higher queue always wins |
| 32–36 | **P3** runs in Q0 → **done at 36** | |
| 36–40 | **P1** continues in Q2 → **done at 40** | |

```
| P1 (Q0) | P2 (Q0) |    P1 (Q1)    |P1 (Q2)| P3 (Q0) |P1 (Q2)|
0         8        14              30      32        36      40
```

| Process | CT | TAT = CT − AT | WT = TAT − BT |
|---|---|---|---|
| P1 | 40 | 40 | 10 |
| P2 | 14 | 14 | 8 |
| P3 | 36 | 4 | 0 |
| **Average** | | **58/3 = 19.33** | **18/3 = 6** |

Check: Σ BT = 30 + 6 + 4 = 40 = last CT, and the CPU was never idle ✔.

> ⚠️ **Conventions:** sources rarely say where a **preempted** lower-queue process waits (front or back of its queue) or whether its quantum restarts. This trace was chosen so the answer is the **same under every convention** (P1 is alone in Q2 and Q2 is FCFS). If an exam question states a rule, follow the question. Ties: as in Lesson 16, a new arrival joins a queue before a process that is moved at the same instant.

---

## 4. Real-world example 🟢

**A hospital (stitches with Lesson 15's emergency-room example):**
- **MLQ** = separate counters fixed by type: an **emergency counter** (always served first) and a **general OPD counter**. Your counter never changes. If emergencies never stop, the OPD line starves.
- **MLFQ** = everyone starts at the **quick-check counter** (5 minutes each). If your problem is not solved in 5 minutes, you are sent to a **longer-consultation counter**. Quick cases finish fast at the top. And if someone has waited too long at a lower counter, they are moved up (aging).

**Your laptop:** VS Code (you are typing: short bursts) should feel instant while a big video export runs in the background. MLFQ-style schedulers keep the editor high and let the export sink lower.

---

## 5. Practical relevance 🟢

- **Real systems (only what the opened sources say):**
  - OSTEP: "many systems, including **BSD UNIX** derivatives, **Solaris**, and **Windows NT** and subsequent Windows operating systems use **a form of MLFQ** as their base scheduler."
  - Silberschatz's slides: in **Solaris**, the default "Time sharing" class "is multi-level feedback queue". OSTEP adds that Solaris's default table has 60 queues, time slices from 20 ms (top) to a few hundred ms (bottom).
  - Silberschatz's slides: **Windows** uses a "32-level priority scheme" with a "Queue for each priority".
  - **Linux:** don't call it MLFQ. Its default for normal threads is a different scheduler (CFS, per the sched(7) manual page, Lesson 16).
- **History (one line):** Wikipedia and OSTEP credit **Fernando Corbató (1962, CTSS)** with the first MLFQ; he received the Turing Award for this line of work.
- **For a software engineer:** this is why a busy background build does not make your editor freeze: the OS favours short, interactive bursts.

---

## 6. Important differences

### 6.1 MLQ vs MLFQ 🔴 (the most asked question on this topic)
| Point | Multilevel Queue (MLQ) | Multilevel Feedback Queue (MLFQ) |
|---|---|---|
| Can a process change queue? | **No**, permanent assignment | **Yes**, moves up and down |
| Queue decided by | Process **type** (foreground/background, system/batch) | Process **behaviour** (CPU bursts used) |
| Priority | **Fixed** | **Dynamic** |
| Starvation | **Possible** (fixed priority between queues) | **Prevented** by aging (moving up) |
| Flexibility | **Inflexible** | **Flexible**, can be tuned |
| Overhead / complexity | **Low**, simple | **Higher**, most complex to tune |
| Needs to know process type in advance? | **Yes** | **No**, it learns |

(Rows follow GeeksforGeeks' MLQ vs MLFQ comparison page, Silberschatz's slides and the Testbook match-the-following MCQ: MLQ = "Permanent assignment of processes to one specific queue", MLFQ = "Allows the processes to move between queues".)

### 6.2 Where it fits among all algorithms 🟢
| Algorithm | One-line idea |
|---|---|
| FCFS | Arrival order, non-preemptive |
| SJF / SRTF | Shortest first (SRTF preemptive) |
| Priority | Most important first; aging prevents starvation |
| RR | One quantum each, in turn |
| **MLQ** | **Several fixed queues**, each with its own algorithm (often RR on top, FCFS at the bottom) |
| **MLFQ** | **Several queues + movement**: uses RR inside queues, priority between queues, aging between levels |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Multilevel queue scheduling splits the ready queue into several queues, for example foreground and background. Each process is permanently assigned to one queue and each queue has its own algorithm, such as Round Robin for foreground and FCFS for background. Multilevel feedback queue scheduling is the same, but processes can move between queues: a process that uses its full time quantum is moved to a lower queue, and one that waits too long is moved up, which prevents starvation."

### 🗣️ 30-second answer
> "One algorithm can't suit every process. Interactive jobs need quick response, while batch jobs just need to finish. A multilevel queue gives them separate queues with their own algorithms, and schedules between the queues by fixed priority or by giving each queue a share of CPU time, like 80 and 20 percent. Its weakness is that assignment is permanent, so low queues can starve. A multilevel feedback queue fixes that. New jobs start in the top queue with a small quantum, for example 8 milliseconds. If a job uses the whole quantum, it moves down to a queue with a bigger quantum, say 16, and then to FCFS. Short and interactive jobs stay on top, and aging moves long-waiting jobs back up. It's flexible but complex to tune. OSTEP says BSD, Solaris and Windows use a form of it."

### ❓ Most asked questions
**Q1. What is multilevel queue scheduling?** (listed in GeeksforGeeks' OS interview questions, Q12 "different scheduling algorithms")
The ready queue is divided into several queues, each with its own scheduling policy; a process stays in one queue.

**Q2. Explain multilevel queue and multilevel feedback queue scheduling.** (Skill-Lync OS interview question, "Medium")
MLQ: fixed queues by process type, own algorithm per queue. MLFQ: processes move between queues by behaviour; CPU-bound go down, I/O-bound/interactive stay up.

**Q3. Difference between MLQ and MLFQ?** 🔴
Permanent vs movable assignment; fixed vs dynamic priority; starvation possible vs prevented by aging; simple vs flexible but complex.

**Q4. How are the queues scheduled against each other in MLQ?**
Fixed priority (lower queue runs only if higher queues are empty → starvation possible) or a time slice per queue (e.g. 80% foreground / 20% background).

**Q5. How does MLFQ prevent starvation?**
By aging: a process that waits too long in a low queue is moved to a higher queue.

**Q6. What are the parameters of an MLFQ?**
Number of queues, algorithm per queue, when to upgrade, when to demote, which queue a new process enters.

**Q7. Is MLQ / MLFQ preemptive?**
Usually yes: a process arriving in a higher queue preempts a lower-queue process, and RR queues preempt at the quantum. (GATE CS 2002: of RR, FIFO, MLQ and MLQ with feedback, only **FIFO** is non-preemptive.)

### 🔁 Follow-up questions interviewers may ask
- **Why does MLFQ give a small quantum at the top and a bigger one lower down?** → Short/interactive jobs finish quickly at the top; long CPU-bound jobs, once identified, get longer slices so they switch less often (fewer context switches, Lesson 16).
- **How does MLFQ know a process is interactive?** → It doesn't need to be told: a process that gives up the CPU before its quantum ends (e.g. waits for keyboard input) stays high; one that uses the full quantum moves down.
- **Can a process cheat MLFQ?** → OSTEP shows a trick: doing a tiny I/O just before the quantum ends to stay on top. OSTEP's fix: count the total CPU time a job used at a level, and demote it once it uses its allotment.
- **Which real OSes use it?** → OSTEP: a form of MLFQ in BSD UNIX derivatives, Solaris and Windows NT-family. Don't claim Linux.
- **MLFQ vs Priority scheduling?** → MLFQ is priority scheduling between queues where the priority changes automatically with behaviour and waiting (aging), plus RR inside each queue.

### ⚠️ Common mistakes
- "In MLQ a process can move between queues." ❌ That is **MLFQ**. MLQ assignment is **permanent**.
- "MLFQ always has starvation." ❌ It can starve low queues **without** aging; with aging (or a priority boost) it prevents starvation.
- "A process that uses its full quantum moves **up**." ❌ It moves **down**. Moving **up** is aging.
- "A low queue can run while a higher queue has work." ❌ With fixed priority, a lower queue runs **only when all higher queues are empty**.
- "MLQ/MLFQ is a non-preemptive algorithm." ❌ Normally preemptive (GATE CS 2002).
- "Linux uses MLFQ." ❌ Not supported by our sources; Linux's default is CFS (sched(7)).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2002 (1 mark):** "Which of the following scheduling algorithms is non-preemptive? (A) Round Robin (B) First-In-First-Out (C) Multilevel Queue Scheduling (D) Multilevel Queue Scheduling with feedback" → **(B) First-In-First-Out** (accepted answer on examside). MLQ preempts lower-queue processes when higher-queue work arrives; with feedback, RR queues also preempt at the quantum.
- **Match-the-following pattern (Testbook MCQ, no exam/year shown):** FCFS → "Often long average waiting time"; RR → "FCFS + preemption"; MLQ → "Permanent assignment of processes to one specific queue"; MLFQ → "Allows the processes to move between queues".
- **Numericals:** draw the Gantt chart **with the queue name on each block**. Rules to apply: new jobs enter the top queue; full quantum used → down one queue; lower queue runs only when higher queues are empty; a higher-queue arrival preempts. **Σ BT + idle time = last CT** is a quick check.
- **Honest note:** in the 75 GATE CSE scheduling questions listed on examside (1988–2026), no question was found on MLFQ numericals; MLFQ numericals appear in Testbook practice and university tests. Treat them as practice, not as a frequent GATE pattern.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/) | Separate queues, fixed priority and starvation, the classic 8 / 16 / FCFS feedback queue with jobs moving down and aging moving them up, and the solved trace with the Gantt chart. |
| [OSTEP chapter 8: Multi-level Feedback Queue (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf) | Free textbook chapter with clear figures of jobs moving between queues, the priority boost, and the "gaming" trick. Optional, read the rules summary at the end. |
| [GeeksforGeeks: Difference between MLQ and MLFQ](https://www.geeksforgeeks.org/operating-systems/difference-between-multilevel-queue-mlq-and-multi-level-feedback-queue-mlfq-cpu-scheduling-algorithms/) | The comparison table interviewers expect. |
| [GeeksforGeeks: Multilevel Feedback Queue Scheduling](https://www.geeksforgeeks.org/operating-systems/multilevel-feedback-queue-scheduling-mlfq-cpu-scheduling/) | Diagram of 3 queues (RR 4, RR 8, FCFS), advantages and disadvantages. |
| [YouTube search: multilevel feedback queue scheduling (search link)](https://www.youtube.com/results?search_query=multilevel+feedback+queue+scheduling+in+operating+system) | This is a **search link**, not a checked video. Pick a short video from a known channel. |

---

## 10. Quick revision
1. **MLQ:** several queues by process **type**, own algorithm per queue (e.g. RR foreground, FCFS background), **permanent** assignment.
2. **Between MLQ queues:** **fixed priority** (starvation possible) or **time slice** (e.g. 80% / 20%).
3. **MLFQ:** processes **move**. New job → top queue; **used full quantum → down**; short/interactive jobs stay up; **aging → up** (no starvation).
4. **Classic example:** Q0 RR 8 ms → Q1 RR 16 ms → Q2 FCFS. Lower queue runs only when higher queues are empty.
5. **MLQ vs MLFQ:** fixed vs movable, fixed vs dynamic priority, starvation vs aging, simple vs flexible-but-complex. Both are normally **preemptive**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
