# Lesson 16 Practice: Round Robin (RR) Scheduling

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: a process that arrives at the same instant a quantum ends joins the ready queue **before** the preempted process. Context-switch time = 0. A context switch = every change to a different process (not the first dispatch).

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is Round Robin scheduling? Use the words *time quantum*, *ready queue* and *preempted*.

**Q2. (Why)** Why does Round Robin give better response time than FCFS, and why does it never cause starvation?

**Q3. (Numerical)** P1 = 5, P2 = 3, P3 = 2 (all arrive at time 0), quantum = 2. Draw the Gantt chart. Find the average waiting time, the average turnaround time and the number of context switches.

**Q4. (Numerical with a tie)** Quantum = 3.

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 6 |
| P2 | 2 | 3 |
| P3 | 3 | 4 |

Show the ready queue at each step, draw the Gantt chart, and find the average waiting time.

**Q5. (Difference / scenario)** Your friend says "To make Round Robin faster, just use a quantum of 1 ms, or better, 1 microsecond." What is wrong with this? And what happens if the quantum is very large?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** In Round Robin scheduling, if the time quantum is larger than the longest CPU burst, RR behaves like:
- (a) SJF
- (b) Priority scheduling
- (c) FCFS
- (d) SRTF

**M2.** RR with quantum 4 ms; a process needs 17 ms of CPU and does no I/O. How many times is it preempted?
- (a) 3
- (b) 4
- (c) 5
- (d) 2

**M3.** Round Robin scheduling is most suitable for:
- (a) Batch systems
- (b) Hard real-time systems
- (c) Systems where burst times are known in advance
- (d) Time-sharing systems

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
