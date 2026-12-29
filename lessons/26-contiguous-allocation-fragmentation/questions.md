# Lesson 26 Question Bank: Contiguous Allocation & Fragmentation

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is fragmentation in memory?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic Q10); also GeeksforGeeks: "Operating Systems Interview Questions" (Q24 "What is Fragmentation?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q2.** What is the difference between internal and external fragmentation?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q27); also GeeksforGeeks: "Operating Systems Interview Questions" (Q82) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q3.** Define compaction.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q84 "Define Compaction.") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q4.** What is contiguous memory allocation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#why)</sub>

**Q5.** What is fixed (static) partitioning?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q6.** What is variable (dynamic) partitioning?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#variable)</sub>

**Q7.** What is a hole in memory management?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#variable)</sub>

**Q8.** Define first fit, best fit, worst fit and next fit.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q9.** Why does fixed partitioning mainly cause internal fragmentation, while variable partitioning causes external fragmentation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q10.** Why is compaction possible only when relocation is dynamic (execution-time binding)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q11.** Why is compaction expensive?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q12.** Which placement algorithm is generally better: first fit, best fit or worst fit? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q13.** Is best fit always the best? Why or why not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q14.** What is the idea behind worst fit, and does it work well?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q15.** What are the advantages and disadvantages of contiguous memory allocation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#why)</sub>

**Q16.** Why do non-contiguous methods like paging and segmentation exist?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q17.** Can fixed partitioning also show external fragmentation? Explain with an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>


## C. Comparisons

The most asked area. Learn the internal vs external table perfectly.

**Q18.** Compare internal and external fragmentation on: where the waste is, cause, where it happens, and fix.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q19.** Compare fixed and variable partitioning.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#differences)</sub>

**Q20.** Compare first fit, best fit and worst fit on search time and leftover hole.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#differences)</sub>

**Q21.** Contiguous vs non-contiguous allocation: what is the difference?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#differences)</sub>

**Q22.** First fit vs next fit: what is the difference, and why does next fit exist?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>


## D. Numericals (placement and fragmentation)

First check: fixed partitions (one process each, leftover wasted) or variable holes (leftover stays a hole)? Place processes in the given order. Every answer was checked with a simulator and by hand.

**Q23.** GATE CSE 2015 (Set 2). Consider six memory partitions of sizes 200 KB, 400 KB, 600 KB, 500 KB, 300 KB and 250 KB, where KB refers to kilobyte. These partitions need to be allotted to four processes of sizes 357 KB, 210 KB, 468 KB and 491 KB in that order. If the best fit algorithm is used, which partitions are NOT allotted to any process?  
(a) 200 KB and 300 KB · (b) 200 KB and 250 KB · (c) 250 KB and 300 KB · (d) 300 KB and 400 KB  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 2 (answer A); also Testbook: "First Fit MCQ Quiz" page Q4 (Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q24.** GATE CSE 2026 (Set 2). Consider contiguous allocation of physical memory to processes using variable partitioning scheme. Suppose there are 8 holes in the memory of sizes 20 KB, 4 KB, 25 KB, 18 KB, 7 KB, 9 KB, 15 KB, and 12 KB. Assume that no two holes are adjacent. Two processes P1 of size 16 KB and P2 of size 9 KB arrive in that order, and they are allocated memory using the best-fit technique. After allocating space to P1 and P2, the number of holes of size less than 8 KB is ____. (answer in integer) Note: 1K = 2¹⁰  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 2 (correct answer 3); also Testbook: "Best Fit MCQ Quiz" page Q1 (answer 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q25.** GATE CSE 1996. A 1000 Kbyte memory is managed using variable partitions but no compaction. It currently has two partitions of sizes 200 Kbytes and 260 Kbytes respectively. The smallest allocation request in Kbytes that could be denied is for  
(a) 151 · (b) 181 · (c) 231 · (d) 541  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1996 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q26.** GATE CSE 1994. Consider the following heap (figure) in which blank regions are not in use and hatched region are in use. [Figure, in increasing address order: 50 in use, 150 free, 300 in use, 350 free, 600 in use.] The sequence of requests for blocks of sizes 300, 25, 125, 50 can be satisfied if we use  
(a) either first fit or best fit policy (any one) · (b) first fit but not best fit policy · (c) best fit but not first fit policy · (d) None of the above  
<sub>✅ Seen in a prep list · Source: GATE Overflow Q2467: GATE CSE 1994 Question 1.24 (best answer: B); the figure on that page is described here in words · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q27.** ISRO CS 2018. A computer has 1000 K of main memory. The jobs arrive and finish in the sequence Job 1 requiring 200 K arrives Job 2 requiring 350 K arrives Job 3 requiring 300 K arrives Job 1 finishes Job 4 requiring 120 K arrives Job 5 requiring 150 K arrives Job 6 requiring 80 K arrives Among best fit and first fit, which performs better for this sequence?  
(a) First fit · (b) Best fit · (c) Both perform the same · (d) None of the above  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: ISRO CS 2018 Question 67 (answer A); the same sequence is GATE CSE 1995 (5-mark subjective, listed on examside) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q28.** A free list contains three memory areas of sizes 6 KB, 15 KB and 12 KB. The next three memory requests are for 10 KB, 2 KB and 14 KB. Which of the memory allocation strategy that would be able to accommodate all the three requests?  
(a) Best Fit · (b) Worst Fit · (c) Next Fit · (d) First Fit  
<sub>✅ Seen in a prep list · Source: Testbook: "Best Fit MCQ Quiz" page (Question 3, Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q29.** Consider five memory partitions of fixed size 100 KB, 260 KB, 60 KB, 180 KB, and 30 KB. The partitions are required to be allotted to four processes P1, P2, P3 and P4 of sizes 180 KB, 20 KB, 120 KB, and 130 KB in the given order by using the first-fit algorithm. Find the process to which none of the partition has been allotted?  
(a) P1 · (b) P2 · (c) P3 · (d) P4  
<sub>✅ Seen in a prep list · Source: Testbook: "Best Fit MCQ Quiz" page (Question 5, Option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q30.** Consider six memory partitions of fixed size 300 KB, 400 KB, 450 KB, 500 KB, 200 KB and 250 KB. The partitions are required to be allotted to four processes of sizes 200 KB, 420 KB, 220 KB and 230 KB in the given order. If the next fit algorithm is used, which partitions are not allotted to any process?  
(a) 200 KB and 300 KB · (b) 200 KB and 400 KB · (c) 450 KB and 500 KB · (d) 250 KB and 400 KB  
<sub>✅ Seen in a prep list · Source: Testbook: "First Fit MCQ Quiz" page (Question 3, Option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q31.** Consider six memory partitions of size 250KB, 470KB, 600 KB, 500 KB, 300KB, and 410 KB where KB refers to kilobyte. These partitions need to be allotted to four processes of sizes 350 KB, 200 KB , 468 KB and 480 KB in that order. Which partitions are not allotted to any process when we use best fit and worst fit algorithm?  
(a) Best fit: 600KB, 300KB · Worst fit: 250KB, 300KB, 410KB · (b) Best fit: 250KB, 300KB · Worst fit: 450 KB, 300KB, 250KB · (c) Best fit: 450KB, 300 KB · Worst fit:300KB, 410 KB · (d) Best fit: 600KB, 500 KB · Worst fit: 250 KB, 300 KB, 410KB  
<sub>✅ Seen in a prep list · Source: Testbook: "Worst Fit MCQ Quiz" page (Question 2, Option 1; on the page each option has a line break where "·" is shown, and option 2 says "450 KB" as printed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q32.** Given memory partitions in order as: P1: 100k, P2: 500k, P3: 800k, P4: 300k, P5: 600k. How would WORST FIT algorithms place processes(in order) requiring sizes respectively: 212k, 417k, 112k, and 426k? NOTE: The space left after filling the hole is not used by any other process.  
(a) P3, P5, P3, P2 · (b) P2, P5, P3, 426k waits · (c) P3, P5, P2, 426k waits · (d) P4, P2, P5, P3  
<sub>✅ Seen in a prep list · Source: Testbook: "Worst Fit MCQ Quiz" page (Question 5, Option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q33.** Consider free memory blocks of sizes 100 KB, 500 KB, 200 KB, 300 KB and 600 KB, in that order. Four processes request 212 KB, 417 KB, 112 KB and 426 KB, respectively. Using Best-Fit allocation, how many of the four processes can be allocated successfully, assuming allocated portions are removed from their selected blocks?  
(a) 1 · (b) 2 · (c) 3 · (d) 4  
<sub>✅ Seen in a prep list · Source: Testbook: "Contiguous Allocation MCQ Quiz" page (Question 3, Option 4); also Testbook: "Worst Fit MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q34.** The available main memory for loading processes is 64 MB which is divided into fixed number of partitions each of size 8 MB. If the processes of size 6MB, and 4MB are loaded into memory what is the percentage of the internal fragmentation?  
(a) 42.5% · (b) 37.5% · (c) 57.5% · (d) 62.45%  
<sub>✅ Seen in a prep list · Source: Testbook: "First Fit MCQ Quiz" page (Question 15, Option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q35.** Consider 80 MB RAM divided into 8 partitions of fixed and equal sizes. If the following processes request memory. What is the total memory wastage by using the most optimal memory allocation? P1 requests 8 MB, P2 requests 9 MB, P3 requests 5 MB, P4 requests 3 MB, P5 requests 10 MB, P6 requests 12 MB, P7 requests 6 MB, P8 requests 4 MB.  
<sub>✅ Seen in a prep list · Source: Testbook: "First Fit MCQ Quiz" page (Question 14, answer 25) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q36.** Holes (in address order): 100, 500, 200, 300, 600 KB. Processes in order: 212, 417, 112, 426 KB. A leftover stays a smaller hole. Place them with first fit, best fit and worst fit. Which processes wait?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q37.** Same numbers as above (100, 500, 200, 300, 600 KB; processes 212, 417, 112, 426 KB), but these are FIXED partitions (one process each). Place them with first, best and worst fit, and find the total internal fragmentation for each.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q38.** Free holes (in address order): 300, 400, 100, 150 KB. Processes in order: 140, 80, 260, 340 KB. A leftover stays a smaller hole. Place them with first fit, best fit and worst fit. Which processes wait?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical)</sub>

**Q39.** A 1200 KB memory is managed using variable partitions but no compaction. It currently has three partitions of sizes 100 KB, 200 KB and 300 KB. What is the smallest allocation request (in KB) that could be denied?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q40.** Use the GATE 2026 holes (20, 4, 25, 18, 7, 9, 15, 12 KB, variable partitioning) and the same P1 = 16 KB, P2 = 9 KB, but with WORST fit. How many holes are smaller than 8 KB afterwards?  
(a) 1 · (b) 2 · (c) 3 · (d) 4  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q41.** Fixed partitions of 10 MB, 20 MB and 30 MB hold processes of 8 MB, 15 MB and 22 MB (one each, first fit, in that order). Find the internal fragmentation in MB and as a percentage of the 60 MB.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q42.** A system has 150 KB free, in two holes of 100 KB and 50 KB, but a 120 KB process cannot be loaded. What is the problem? Give two fixes, and the condition and cost of one of them.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#variable)</sub>

**Q43.** An embedded controller always runs the same 4 tasks whose sizes are known in advance. Is fixed partitioning a reasonable choice? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q44.** Explain internal and external fragmentation with a parking analogy.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q45.** In C, a large malloc() fails even though the total free heap is enough. Why? Why can't the C library simply compact the heap?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#relevance)</sub>

**Q46.** Interviewer: "If best fit leaves the smallest hole, why don't all systems simply use it?"  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q47.** What is compaction refers to  
(a) a technique for overcoming internal fragmentation · (b) a paging technique · (c) a technique for overcoming external fragmentation · (d) a technique for compressing the data  
<sub>✅ Seen in a prep list · Source: Testbook: "Contiguous MCQ Quiz" page (Question 4, Option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q48.** Best fit and worst fit techniques suffer from ______ and its solution is ______.  
(a) Internal Fragmentation & linking · (b) External Fragmentation & Swapping · (c) Internal Fragmentation & compaction · (d) External Fragmentation & compaction  
<sub>✅ Seen in a prep list · Source: Testbook: "Worst Fit MCQ Quiz" page (Question 14, Option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q49.** Consider the following statements: (i) Contiguous memory allocation suffers from external as well as internal memory fragmentation. (ii) Non-contiguous memory allocation does not suffer from external fragmentation. Which of the following statement/s is/are TRUE?  
(a) (i) only · (b) (ii) only · (c) Both · (d) Neither  
<sub>✅ Seen in a prep list · Source: Testbook: "Contiguous MCQ Quiz" page (Question 8, Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#differences)</sub>

**Q50.** Among all memory management techniques ______ is simple to implement little operating system overhead.  
(a) Fixed partitioning · (b) Simple Paging · (c) Virtual memory paging · (d) Simple segmentation  
<sub>✅ Seen in a prep list · Source: Testbook: "Contiguous Allocation MCQ Quiz" page (Question 15, Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q51.** Which of the following process allocation method assign the first partition that is big enough to the process is called as  
(a) first fit · (b) best fit · (c) worst fit · (d) all of these  
<sub>✅ Seen in a prep list · Source: Testbook: "Worst Fit MCQ Quiz" page (Question 4, Option 1); also Testbook: "First Fit MCQ Quiz" page (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q52.** Which of the following statements regarding the Best Fit memory allocation strategy is true?  
(a) Best Fit may cause excessive fragmentation by creating many small unusable holes. · (b) Best Fit always allocates memory faster since it searches the larger free partition. · (c) Best Fit prefers allocating memory at the start of the memory block list. · (d) Best Fit merges adjacent free partitions soon after allocation.  
<sub>✅ Seen in a prep list · Source: Testbook: "Best Fit MCQ Quiz" page (Question 2, Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q53.** In which of the below phenomenon, memory is wasted?  
(a) Compaction · (b) Fragmentation · (c) Multiplexing · (d) Thrashing  
<sub>✅ Seen in a prep list · Source: Testbook: "Contiguous Allocation MCQ Quiz" page (Question 5, Option 2; the page has a fifth option "Paging" and spells option 1 "Campaction") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation)</sub>

**Q54.** Internal fragmentation mainly occurs in:  
(a) Variable (dynamic) partitioning · (b) Fixed (static) partitioning · (c) Compaction · (d) Segmentation  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed)</sub>

**Q55.** Which placement algorithm leaves the LARGEST leftover hole?  
(a) First fit · (b) Best fit · (c) Worst fit · (d) Next fit  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

**Q56.** Compaction is possible only when:  
(a) Addresses are bound at compile time · (b) Addresses are bound at load time · (c) Relocation is dynamic, done at execution time · (d) The system uses fixed partitions  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q57.** Free holes (in address order) are 10 KB, 30 KB and 20 KB. A request for 15 KB arrives. Using best fit, which hole is used?  
(a) 10 KB · (b) 30 KB · (c) 20 KB · (d) The request cannot be placed  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q58.** GATE CSE 2020. Consider allocation of memory to a new process. Assume that none of the existing holes in the memory will exactly fit the process’s memory requirement. Hence, a new hole of smaller size will be created if allocation is made in any of the existing holes. Which one of the following statement is TRUE?  
(a) The hole created by first fit is always larger than the hole created by next fit. · (b) The hole created by worst fit is always larger than the hole created by first fit. · (c) The hole created by best fit is never larger than the hole created by first fit. · (d) The hole created by next fit is never larger than the hole created by best fit.  
<sub>✅ Seen in a prep list · Source: GATE Overflow Q333220: GATE CSE 2020 Question 11 (best answer: C); examside shows the same options in a different order (its answer B is this option C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q59.** GATE CSE 1991. State whether the following statement TRUE or FALSE. The best-fit techniques for memory allocation ensures the memory will never be fragmented. *(True / False)*  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1991 (answer FALSE) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q60.** IBPS SO IT Officer Mains 2025 (memory-based). External fragmentation is commonly associated with which memory allocation technique? (a) Contiguous memory allocation (b) Paging (c) Segmentation with paging (d) Non-contiguous memory allocation (e) Virtual memory  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2025 (held 09 November 2025), memory-based paper PDF published by Adda247, Q7 (Ans. a). Memory-based = recalled by candidates, not an official paper · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q61.** NIC Scientist B 2020. Contiguous memory allocation having variable size partition suffers from:  
(a) External Fragmentation · (b) Internal Fragmentation · (c) Both External and Internal Fragmentation · (d) None of the options  
<sub>✅ Seen in a prep list · Source: Testbook: NIC Scientist B Official Paper (Held On: 22 Nov, 2020) question page (Option 1; the page notes the question was dropped and marks were given to all) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#gate)</sub>

**Q62.** State the 50-percent rule. If 600 blocks are allocated under first fit, about how many blocks are lost, and what fraction of memory is that?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction)</sub>

**Q63.** Which statement matches the standard textbook result on placement algorithms?  
(a) Worst fit is better than first fit and best fit · (b) First fit and best fit are better than worst fit in speed and storage utilization · (c) Best fit is always faster than first fit · (d) All three are always equal  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits)</sub>

