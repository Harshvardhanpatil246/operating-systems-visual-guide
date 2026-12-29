# Lesson 30 Question Bank: Page Replacement: FIFO, LRU, Optimal

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 66 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What do you mean by page replacement in an operating system?  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q2.** When exactly does the OS run a page replacement algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q3.** What is a reference string?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q4.** Define page hit, page fault, hit ratio and page fault rate.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q5.** What is a victim page?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q6.** What is FIFO page replacement? Give an example.  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>

**Q7.** What is the Optimal (OPT) page replacement algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal)</sub>

**Q8.** What is LRU page replacement?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q9.** What is Belady's anomaly?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q98 "What is Belady's Anomaly?"); also BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#belady)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q10.** Why does Optimal page replacement not find use in any OS?  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews); also Testbook: "Optimal Replacement Policy MCQ Quiz" page (Q1: "mainly a theoretical benchmark") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q11.** If Optimal cannot be implemented, why do we study it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q12.** Why is LRU usually better than FIFO? Is it always better?  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q13.** Why does FIFO suffer from Belady's anomaly while LRU and Optimal do not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#belady)</sub>

**Q14.** What is a stack algorithm? Name two.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q15.** What is a Clock (or Second Chance) page replacement algorithm?  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q16.** Why is exact LRU hard to implement? How can it be implemented?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q17.** What is the page replacement algorithm used in modern operating systems?  
<sub>✅ Seen in a prep list · Source: BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q18.** Do the first loads into empty frames count as page faults?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>

**Q19.** Increasing the RAM of a computer typically improves performance because:  
(a) Virtual memory increases · (b) Larger RAMs are faster · (c) Fewer page faults occur · (d) Fewer segmentation faults occur  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement Policy MCQ Quiz" page (Q6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#relevance)</sub>


## C. Numericals: count the page faults

Draw the table: one column per request, one row per frame, and an H/F row. Count the first loads into empty frames as faults unless the question says otherwise.

**Q20.** FIFO with 3 frames, initially empty. Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?  
(a) 17 · (b) 14 · (c) 16 · (d) 15  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement MCQ Quiz" page (Q6); same question on Testbook: "Page Replacement Policy MCQ Quiz" page (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>

**Q21.** Optimal with 3 frames on the same string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?  
(a) 10 · (b) 7 · (c) 9 · (d) 8  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement Policy MCQ Quiz" page (Q13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal)</sub>

**Q22.** LRU with 3 frames on the same string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?  
(a) 9 · (b) 10 · (c) 12 · (d) 15  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q23.** FIFO with 3 frames, initially empty. Page sequence: A, B, C, D, A, B, E, A, B, C, D, E. Number of page faults?  
(a) 8 · (b) 10 · (c) 9 · (d) 7  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement MCQ Quiz" page (Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>

**Q24.** Three frames, initially empty. Reference string: 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3. Number of page faults with LRU?  
(a) 8 · (b) 9 · (c) 10 · (d) 11  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement Policy MCQ Quiz" page (comprehension Q5; wording condensed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q25.** Same string 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3 with 3 empty frames. Number of page faults with Optimal?  
(a) 6 · (b) 7 · (c) 8 · (d) 9  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement Policy MCQ Quiz" page (comprehension Q4; wording condensed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal)</sub>

**Q26.** Same string 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3 with 3 empty frames. When page 5 is referenced for the first time, which page is replaced under FIFO, LRU and Optimal respectively?  
(a) 4, 1, 3 · (b) 4, 3, 1 · (c) 1, 4, 3 · (d) 2, 1, 3  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement Policy MCQ Quiz" page (comprehension Q3; wording condensed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q27.** LRU with 3 frames, initially empty. Reference string: 5, 1, 2, 3, 4, 3, 2, 3, 1, 2, 4, 3. Number of page faults?  
(a) 7 · (b) 8 · (c) 9 · (d) 10  
<sub>✅ Seen in a prep list · Source: Testbook: "Least Recently Used MCQ Quiz" page (Q7); same on Testbook: "Page Replacement Policy MCQ Quiz" page (Q10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q28.** LRU with 3 frames. Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2. Total page faults?  
(a) 10 · (b) 8 · (c) 9 · (d) 11  
<sub>✅ Seen in a prep list · Source: Testbook: "Least Recently Used MCQ Quiz" page (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q29.** LRU with 3 frames. Pages 1 and 2 are already in memory (1 was loaded before 2). Reference order: 1, 2, 4, 5, 2, 1, 2, 4. Number of page faults?  
(a) 3 · (b) 5 · (c) 4 · (d) None of these  
<sub>✅ Seen in a prep list · Source: Testbook: "Least Recently Used MCQ Quiz" page (Q14; wording condensed) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru)</sub>

**Q30.** Optimal with 3 frames. Reference string: 1, 2, 3, 4, 2, 1, 5, 2, 4. Number of page faults?  
(a) 7 · (b) 5 · (c) 8 · (d) 6  
<sub>✅ Seen in a prep list · Source: Testbook: "Optimal Replacement Policy MCQ Quiz" page (Q9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal)</sub>

**Q31.** FIFO with 4 frames, initially empty. The system accesses 50 distinct pages in some order, then the same 50 pages in reverse order. Number of page faults?  
(a) 96 · (b) 100 · (c) 97 · (d) 92  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement MCQ Quiz" page (Q13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>

**Q32.** Reference string 4, 1, 2, 4, 3, 1, 5, 2, 4, 1 with 3 empty frames. Find the page faults with FIFO, LRU and Optimal. What surprises you?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q33.** On Belady's string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, find the faults with LRU and with Optimal for 3 frames and for 4 frames. Does either show Belady's anomaly?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q34.** A reference string uses 6 different pages. The process has 6 frames (or more), all empty at the start. With ANY replacement algorithm, how many page faults happen?  
(a) 0 · (b) 6 · (c) It depends on the algorithm · (d) It depends on the length of the string  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>


## D. Differences: compare two things

Interviewers love "what is the difference between X and Y".

**Q35.** Compare FIFO, LRU and Optimal page replacement.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#differences)</sub>

**Q36.** What is the difference between LRU and LFU?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q37.** What are LFU and MFU page replacement?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q38.** How is Second Chance (Clock) different from plain FIFO?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>

**Q39.** What happens when a clean page and when a dirty page is chosen as the victim?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx)</sub>


## E. Scenario and real-world questions

Apply the idea to a real situation.

**Q40.** Design an LRU cache with a fixed capacity where get(key) and put(key, value) both run in O(1). Which data structures do you use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#relevance)</sub>

**Q41.** A page holds a variable that was initialised at the very start of the program and is used all the time. Which algorithm may throw this page out, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>

**Q42.** Use a study desk with room for 3 books to explain FIFO, LRU and Optimal to a friend.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why)</sub>


## F. Quick MCQ and true/false checks

Typical one-mark questions from placement and bank-IT tests.

**Q43.** Which page replacement algorithm has the lowest page faults?  
(a) FIFO · (b) Least Recently Used · (c) Optimal Page Replacement · (d) LIFO  
<sub>✅ Seen in a prep list · Source: Testbook: "Least Recently Used MCQ Quiz" page (Q2; the page has a 5th option "None of the above") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q44.** Which replacement algorithm requires future information about page references?  
(a) FIFO · (b) LRU · (c) Second chance · (d) Optimal  
<sub>✅ Seen in a prep list · Source: Testbook: "Optimal Replacement Policy MCQ Quiz" page (Q7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal)</sub>

**Q45.** Which statement describes Belady's anomaly?  
(a) Increasing the number of frames always reduces page faults · (b) LRU always causes more page faults than FIFO · (c) Optimal sometimes causes more page faults than FIFO · (d) Increasing the number of frames can increase page faults, as seen in FIFO but not in LRU  
<sub>✅ Seen in a prep list · Source: Testbook: "Page Replacement MCQ Quiz" page (Q2; options condensed, the page has a 5th option about thrashing) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#belady)</sub>

**Q46.** The LRU page replacement algorithm suffers from Belady's anomaly. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare)</sub>

**Q47.** With FIFO, every reference string shows Belady's anomaly. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#belady)</sub>

**Q48.** In FIFO page replacement, a page hit moves that page to the back of the queue. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo)</sub>


## G. GATE / Govt corner

Mainly for GATE / ISRO / UGC NET / IBPS SO / RBI / NABARD / SEBI. Questions copied from the exam papers. Read once.

**Q49.** GATE CS 1992. Which page replacement policy sometimes leads to more page faults when size of memory is increased?  
(a) Optimal · (b) LRU · (c) FIFO · (d) None of these  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1992 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q50.** GATE CS 1997. Dirty bit for a page in a page table  
(a) Helps avoid unnecessary writes on a paging device · (b) Helps maintain LRU information · (c) Allows only read on a page · (d) None of the above.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q51.** GATE CS 2001. Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will  
(a) Always decrease the number of page faults. · (b) Always increase the number of page faults. · (c) Sometimes increase the number of page faults. · (d) Never affect the number of page faults.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2001 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q52.** GATE CS 2002. The optimal page replacement algorithm will select the page that.  
(a) Has not been used for the longest time in the past. · (b) Will not be used for the longest time in the future. · (c) Has been used least number of times. · (d) Has been used most number of times.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2002 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q53.** GATE CS 2007. A process has been allocated 3 page frames. Assume that none of the pages of the process are available in the memory initially. The process makes the following sequence of page references (reference string): 1, 2, 1, 3, 7, 4, 5, 6, 3, 1. If optimal page replacement policy is used, how many page faults occur for the above reference string?  
(a) 7 · (b) 8 · (c) 9 · (d) 10  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2007 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q54.** GATE CS 2007. A process has been allocated 3 page frames. Assume that none of the pages of the process are available in the memory initially. The process makes the following sequence of page references (reference string): 1, 2, 1, 3, 7, 4, 5, 6, 3, 1. Least Recently Used (LRU) page replacement policy is a practical approximation to optimal page replacement. For the above reference string, how many more page faults occur with LRU than with the optimal page replacement policy?  
(a) 0 · (b) 1 · (c) 2 · (d) 3  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2007 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q55.** GATE CS 2007. A virtual memory system uses First In First Out (FIFO) page replacement policy and allocates a fixed number of frames to a process. Consider the following statements: P: Increasing the number of page frames allocated to a process sometimes increases the page fault rate. Q: Some programs do not exhibit locality of reference. Which one of the following is TRUE?  
(a) Both P and Q are true, and Q is the reason for P · (b) Both P and Q are true, but Q is not the reason for P. · (c) P is false, but Q is true · (d) Both P and Q are false.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2007 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q56.** GATE CS 2009. In which one of the following page replacement policies, Belady's anomaly may occur?  
(a) FIFO · (b) Optimal · (c) LRU · (d) MRU  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2009 (answer A); also on GATE Overflow as GATE CSE 2009 Q9 = ISRO 2016 Q52 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q57.** GATE CS 2010. A system uses FIFO policy for page replacement. It has 4 page frames with no pages loaded to begin with. The system first accesses 100 distinct pages in some order and then accesses the same 100 pages but now in the reverse order. How many page faults will occur?  
(a) 196 · (b) 192 · (c) 197 · (d) 195  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2010 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q58.** GATE CS 2012. Consider the virtual page reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 on a demand paged virtual memory system running on a computer system that has main memory size of 3 page frames which are initially empty. Let LRU, FIFO and OPTIMAL denote the number of page faults under the corresponding page replacement policy. Then  
(a) OPTIMAL < LRU < FIFO · (b) OPTIMAL < FIFO < LRU · (c) OPTIMAL = LRU · (d) OPTIMAL = FIFO  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2012 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q59.** GATE CS 2014 (Set 1). Assume that there are 3 page frames which are initially empty. If the page reference string is 1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6, the number of page faults using the optimal replacement policy is______________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 1 (numerical answer 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q60.** GATE CS 2014 (Set 3). A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 3 (numerical answer 6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q61.** GATE CS 2015 (Set 1). Consider a main memory with five page frames and the following sequence of page references: 3, 8, 2, 3, 9, 1, 6, 3, 8, 9, 3, 6, 2, 1, 3. Which one of the following is true with respect to page replacement policies First In First Out (FIFO) and Least Recently Used (LRU)?  
(a) Both incur the same number of page faults · (b) FIFO incurs 2 more page faults than LRU · (c) LRU incurs 2 more page faults than FIFO · (d) FIFO incurs 1 more page faults than LRU  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 1 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q62.** GATE CS 2016 (Set 2). In which one of the following page replacement algorithms it is possible for the page fault rate to increase even when the number of allocated frames increases?  
(a) LRU (Least Recently Used) · (b) OPT (Optimal Page Replacement) · (c) MRU (Most Recently Used) · (d) FIFO (First In First Out)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2016 Set 2 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q63.** GATE CS 2017 (Set 1). Recall that Belady's anomaly is that the page-fault rate may increase as the number of allocated frames increases. Now, consider the following statements: S1: Random page replacement algorithm (where a page chosen at random is replaced) suffers from Belady's anomaly. S2: LRU page replacement algorithm suffers from Belady's anomaly. Which of the following is CORRECT?  
(a) S1 is true, S2 is true · (b) S1 is true, S2 is false · (c) S1 is false, S2 is true · (d) S1 is false, S2 is false  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2017 Official Paper Shift 1 page (exact text, answer option 2); answer also on questions.examside.com: GATE CSE 2017 Set 1 (B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q64.** GATE CS 2022. Consider a demand paging system with four page frames (initially empty) and LRU page replacement policy. For the following page reference string 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1 the page fault rate, defined as the ratio of number of page faults to the number of memory accesses (rounded off to one decimal place) is ______.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2022 (numerical answer 0.6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q65.** ISRO CSE 2025. Consider the following reference strings and assume 3 frames are available, then the number of page faults that occur using Optimal page replacement algorithm is: 6, 0, 5, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 5, 2  
(a) 15 Page Faults · (b) 9 Page Faults · (c) 12 Page Faults · (d) 8 Page Faults  
<sub>✅ Seen in a prep list · Source: GATE Overflow: ISRO CSE 2025 Q56 (accepted user answer D; no official key shown) and Testbook: "Optimal Replacement Policy MCQ Quiz" page (same string, answer 8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

**Q66.** UGC NET CSE June 2026. For the reference string: (given that number of frames is 3) 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 for the optimal page replacement algorithm, which of the following will represent the hit ratio?  
(a) 11/20 · (b) 10/20 · (c) 9/20 · (d) 12/20  
<sub>✅ Seen in a prep list · Source: GATE Overflow: UGC NET CSE June 2026 Paper 2 Q66 (answer shown: A) and Testbook: "Optimal Replacement Policy MCQ Quiz" page (Q12, same question, 11/20) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#gate)</sub>

