# Lesson 34 Practice: RAID Levels

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: N = number of disks, B = size of one disk (all disks the same size). RAID 0 = N × B · RAID 1 = B (every disk holds the same copy) · RAID 5 = (N − 1) × B · RAID 6 = (N − 2) × B · RAID 10 = (N ÷ 2) × B.

---

## Part A: Short answers

**Q1. (Definition)** What does RAID stand for (today, and in the original 1988 paper)? In 2–3 lines, say what the operating system "sees" when it uses a RAID array, and name the three techniques RAID uses.

**Q2. (Difference)** Compare RAID 0 and RAID 1 on: how the data is placed, usable space with 2 disks of 1 TB, what happens when one disk fails, and one place where each makes sense.

**Q3. (Numerical)** A server has **6 disks of 4 TB** each.
- (a) Find the usable space and the number of disk failures it is guaranteed to survive in RAID 0, RAID 5, RAID 6 and RAID 10.
- (b) A second server needs **12 TB usable** with 4 TB disks. What is the smallest number of disks for RAID 5? For RAID 6?

**Q4. (Numerical: XOR parity)** Three data disks hold the blocks **Disk 1 = 0101**, **Disk 2 = 1110**, **Disk 3 = 0011**.
- (a) Compute the parity block, position by position.
- (b) Disk 3 fails. Rebuild its block from the others and check that you get 0011.
- (c) Why can this parity NOT rebuild the data if Disk 2 and Disk 3 both fail?

**Q5. (Scenario)** A bank runs its core database on 4 disks. The team wants fast writes and must survive a disk failure. An intern says: "Let's use RAID 10. Then we don't need backups any more."
- Is RAID 10 a good choice here? Why?
- What is wrong with the second sentence? Give two things RAID cannot protect against, and the 3-2-1 rule.

---

## Part B: MCQs (TCS NQT / IBPS SO style)

**M1.** What is the minimum number of disks needed for RAID 5?
- (a) 2
- (b) 3
- (c) 4
- (d) 5

**M2.** Which RAID level uses block-level striping with **double distributed parity**, so it survives any two disk failures?
- (a) RAID 1
- (b) RAID 4
- (c) RAID 5
- (d) RAID 6

**M3.** Four 1 TB disks are set up as RAID 5. The usable space is:
- (a) 1 TB
- (b) 2 TB
- (c) 3 TB
- (d) 4 TB

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
