# Lesson 28 Practice: Segmentation, Paging vs Segmentation

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#practice). Each model answer opens only after you have written your own.
>
> Rule for the numericals: a logical address is **(s, d)**. It is valid only if **d < limit** of segment s (offsets run from 0 to limit − 1). Then physical address = **base + d**. Otherwise the hardware **traps**.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is segmentation? Use the words *segment*, *logical part*, *segment table*, *base* and *limit*.

**Q2. (Why)** Paging already removes external fragmentation. Give **two** reasons why segmentation was still useful.

**Q3. (Numerical)** A process has this segment table:

| Segment | Base | Limit |
|---|---|---|
| 0 | 1000 | 500 |
| 1 | 4000 | 250 |
| 2 | 2500 | 1000 |

Find the physical address for each logical address, or write "trap". Show the check for each one.
- (a) (0, 499)
- (b) (1, 250)
- (c) (2, 999)
- (d) (2, 1200)
- (e) (1, 100)

**Q4. (Difference)** Compare paging and segmentation on **six** points: size of the unit, who decides the size, visible to the programmer or not, logical address, the table used, and the type of fragmentation.

**Q5. (Scenario)** Your C program crashes and the terminal prints "Segmentation fault".
- What does this message actually mean?
- Give **two** common causes in C code.
- Your friend says "so Linux on my 64-bit laptop manages memory with segmentation". Is that right? Explain.

---

## Part B: MCQs (TCS NQT / IBPS SO / GATE style)

**M1.** Which of the following memory allocation schemes suffers from external fragmentation?
- (a) Segmentation
- (b) Pure demand paging
- (c) Swapping
- (d) Paging

**M2.** A segment has base 4300 and limit 400. The CPU generates the logical address (that segment, offset 400). What happens?
- (a) Physical address 4700 is accessed
- (b) Physical address 4699 is accessed
- (c) A trap is generated
- (d) Physical address 4300 is accessed

**M3.** In pure segmentation, a logical address consists of:
- (a) A page number and an offset
- (b) A segment number and an offset
- (c) A frame number and an offset
- (d) A base and a limit

---

✍️ **Your answers:**

Q1:

Q2:

Q3: (a)  (b)  (c)  (d)  (e)

Q4:

Q5:

M1:  M2:  M3:
