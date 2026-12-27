<!-- Folder: Lesson 13 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why CPU scheduling? Keep the CPU busy | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why) |
| 2. The CPU burst and I/O burst cycle | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#burst) |
| 3. Preemptive vs non-preemptive scheduling (+ the 4 decision moments) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive) |
| 4. Scheduling criteria: maximize vs minimize | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria) |
| 5. The time terms on one timeline: AT, BT, CT, TAT, WT, RT | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms) |
| 6. Worked example: Gantt chart, then CT, TAT, WT, RT and averages | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt) |
| 7. Idle CPU: when no process has arrived yet | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle) |
| 📋 **Question bank: 65 questions** (interview, numerical, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** this lesson defines the notation used by Lessons 14–16: TAT = CT − AT, WT = TAT − BT, RT = (first time on CPU) − AT. All numericals were checked with a script.

---

# Lesson 13: CPU Scheduling Basics 🔴 MUST LEARN

## 0. In one line
**CPU scheduling** = the OS deciding **which ready process gets the CPU next**, so the CPU never sits idle. To compare scheduling methods, we measure every process with a few times: **AT, BT, CT, TAT, WT, RT**, usually drawn on a **Gantt chart**.

> **This lesson is the base for all of Module 3.** Lessons 14 (FCFS, SJF, SRTF), 15 (Priority) and 16 (Round Robin) use exactly the words and formulas from this lesson.

---

## 1. What is it?

### Quick recall (Lessons 8 and 9, 2 lines)
- The **ready queue** is the waiting line of processes that are **ready to run** and only need the CPU (Lesson 8).
- The **short-term scheduler** (CPU scheduler) **picks** the next process from the ready queue; the **dispatcher** **hands the CPU** to it (context switch → user mode → jump to the right place) (Lesson 9).

### 1.1 CPU scheduling 🔴
**CPU scheduling** is the job of deciding **which process in the ready queue gets the CPU next, and when**.
- The part of the OS that decides = the **short-term (CPU) scheduler**.
- The rule it follows = a **scheduling algorithm** (FCFS, SJF, Priority, Round Robin… names only for now).

```
   READY QUEUE                      short-term scheduler          dispatcher
 [P4] [P3] [P2] [P1]  ──────────▶   "P2 should run next"   ───▶   gives CPU to P2  ───▶  🧠 CPU
                                     (uses an algorithm)          (context switch)
```

### 1.2 Words you need first
| Word | Meaning | Example |
|---|---|---|
| **Burst** | A stretch of time doing one kind of work without stopping | |
| **CPU burst** | A stretch of time when a process **uses the CPU** (calculating) without stopping for I/O | Chrome running its JavaScript for 3 ms |
| **I/O burst** | A stretch of time when a process **waits for I/O** (disk, network, keyboard) | Chrome waiting for a web page to download |
| **Time unit** | Exam questions give times in "units" or ms. Just treat them as numbers | "Burst time = 4 ms" |

---

## 2. Why do we need it? 🔴

- In **multiprogramming** (Lesson 2) many processes are in memory, but **one CPU core runs only one process at a time**.
- A process often stops to **wait for I/O**. If the CPU just waited with it, the CPU would sit **idle** (doing nothing). Waste!
- So, the moment the CPU becomes free, the OS **picks another ready process** and runs it. This **keeps the CPU busy**.
- **Which** process to pick matters a lot: a bad choice makes short jobs wait behind long ones and makes apps feel slow; a good choice finishes more work and responds faster.

**Goal in one line:** keep the CPU busy **and** keep processes from waiting too long.

---

## 3. How does it work?

### 3.1 The CPU–I/O burst cycle 🟡
Almost every process **alternates** between using the CPU and waiting for I/O:

```
 P1:  [ CPU burst ]──[ I/O burst ]──[ CPU burst ]──[ I/O burst ]──[ CPU burst ] end
                         │
                         └─ while P1 waits for I/O, the CPU runs P2 (scheduling!)
```

- **CPU-bound** process (Lesson 9): **long** CPU bursts (video rendering).
- **I/O-bound** process: **short** CPU bursts, lots of I/O (text editor).
- In scheduling numericals, **Burst Time** means the length of the process's **CPU burst**. Unless the question says so, we assume a process does **no I/O** in between.

### 3.2 When does the scheduler run? (the 4 moments) 🔴
The textbook (Silberschatz, *Operating System Concepts*) lists **4 moments** when a scheduling decision can happen:

| # | Moment | Example | Must the OS pick a new process? |
|---|---|---|---|
| 1 | Running → **Waiting** | The process asks for I/O (reads a file) | **Yes** (CPU is free) |
| 2 | Running → **Ready** | A **timer interrupt**: its time slice (the small share of CPU time it gets, Lesson 9) is over | Optional (OS may switch) |
| 3 | Waiting → **Ready** | Its I/O finished, it is ready again | Optional (OS may switch) |
| 4 | Process **terminates** | It finished its work | **Yes** (CPU is free) |

- If scheduling happens **only at moments 1 and 4** → **non-preemptive**.
- If it can also happen at **moments 2 and 3** → **preemptive**.

### 3.3 Preemptive vs Non-preemptive scheduling 🔴 (most asked)
> **Preempt** = to take away by force (before the owner is done).

**Non-preemptive** (also called *cooperative*):
- Once a process gets the CPU, it **keeps it** until it **finishes** or **goes to wait for I/O** (gives it up by itself).
- The OS **cannot** take the CPU away.
- Examples: **FCFS**, **SJF** (non-preemptive), **Priority** (non-preemptive version).

**Preemptive**:
- The OS **can take the CPU away** from a running process **before it finishes**, for example when its **time slice ends** or when a **more important (higher-priority) process arrives**. The interrupted process goes back to the **ready queue** (Running → Ready) and continues later.
- Examples: **Round Robin**, **SRTF** (preemptive SJF), **Priority** (preemptive version).

```
NON-PREEMPTIVE:  P2 arrives at time 1 but must wait until P1 is fully done
  | P1 P1 P1 P1 P1 P1 | P2 P2 |
  0                   6       8

PREEMPTIVE:      OS stops P1 (time slice over / P2 more important), P1 goes back to ready queue
  | P1 P1 | P2 P2 | P1 P1 P1 P1 |
  0       2       4             8
```

**Real-life picture:**
- **Non-preemptive** = a single ATM: the person using it finishes completely; nobody can push them out.
- **Preemptive** = a hospital emergency room: a doctor stops a normal check-up when a serious emergency patient arrives, then comes back to the first patient.

**Pros and cons:**
| | Preemptive | Non-preemptive |
|---|---|---|
| ✅ Pros | Better **response time**; one long process cannot hog the CPU; fair for interactive / time-sharing systems | **Simple**; **fewer context switches** (less overhead) |
| ❌ Cons | **More context switches** (overhead); more complex; low-priority processes can wait for a very long time, called starvation (Lesson 15); a process can be stopped in the middle of using shared data (Module 4) | A long process **blocks** everyone behind it; poor response time for short / interactive jobs |
| Used in | Modern OSes (Windows, Linux, macOS, Android) | Simple / batch systems |

### 3.4 Scheduling criteria (what makes a scheduler "good") 🔴
| Criterion | Meaning | Want it |
|---|---|---|
| **CPU utilization** | % of time the CPU is **busy** doing work | **Maximize** ⬆ |
| **Throughput** | Number of processes **completed per unit time** | **Maximize** ⬆ |
| **Turnaround time** | Total time from **arrival to completion** of a process | **Minimize** ⬇ |
| **Waiting time** | Time a process spends **waiting in the ready queue** | **Minimize** ⬇ |
| **Response time** | Time from arrival until the process **first gets the CPU** | **Minimize** ⬇ |

**Memory trick:** the two "**work done**" measures (utilization, throughput) → **maximize**. The three "**time**" measures (turnaround, waiting, response) → **minimize**.
- A textbook note: CPU utilization can be up to 100%; on a real system it ranges from about **40% (lightly loaded) to 90% (heavily loaded)**.
- Fairness (every process gets a fair share) is also listed as a goal by many sources.
- In numericals we usually compare the **average** waiting time / turnaround time.

### 3.5 The time terms and formulas 🔴 (used in every numerical)
| Term | Short | Meaning |
|---|---|---|
| **Arrival Time** | **AT** | When the process **enters the ready queue** |
| **Burst Time** | **BT** | How much **CPU time** the process needs |
| **Completion Time** | **CT** | When the process **finishes** |
| **Turnaround Time** | **TAT** | Total time in the system, **arrival → completion** |
| **Waiting Time** | **WT** | Total time spent **waiting in the ready queue** |
| **Response Time** | **RT** | Time from arrival until it **first gets the CPU** |

**The formulas (write these at the top of every numerical):**
```
  TAT = CT − AT
  WT  = TAT − BT
  RT  = (time it first gets the CPU) − AT

  Average WT  = (sum of all WT)  ÷ number of processes
  Average TAT = (sum of all TAT) ÷ number of processes
```
**Why WT = TAT − BT?** A process is in the system for TAT units. For BT of those units it is **running**; all the rest of the time it was **waiting**. (This assumes no I/O, the normal exam assumption.)

**Picture on a timeline (process P2: AT = 1, BT = 3):**
```
 time:  0    1    2    3    4    5    6    7
             │◀── waiting ──▶│◀── running ──▶│
            AT=1           first CPU=4    CT=7
             │◀──────── TAT = 7 − 1 = 6 ────▶│
   WT = 6 − 3 = 3        RT = 4 − 1 = 3
```

🟡 **RT vs WT:** in **non-preemptive** scheduling, a process runs in one go once it starts, so **RT = WT**. In **preemptive** scheduling it can wait again later, so **WT can be bigger than RT**.

> ⚠️ **Sources use slightly different wording.** The textbook (Silberschatz) defines response time as "time from submitting a request until the **first response** is produced" (for interactive programs). Wikipedia even calls the time until a job first starts "wait time". **Placement tests and GATE-style numericals use: RT = first time on CPU − AT, and WT = TAT − BT.** This course uses that convention (same as GeeksforGeeks' CPU scheduling page).

### 3.6 Gantt chart 🔴
A **Gantt chart** is a **horizontal bar** that shows **which process runs on the CPU during which time**. Time goes left to right; each box is one process; the numbers below are the times when a box starts and ends.

```
 | P1 | P2 | P3 |
 0    4    7    8
```
- Read it as: P1 runs from 0 to 4, P2 from 4 to 7, P3 from 7 to 8.
- **The number at the end of a process's last box = its CT.**
- **The number at the start of its first box = when it first gets the CPU** (for RT).

### 3.7 Worked example (solve it fully, step by step) 🔴
> Three processes. They get the CPU **in the given order P1 → P2 → P3**, and each runs **to completion** (non-preemptive). (Choosing this order by arrival is the FCFS algorithm. Its full rules come in Lesson 14; here we only practise the formulas.)

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 4 |
| P2 | 1 | 3 |
| P3 | 2 | 1 |

**Step 1: Draw the Gantt chart.**
- Time 0: only P1 has arrived → P1 runs 0 to 4.
- Time 4: P2 (arrived at 1) runs 4 to 7.
- Time 7: P3 (arrived at 2) runs 7 to 8.
```
 | P1 | P2 | P3 |
 0    4    7    8
```

**Step 2: Read CT from the chart.** P1 = 4, P2 = 7, P3 = 8.

**Step 3: TAT = CT − AT.** P1 = 4 − 0 = **4**, P2 = 7 − 1 = **6**, P3 = 8 − 2 = **6**.

**Step 4: WT = TAT − BT.** P1 = 4 − 4 = **0**, P2 = 6 − 3 = **3**, P3 = 6 − 1 = **5**.

**Step 5: RT = first CPU − AT.** P1 = 0 − 0 = **0**, P2 = 4 − 1 = **3**, P3 = 7 − 2 = **5** (same as WT, because it is non-preemptive).

**Step 6: Final table and averages.**
| Process | AT | BT | CT | TAT = CT − AT | WT = TAT − BT | RT |
|---|---|---|---|---|---|---|
| P1 | 0 | 4 | 4 | 4 | 0 | 0 |
| P2 | 1 | 3 | 7 | 6 | 3 | 3 |
| P3 | 2 | 1 | 8 | 6 | 5 | 5 |
| | | | | **Sum 16** | **Sum 8** | **Sum 8** |

- **Average TAT** = 16 ÷ 3 = **5.33** units
- **Average WT** = 8 ÷ 3 = **2.67** units
- **Average RT** = 8 ÷ 3 = **2.67** units
- **Throughput** = 3 processes in 8 units = 3/8 = **0.375 processes per unit**
- **CPU utilization** = busy 8 of 8 units = **100%**

**Quick check trick:** for each process, **WT + BT = TAT**. (P2: 3 + 3 = 6 ✔)

### 3.8 Idle CPU in a Gantt chart 🟡
If **no process has arrived yet**, the CPU is **idle**. Show it as an **idle** box (some books draw a gap or write "—").

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 2 |
| P2 | 4 | 3 |
```
 | P1 | idle | P2 |
 0    2      4    7
```
- P1: CT 2, TAT 2, WT 0. P2 starts at **4 (its arrival)**, not at 2: CT 7, TAT 7 − 4 = 3, WT 0.
- CPU utilization = busy time ÷ total time = 5 ÷ 7 ≈ **71.43%** (idle 2 units).

⚠️ **Most common numerical mistake:** starting the next process at the previous CT even though it has **not arrived yet**. Always check: start time = **max(previous CT, AT)**.

### 3.9 The algorithms coming next (preview only) 🟡
| Algorithm | One line | Type | Lesson |
|---|---|---|---|
| **FCFS** (First Come First Serve) | Whoever arrives first runs first | Non-preemptive | 14 |
| **SJF** (Shortest Job First) | The process with the smallest burst time runs first | Non-preemptive | 14 |
| **SRTF** (Shortest Remaining Time First) | Preemptive SJF: a new shorter job can take the CPU | Preemptive | 14 |
| **Priority** | The highest-priority process runs first | Both versions | 15 |
| **Round Robin** | Each process gets a fixed time slice, in turns | Preemptive | 16 |
| **Multilevel queue / feedback queue** | Several ready queues with different rules | Usually preemptive | 17 |

**Starvation** (a process waits for a very long time, maybe forever, because others keep getting the CPU first) is explained in Lesson 15.

---

## 4. Real-world example: a doctor's clinic 🔴
One doctor (= **CPU**), patients in the waiting room (= **ready queue**), the receptionist decides who goes in next (= **scheduler**).

| Clinic | OS term |
|---|---|
| Time the patient walks in | **Arrival Time** |
| Time the doctor needs for that patient | **Burst Time** |
| Time the patient walks out | **Completion Time** |
| Walk out − walk in | **Turnaround Time** |
| Time sitting in the waiting room | **Waiting Time** |
| Time until the doctor **first** sees the patient | **Response Time** |
| Patients treated per hour | **Throughput** |
| % of the day the doctor is busy | **CPU utilization** |
| Doctor stops a check-up for an emergency | **Preemptive** |
| Doctor never stops a check-up halfway | **Non-preemptive** |

On a laptop: while VS Code waits for your next key press (I/O), the OS gives the CPU to Spotify; when your key press arrives, VS Code becomes ready again and gets the CPU quickly, so typing feels instant (good **response time**).

---

## 5. Practical relevance: why a software engineer cares
- **Responsiveness:** desktop and phone OSes use **preemptive** scheduling so one heavy app cannot freeze everything else.
- **Servers:** **throughput** (requests finished per second) and **response time** (latency) are exactly the numbers you track for a backend service. Same idea as here.
- **Monitoring:** `top` on Linux shows how busy the CPU is (CPU utilization) and the load (Linux commands: Lesson 35).
- **Thread pools / job queues** in Java, Python or Node use these same ideas: a queue of tasks, a rule for which runs next.
- **Tests:** online MCQ tests and GATE ask you to compute **average waiting time / turnaround time** from a table. This lesson's method is used in every such question.

---

## 6. Important differences

### 6.1 Preemptive vs Non-preemptive 🔴
| Point | Preemptive | Non-preemptive |
|---|---|---|
| Can the OS take the CPU away? | **Yes**, before the process finishes | **No**; the process gives it up |
| Process leaves the CPU when | Time slice ends / higher-priority process arrives / it finishes / waits for I/O | It **finishes** or **waits for I/O** |
| State change on interruption | Running → **Ready** | (never happens) |
| Context switches | More (more overhead) | Fewer |
| Response time | Better (lower) | Worse for short jobs |
| Complexity | More complex | Simple |
| Starvation | Possible for low-priority processes | Short jobs can wait long behind a long job |
| Examples | Round Robin, SRTF, preemptive Priority | FCFS, SJF, non-preemptive Priority |

### 6.2 Turnaround time vs Waiting time vs Response time 🔴
| | Turnaround time | Waiting time | Response time |
|---|---|---|---|
| Measures | Whole stay: arrival → finish | Only time **waiting** in the ready queue | Arrival → **first** time on CPU |
| Formula | CT − AT | TAT − BT | first CPU − AT |
| Includes running time? | **Yes** | No | No |
| Matters most for | Batch jobs | All | Interactive programs |

### 6.3 Arrival time vs Burst time vs Completion time 🟡
| AT | BT | CT |
|---|---|---|
| **When** it arrives (a moment) | **How long** it needs the CPU (a duration) | **When** it finishes (a moment) |
| Given in the question | Given in the question | **You compute it** from the Gantt chart |

---

## 7. Interview preparation 🎯

### ✅ Interview definitions: say them like this
> **CPU scheduling:** "CPU scheduling is the process by which the operating system decides which process in the ready queue gets the CPU next. It keeps the CPU busy, so that while one process waits for I/O, another one runs. The short-term scheduler makes the choice using a scheduling algorithm, and the dispatcher gives the CPU to that process."
>
> **Preemptive vs non-preemptive:** "In preemptive scheduling, the OS can take the CPU away from a running process before it finishes, for example when its time slice ends or a higher-priority process arrives. In non-preemptive scheduling, once a process gets the CPU it keeps it until it finishes or goes to wait for I/O. Round Robin and SRTF are preemptive; FCFS and SJF are non-preemptive."

### 🗣️ 30-second answer: "What are the goals / criteria of CPU scheduling?"
> "A good CPU scheduler tries to maximize CPU utilization, which is how busy the CPU is, and throughput, which is the number of processes completed per unit time. At the same time it tries to minimize turnaround time, the total time from arrival to completion; waiting time, the time spent in the ready queue; and response time, the time until a process first gets the CPU. It should also be fair, so no process waits forever. To compare algorithms we usually compute the average waiting time and average turnaround time: turnaround is completion time minus arrival time, and waiting time is turnaround time minus burst time."

### ❓ Most asked questions
**Q1. What is CPU scheduling? Why is it needed?**
Deciding which ready process gets the CPU next. Needed to keep the CPU busy (when one process waits for I/O, another runs) and to keep waiting times low.

**Q2. Explain preemptive and non-preemptive scheduling.**
Preemptive: the OS can take the CPU away before the process finishes (time slice over, higher-priority arrival). Non-preemptive: the process keeps the CPU until it finishes or waits for I/O.

**Q3. Give examples of each.**
Preemptive: Round Robin, SRTF, preemptive Priority. Non-preemptive: FCFS, SJF, non-preemptive Priority.

**Q4. What are the goals (criteria) of CPU scheduling?**
Maximize CPU utilization and throughput; minimize turnaround time, waiting time and response time; be fair.

**Q5. Define turnaround time, waiting time and response time.**
TAT = CT − AT (arrival to completion). WT = TAT − BT (time in ready queue). RT = first CPU time − AT.

**Q6. What is throughput?**
The number of processes completed per unit time. Example: 3 processes finished in 8 ms → 0.375 per ms.

**Q7. What is a Gantt chart?**
A bar chart of time showing which process runs on the CPU in each time interval; used to find CT, and then TAT, WT and RT.

**Q8. What is the role of the dispatcher in CPU scheduling?**
It gives the CPU to the process chosen by the short-term scheduler: context switch, switch to user mode, jump to the right place. Its delay is the dispatch latency (Lesson 9).

### 🔁 Follow-up questions interviewers may ask
- **When are scheduling decisions made?** → Running → Waiting, Running → Ready, Waiting → Ready, and when a process terminates. Only the 1st and 4th → non-preemptive.
- **Which is better, preemptive or non-preemptive?** → Depends. Preemptive gives better response for interactive systems; non-preemptive is simpler with less overhead. Modern desktop/phone OSes are preemptive.
- **Can waiting time be more than response time?** → Yes, in preemptive scheduling (a process can be stopped and wait again). In non-preemptive, RT = WT.
- **Is TAT ever less than BT?** → No. TAT = WT + BT and WT ≥ 0, so TAT ≥ BT.
- **What is CPU-bound vs I/O-bound?** → Long CPU bursts vs short CPU bursts with lots of I/O (Lesson 9).
- **Why does preemption increase overhead?** → Each preemption is a context switch, which is pure overhead.

### ⚠️ Common mistakes
- Saying "TAT = CT − BT". ❌ ✅ **TAT = CT − AT**; then **WT = TAT − BT**.
- Starting a process **before it has arrived**. ✅ start = max(previous CT, AT); otherwise the CPU is **idle**.
- Mixing up **RT and WT**. They are equal only in non-preemptive scheduling.
- Saying "maximize waiting time" or "minimize throughput". ✅ Max: utilization, throughput. Min: TAT, WT, RT.
- Saying "SJF is always preemptive". ❌ Plain SJF is **non-preemptive**; its preemptive version is **SRTF**.
- Forgetting to **divide by the number of processes** for the average.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **ISRO Scientist CS 2014** (seen on Testbook): "Which of the following is **not** an optimization criterion in the design of a CPU scheduling algorithm?" Options: minimum CPU utilization, maximum throughput, minimum turnaround time, minimum waiting time. **Answer: minimum CPU utilization** (we want maximum).
- **GATE CS 2002** (question seen on GeeksforGeeks): "Which of the following scheduling algorithms is non-preemptive?" Options: Round Robin, First-In First-Out, Multilevel Queue Scheduling, Multilevel Queue Scheduling with Feedback. **Answer: First-In First-Out** (FCFS).
- **State-diagram trick (pattern from a GATE 2009 question):** if a process can move **Running → Ready**, the OS uses **preemptive** scheduling. Non-preemptive systems have no Running → Ready arrow.
- **Schedule length** = time from the start of the first process to the completion of the last one (includes idle time). Throughput = number of processes ÷ schedule length.
- CPU utilization = busy time ÷ total time × 100. Count idle gaps in the total.
- Some textbooks (Silberschatz) call non-preemptive scheduling **cooperative**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/) | Why scheduling keeps the CPU busy, the burst cycle, preemptive vs non-preemptive side by side, the 5 criteria, the time terms on a timeline, and a Gantt chart built and solved step by step. |
| [Introduction to CPU Scheduling: Neso Academy (YouTube)](https://www.youtube.com/watch?v=EWkQl0n0w5M) | English board-style lecture introducing CPU scheduling. (Title and channel checked with YouTube.) |
| [L-2.1: Process Scheduling Algorithms (Preemption Vs Non-Preemption): Gate Smashers (YouTube, Hindi)](https://www.youtube.com/watch?v=zFnrUVqtiOY) | Hindi video on preemptive vs non-preemptive scheduling. (Title and channel checked with YouTube.) |
| [L-2.2: Arrival, Burst, Completion, Turnaround, Waiting and Response time: Gate Smashers (YouTube, Hindi)](https://www.youtube.com/watch?v=n7Owxwfr6Ko) | Hindi video on exactly the time terms of this lesson. (Title and channel checked with YouTube.) |
| [Process Scheduling Solver (interactive)](https://process-scheduling-solver.boonsuen.com/) | Type in AT and BT, pick an algorithm, and it draws the Gantt chart and the table for you. Use it to check your answers after Lesson 14. |
| [GeeksforGeeks: CPU Scheduling in Operating Systems](https://www.geeksforgeeks.org/operating-systems/cpu-scheduling-in-operating-systems/) | Text: all terms, formulas and criteria. |
| [GeeksforGeeks: Preemptive and Non-Preemptive Scheduling](https://www.geeksforgeeks.org/operating-systems/preemptive-and-non-preemptive-scheduling/) | Text + comparison table, pros and cons. |
| [UIC course notes: CPU Scheduling (based on Silberschatz)](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html) | Textbook-style notes: burst cycle, the 4 decision moments, dispatcher, criteria. |

---

## 10. Quick revision
1. **CPU scheduling** = choosing which ready process runs next; keeps the CPU busy. Scheduler **chooses**, dispatcher **hands over**.
2. **Non-preemptive**: a process keeps the CPU until it finishes or waits for I/O (FCFS, SJF). **Preemptive**: the OS can take it away (Round Robin, SRTF, preemptive Priority).
3. **Maximize** CPU utilization and throughput. **Minimize** turnaround, waiting and response time.
4. **TAT = CT − AT**, **WT = TAT − BT**, **RT = first CPU − AT**. Average = sum ÷ number of processes.
5. **Gantt chart**: CT = end of the last box. If nobody has arrived, the CPU is **idle**; start = max(previous CT, AT).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
