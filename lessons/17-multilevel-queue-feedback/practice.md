# Lesson 17 Practice: Multilevel Queue & Multilevel Feedback Queue Scheduling

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numerical: a new job enters the top queue; a job that uses its full quantum moves down one queue; a lower queue runs only when all higher queues are empty; context-switch time = 0.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is multilevel queue scheduling? Use the words *permanently*, *foreground*, *background* and *its own algorithm*.

**Q2. (Why)** Why do we need a multilevel *feedback* queue when we already have a multilevel queue? Mention starvation and "not knowing the process type in advance".

**Q3. (Numerical)** An MLFQ has Q0 = RR with quantum 4, Q1 = RR with quantum 8, Q2 = FCFS. Jobs A (burst 20), B (burst 3) and C (burst 10) all arrive at time 0 in the order A, B, C. Draw the Gantt chart (write the queue on each block), and find the completion time of each job and the average waiting time.

**Q4. (Scenario)** In an MLQ system, the foreground queue has absolute (fixed) priority over the background queue. Users keep starting interactive apps all day. What happens to a background backup job? Give two ways to fix it.

**Q5. (Difference)** Give four differences between multilevel queue and multilevel feedback queue scheduling.

---

## Part B: MCQs (placement test / GATE style)

**M1.** In which scheduling algorithm are processes permanently assigned to one queue?
- (a) Round Robin
- (b) Multilevel queue
- (c) Multilevel feedback queue
- (d) SRTF

**M2.** In the classic MLFQ (Q0 = RR 8 ms, Q1 = RR 16 ms, Q2 = FCFS), a job that does not finish within its 8 ms in Q0:
- (a) stays in Q0 and goes to the back
- (b) is moved to Q1
- (c) is moved directly to Q2
- (d) is terminated

**M3.** (GATE CS 2002) Which of the following scheduling algorithms is non-preemptive?
- (a) Round Robin
- (b) First-In-First-Out
- (c) Multilevel Queue Scheduling
- (d) Multilevel Queue Scheduling with feedback

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
