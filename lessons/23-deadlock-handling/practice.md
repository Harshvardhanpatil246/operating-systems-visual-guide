# Lesson 23 Practice: Deadlock Prevention, Avoidance, Detection, Recovery

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: Need = Max − Allocation. A state is **safe** if some order (safe sequence) lets every process get its remaining Need and finish. In the **detection** algorithm, use each process's current **Request** and start with Work = Available.

---

## Part A: Short answers

**Q1. (Definition)** Name the 4 ways an operating system can handle deadlock, and give one line for each.

**Q2. (Difference)** Your friend says: "Deadlock prevention and deadlock avoidance are the same thing." Explain two clear differences (think: *when* the decision is made, and *what information* is needed in advance).

**Q3. (Numerical: safe or unsafe?)** A system has **10** instances of one resource. Three processes:

| Process | Max | Allocation |
|---|---|---|
| A | 7 | 3 |
| B | 4 | 2 |
| C | 5 | 2 |

- (a) Find Need and Available.
- (b) Is the state safe? If yes, give a safe sequence (show each step).
- (c) Now A asks for **2 more** instances. Should an avoidance algorithm grant the request? Show why.

**Q4. (Numerical: detection)** Four processes, single-instance resources R1–R4. P1 holds R1 and waits for R3. P2 holds R2 and waits for R1. P3 holds R3 and waits for R2. P4 holds R4 and is not waiting for anything.
- (a) Draw the wait-for graph (list its edges).
- (b) Is there a deadlock? Which processes are in it?
- (c) The OS decides to abort **one** process to recover. Which choices work, and which do not? Why?

**Q5. (Scenario)** In your Java service, a "transfer money" method locks the *from* account and then the *to* account. Under heavy load, two transfers sometimes freeze forever. Explain why, which deadlock condition you will break, and the exact rule you will add to the code.

---

## Part B: MCQs (placement test / IBPS SO / GATE style)

**M1.** Banker's algorithm is used for:
- (a) Deadlock prevention
- (b) Deadlock avoidance
- (c) Deadlock detection
- (d) Deadlock recovery

**M2.** Which statement is TRUE?
- (a) Every unsafe state is a deadlock
- (b) A safe state can lead to deadlock
- (c) A deadlocked state is always an unsafe state
- (d) Avoidance does not need any information about future requests

**M3.** Numbering all resource types and making every process request them only in increasing order prevents deadlock by breaking which condition?
- (a) Mutual exclusion
- (b) Hold and wait
- (c) No preemption
- (d) Circular wait

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
