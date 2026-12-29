# Lesson 24 Practice: Banker's Algorithm

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: **Need = Max − Allocation**. "Need ≤ Work" means **every** entry is ≤. When a process finishes, add its **Allocation** to Work. Scan P0, P1, … in order, continue with the next process after a pick, and go back to P0 after the last one. Any valid safe sequence is accepted.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is Banker's algorithm? Use the words *Max*, *Available*, *safe state* and *safe sequence*, and say why it is called the "Banker's" algorithm.

**Q2. (Why)** Banker's algorithm can refuse a request even when enough resources are free right now. Why? Explain with the textbook example: after P1's request (1, 0, 2) is granted, Available = (2, 3, 0), and P0 asks for (0, 2, 0).

**Q3. (Numerical)** A system has 4 processes P0–P3 and 3 resource types A, B, C with **6, 4 and 5** instances in total.

| Process | Allocation (A B C) | Max (A B C) |
|---|---|---|
| P0 | 1 0 1 | 3 2 2 |
| P1 | 2 1 0 | 2 2 1 |
| P2 | 1 1 2 | 4 1 3 |
| P3 | 0 1 1 | 2 3 1 |

- (a) Find the Need matrix.
- (b) Find the Available vector.
- (c) Is the system in a safe state? If yes, give a safe sequence and show Work after each step.
- (d) P0 now requests (1, 1, 0). Do the 3 checks. Can it be granted?

**Q4. (Numerical, one resource type)** A system has **10 identical printers**. P0 has a maximum of 8 and holds 4; P1 has a maximum of 3 and holds 1; P2 has a maximum of 5 and holds 2.
- (a) How many printers are free? Is the state safe? Give a safe sequence.
- (b) P0 asks for 2 more printers. Should the OS grant it? Show why.
- (c) Instead, P1 asks for 2 more printers. Should the OS grant it?

**Q5. (Difference / scenario)** Your friend says: "The system is in an unsafe state, so it is deadlocked." Is that right? Explain safe, unsafe and deadlocked. Then give two reasons why Windows and Linux do not run Banker's algorithm for everyday resources.

---

## Part B: MCQs (TCS NQT / IBPS SO / GATE style)

**M1.** In Banker's algorithm, the Need matrix is calculated as:
- (a) Need = Max + Allocation
- (b) Need = Max − Allocation
- (c) Need = Available − Allocation
- (d) Need = Allocation − Max

**M2.** For the classic table (A = 10, B = 5, C = 7; Available = (3, 3, 2); Need: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1); Allocation: P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2)), which of these is **NOT** a safe sequence?
- (a) P1, P3, P4, P0, P2
- (b) P3, P1, P4, P2, P0
- (c) P1, P2, P3, P4, P0
- (d) P1, P3, P0, P2, P4

**M3.** Banker's algorithm is mainly used for:
- (a) Deadlock prevention
- (b) Deadlock avoidance
- (c) Deadlock detection
- (d) Deadlock recovery

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
