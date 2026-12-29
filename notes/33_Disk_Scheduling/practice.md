# Lesson 33 Practice: Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: head movement = sum of |next − current| in cylinders. SCAN goes to the disk end; LOOK turns at the last request. **Count the C-SCAN / C-LOOK return jump** (unless a question says otherwise). One rotation (ms) = 60,000 ÷ RPM; average rotational latency = half a rotation.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is disk scheduling and why does the OS need it? Use the words *seek time* and *head movement*.

**Q2. (Difference)** Explain the difference between SCAN, C-SCAN and LOOK. Which one is called the elevator algorithm?

**Q3. (Numerical: head movement)** Cylinders 0–99. The head is at 40, moving towards 99. Requests in arrival order: 72, 12, 88, 30, 57, 95, 4.
- Find the total head movement for FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK (count the return jumps).
- Which algorithm moves the least here?

**Q4. (Numerical: access time)** A disk spins at 10,000 RPM, has an average seek time of 5 ms and 400 sectors per track.
- (a) What is the average time to read one sector?
- (b) A file has 100 sectors scattered randomly, each needing its own seek. How long does reading the file take?

**Q5. (Scenario)** A bank's report server keeps its data on a busy hard disk and uses SSTF. Users say a few reports "take forever" while most are fast. Explain why, suggest a better algorithm, and say whether changing the algorithm would matter on an SSD.

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** Which disk scheduling algorithm is also known as the elevator algorithm?
- (a) FCFS
- (b) SCAN
- (c) SSTF
- (d) C-LOOK

**M2.** A disk rotates at 7200 RPM. Its average rotational latency is about:
- (a) 8.33 ms
- (b) 4.17 ms
- (c) 7.2 ms
- (d) 16.67 ms

**M3.** Which of these disk scheduling algorithms can cause starvation?
- (a) FCFS
- (b) SSTF
- (c) SCAN
- (d) C-SCAN

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
