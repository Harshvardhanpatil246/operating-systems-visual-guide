# Lesson 30 Practice: Page Replacement (FIFO, LRU, Optimal)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: frames start **empty**, and loading a page into an empty frame **counts as a page fault**. FIFO = remove the page loaded earliest; LRU = remove the page used longest ago; Optimal = remove the page whose next use is farthest away (never used again = farthest). Draw the full table: one column per request, one row per frame, plus a Hit/Fault row.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is page replacement? When does the OS need it, and what is its goal? Use the words *page fault*, *frame* and *victim*.

**Q2. (Numerical)** Reference string **2, 3, 5, 2, 3, 4, 2, 3, 1, 4, 2, 4**, 3 frames, initially empty.
- Find the number of page faults with **FIFO**, **Optimal** and **LRU**.
- Draw the frame table for each.

**Q3. (Numerical / Belady's anomaly)** Reference string **1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5**.
- (a) Count the FIFO page faults with 3 frames and with 4 frames.
- (b) What is this effect called?
- (c) Count the LRU page faults with 3 frames and with 4 frames. Does LRU show the effect? Why or why not?

**Q4. (Why)** Optimal gives the fewest page faults. Why can't a real OS use it, and why do we still study it? And why do real systems use the clock (second chance) algorithm instead of exact LRU?

**Q5. (Scenario)** Two pages are equally good victims. Page A was only **read** while in RAM; page B was **written to**. Which one should the OS replace, and why? Which bit tells the OS the difference?

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** Which page replacement algorithm suffers from Belady's anomaly?
- (a) LRU
- (b) Optimal
- (c) FIFO
- (d) Both LRU and Optimal

**M2.** A process has 3 frames, initially empty, and uses LRU. Reference string: 1, 2, 3, 1, 4, 5. How many page faults occur?
- (a) 3
- (b) 4
- (c) 5
- (d) 6

**M3.** The dirty (modify) bit of a page is used to:
- (a) Mark the page as read-only
- (b) Avoid writing a clean page back to disk when it is replaced
- (c) Record the time of the page's last use
- (d) Count how many times the page was used

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
