# Lesson 26 Practice: Contiguous Allocation & Fragmentation

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#practice). Each model answer opens only after you have written your own.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is contiguous memory allocation? Explain fixed partitioning and variable partitioning, using the words *partition* and *hole*.

**Q2. (Difference)** What is the difference between internal and external fragmentation? Give one small example with numbers for each, and say which kind of partitioning mainly causes which.

**Q3. (Numerical)** Free holes, in address order: **300, 400, 100, 150 KB**. Processes arrive in this order: **140, 80, 260, 340 KB**. A leftover stays as a smaller hole that later processes can use (variable partitioning). Place every process using (a) first fit, (b) best fit, (c) worst fit. For each, write the hole chosen and the leftover in a table, and say which processes must wait.

**Q4. (Scenario)** A system has 150 KB free, in two holes of 100 KB and 50 KB, but a 120 KB process cannot be loaded. Name the problem. Give two ways to solve it, and for one of them say what condition it needs and what it costs.

**Q5. (Numerical, GATE style)** A 1200 KB memory is managed using variable partitions but no compaction. It currently has three partitions of sizes 100 KB, 200 KB and 300 KB. What is the smallest allocation request (in KB) that could be denied? Show how you got it.

---

## Part B: MCQs (TCS NQT / IBPS SO style)

**M1.** Internal fragmentation mainly occurs in:
- (a) Variable (dynamic) partitioning
- (b) Fixed (static) partitioning
- (c) Compaction
- (d) Segmentation

**M2.** Which statement is TRUE?
- (a) Best fit ensures that memory is never fragmented
- (b) Worst fit leaves the smallest leftover hole
- (c) First fit and best fit are generally better than worst fit in speed and storage use
- (d) Compaction removes internal fragmentation

**M3.** Free holes (in address order) are 10 KB, 30 KB and 20 KB. A request for 15 KB arrives. Using **best fit**, which hole is used?
- (a) 10 KB
- (b) 30 KB
- (c) 20 KB
- (d) The request cannot be placed

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
