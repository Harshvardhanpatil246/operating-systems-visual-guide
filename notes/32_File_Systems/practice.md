# Lesson 32 Practice: File Systems & Allocation Methods

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: unless a question says otherwise, **K = 2^10, M = 2^20, G = 2^30**, and pointers per block **n = block size ÷ pointer size**. Max file size = (direct + n + n² + n³) × block size (use only the levels the inode has). In bitmaps, **1 = free, 0 = allocated**.

---

## Part A: Short answers

**Q1. (Definition)** What is a file system? Name three things it keeps track of for every file, and give two examples of real file systems.

**Q2. (Why)** Explain journaling in file systems and its benefits. What happens on reboot if the crash came (a) after the commit record was written, (b) before it?

**Q3. (Numerical)** An inode has 10 direct pointers, one single-indirect and one double-indirect pointer. The block size is 2 KB and a block address is 4 bytes.
- (a) How many pointers fit in one block?
- (b) How much data can each level address (direct, single, double)?
- (c) What is the maximum file size? Give it in bytes and roughly in MB.

**Q4. (Difference + scenario)** A video player reads a 2 GB movie from start to end, while a database jumps to random records all day. For each, which allocation method (contiguous, linked or indexed) suits it, and why? In your answer, say how many disk reads each method needs to reach the 10th block of a file.

**Q5. (Free space)** A disk has 16 blocks. Files use blocks 0, 3, 4, 9, 10, 11 and 15.
- (a) Write the bit vector (1 = free).
- (b) Which is the first free block?
- (c) Write the same free space with the counting method (start, count).
- (d) How big is the bitmap of an 8 GB disk with 4 KB blocks?

---

## Part B: MCQs (TCS NQT / IBPS SO / GATE style)

**M1.** Which file allocation method can suffer from external fragmentation?
- (a) Contiguous allocation
- (b) Linked allocation
- (c) Indexed allocation
- (d) None of these

**M2.** You delete the original file `report.txt`. Which statement is TRUE?
- (a) Its hard link and its soft link both stop working
- (b) Its hard link still works, but its soft link breaks
- (c) Its soft link still works, but its hard link breaks
- (d) Both keep working, because both store the data again

**M3.** A user cannot copy a single 6 GB file to a pen drive, even though the drive has 20 GB free. The pen drive is most likely formatted as:
- (a) NTFS
- (b) exFAT
- (c) FAT32
- (d) ext4

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
