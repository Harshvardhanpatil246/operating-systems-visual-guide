# Lesson 31 Practice: Thrashing

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: the **working set** at time t = the distinct pages used in the last Δ references (times t−Δ+1 … t). **D = Σ WSS** (sum of all working set sizes); **m** = frames in RAM.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is thrashing? Use the words *page fault*, *CPU utilization* and *degree of multiprogramming*.

**Q2. (Why)** Explain step by step why thrashing gets worse and worse on its own. What mistake did early schedulers make?

**Q3. (Numerical: working set)** References at times 1 to 10: **1 2 1 3 2 4 4 4 3 5**. The working-set window is Δ = 3.
- (a) What is the working set, and its size, at t = 5?
- (b) At t = 8?
- (c) At t = 10?
- (d) What do your answers tell you about locality?

**Q4. (Numerical: D vs m)** Four processes have working set sizes 6, 4, 9 and 5. RAM has m = 20 frames.
- (a) What is D?
- (b) Will the system thrash?
- (c) The OS suspends one process. Which choices bring D within m, and which one leaves the most free frames?

**Q5. (Scenario + difference)** Your laptop with little RAM becomes very slow when many browser tabs and apps are open, and the disk is busy all the time.
- (a) Explain what is happening, using the words *thrashing*, *working set* and *page fault*.
- (b) Give two fixes you can do as a user, and two the OS can use.
- (c) If one program is thrashing, which replacement scope, local or global, stops it from taking the other programs' frames? Does that cure the thrashing program?

---

## Part B: MCQs (GATE / placement test style)

**M1. (GATE CSE 1997)** Thrashing
- (a) Reduces page I/O
- (b) Decreases the degree of multiprogramming
- (c) Implies excessive page I/O
- (d) Improves the system performance

**M2.** In page-fault frequency control, a process's page-fault rate goes above the upper bound. The OS should:
- (a) Take some frames away from it
- (b) Give it more frames
- (c) Admit more processes
- (d) Do nothing

**M3.** In the working-set model, the total demand D = Σ WSS is greater than the number of frames m. This means:
- (a) The system is fine
- (b) The OS can start more processes
- (c) At least one process will thrash, so the OS should suspend a process
- (d) The window Δ must be increased

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
