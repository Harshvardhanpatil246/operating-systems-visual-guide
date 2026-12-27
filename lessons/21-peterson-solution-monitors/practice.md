# Lesson 21 Practice: Peterson's Solution, Hardware Instructions and Monitors

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#practice). Each model answer opens only after you have written your own.
>
> For code questions, check the three requirements one by one: **Mutual exclusion** (can both be inside together?), **Progress** (can a process that does not want the critical section block the other?), **Bounded waiting** (can a process be overtaken again and again?).

---

## Part A: Short answers

**Q1. (Definition)** What is Peterson's solution? Name its two shared variables and say what each one means.

**Q2. (Why)** Why is a simple lock variable (`while (lock == 1); lock = 1;`) not safe, and how does the test-and-set instruction fix it? Use the word *atomic*.

**Q3. (Scenario: trace)** In Peterson's solution, P0 and P1 both want to enter. The order of steps is: P0 sets `flag[0] = true`, P1 sets `flag[1] = true`, P1 sets `turn = 0`, P0 sets `turn = 1`. Who enters the critical section first, and why? What does the other one do?

**Q4. (Scenario: code)** Two processes use one shared variable `turn = 0`. P0 waits `while (turn == 1);` and sets `turn = 1` on exit; P1 waits `while (turn == 0);` and sets `turn = 0` on exit. Which of the three requirements hold and which fails? Explain with a small story.

**Q5. (Difference)** A friend says "`signal` on a condition variable and `signal` on a semaphore are the same thing." Explain the difference with the case where nobody is waiting. What is a monitor, and how is Java's `synchronized` related to it?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** Which requirement does the basic test-and-set spinlock (`while (TestAndSet(&lock)); … lock = false;`) NOT guarantee?
- (a) Mutual exclusion
- (b) Progress
- (c) Bounded waiting
- (d) It guarantees all three

**M2.** In Peterson's solution for processes i and j, the waiting loop is:
- (a) `while (flag[i] && turn == i);`
- (b) `while (flag[j] && turn == j);`
- (c) `while (flag[j] && turn == i);`
- (d) `while (flag[i] && turn == j);`

**M3.** Disabling interrupts to protect a critical section:
- (a) Works on any number of CPUs
- (b) Works only on a single-processor system
- (c) Is the method used by Java's `synchronized`
- (d) Guarantees bounded waiting on multi-core systems

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
