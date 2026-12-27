# Lesson 14 Practice: FCFS and SJF / SRTF

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#practice). Each model answer opens only after you have written your own.
>
> Tie rule for all numericals (unless a question says otherwise): equal time → earlier arrival first → then lower process number. In SRTF, if a new arrival's time equals the running process's remaining time, there is no preemption.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is the difference between FCFS, SJF and SRTF? Say which ones are preemptive.

**Q2. (Why)** What is the convoy effect? Why does it happen in FCFS, and how can it be avoided?

**Q3. (Numerical: FCFS)** All times in ms. Draw the Gantt chart and find the average waiting time and average turnaround time using **FCFS**.

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 3 |
| P2 | 2 | 6 |
| P3 | 4 | 4 |
| P4 | 6 | 5 |

**Q4. (Numerical: SJF vs SRTF)** All times in ms. Find the average waiting time using (a) **non-preemptive SJF** and (b) **SRTF**. For SRTF, also give each process's response time.

| Process | AT | BT |
|---|---|---|
| P1 | 0 | 8 |
| P2 | 1 | 4 |
| P3 | 2 | 2 |
| P4 | 3 | 1 |

**Q5. (Thinking)** SJF gives the minimum average waiting time. So why don't real operating systems simply use SJF? Give two reasons.

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** Which scheduling algorithm suffers from the convoy effect?
- (a) Round Robin
- (b) SRTF
- (c) FCFS
- (d) None of these

**M2.** Three processes arrive at time 0 with burst times 6, 2 and 4 ms (in the order P1, P2, P3). What is the average waiting time with non-preemptive SJF?
- (a) 4.67 ms
- (b) 2.67 ms
- (c) 2 ms
- (d) 6.67 ms

**M3.** Which of the following can cause starvation?
- (a) FCFS only
- (b) SJF and SRTF
- (c) FCFS and SJF
- (d) None of them

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
