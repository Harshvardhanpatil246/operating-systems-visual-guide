# Lesson 20 Practice: Classic Synchronization Problems

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#practice). Each model answer opens only after you have written your own.
>
> Semaphore rule used here: **wait(S)**: if S > 0, decrease S by 1; if S = 0, the process waits. **signal(S)**: increase S by 1 (a waiting process wakes up).

---

## Part A: Short answers

**Q1. (Definition)** What is the producer–consumer (bounded-buffer) problem? Name the three semaphores of the standard solution and their initial values.

**Q2. (Why)** In the bounded-buffer solution, why do we need `mutex` at all, when `empty` and `full` already make the producer and consumer wait?

**Q3. (Trace / numerical)** Buffer size N = 4. Start: mutex = 1, empty = 4, full = 0. The producer adds 3 items, then the consumer removes 1 item (each operation fully finished). Write the values of empty, full and mutex after each of the 4 operations.

**Q4. (Scenario)** A friend writes the consumer as `wait(mutex); wait(full); take item; signal(mutex); signal(empty);`. The program sometimes freezes. Explain step by step why, starting with an empty buffer.

**Q5. (Difference)** In the first readers–writers solution, who can starve, and why? In the dining philosophers problem, what causes the deadlock, and give two ways to avoid it.

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** In the bounded-buffer problem with buffer size n, the initial values of the semaphores mutex, empty and full are:
- (a) 1, 0, n
- (b) 1, n, 0
- (c) 0, n, 1
- (d) n, 1, 0

**M2.** In the first (readers' preference) readers–writers solution, which statement is TRUE?
- (a) Only one reader can read at a time
- (b) A writer can write while readers are reading
- (c) Writers may starve if readers keep arriving
- (d) Readers may starve if writers keep arriving

**M3.** Five philosophers each pick up the left chopstick and then the right chopstick. If all five pick up their left chopstick at the same time, the result is:
- (a) Starvation of exactly one philosopher
- (b) Deadlock
- (c) Two philosophers eat, the rest wait
- (d) Nothing goes wrong

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
