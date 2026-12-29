# Lesson 27 Practice: Paging, Page Table, TLB

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: memory is byte-addressable; 1 KB = 1024 bytes, 1 MB = 2²⁰ bytes. For EMAT, count the TLB search time on both a hit and a miss: **EMAT = h × (t + m) + (1 − h) × (t + 2m)**, unless the question says to ignore it.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is paging? Use the words *page*, *frame* and *page table*, and say which kind of fragmentation it removes.

**Q2. (Numerical: translation)** Page size is 1 KB. The page table of a process says page 4 → frame 9. The CPU generates logical address 5000.
- (a) Find the page number p and offset d.
- (b) Find the physical address.

**Q3. (Numerical: bits)** A system has a 24-bit logical address, a page size of 2 KB and 1 MB of physical memory. Each page-table entry holds the frame number plus one valid bit, and is stored in 2 bytes. Find:
- (a) offset bits, (b) page-number bits and number of pages, (c) number of frames and frame-number bits, (d) page-table size.

**Q4. (Numerical: TLB)** TLB search time t = 20 ns, memory access time m = 100 ns.
- (a) Find EMAT for a hit ratio of 80%.
- (b) What hit ratio is needed to bring EMAT down to 130 ns?
- (c) What is the access time with no TLB at all?

**Q5. (Scenario + internal fragmentation)** A process is 10,000 bytes and the page size is 4 KB.
- (a) How many frames does it get, and how many bytes are wasted? What is this waste called?
- (b) Your friend says "let's use 64 KB pages so the page table is smaller". Give one advantage and one disadvantage.

---

## Part B: MCQs (TCS NQT / IBPS SO style)

**M1.** A system uses 32-bit logical addresses and a page size of 4 KB. How many bits are used for the page number?
- (a) 10 bits
- (b) 12 bits
- (c) 20 bits
- (d) 22 bits

**M2.** Which of the following is a memory cache that stores recent translations of virtual memory to physical addresses for faster retrieval?
- (a) Memory Management Unit (MMU)
- (b) Translation Lookaside Buffer (TLB)
- (c) Page Map Table (PMT)
- (d) None of the above

**M3.** In paging, which statement is TRUE?
- (a) Paging has external fragmentation but no internal fragmentation
- (b) Page size and frame size are always equal
- (c) The page table stores the page number in each entry
- (d) A multilevel page table makes every memory access faster

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
