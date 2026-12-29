# Lesson 28 Question Bank: Segmentation, Paging vs Segmentation

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is segmentation in memory management?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q22) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q2.** Explain paging and segmentation.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions page (Technical Round, Topic 4: Operating Systems, sample questions) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q3.** What is a segment? Give examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q4.** What is a segment table, and what does each entry contain?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q5.** What do base and limit mean in a segment-table entry?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q6.** What does a logical address look like in segmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q7.** How is a logical address translated into a physical address in segmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q8.** What happens if the offset d is greater than or equal to the limit?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q9.** What is segmentation with paging (segmented paging)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>

**Q10.** Explain how segmentation can be used to manage address spaces. What information is included in a typical segment table?  
<sub>✅ Seen in a prep list · Source: University course question sheet: UMass Lowell EECE.4810 Operating Systems, Spring 2018, Lecture 16 "Key Questions" (M. Geiger) (Q1 and Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why do we need segmentation when paging already exists?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q12.** Why does segmentation cause external fragmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q13.** Why is there no internal fragmentation in pure segmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q14.** Why must the MMU check the offset against the limit before adding the base?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q15.** Why is sharing code easy with segmentation, and why must the shared segment be read-only?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection)</sub>

**Q16.** What are protection bits in a segment table, and what happens if a process breaks them?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection)</sub>

**Q17.** In segmentation, is the whole process contiguous in RAM? Is a single segment contiguous?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q18.** What is compaction, and why is it expensive?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q19.** What happens to the segment table on a context switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q20.** Why do systems combine segmentation with paging?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>


## C. Paging vs segmentation: comparisons

The most asked area of this lesson. Learn the table perfectly.

**Q21.** What is the difference between paging and segmentation?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q24); also GeeksforGeeks: "Operating Systems Interview Questions" (Q86 "Write a difference between paging and segmentation?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q22.** What is the difference between internal and external fragmentation? Which one does paging have, and which one segmentation?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q27); also GeeksforGeeks: "Operating Systems Interview Questions" (Q82) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q23.** Which is visible to the programmer, paging or segmentation? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q24.** Who decides the size of a page, and who decides the size of a segment?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q25.** Which is faster, paging or segmentation? Explain carefully.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q26.** Compare the page table and the segment table.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q27.** Compare pure segmentation and segmented paging.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>


## D. Numericals (segment table translation, address bits)

Rule: valid only if d &lt; limit (offsets 0 to limit − 1); then physical = base + d; otherwise trap. Every answer was checked with a script and by hand.

**Q28.** Segment table: 0 (code) base 2000, limit 1200; 1 (data) base 5000, limit 300; 2 (stack) base 7400, limit 600; 3 (heap) base 3500, limit 800. Translate (0, 450), (2, 120), (1, 350), (3, 799) and (3, 800).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q29.** Using the same table (segment 2: base 7400, limit 600), the logical address (2, 120) maps to:  
(a) 7400 · (b) 7520 · (c) 120 · (d) Trap  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q30.** Using the same table (segment 3: base 3500, limit 800), the logical address (3, 800) gives:  
(a) 4300 · (b) 4299 · (c) A trap · (d) 3500  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q31.** Segment 3 has base 3500 and limit 800. Which physical addresses does it occupy? What is its last valid offset?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q32.** Consider the following segment table: Segment 0: Base 227, Length 598; Segment 1: Base 2200, Length 15; Segment 2: Base 92, Length 102; Segment 3: Base 1325, Length 550; Segment 4: Base 1943, Length 100. Calculate the physical address of the logical address: &lt;1, 10&gt;  
(a) 2210 · (b) 2225 · (c) 2205 · (d) Invalid  
<sub>✅ Seen in a prep list · Source: Testbook: "Segmentation MCQ Quiz" page (Question 4; no exam named on the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q33.** Given the segment table (segment, valid bit V, base, bounds, access): 0: V 1, 219, 600, read/write; 1: V 1, 2300, 14, read/write; 2: V 1, 90, 100, read/exec; 3: V 1, 1327, 580, read/write; 4: V 0, 1952, 96, read. What is the physical address for each virtual address (segment, offset)? a. 0, 430  b. 1, 10  c. 2, 500  d. 3, 400  e. 4, 112  
<sub>✅ Seen in a prep list · Source: University course question sheet: UMass Lowell EECE.4810 Operating Systems, Spring 2018, Lecture 16 "Key Questions" (M. Geiger) (Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q34.** ISRO Scientist CS 2014. Consider the following segment table in segmentation scheme: Segment Id 0: Base 200, Limit 200; Segment Id 1: Base 5000, Limit 1210; Segment Id 2: Base 1527, Limit 498; Segment Id 3: Base 2500, Limit 50. What happens if the logical address requested is - Segment Id 2 and offset 1000?  
(a) Fetches the entry at the physical address 2527 for Segment Id 2 · (b) A trap is generated · (c) Deadlock · (d) Fetches the entry at offset 27 in Segment Id 3  
<sub>✅ Seen in a prep list · Source: Testbook: ISRO Scientist CS 2014 Official Paper question page (correct answer: Option 2, "A trap is generated"); the same question appears in Testbook: "Segmentation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q35.** Same ISRO 2014 table (segment 2: base 1527, limit 498). Where does the logical address (2, 27) go?  
(a) 1527 · (b) 1554 · (c) 2527 · (d) Trap  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q36.** With segmentation, if there are 64 segments and maximum segment size is 512 words; the length of logical address is how many bits  
(a) 12 · (b) 6 · (c) 15 · (d) 9  
<sub>✅ Seen in a prep list · Source: GATE Overflow "segmentation" tag page (question title lists the options; no exam named) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q37.** A system allows 16 segments per process, and the maximum segment size is 4 KB (byte-addressable). How many bits are in a logical address?  
(a) 12 · (b) 14 · (c) 16 · (d) 20  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q38.** With the lesson's table (code at base 2000, limit 1200), the MMU produced physical address 2450. Which segment and offset did the CPU ask for?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q39.** Segmented paging, page size 1 KB (1024 bytes). Segment 1 is 3000 bytes long, and its page table maps page 2 → frame 5. Find the physical address of byte 2100 of segment 1.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>

**Q40.** In segmented paging with 1 KB pages, segment 1 is 3000 bytes long. How many pages does it need, and how much internal fragmentation is there?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>

**Q41.** RAM has free holes of 300 KB, 700 KB and 500 KB (not next to each other). A new segment of 1000 KB arrives. Can it be loaded? What if the OS compacts memory first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q42.** Three users run the same editor. Its code segment is 1200 KB. How much RAM do the code segments take without sharing and with sharing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q43.** Your C program crashes and prints "Segmentation fault". What does it mean? Give common causes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#relevance)</sub>

**Q44.** Does Linux on a 64-bit x86 laptop manage memory with segmentation? Then why is the error called "segmentation fault"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#relevance)</sub>

**Q45.** Explain step by step what happens when this C code runs: int *p = NULL; *p = 5;  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#relevance)</sub>

**Q46.** A buggy pointer in a process tries to write into the process's own code. What happens, and why is that useful?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection)</sub>

**Q47.** How can two processes of the same program share code safely with segmentation?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection)</sub>

**Q48.** A process has 4 segments (0 to 3), and the CPU generates segment number 5. What should happen?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q49.** Interviewer: "Which is used more today, paging or segmentation?"  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>


## F. MCQs (placement test / govt exam style)

Click an option. The correct answer is shown after you choose.

**Q50.** Which of the following memory allocation scheme suffers from External fragmentation?  
(a) Segmentation · (b) Pure demand paging · (c) Swapping · (d) Paging  
<sub>✅ Seen in a prep list · Source: Testbook: "Segmentation MCQ Quiz" page (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation)</sub>

**Q51.** _____________ is an extension of the ideas suggested by the use of relocation limit registers for relocating and bound checking blocks of memory.  
(a) Segmentation · (b) Paging · (c) Partitioning · (d) Overlaying  
<sub>✅ Seen in a prep list · Source: Testbook: "Segmentation MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q52.** Consider a system with Segmented Paging. Which of the following is NOT true about the system?  
(a) Paging is applied on the Segmentation · (b) Segmentation is applied on Paging · (c) Number of entries in the page table of the segment = Number of pages on the segment · (d) All of the above  
<sub>✅ Seen in a prep list · Source: Testbook: "Segmentation MCQ Quiz" page (Question 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>

**Q53.** In pure segmentation, a logical address consists of:  
(a) A page number and an offset · (b) A segment number and an offset · (c) A frame number and an offset · (d) A base and a limit  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q54.** The limit field of a segment-table entry stores:  
(a) The ending physical address of the segment · (b) The length of the segment · (c) The starting physical address of the segment · (d) The page number of the segment  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate)</sub>

**Q55.** A segment has base 4300 and limit 400. The CPU generates offset 400 in this segment. What happens?  
(a) Physical address 4700 is accessed · (b) Physical address 4699 is accessed · (c) A trap is generated · (d) Physical address 4300 is accessed  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical)</sub>

**Q56.** Which statement about segmentation is TRUE?  
(a) All segments of a process have the same size · (b) Segments match logical units of the program and are visible to the programmer · (c) Segmentation has no external fragmentation · (d) An offset may be larger than the limit  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q57.** Paging suffers from ___ fragmentation and segmentation suffers from ___ fragmentation.  
(a) external, internal · (b) internal, external · (c) internal, internal · (d) external, external  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences)</sub>

**Q58.** In segmentation with paging, each segment-table entry points to:  
(a) The first byte of the segment in RAM · (b) The page table of that segment · (c) The TLB · (d) The frame of the first page of the process  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging)</sub>

**Q59.** In segmentation, all segments of a process must be placed next to each other in RAM. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why)</sub>

**Q60.** A "segmentation fault" on 64-bit Linux proves that the OS manages memory with segmentation. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#relevance)</sub>


## G. GATE / Govt corner

Mainly for GATE / ISRO / NIELIT / IBPS SO style exams. Read once.

**Q61.** GATE CS 1995. In a paged segmented scheme of memory management, the segment table itself must have a page table because  
(a) The segment table is often too large to fit in one page · (b) Each segment is spread over a number of pages · (c) Segment tables point to page tables and not to the physical locations of the segment · (d) The processor's description base register points to a page table  
<sub>✅ Seen in a prep list · Source: GATE Overflow Q2594 "GATE CSE 1995 | Question: 1.7" (answer key A); also questions.examside.com (explanation: A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#gate)</sub>

**Q62.** GATE CS 1999. A certain computer system has the segmented paging architecture for virtual memory. The memory is byte addressable. Both virtual and physical address spaces contain 2^16 bytes each. The virtual address space is divided into 8 non-overlapping equal size segments. The memory management unit (MMU) has a hardware segment table, each entry of which contains the physical address of the page table for the segment. Page tables are stored in the main memory and consists of 2 byte page table entries. (a) What is the minimum page size in bytes so that the page table for a segment requires at most one page to store it? Assume that the page size can only be a power of 2.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1999, 5 marks (answer for part a: 128 bytes); parts (b) and (c) are left out here · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#gate)</sub>

**Q63.** ISRO 2015. If there are 32 segments, each size 1 k bytes, then the logical address should have  
(a) 13 bits · (b) 14 bits · (c) 15 bits · (d) 16 bits  
<sub>✅ Seen in a prep list · Source: GATE Overflow Q51212 "ISRO2015-31" (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#gate)</sub>

**Q64.** ISRO Scientist CS 2023. As part of segmentation memory allocation strategy, which of the following assigns segment numbers for various segments of a program like code segment and data segment ?  
(a) Compiler · (b) Assembler · (c) Loader · (d) Linker  
<sub>✅ Seen in a prep list · Source: Testbook question page: "This question was previously asked in ISRO Scientist CS 2023 Official Paper" (correct answer: Option 1, Compiler) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#gate)</sub>

**Q65.** NIELIT 2017 (Dec), Scientific Assistant A. Non-contiguous memory allocation splits program into blocks of memory called ________ that can be loaded in non-adjacent holes in main memory.  
(a) Pages · (b) Frames · (c) Partition · (d) Segments  
<sub>✅ Seen in a prep list · Source: GATE Overflow Q336829 "NIELIT 2017 DEC Scientific Assistant A - Section B: 17" (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#gate)</sub>

