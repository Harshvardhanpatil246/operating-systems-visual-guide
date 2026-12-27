# Lesson 20 Question Bank: Classic Synchronization Problems

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** Name the classic synchronization problems.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q27 "Name the Classic Synchronization Problems") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#what)</sub>

**Q2.** Describe common synchronization problems.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate: "Describe common synchronization problems.") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#what)</sub>

**Q3.** What is the producer-consumer problem?  
<sub>✅ Seen in a prep list · Source: Masai School: "OS interview questions" (the page says its "most asked" picks are its own reading, not company data), Q20 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc)</sub>

**Q4.** What is the dining philosophers problem?  
<sub>✅ Seen in a prep list · Source: Masai School: "OS interview questions" (the page says its "most asked" picks are its own reading, not company data), Q23 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q5.** What is the readers–writers problem?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q6.** Why is the producer–consumer problem also called the bounded-buffer problem?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc)</sub>

**Q7.** Name the three semaphores of the bounded-buffer solution, their initial values and what each one counts.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q8.** In the first readers–writers solution, what are rw_mutex (wrt), mutex and read_count, and their initial values?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q9.** Name two other classic synchronization problems besides the big three.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>


## B. Producer–Consumer: how and why

The most asked of the three. Be able to write the code from memory.

**Q10.** Write the producer and consumer code of the bounded-buffer solution using semaphores.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q11.** What three things can go wrong in the producer–consumer problem without synchronization?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc)</sub>

**Q12.** Why is full initialised to 0 and empty to N?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q13.** Why do we need mutex when empty and full already make the producer and consumer wait?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q14.** What happens if the consumer does wait(mutex) before wait(full)? Explain step by step.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q15.** What happens if the producer does wait(mutex) before wait(empty)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q16.** Does swapping signal(mutex) and signal(full) in the producer cause deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q17.** Buffer size N = 5. At some moment no process is in the middle of an operation and full = 2. What are empty and mutex?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q18.** Give two real-world examples of the producer–consumer pattern.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#relevance)</sub>

**Q19.** Lesson 12 said a pipe needs no extra synchronization but shared memory does. Connect this to producer–consumer.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc)</sub>


## C. Readers–Writers

Know the rule (many readers OR one writer), the first-reader/last-reader trick and who starves.

**Q20.** Write the reader and writer code of the first readers–writers solution.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q21.** Why does only the first reader do wait(rw_mutex), and only the last reader do signal(rw_mutex)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q22.** Why does read_count need its own semaphore (mutex)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q23.** In the first (readers' preference) readers–writers solution, who can starve and why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw-starve)</sub>

**Q24.** What is the difference between the first and the second readers–writers problem?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw-starve)</sub>

**Q25.** Why not just use one simple lock for every reader and writer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q26.** R1 and R2 are reading. Writer W arrives, then reader R3 arrives. In the first solution, who goes next, and what is read_count?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q27.** Give a real-world example of readers–writers, and name a ready-made lock for it.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#relevance)</sub>


## D. Dining Philosophers

The deadlock example. Know why the naive version deadlocks and three fixes.

**Q28.** Write the naive dining philosophers solution with semaphores. Why does it deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q29.** Give three ways to avoid deadlock in the dining philosophers problem.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>

**Q30.** Why does allowing only 4 philosophers at the table prevent deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>

**Q31.** Your friend "fixes" the deadlock by making every philosopher pick up the right chopstick first. Does it work?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>

**Q32.** With 5 philosophers and 5 chopsticks, how many can eat at the same time at most? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q33.** Is a deadlock-free dining philosophers solution automatically starvation-free?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q34.** How does the dining philosophers problem appear in real code?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#relevance)</sub>

**Q35.** Which deadlock condition does the dining philosophers deadlock show, and which fix breaks it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>


## E. Comparison and follow-ups

Questions that check whether you can connect the three problems.

**Q36.** Compare the three classic problems: what is shared, the main danger, and the key semaphores.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#differences)</sub>

**Q37.** Which classic problem is the standard example of deadlock, and which of starvation?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#differences)</sub>

**Q38.** State the general rule the swapped-wait trap teaches.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q39.** Deadlock vs starvation in one line each, with an example from this lesson.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>


## F. MCQs (placement-test and GATE style)

Click an option. Read the explanation even when you are right.

**Q40.** In the bounded-buffer problem with buffer size n, the initial values of mutex, empty and full are:  
(a) 1, 0, n · (b) 1, n, 0 · (c) 0, n, 1 · (d) n, 1, 0  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q41.** A bounded buffer of size 10 currently holds 4 items and no process is inside an operation. The values of full and empty are:  
(a) full = 4, empty = 6 · (b) full = 6, empty = 4 · (c) full = 4, empty = 10 · (d) full = 10, empty = 4  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q42.** In the producer, wait(empty) and wait(mutex) are swapped. What can happen?  
(a) Nothing changes · (b) Deadlock when the buffer is full · (c) The consumer can read an empty buffer · (d) Two producers can write the same slot  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q43.** In the bounded-buffer solution, which semaphore makes the consumer wait when the buffer is empty?  
(a) mutex · (b) empty · (c) full · (d) none; the consumer checks in a loop  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q44.** GATE CS 2014: semaphore n = 0; semaphore s = 1; Producer: while(true) { produce(); semWait(s); addToBuffer(); semSignal(s); semSignal(n); } Consumer: while(true) { semWait(s); semWait(n); removeFromBuffer(); semSignal(s); consume(); } Which one of the following is TRUE?  
(a) The producer will be able to add an item to the buffer, but the consumer can never consume it. · (b) The consumer will remove no more than one item from the buffer. · (c) Deadlock occurs if the consumer succeeds in acquiring semaphore s when the buffer is empty. · (d) The starting value for the semaphore n must be 1 and not 0 for deadlock-free operation.  
<sub>✅ Seen in a prep list · Source: GATE CS 2014 (Set 2), Q31: accepted answer (C) on GATE Overflow (gateoverflow.in/1990) and Testbook · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#gate)</sub>

**Q45.** GATE CS 2018: Consider the following solution to the producer-consumer synchronization problem. The shared buffer size is N. Three semaphores empty, full and mutex are defined with respective initial values of 0, N and 1. Semaphore empty denotes the number of available slots in the buffer, for the consumer to read from. Semaphore full denotes the number of available slots in the buffer, for the producer to write to. The placeholder variables, denoted by P, Q, R and S, in the code below can be assigned either empty or full. The valid semaphore operations are: wait() and signal(). Producer: do { wait (P); wait (mutex); //Add item to buffer; signal (mutex); signal (Q); } while (1); Consumer: do { wait (R); wait (mutex); //consume item from buffer; signal (mutex); signal (S); } while (1); Which one of the following assignments to P, Q, R and S will yield the correct solution?  
(a) P: full, Q: full, R: empty, S: empty · (b) P: empty, Q: empty, R: full, S: full · (c) P: full, Q: empty, R: empty, S: full · (d) P: empty, Q: full, R: full, S: empty  
<sub>✅ Seen in a prep list · Source: GATE CS 2018, Q40: accepted answer (C) on Testbook ("GATE CS 2018 Official Paper") and GATE Overflow (gateoverflow.in/204114) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#gate)</sub>

**Q46.** In the readers–writers problem, which combination is allowed at the same time?  
(a) Two writers · (b) One writer and one reader · (c) Many readers and no writer · (d) One writer and many readers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q47.** In the first (readers' preference) readers–writers solution:  
(a) Only one reader can read at a time · (b) A writer can write while readers read · (c) Writers may starve if readers keep arriving · (d) Readers may starve if writers keep arriving  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw-starve)</sub>

**Q48.** In the first readers–writers solution, the initial values of rw_mutex, mutex and read_count are:  
(a) 0, 0, 1 · (b) 1, 1, 0 · (c) 1, 0, 0 · (d) 0, 1, 1  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q49.** GATE IT 2007: Writer: wait (wrt); writing is performed; signal (wrt). Reader: wait (mutex); readcount = readcount + 1; if readcount = 1 then S1; S2; reading is performed; S3; readcount = readcount - 1; if readcount = 0 then S4; signal (mutex). The values of S1, S2, S3, S4 (in that order) are:  
(a) signal (mutex), wait (wrt), signal (wrt), wait (mutex) · (b) signal (wrt), signal (mutex), wait (mutex), wait (wrt) · (c) wait (wrt), signal (mutex), wait (mutex), signal (wrt) · (d) signal (mutex), wait (mutex), signal (mutex), wait (mutex)  
<sub>✅ Seen in a prep list · Source: GATE IT 2007 (GATE Overflow lists it as Question 56; GeeksforGeeks as Q54): accepted answer (C) on GATE Overflow (gateoverflow.in/3498) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#gate)</sub>

**Q50.** Five philosophers each pick up the left chopstick, then the right one. If all pick up the left chopstick at the same moment, the result is:  
(a) Starvation of exactly one philosopher · (b) Deadlock · (c) Two philosophers eat, the rest wait · (d) Nothing goes wrong  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q51.** GATE CS 1996: A solution to the Dining Philosophers Problem which avoids deadlock is to  
(a) ensure that all philosophers pick up the left fork before the right fork · (b) ensure that all philosophers pick up the right fork before the left fork · (c) ensure that one particular philosopher picks up the left fork before the right fork, and that all other philosophers pick up the right fork before the left fork · (d) None of the above  
<sub>✅ Seen in a prep list · Source: GATE CS 1996, Q2.19: accepted answer (C) on GATE Overflow (gateoverflow.in/2748) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#gate)</sub>

**Q52.** With 5 philosophers and 5 chopsticks, what is the largest number of philosophers that can be allowed at the table at once and still guarantee no deadlock (with the left-then-right rule)?  
(a) 2 · (b) 3 · (c) 4 · (d) 5  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>

**Q53.** With 5 philosophers and 5 chopsticks, the maximum number that can eat simultaneously is:  
(a) 1 · (b) 2 · (c) 3 · (d) 5  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

**Q54.** Which classic problem is mainly used to illustrate deadlock?  
(a) Producer–consumer · (b) Readers–writers · (c) Dining philosophers · (d) Sleeping barber  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#differences)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q55.** In the bounded-buffer solution, full starts at N and empty starts at 0. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-solution)</sub>

**Q56.** Swapping the two wait() calls in the producer can cause deadlock. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q57.** Swapping the two signal() calls in the producer causes deadlock. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#pc-deadlock)</sub>

**Q58.** In the readers–writers problem, only one reader may read at a time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q59.** read_count in the readers–writers solution is a semaphore. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw)</sub>

**Q60.** The first readers–writers solution can starve readers. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#rw-starve)</sub>

**Q61.** Making every philosopher pick up the right chopstick first removes the deadlock. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp-fix)</sub>

**Q62.** A dining philosophers solution that is deadlock-free is always starvation-free. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/20-classic-synchronization-problems/#dp)</sub>

