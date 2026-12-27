# Lesson 18 Practice: Race Condition and Critical Section

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#practice). Each model answer opens only after you have written your own.
>
> Rule for the numericals: every statement like `x = x + 5` is done in three machine steps (load into a register, compute, store back), and a context switch can happen between any two steps, unless the question says a statement is atomic.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is a race condition? What is a critical section? Use the words *shared data* and *timing*.

**Q2. (Why)** `count++` is a single line of code. Why can two threads that each run `count++` once still give a wrong answer? Explain using the three machine steps.

**Q3. (Numerical)** A shared variable `x = 10`. Thread T1 runs `x = x + 5` and thread T2 runs `x = x - 3`, concurrently, on one CPU. List **all** possible final values of `x`. For each wrong value, write one order of steps that produces it.

**Q4. (Requirements / scenario)** Name the 3 requirements of a correct critical-section solution. For each one, give a one-line meaning and a short example of a "solution" that breaks it.

**Q5. (Difference / scenario)** Your friend says: "Just disable interrupts before the critical section and enable them after. Problem solved." When does this idea work, and why is it not used as the general solution on today's computers?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** When the result of a computation depends on the speed (timing) of the processes involved, there is said to be:
- (a) Cycle stealing
- (b) Race condition
- (c) A time clock
- (d) A deadlock

**M2.** A shared counter starts at 5. Thread T1 runs `count++` and thread T2 runs `count--` at the same time, with no synchronization. Which set lists all possible final values of the counter?
- (a) Only 5
- (b) 4 and 6 only
- (c) 4, 5 and 6
- (d) 3, 4, 5, 6 and 7

**M3.** In a two-process solution, a shared variable `turn` forces the processes to enter the critical section strictly one after the other (P0, P1, P0, P1, …). If P0 does not want to enter, P1 cannot enter twice in a row. Which requirement does this violate?
- (a) Mutual exclusion
- (b) Progress
- (c) Bounded waiting
- (d) None, it is a correct solution

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
