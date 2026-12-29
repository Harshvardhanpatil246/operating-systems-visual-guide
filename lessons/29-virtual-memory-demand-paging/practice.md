# Lesson 29 Practice: Virtual Memory, Demand Paging, Page Fault

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: use **EAT = (1 − p) × memory access time + p × page fault service time**, where p is the **page fault rate**. Convert every time to the **same unit** first (1 ms = 1,000 µs = 1,000,000 ns).

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is virtual memory? Use the words *RAM*, *disk* (or *swap space*) and *page*, and give two benefits.

**Q2. (How)** A process uses a page whose page table entry has the **invalid** bit. List the steps the OS takes, in order, from the trap to the moment the process continues. Which step is the slowest, and what does the CPU do during it?

**Q3. (Numerical)** Memory access time = 100 ns. Page fault service time = 5 ms. One memory access in 10,000 causes a page fault.
- (a) What is the effective access time?
- (b) How many times slower is that than a normal memory access?
- (c) With the same times, what is the largest page fault rate that keeps the slowdown **below 10 %**? Write it as "1 fault in N accesses".

**Q4. (Difference)** Your friend says "Swapping and demand paging are the same thing." Explain the difference, and say why demand paging is called a "lazy swapper" and why "pager" is the better name.

**Q5. (Scenario)** A parent process calls `fork()`, and the child immediately calls `exec()` to run a different program. Explain how **copy-on-write** saves time and memory here. What happens if, before `exec()`, the child changes one global variable?

---

## Part B: MCQs (TCS NQT / IBPS SO style)

**M1.** Let the page fault service time be 10 ms in a computer with average memory access time being 20 ns. If one page fault is generated for every 10⁶ memory accesses, what is the effective access time for the memory?
- (a) 21 ns
- (b) 30 ns
- (c) 23 ns
- (d) 35 ns

**M2.** Which technique loads a page into memory only when it is needed?
- (a) Swapping
- (b) Demand paging
- (c) Thrashing
- (d) Spooling

**M3.** Which of the following is **NOT** a benefit of virtual memory?
- (a) A program larger than RAM can run
- (b) More processes can be kept in memory at the same time
- (c) Every memory access becomes faster than a normal RAM access
- (d) Less I/O is needed to start a program

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
