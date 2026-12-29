# Lesson 29 Question Bank: Virtual Memory, Demand Paging, Page Fault

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is virtual memory in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic Q8); also GeeksforGeeks: "Operating Systems Interview Questions" (Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#what)</sub>

**Q2.** What is virtual memory, and how does it work?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q23) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#what)</sub>

**Q3.** How does virtual memory work, and what are its benefits?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Cognizant GenC interview questions page (Computer Science Fundamentals, sample question 3; third-party prep site) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#why)</sub>

**Q4.** What is demand paging, and how does it work?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced Q1); also GeeksforGeeks: "Operating Systems Interview Questions" (Q10 "What is demand paging and how it works?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q5.** What is demand paging, and how does it improve system performance?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q25) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q6.** What is a page fault, and how is it handled by the operating system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q26) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q7.** What is a lazy swapper? Why do textbooks say "pager" is more accurate?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q8.** What is the valid–invalid bit in a page table?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q9.** What is pure demand paging?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q10.** What is copy-on-write?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#cow)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Write down the advantages of virtual memory.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q89 "Write down the advantages of Virtual Memory.") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#why)</sub>

**Q12.** What are the disadvantages (costs) of virtual memory?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#what)</sub>

**Q13.** What is locality of reference and why is it important in memory management?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q80 "What is locality of reference and why is it important in memory management?"; also Q88) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q14.** Why must the instruction be restarted after a page fault?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q15.** Why does the OS first check whether the reference is valid? What happens if it is not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q16.** What does the faulting process do while its page is being read from the disk? What does the CPU do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q17.** What happens if there is no free frame when a page fault occurs?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q18.** Is a page fault an error? Explain.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>

**Q19.** Explain swapping in memory management. How does it help, and how is it different from demand paging?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate Q8 "Explain swapping in memory management."); also GeeksforGeeks: "Operating Systems Interview Questions" (Q26 "How does Swapping result in better memory management?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>


## C. Comparisons

Know the difference in one clear line each.

**Q20.** Swapping vs demand paging: compare what moves, who does it and when.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>

**Q21.** What is the difference between a minor (soft) and a major (hard) page fault?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>

**Q22.** Page fault vs segmentation fault: what is the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>

**Q23.** Valid–invalid bit vs dirty bit: what does each one tell the OS?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>


## D. Numericals: effective access time and page fault counts

EAT = (1 − p) × memory access time + p × page fault service time. Convert every time to the same unit first. Every answer was checked with a script and by hand.

**Q24.** How is performance calculated in virtual memory? Write the formula and explain each term.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q90 "How is performance calculated in Virtual Memory?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q25.** Memory access time = 200 ns, page fault service time = 8 ms, and 1 access in 1,000 causes a page fault. Find the effective access time and the slowdown. (Example from the UIC / Silberschatz notes.)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q26.** Memory access time = 200 ns, page fault service time = 8 ms. What is the largest page fault rate that keeps the slowdown below 10 %?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#reverse)</sub>

**Q27.** GATE CS 2011. Let the page fault service time be 10 ms in a computer with average memory access time being 20 ns. If one page fault is generated for every 10^6 memory accesses, what is the effective access time for the memory?  
(a) 21 ns · (b) 30 ns · (c) 23 ns · (d) 35 ns  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2011 (answer B, 30 ns); also GATE Overflow Q2122 (GATE CSE 2011 Q20, best answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q28.** GATE CS 2000. Suppose the time to service a page fault is on the average 10 milliseconds, while a memory access takes 1 microsecond. Then a 99.99% hit ratio results in average memory access time of  
(a) 1.9999 milliseconds · (b) 1 millisecond · (c) 9.999 microseconds · (d) 1.9999 microseconds  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2000 (answer D); also GATE Overflow Q669 (GATE CSE 2000 Q2.22, answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q29.** GATE CS 2018. Consider a process executing on an operating system that uses demand paging. The average time for a memory access in the system is M units if the corresponding memory page is available in memory, and D units if the memory access causes a page fault. It has been experimentally measured that the average time taken for a memory access in the process is X units. Which one of the following is the correct expression for the page fault rate experienced by the process?  
(a) (D − M) / (X − M) · (b) (X − M) / (D − M) · (c) (D − X) / (D − M) · (d) (X − M) / (D − X)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2018 (answer B); also Testbook GATE CS 2018 official paper question page (answer option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#reverse)</sub>

**Q30.** GATE CS 1998. If an instruction takes i microseconds and a page fault takes an additional j microseconds, the effective instruction time if on the average a page fault occurs every k instruction is:  
(a) i + (j/k) · (b) i + j · k · (c) (i + j)/k · (d) (i + j) · k  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1998 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#reverse)</sub>

**Q31.** The page table is held in registers. It takes 1000 ms to service a page fault and 10 ms to access memory. What is the effective access time for a page fault rate of 0.01?  
(a) 19.9 ms · (b) 10.9 ms · (c) 9.99 ms · (d) 0.99 ms  
<sub>✅ Seen in a prep list · Source: Testbook: "Demand Paging MCQ Quiz" page (Question 11; wording condensed, numbers, options and answer match the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q32.** In a computer if the page fault service time is 10 ms and average memory access time is 30 ns. If one page fault is generated for every 10^6 memory accesses. What is the effective access time for the memory?  
(a) 21 ns approximate · (b) 25 ns approximate · (c) 30 ns approximate · (d) 40 ns approximate  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Fault MCQ Quiz" page (Question 3; the page prints 10^6 as "106") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q33.** Memory access time = 100 ns. Page fault service time = 5 ms. One access in 10,000 causes a page fault. (a) Effective access time? (b) How many times slower than a normal access? (c) The largest page fault rate for a slowdown below 10 %, as "1 fault in N accesses"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q34.** A memory access takes 1 µs and a page fault takes 10 ms to service. The hit ratio (page found in RAM) is 99.9 %. What is the effective access time?  
(a) 1.999 µs · (b) 10.999 µs · (c) 11.1 µs · (d) 100 µs  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q35.** Memory access time = 200 ns, page fault service time = 8 ms. To keep the slowdown below 20 %, the page fault rate must be less than about:  
(a) 1 fault in 199,995 accesses · (b) 1 fault in 399,990 accesses · (c) 1 fault in 40,000 accesses · (d) 1 fault in 1,000 accesses  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#reverse)</sub>

**Q36.** Memory access = 100 ns. A page fault takes 8 ms if the victim page is clean and 20 ms if it is dirty (it must be written back first). 30 % of victims are dirty. The page fault rate is 0.00001. Find the effective access time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q37.** Spot the mistake: for "20 ns memory access, 10 ms page fault service, 1 fault per 10^6 accesses", a student writes EAT = (1 − 10^-6) × 20 + 10^-6 × 10 ≈ 20 ns. What went wrong, and what is the correct answer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>

**Q38.** GATE CS 1995. The address sequence generated by tracing a particular program executing in a pure demand paging system with 100 records per page with 1 free main memory frame is recorded as follows. What is the number of page faults? 0100, 0200, 0430, 0499, 0510, 0530, 0560, 0120, 0220, 0240, 0260, 0320, 0370  
(a) 13 · (b) 8 · (c) 7 · (d) 10  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1995 (answer C, 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q39.** Pure demand paging with enough free frames (no page is ever thrown out). Reference string: 3, 5, 3, 7, 5, 9, 3. How many page faults, and what is the page fault rate?  
(a) 3 faults, rate 3/7 · (b) 4 faults, rate 4/7 · (c) 7 faults, rate 1 · (d) 4 faults, rate 4/3  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q40.** You are playing a big game. When you reach level 2 for the first time, the game stutters for a moment. Explain what the OS is doing, step by step.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q41.** Your laptop becomes very slow when you open 50 Chrome tabs, and the disk light stays busy. Explain this with virtual memory terms. What would help?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q42.** A C program dereferences a NULL pointer. Does a page fault happen? What does the OS do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#differences)</sub>

**Q43.** A parent process calls fork(), and the child immediately calls exec(). How does copy-on-write save time and memory? What if the child first changes one global variable?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#cow)</sub>

**Q44.** On a Linux server, how can you see how much swap is used and how many page faults a program causes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q45.** Why are page faults handled by the OS in software and not fully by the hardware?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>


## F. MCQs (placement test / Govt style)

Click an option. The correct answer is shown after you choose.

**Q46.** Name the technique which is used to load pages in memory only as they are needed. This technique is used in virtual memory system.  
(a) Contest switch · (b) Demand paging · (c) Swapping · (d) Thrashing  
<sub>✅ Seen in a prep list · Source: Testbook: "Demand Paging MCQ Quiz" page (Question 4, options copied as on the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q47.** what of the following is a lazy swapper?  
(a) Demand paging · (b) segment paging · (c) Fragmentation · (d) buddy system  
<sub>✅ Seen in a prep list · Source: Testbook: "Demand Paging MCQ Quiz" page (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q48.** Which of the following techniques allows execution of programs large than the size of physical memory?  
(a) DMA · (b) Demand paging · (c) Buffering · (d) Thrashing  
<sub>✅ Seen in a prep list · Source: Testbook: "Demand Paging MCQ Quiz" page (Question 6); also Testbook: "Virtual Memory MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#what)</sub>

**Q49.** Page fault occurs when ________.  
(a) The page is in main memory · (b) The page is not in main memory · (c) The page has an address, which cannot be loaded · (d) The page is not in cache memory  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Fault MCQ Quiz" page (Question 15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q50.** Increasing the RAM of a computer typically improves performance because  
(a) Virtual memory increase · (b) Larger RAMs are faster · (c) Fewer page faults occur · (d) Fewer segmentation fault occurs  
<sub>✅ Seen in a prep list · Source: Testbook: "Virtual Memory MCQ Quiz" page (Question 8); also Testbook: "Page Fault MCQ Quiz" page (Question 6) and the GeeksforGeeks memory-management quiz (question 3; that page shows no answer key) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q51.** Decreasing the RAM of a computer typically leads to which of the following outcomes?  
(a) Virtual memory increases. · (b) Page faults increases. · (c) Page faults decreases. · (d) Segmentation faults occur.  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Fault MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld)</sub>

**Q52.** A page table entry has its valid–invalid bit set to "i". Which statement is correct?  
(a) The page is in RAM and can be used directly · (b) The page is not in RAM right now, or is not part of the process; using it causes a page fault · (c) The page has been modified and must be written back · (d) The page is read-only  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand)</sub>

**Q53.** Which is the correct order of steps when a valid page fault is handled?  
(a) Read page from disk → trap to OS → find free frame → update page table → restart · (b) Trap to OS → check reference → find free frame → read page from disk → update page table → restart instruction · (c) Trap to OS → update page table → read page from disk → restart instruction · (d) Find free frame → trap to OS → restart instruction → read page from disk  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault)</sub>

**Q54.** In EAT = (1 − p) × memory access time + p × page fault service time, p is:  
(a) The page number · (b) The page fault rate · (c) The page size · (d) The number of frames  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q55.** GATE CS 2001. Which of the following statements is false?  
(a) Virtual memory implements the translation of a program's address space into physical memory address space · (b) Virtual memory allows each program to exceed the size of the primary memory · (c) Virtual memory increases the degree of multiprogramming. · (d) Virtual memory reduces the context switching overhead.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2001 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q56.** GATE CS 1999 (more than one correct). Which of the following is/are advantage of virtual memory? (A) Faster access to memory on an average. (B) Processes can be given protected address spaces. (C) Linker can assign addresses independent of where the program will be loaded in physical memory. (D) Programs larger than the physical memory size can be run.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1999 (answer B and D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q57.** GATE CS 1995. In a virtual memory system the address space specified by the address lines of the CPU must be __________ than the physical memory size and __________ than the secondary storage size.  
(a) smaller, smaller · (b) smaller, larger · (c) larger, smaller · (d) larger, larger  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1995 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q58.** GATE CS 2001. Where does the swap space reside?  
(a) RAM · (b) Disk · (c) ROM · (d) On-chip cache  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2001 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q59.** GATE CS 2005. What is the swap space in the disk used for?  
(a) Saving temporary html pages · (b) Saving process data · (c) Storing the super-block · (d) Storing device drivers  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2005 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q60.** GATE CS 1997. Locality of reference implies that the page reference being made by a process  
(a) Will always be to the page used in the previous page reference · (b) Is likely to be to one of the pages used in the last few page references · (c) Will always be to one of the pages existing in memory · (d) Will always lead to a page fault  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q61.** GATE CS 1995. The principle of locality justifies the use of  
(a) Interrupts · (b) DMA · (c) Polling · (d) Cache Memory  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1995 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q62.** GATE CS 1997. Dirty bit for a page in a page table  
(a) Helps avoid unnecessary writes on a paging device · (b) Helps maintain LRU information · (c) Allows only read on a page · (d) None of the above.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (answer A); the same question is on Testbook: "Demand Paging MCQ Quiz" page (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

**Q63.** IBPS SO IT Officer Mains 2022 (memory-based). Dirty bit is used to identify which of the following? (a) Pages that are modified in memory but not written to disk (b) Pages that are currently in use in memory (c) Pages that are swapped out to disk (d) Pages that are read-only in memory (e) Pages that are not loaded in memory  
<sub>✅ Seen in a prep list · Source: Adda247: IBPS SO IT Officer Mains 2022 memory-based paper (exam held 29 January 2023), Q54, answer (a). Memory-based = recalled by candidates, not the official paper · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#gate)</sub>

