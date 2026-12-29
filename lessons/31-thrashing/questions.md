# Lesson 31 Question Bank: Thrashing

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 54 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is thrashing?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q6 "What is a Thrashing?"); also IndiaBix OS interview questions (Q4 "What is thrashing?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q2.** What is thrashing, and what causes it to occur?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q3.** What is thrashing, and how does it affect system performance?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q28) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q4.** What is thrashing and how can it be minimized?  
<sub>✅ Seen in a prep list · Source: igmguru: "Operating System Interview Questions" (Intermediate, Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q5.** What is locality of reference and why is it important in memory management?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q80; Q88 asks "What is Locality of Reference?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q6.** What is the working set of a process? What are the working-set window (Δ) and the working set size (WSS)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q7.** In the working-set model, what is the total demand D, and what does the OS do when D > m?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q8.** What is page-fault frequency (PFF) control?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q9.** What is the degree of multiprogramming? Which schedulers control it, and which one helps during thrashing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#graph)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q10.** Explain the vicious cycle of thrashing step by step.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q11.** Why does CPU utilization fall during thrashing, even though the system is extremely busy?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q12.** What mistake did early operating systems make that made thrashing worse?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q13.** Why does a process thrash when it gets fewer frames than its current locality?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q14.** How does the working-set model prevent thrashing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q15.** How does page-fault frequency (PFF) control prevent thrashing?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q16.** How does local page replacement limit thrashing? Does it fully solve it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q17.** Explain swapping in memory management.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q8; its answer warns that too much swapping can cause thrashing) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q18.** How should the working-set window Δ be chosen? What goes wrong if it is too small or too large?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q19.** Will switching from FIFO to LRU page replacement stop thrashing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>


## C. Comparisons

Interviewers love "difference between" questions. Learn the key point of each.

**Q20.** Compare local and global page replacement.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>

**Q21.** Compare the working-set model and page-fault frequency (PFF) control.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>

**Q22.** Thrashing vs deadlock vs starvation: how are they different?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>

**Q23.** Is every page fault a sign of thrashing? What is the difference between normal paging and thrashing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>


## D. Numericals (working set and D vs m)

Working set at t = distinct pages in the last Δ references (t−Δ+1 … t). A reference faults if its page is not in the working set just before it. Every answer was checked with a script and by hand.

**Q24.** A process has the following page-reference pattern: 1, 2, 3, 1, 4, 2, 3, 5. If the working-set window is 4 references, what is the working set immediately after the final reference?  
(a) {1, 2, 3, 4} · (b) {2, 3, 4, 5} · (c) {1, 2, 3, 5} · (d) {1, 2, 4, 5}  
<sub>✅ Seen in a prep list · Source: Testbook: "Thrashing MCQ Quiz" page (Question 1, answer option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q25.** GATE CSE 1992. Let the page reference and the working set window be c c d b c e c e a d and 4, respectively. The initial working set at time t = 0 contains the pages {a, d, e}, where a was referenced at time t = 0, d was referenced at time t = −1, and e was referenced at time t = −2. Determine the total number of page faults and the average number of page frames used by computing the working set at each reference.  
<sub>✅ Seen in a prep list · Source: GATE CSE 1992 (Q12-b, 5 marks): GATE Overflow question 43582, best answer (80 votes): 5 page faults, average 3.2 frames. examside shows "4" and "4" without working; the step-by-step table, our simulator and a hand check all give 5 and 3.2 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#numerical)</sub>

**Q26.** Three processes have working set sizes 4, 5 and 3. RAM has m = 10 frames. (a) What is D? (b) Will the system thrash? (c) The OS suspends the process with the largest working set: which one, and what is the new D? (d) What if m were 15?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q27.** Four processes have working set sizes 6, 4, 9 and 5. RAM has m = 20 frames. (a) What is D? (b) Will the system thrash? (c) If the OS suspends one process, which choices bring D within m, and which one leaves the most free frames?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q28.** A loop references pages 1 2 3 4 1 2 3 4 1 2 3 4 (12 references). Using LRU, how many page faults occur with (a) 3 frames and (b) 4 frames? What are the fault rates? What does this show?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q29.** References at times 1 to 10: 1 2 1 3 2 4 4 4 3 5. Window Δ = 3. Give the working set and WSS at (a) t = 5, (b) t = 8, (c) t = 10.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q30.** References at t = 1 … 12: 1 2 3 1 2 3 7 8 7 8 7 8. Give the working set at t = 12 for Δ = 1, Δ = 4 and Δ = 8. Which Δ is too small, and which is too large?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q31.** References at t = 1 … 7: 5 7 5 8 9 9 8. With a working-set window of 4, what is the working set at t = 7?  
(a) {5, 7, 8, 9} · (b) {8, 9} · (c) {5, 8, 9} · (d) {7, 8, 9}  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q32.** PFF control uses a lower bound of 2% and an upper bound of 8% (page faults per reference). Process A faults at 12%, B at 5%, C at 1%. What does the OS do with each? What if A needs more frames but none are free?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q33.** Your e-commerce application slows down heavily during peak traffic and monitoring shows very high page fault rates. What is likely happening, and what would you do?  
<sub>✅ Seen in a prep list · Source: igmguru: "Operating System Interview Questions" (Scenario-based, Q1; the question's opening is quoted, the ending is condensed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#relevance)</sub>

**Q34.** Your laptop with little RAM becomes very slow when many browser tabs and apps are open, and the disk is busy all the time. Explain what is happening and give two fixes as a user.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#relevance)</sub>

**Q35.** A server shows low CPU utilization and a disk that is busy all the time. A manager says, "The CPU is idle, so let's run more batch jobs on it." What do you answer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#graph)</sub>

**Q36.** Under global page replacement, one memory-hungry program starts thrashing and soon the other programs slow down too. Why? What changes with local replacement?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q37.** On a Linux server, vmstat shows high values in the si and so columns and a high wa value. What does each column mean, and what does this suggest?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#relevance)</sub>


## F. MCQs (placement test / govt exam style)

Click an option. The correct answer is shown after you choose.

**Q38.** Which of the following is a condition that occurs in computer systems when the system spends more time in swapping data between RAM and the hard drive than executing actual tasks?  
(a) Deadlock · (b) Thrashing · (c) Starvation · (d) Fragmentation  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2023 memory-based paper (held 28 January 2024; Adda247 PDF, Q44, Ans (b)); the paper has a fifth option, (e) Bottleneck, left out here because this bank shows four options · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q39.** The working set model is used in memory management to implement the concept of:  
(a) Thrashing · (b) Segmentation · (c) Principle of locality · (d) Paging  
<sub>✅ Seen in a prep list · Source: Testbook: "Thrashing MCQ Quiz" page (Questions 2, 6, 11, 14, answer option 3; two copies have a fifth option "None of the above/More than one of the above") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q40.** Which of the following techniques to handle thrashing allows the system to be thrashing free?  
(a) Working Set Model · (b) Page Fault Frequency · (c) Both 1 and 2 · (d) None of the above  
<sub>✅ Seen in a prep list · Source: Testbook: "Thrashing MCQ Quiz" page (Questions 3 and 13, answer option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>

**Q41.** Thrashing  
(a) is a natural consequence of virtual memory systems · (b) can always be avoided by swapping · (c) always occurs on large computers · (d) None of these  
<sub>✅ Seen in a prep list · Source: Testbook: "Thrashing MCQ Quiz" page (Questions 4, 7, 12, answer option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what)</sub>

**Q42.** Thrashing can be avoided if  
(a) the pages, belonging to the working set of the programs, are in main memory · (b) the speed of CPU is increased · (c) the speed of CPU is decreased. · (d) None of these  
<sub>✅ Seen in a prep list · Source: Testbook: "Thrashing MCQ Quiz" page (Questions 5, 8, 15, answer option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset)</sub>

**Q43.** In page-fault frequency control, a process's page-fault rate goes above the upper bound. The OS should:  
(a) Take some frames away from it · (b) Give it more frames · (c) Admit more processes · (d) Do nothing  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q44.** Which of the following does NOT help reduce thrashing?  
(a) Suspending (swapping out) some processes · (b) Adding more RAM · (c) Increasing the degree of multiprogramming · (d) Using the working-set model  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes)</sub>

**Q45.** With which kind of page replacement can a thrashing process NOT take frames from other processes?  
(a) Global replacement · (b) Local replacement · (c) FIFO replacement · (d) Optimal replacement  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#differences)</sub>

**Q46.** Which pair of observations most strongly suggests thrashing?  
(a) High CPU utilization and low disk activity · (b) Low CPU utilization and very high paging (disk) activity · (c) High CPU utilization and high network traffic · (d) Low CPU utilization and an idle disk  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#graph)</sub>


## G. GATE / Govt corner

Mainly for GATE / ISRO / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q47.** GATE CSE 1997. Thrashing  
(a) Reduces page I/O · (b) Decreases the degree of multiprogramming · (c) Implies excessive page I/O · (d) Improves the system performance  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (1 mark, answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q48.** GATE CSE 1997. Locality of reference implies that the page reference being made by a process  
(a) Will always be to the page used in the previous page reference · (b) Is likely to be to one of the pages used in the last few page references · (c) Will always be to one of the pages existing in memory · (d) Will always lead to a page fault  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (1 mark, answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q49.** GATE CSE 1995. The principle of locality justifies the use of  
(a) Interrupts · (b) DMA · (c) Polling · (d) Cache Memory  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1995 (1 mark, answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q50.** GATE CSE 1991. The LRU page-replacement policy may cause thrashing for some type of programs. *(True / False)*  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1991 (2 marks, True/False, answer TRUE) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q51.** GATE CSE 2005. Increasing the RAM of a computer typically improves performance because:  
(a) Virtual Memory increases · (b) Larger RAMs are faster · (c) Fewer page faults occur · (d) Fewer segmentation faults occur  
<sub>✅ Seen in a prep list · Source: GATE CSE 2005 (Q22, also ISRO 2015 Q36): GATE Overflow question 1358, best answer (101 votes): C; examside lists it as GATE CSE 2005 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q52.** GATE CSE 1990. Match the pairs. List I: (A) Critical region (B) Wait/Signal (C) Working set (D) Deadlock. List II: (p) Hoare's monitor (q) Mutual exclusion (r) Principle of locality (s) Circular wait.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1990 (2 marks, answer A-q, B-p, C-r, D-s) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q53.** ISRO SDSC 2024. When a process is operating in low memory allocation and has high page fault rate, this process spends lot of time in  
(a) Running state · (b) Pending state · (c) Blocked state · (d) Ready state  
<sub>✅ Seen in a prep list · Source: ISRO SDSC 2024, Scientific Assistant (CS), Q18: GATE Overflow question 553196 (answer C marked) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

**Q54.** ISRO 2013. Which of the following are the likely causes of thrashing?  
(a) Page size was very small. · (b) There are too many users connected to the system. · (c) Least recently used policy is used for page replacement. · (d) First in First out policy is used for page replacement.  
<sub>✅ Seen in a prep list · Source: ISRO 2013, Q54: GATE Overflow question 44400 (selected answer A, 11 votes; some commenters argued for "too many users") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#gate)</sub>

