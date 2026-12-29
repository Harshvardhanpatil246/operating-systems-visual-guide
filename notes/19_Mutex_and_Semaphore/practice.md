# Lesson 19 Practice: Mutex and Semaphore

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: every wait(S) is P(S) and every signal(S) is V(S). Unless a question says otherwise, use the **blocking version** (S can go negative; if S is negative, |S| processes are waiting).

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is a semaphore? Use the words *wait*, *signal* and *atomic*, and say why the operations must be atomic.

**Q2. (Difference)** Your friend says "A mutex and a binary semaphore are exactly the same thing." Is your friend right? Explain the one big difference, and give one job a semaphore can do that a mutex cannot.

**Q3. (Numerical)** A counting semaphore is initialised to 4. Then 9 P operations (each by a different process) and 3 V operations are done.
- (a) What is the final value of S (blocking version)?
- (b) How many processes are blocked at the end?
- (c) If the semaphore used the busy-waiting version instead (all 9 P's first, then the 3 V's), what would S be at the end, and how many processes would still be spinning?

**Q4. (Numerical / ordering)** Process P1 prints "Hello" and process P2 prints "World". Using one semaphore S, make sure "Hello" is always printed before "World".
- Write the code for P1 and P2 with wait(S) and signal(S), and give the starting value of S.
- Trace what happens if P2 starts first, and if P1 starts first.
- What could go wrong if S started at 1?

**Q5. (Scenario)** A website allows at most 3 file downloads at the same time. Which tool would you use (mutex, binary semaphore or counting semaphore), with what starting value? What happens to the 4th user? Should the waiting users spin or sleep, and why?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** A counting semaphore was initialised to 10. Then 6 P (wait) operations and 4 V (signal) operations were completed on it. The resulting value is:
- (a) 0
- (b) 8
- (c) 10
- (d) 12

**M2.** Which statement is TRUE?
- (a) Any thread can unlock a mutex, even if another thread locked it.
- (b) A semaphore has an owner, just like a mutex.
- (c) A counting semaphore initialised to N lets up to N processes use a resource at the same time.
- (d) wait(S) increases the value of S.

**M3.** In the blocking (waiting-queue) implementation, the value of a semaphore S is −3. This means:
- (a) 3 resources are free
- (b) 3 processes are waiting on S
- (c) The semaphore is broken
- (d) 3 processes are inside the critical section

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
