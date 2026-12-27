# Lesson 15 Practice: Priority Scheduling, Starvation, Aging

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#practice). Each model answer opens only after you have written your own.
>
> In every question: **lower number = higher priority**, and **equal priority → FCFS**, unless the question says otherwise.

---

## Part A: Short answers

**Q1. (Definition)** What is priority scheduling? In one more line, say what "preemptive" changes.

**Q2. (Why / Difference)** What is starvation, and how does aging solve it? How is starvation different from deadlock?

**Q3. (Numerical, non-preemptive)** Solve with **non-preemptive** priority scheduling. Draw the Gantt chart and find CT, TAT, WT for each process and the average WT.

| Process | AT | BT | Priority |
|---|---|---|---|
| P1 | 0 | 4 | 3 |
| P2 | 1 | 2 | 2 |
| P3 | 2 | 3 | 4 |
| P4 | 3 | 1 | 1 |
| P5 | 4 | 2 | 2 |

**Q4. (Numerical, preemptive)** Solve the **same table** as Q3 with **preemptive** priority scheduling. Mark every preemption on your Gantt chart. Find the average WT and the average RT. Which version gave the lower average WT here?

**Q5. (Scenario)** A real-time system has three tasks: High, Medium, Low. Low holds a lock that High needs, and Medium keeps running. What is this problem called, and what is the usual fix?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** Which technique prevents starvation in priority scheduling?
- (a) Paging
- (b) Aging
- (c) Swapping
- (d) Compaction

**M2.** Which of these algorithms can cause starvation?
- (a) FCFS and Round Robin
- (b) Priority and SJF
- (c) FCFS only
- (d) Round Robin only

**M3.** Processes all arrive at time 0: P1 (BT 6, priority 2), P2 (BT 3, priority 1), P3 (BT 4, priority 3). With **lower number = higher priority**, what is the waiting time of P3?
- (a) 3
- (b) 6
- (c) 9
- (d) 13

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
