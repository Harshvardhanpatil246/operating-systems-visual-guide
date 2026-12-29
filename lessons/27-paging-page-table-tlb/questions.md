# Lesson 27 Question Bank: Paging, Page Table, TLB

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** Explain the concept of paging.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q2.** What is paging, and how does it help in memory management?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q21) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q3.** What is the basic function of Paging?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q25 "What is the basic function of Paging?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q4.** How does a page table work in the context of memory management?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Cognizant GenC interview questions page (Topic 6, Question 6; the page gives no answer) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q5.** Explain paging and segmentation.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions page (Topic 4: Operating Systems): "Explain paging and segmentation." · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#differences)</sub>

**Q6.** What is a page and what is a frame? Why must they be the same size?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q7.** What is a TLB (Translation Lookaside Buffer)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>

**Q8.** What is the page-table base register (PTBR)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q9.** Why does paging remove external fragmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q10.** Does paging have internal fragmentation? Where, and how much?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#internal)</sub>

**Q11.** How is a logical address translated into a physical address in paging?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q12.** Why is the page size always a power of 2?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#binary)</sub>

**Q13.** Why would paging without a TLB make memory access twice as slow?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>

**Q14.** A TLB has only a few entries (32 to 128). Why does it still give a high hit ratio?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>

**Q15.** What happens to the TLB on a context switch?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>

**Q16.** What does a page-table entry contain?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q17.** Small pages or large pages: what is the trade-off?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#internal)</sub>


## C. Page table structures: multilevel, inverted, hashed

Asked as follow-ups and in GATE. Know one line each.

**Q18.** What is an inverted page table and how is it different from a conventional page table?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q83) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>

**Q19.** Write the advantages and disadvantages of a Hashed Page Table.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q85) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>

**Q20.** Why are multilevel (hierarchical) page tables used?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>

**Q21.** In two-level paging with 32-bit addresses, 4 KB pages and 4-byte entries, how is the address split? Why does the outer table fit in one page?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>

**Q22.** What is the disadvantage of a multilevel page table?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>


## D. Numericals: translation, bits, page table size, internal fragmentation

1 KB = 1024 bytes. Offset bits = log₂(page size). Entries = number of pages. Table size = entries × entry size. Every answer was checked with a Node script and by hand.

**Q23.** A system has a 16-bit logical address and a page size of 1 KB. A process accesses logical address 3500. What are the page number and offset?  
(a) Page 3 and offset 428 · (b) Page 2 and offset 1452 · (c) Page 4 and offset 404 · (d) Page 3 and offset 452  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q24.** A system has a 16-bit virtual address and 256-byte pages. A virtual address is 0x3A7F. What are the corresponding page number and page offset?  
(a) Page 0x3A, Offset 0x7F · (b) Page 0x3A, Offset 0xFF · (c) Page 0x3, Offset 0xA7F · (d) Page 0x7F, Offset 0x3A  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#binary)</sub>

**Q25.** A system uses 32-bit logical addresses and a page size of 4 KB. How many bits are used for the page number?  
(a) 10 bits · (b) 12 bits · (c) 20 bits · (d) 22 bits  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q26.** A computer system uses a 32-bit logical address space with a page size of 4 KB (2¹² bytes). The system has 512 MB of physical memory. Each Page Table Entry (PTE) consumes 4 bytes. What is the maximum number of bits required for the Physical Frame Number (PFN) in this system?  
(a) 12 bits · (b) 17 bits · (c) 19 bits · (d) 20 bits  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a0a39140f30f369db02) (Question 13; the shared comprehension text is shortened here to the parts this question uses: it also gives a TLB hit ratio of 90%, 10 ns TLB search, 100 ns memory access and an 8 ms disk transfer) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q27.** Same system (32-bit logical address space, 4 KB pages, 512 MB physical memory, 4-byte entries). What is the size of the Page Table in Megabytes (MB)?  
(a) 1 MB · (b) 2 MB · (c) 4 MB · (d) 8 MB  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a0a39140f30f369db02) (Question 14, same comprehension; "Same system (…)" is our short form of it) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q28.** Same system. If the system is modified to use a two-level paging scheme where both the outer and inner page tables use 10 bits for indexing, how many memory pages are required to store the outer page table?  
(a) 1 Page · (b) 4 Pages · (c) 1024 Pages · (d) 2048 Pages  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a0a39140f30f369db02) (Question 15, same comprehension; "Same system" is our short form of it) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel)</sub>

**Q29.** What is the size of the physical address space in a paging system which has a page table containing 64 entries of 11 bit each (including valid/invalid bit) and a page size of 512 bytes?  
(a) 2¹¹ · (b) 2¹⁵ · (c) 2¹⁹ · (d) 2²⁰  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q30.** Page size is 1 KB. The page table says page 4 → frame 9. Translate logical address 5000.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q31.** Page size is 4 KB. Logical address 0x12345. The page table says page 0x12 → frame 0x7. Find p, d and the physical address (hex and decimal).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#binary)</sub>

**Q32.** A system has a 24-bit logical address, a page size of 2 KB and 1 MB of physical memory. Each page-table entry holds the frame number plus one valid bit, stored in 2 bytes. Find the offset bits, page-number bits, number of pages, number of frames, frame-number bits and page-table size.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q33.** With 32-bit logical addresses and 4-byte entries, the page table is 4 MB for 4 KB pages. What is it for 8 KB pages?  
(a) 8 MB · (b) 4 MB · (c) 2 MB · (d) 1 MB  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits)</sub>

**Q34.** A process is 10,000 bytes and the page size is 4 KB. How many frames does it get, and how much internal fragmentation is there?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#internal)</sub>

**Q35.** A process is 5,000 bytes. Compare the internal fragmentation with 1 KB pages and with 4 KB pages.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#internal)</sub>


## E. Numericals: TLB and effective memory access time (EMAT)

EMAT = h × (t + m) + (1 − h) × (t + 2m). If a question says to ignore the TLB time: EMAT = h × m + (1 − h) × 2m. Every answer was checked with a Node script and by hand.

**Q36.** A system has a TLB lookup time of 10 ns, main-memory access time of 100 ns, and a TLB hit ratio of 95%. On a TLB miss, the page-table entry is read from memory and then the required data is accessed. What is the effective memory access time?  
(a) 110 ns · (b) 115 ns · (c) 120 ns · (d) 210 ns  
<sub>✅ Seen in a prep list · Source: Testbook: "Translation Lookaside Buffer MCQ Quiz" page (mcq-on-translation-lookaside-buffer--5eea6a1539140f30f369f31d) (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q37.** If main memory access time is 400 μs, TLB access time is 50 μs, considering TLB hit as 90%, what will be the overall access time?  
(a) 800 μs · (b) 490 μs · (c) 485 μs · (d) 450 μs  
<sub>✅ Seen in a prep list · Source: Testbook: "Translation Lookaside Buffer MCQ Quiz" page (mcq-on-translation-lookaside-buffer--5eea6a1539140f30f369f31d) (Question 6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q38.** Consider a single-level page table system. with the page table stored in the memory. If the hit rate to TLB is 80%, and it takes 15 nanoseconds to search the TLB. and 150 nanoseconds to access the main memory, then what is the effective memory access time, in nanoseconds ?  
(a) 185 · (b) 195 · (c) 205 · (d) 175  
<sub>✅ Seen in a prep list · Source: Testbook: "Translation Lookaside Buffer MCQ Quiz" page (mcq-on-translation-lookaside-buffer--5eea6a1539140f30f369f31d) (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q39.** Consider a paging system where translation look aside buffer (TLB) a special type of associative memory is used with hit ratio of 80%. Assume that memory reference takes 80 nanoseconds and reference time to TLB is 20 nanoseconds. What will be the effective memory access time given 80% hit ratio?  
(a) 110 nanoseconds · (b) 116 nanoseconds · (c) 200 nanoseconds · (d) 100 nanoseconds  
<sub>✅ Seen in a prep list · Source: Testbook: "Translation Lookaside Buffer MCQ Quiz" page (mcq-on-translation-lookaside-buffer--5eea6a1539140f30f369f31d) (Question 10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q40.** Memory access = 100 ns, TLB search = 20 ns, hit ratio = 80%. Find EMAT (a) counting the TLB time and (b) ignoring it. Then repeat (a) for 98% and (b) for 99%.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q41.** TLB search = 20 ns, memory access = 100 ns. What TLB hit ratio is needed for an EMAT of 130 ns?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q42.** A system uses a two-level page table and a TLB. TLB search = 10 ns, memory access = 100 ns, hit ratio = 90%. EMAT?  
(a) 120 ns · (b) 130 ns · (c) 140 ns · (d) 310 ns  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>

**Q43.** A paging system has no TLB. A main-memory access takes 100 ns and the page table is in main memory. How long does one data access take?  
(a) 100 ns · (b) 150 ns · (c) 200 ns · (d) 300 ns  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat)</sub>


## F. MCQs (placement test / govt exam style)

Click an option. The correct answer is shown after you choose.

**Q44.** _______ is a memory-management scheme that permits the physical address space of a process to be ________ .  
(a) Paging. contiguous · (b) Paging, non-contiguous · (c) Thrashing, non-contiguous · (d) Thrashing, contiguous  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a0a39140f30f369db02) (Question 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q45.** The memory management scheme that allows the processes to be stored non-contiguously in memory :  
(a) Spooling · (b) Swapping · (c) Paging · (d) Relocation  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q46.** In virtual memory paging, page size and frame size have which of the following relations?  
(a) Both are of equal size · (b) Both are of unequal size · (c) The page size is exactly half of the frame size · (d) The page size is twice the frame size  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q47.** The purpose of a page table in a paging system is to:  
(a) Store pages of memory · (b) Manage input/output operations · (c) Translate virtual addresses to physical addresses · (d) Store program instructions  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q48.** Statement (I): External fragmentation is NOT possible in paging. Statement (II): Pages of any program are fixed-sized and can be located anywhere in memory.  
(a) Both Statement (I) and Statement (II) are individually true and Statement (II) is the correct explanation of Statement (I) · (b) Both Statement (I) and Statement (II) are individually true but Statement (II) is not the correct explanation of Statement (I) · (c) Statement (I) is true but Statement (II) is false · (d) Statement (I) is false but Statement (II) is true  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a0a39140f30f369db02) (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why)</sub>

**Q49.** External fragmentation is commonly associated with which memory allocation technique?  
(a) Contiguous memory allocation · (b) Paging · (c) Segmentation with paging · (d) Non-contiguous memory allocation  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 (held 9 Nov 2025), memory-based paper PDF on adda247.com, Q7 (answer (a)); the paper's fifth option "(e) Virtual memory" is left out here · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#differences)</sub>

**Q50.** Which of the following is a memory cache that stores recent translations of virtual memory to physical addresses for faster retrieval.  
(a) Memory Management Unit (MMU) · (b) Translation Lookaside Buffer (TLB) · (c) Page Map Table (PMT) · (d) None of the above  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "IBPS SO IT Officer Professional Knowledge Questions Set 5" (a practice set; the page does not say which questions come from past papers) (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb)</sub>

**Q51.** A _________ is a hardware complex that contains most of the logic address translation in microprocessor systems.  
(a) Memory Management Unit (MMU) · (b) Translation Lookaside Buffer (TLB) · (c) Page Map Table (PMT) · (d) None of the above  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "IBPS SO IT Officer Professional Knowledge Questions Set 5" (a practice set; the page does not say which questions come from past papers) (Question 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation)</sub>

**Q52.** Consider the following statements: S1: A small page size causes large page tables. S2: Internal fragmentation is increased with small pages. S3: I/O transfers are more efficient with large pages. Which of the following is true?  
(a) S1 and S2 are true · (b) S1 is true and S2 is false · (c) S2 and S3 are true · (d) S1 is true S3 is false  
<sub>✅ Seen in a prep list · Source: Testbook: "Paging MCQ Quiz" page (mcq-on-paging--5eea6a1539140f30f369f31f) (Question 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#internal)</sub>

**Q53.** Which statement about the TLB is TRUE?  
(a) The TLB stores the data of recently used pages · (b) The TLB stores recent page-number → frame-number translations · (c) The TLB holds the complete page table of every process · (d) The TLB is part of the hard disk  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#differences)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once. Questions copied from the GATE papers; answers checked with a Node script.

**Q54.** GATE CS 2015 (Set 1). Consider a system with byte-addressable memory, 32-bit logical addresses, 4 kilobyte page size and page table entries of 4 bytes each. The size of the page table in the system in megabytes is ________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 1 (numerical; answer 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q55.** GATE CS 2016 (Set 1). Consider a computer system with 40-bit virtual addressing and page size of sixteen kilobytes. If the computer system has a one-level page table per process and each page table entry requires 48 bits, then the size of the per-process page table is ________ megabytes.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2016 Set 1 (numerical; answer 384) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q56.** GATE CS 2001. Consider a machine with 64 MB physical memory and a 32-bit virtual address space. If the page size is 4KB, what is the approximate size of the page table?  
(a) 16 M · (b) 8 MB · (c) 2 MB · (d) 24 MB  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2001 (the explanation gives option C; the site's markup marks every option, so the explanation is the key); also GATE Overflow Q7465 (best answer c, 2 MB) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q57.** GATE CS 2025 (Set 1). Consider a demand paging memory management system with 32-bit logical address, 20-bit physical address, and page size of 2048 bytes. Assuming that the memory is byte addressable, what is the maximum number of entries in the page table?  
(a) 2²¹ · (b) 2²⁰ · (c) 2²² · (d) 2²⁴  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2025 Set 1 (the solution gives 2^21; the site's markup marks every option, so the solution is the key) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q58.** GATE CS 2024 (Set 1). Consider a memory management system that uses a page size of 2 KB. Assume that both the physical and virtual addresses start from 0. Assume that the pages 0, 1, 2, and 3 are stored in the page frames 1, 3, 2, and 0, respectively. The physical address (in decimal format) corresponding to the virtual address 2500 (in decimal format) is ________  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2024 Set 1 (numerical; answer 6596) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q59.** GATE CS 2014 (Set 3). Consider a paging hardware with a TLB. Assume that the entire page table and all the pages are in the physical memory. It takes 10 milliseconds to search the TLB and 80 milliseconds to access the physical memory. If the TLB hit ratio is 0.6, the effective memory access time (in milliseconds) is______________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 3 (numerical; answer 122); also Testbook GATE CS 2014 question page (122) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q60.** GATE CS 2009. The essential content(s) in each entry of a page table is / are:  
(a) Virtual page number. · (b) Page frame number. · (c) Both virtual page number and page frame number. · (d) Access right information.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2009 (the explanation gives option (B); the site's markup marks every option) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q61.** GATE CS 2009. A multilevel page table is preferred in comparison to a single level page table for translating virtual address to physical address because  
(a) it reduces the memory access time to read or write a memory location. · (b) it helps to reduce the size of page table needed to implement the virtual address space of a process. · (c) it is required by the translation lookaside buffer. · (d) it helps to reduce the number of page faults in page replacement algorithms.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2009 (the explanation gives option (B); the site's markup marks every option) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q62.** GATE CS 2003. In a system with 32 bit virtual addresses and 1 KB page size, use of one-level page tables for virtual to physical address translation is not practical because of  
(a) The large amount of internal fragmentation · (b) The large amount of external fragmentation · (c) The large memory overhead in maintaining page tables. · (d) The large computation overhead in the translation process  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2003 (the explanation gives option C; the site's markup marks every option); also GeeksforGeeks "Operating Systems | Set 4" (answer (c)) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q63.** GATE CS 2021 (Set 1), multiple correct. In the context of operating systems, which of the following statements is/are correct with respect to paging? (A) Paging helps solve the issue of external fragmentation (B) Page size has no impact on internal fragmentation (C) Paging incurs memory overheads (D) Multi-level paging is necessary to support pages of different sizes  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2021 Set 1 Question 11 (accepted answer A and C; option order as on GATE Overflow). examside lists the same four statements in a different order and gives the same two as correct · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q64.** GATE CS 2025 (Set 2). A computer system supports a logical address space of 2³² bytes. It uses two-level hierarchical paging with a page size of 4096 bytes. A logical address is divided into a b-bit index to the outer page table, an offset within the page of the inner page table, and an offset within the desired page. Each entry of the inner page table uses eight bytes. All the pages in the system have the same size. The value of b is _________ . (Answer in integer)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2025 Set 2 (numerical; answer 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

**Q65.** GATE CS 2015 (Set 2). A computer system implements 8 kilobyte pages and a 32-bit physical address space. Each page table entry contains a valid bit, a dirty bit, three permission bits, and the translation. If the maximum size of the page table of a process is 24 megabytes, the length of the virtual address supported by the system is _______________ bits.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 2 (numerical; answer 36) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#gate)</sub>

