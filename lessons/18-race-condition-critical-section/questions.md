# Lesson 18 Question Bank: Race Condition and Critical Section

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is a race condition, and how can it be avoided?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q2.** What is a Critical Section?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q58) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q3.** What is mutual exclusion, and why is it important in process synchronization?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q17) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q4.** Define the term Bounded Waiting.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q65) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q5.** What is the progress requirement of a critical-section solution?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q6.** What is synchronization, and why is it needed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q7.** What are the entry section, exit section and remainder section?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q8.** What is the critical section problem?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q9.** What does "atomic" mean? Is count++ atomic?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q10.** What is a "lost update"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>


## B. Why / how and differences: interview follow-ups

Questions interviewers ask after the definition.

**Q11.** What are the solutions to the Critical Section Problem?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q66) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q12.** What are the issues related to concurrency?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q71) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#relevance)</sub>

**Q13.** Name the Synchronization Techniques.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q59) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q14.** Explain with the three machine steps why two threads doing count++ can give a wrong result.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q15.** Can a race condition happen on a single-core CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q16.** Two threads only READ a shared variable and never change it. Is there a race condition?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q17.** Why are race conditions hard to find and debug?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#relevance)</sub>

**Q18.** Why is disabling interrupts not a general solution to the critical section problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q19.** Why should a critical section be kept as short as possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q20.** Race condition vs critical section vs mutual exclusion: what is the difference?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#differences)</sub>

**Q21.** Progress vs bounded waiting: what is the difference?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#differences)</sub>


## C. Scenarios: apply the idea

Real-world situations. Find the shared data, the critical section and what goes wrong.

**Q22.** A joint bank account has ₹1000. Person A withdraws ₹300 and Person B withdraws ₹200 at the same moment. Each request does: read balance, subtract, write balance. What final balances are possible? Which one is correct?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#realworld)</sub>

**Q23.** A train has one seat left. Two booking requests arrive at the same time and both get a ticket. Explain what happened and how to prevent it.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#realworld)</sub>

**Q24.** An e-commerce site has 1 phone left in stock. Two customers click "Buy" together and both orders succeed. Name the problem, the shared data and the critical section.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#realworld)</sub>

**Q25.** A website counts visitors with a shared variable. Two threads each handled 1000 visits and did visits++ for each, but the counter shows 1987. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q26.** In this function, which lines form the critical section? (1) read amount from user; (2) b = balance; (3) if (b >= amount) balance = b − amount; (4) print the receipt.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q27.** Your teammate fixes a race by putting the whole program (including file downloads and printing) inside one critical section. Is this a good idea?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q28.** Two processes share a variable turn (0 or 1). A process enters only when turn equals its own number, and sets turn to the other process when it leaves. Process 0 has finished its work and will never enter again. What happens to Process 1, and which requirement is violated?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>


## D. Numericals: possible final values

Split every statement into load → compute → store. The final value is what the LAST store writes. Checked by a program that tries every order.

**Q29.** count = 50. Thread T1 and thread T2 each run count++ once, with no synchronization. What final values are possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q30.** x = 10. T1 runs x = x + 5 and T2 runs x = x − 3, concurrently. List all possible final values of x.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q31.** count = 0. Three threads each run count++ once. What are the minimum and maximum possible final values?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q32.** x = 1. T1 runs x = x + 1 and T2 runs x = x * 2, concurrently (load → compute → store). Which set lists ALL possible final values?  
(a) 3 and 4 only · (b) 2, 3 and 4 · (c) 2 and 4 only · (d) 1, 2, 3 and 4  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q33.** count = 0. T1 runs count++, T2 runs count++, T3 runs count−−, concurrently. List all possible final values.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q34.** count = 5. T1 runs count = count + 2 and T2 runs count = count * 3, concurrently (load → compute → store). How many distinct final values are possible?  
(a) 2 · (b) 3 · (c) 4 · (d) 5  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q35.** count = 0. Two threads each run count++ TWICE (a loop of 2), with no synchronization. What are the minimum and maximum possible final values?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q36.** The following two functions F1 and F2 that share a variable X, Y with an initial value 10 execute concurrently. F1() { Y = X – 5; S = 5 × Y; } F2() { Y = 5 × X; S = Y – 5; } Find the sum of the distinct values that S can possibly take after the execution? (Each statement is atomic; X stays 10.)  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interleave)</sub>

**Q37.** A mutex protects a critical section that takes 8 ms to execute. Four threads require this critical section once each. Ignoring other overhead, what is the minimum serialized time?  
(a) 8 milliseconds · (b) 16 milliseconds · (c) 24 milliseconds · (d) 32 milliseconds  
<sub>✅ Seen in a prep list · Source: Testbook: "Critical Section MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>


## E. MCQs: placement-test pattern

Quick objective questions. Click an option.

**Q38.** A situation where several processes access and manipulate the same data concurrently and the outcome of the execution depends on the particular order in which access takes place is called  
(a) Stack overflow · (b) Aging · (c) Race Condition · (d) Buffer overflow  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q39.** Which of the following conditions must be satisfied to solve the critical section problem?  
(a) Semaphore, mutex, and locks · (b) Mutual exclusion, progress, and bounded waiting · (c) Priority inversion, deadlock, and throughput · (d) Starvation, fairness, and scheduling  
<sub>✅ Seen in a prep list · Source: Testbook: "Critical Section MCQ Quiz" page (Question 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q40.** To avoid the race condition, the number of processes that may be simultaneously inside their critical section is  
(a) 6 · (b) 8 · (c) 1 · (d) 0  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q41.** Suppose P, Q and R are co-operating processes satisfying Mutual Exclusion condition. Then if the process Q is executing in its critical section then  
(a) ‘P’ executes in critical section · (b) ‘R’ executes in critical section · (c) Neither ‘P’ nor ‘R’ executes in their critical section · (d) Both ‘P’ and ‘R’ executes in critical section  
<sub>✅ Seen in a prep list · Source: Testbook: "Mutual Exclusion MCQ Quiz" page (Question 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q42.** Mutual exclusion problem occurs  
(a) Between two disjoint processes that do not interact · (b) Among processes that share resources · (c) Among processes that do not use the same resource · (d) Between two processes that uses different resources of different machine  
<sub>✅ Seen in a prep list · Source: Testbook: "Critical Section MCQ Quiz" page (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q43.** A process creates four threads that execute concurrently and share the same global variable. If all threads update the variable without synchronization, what is the main risk?  
(a) Incorrect final variable value · (b) Automatic process termination · (c) Permanent memory allocation · (d) Guaranteed sequential execution  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q44.** Which of the following is free from race condition?  
(a) Preemptive kernels · (b) Non-preemptive kernels · (c) Monolithic kernels · (d) None of the above · (undefined) More than one of the above  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q45.** If three threads are trying to share a single object at the same time which condition will arise in the scenario?  
(a) Race condition · (b) Recursion · (c) Time-lapse · (d) Critical situation  
<sub>✅ Seen in a prep list · Source: Testbook: "Race Condition MCQ Quiz" page (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q46.** Disabling interrupts during the critical section is NOT a suitable general solution mainly because:  
(a) It is too slow on a single CPU · (b) It does not work on multiprocessor systems · (c) It violates bounded waiting on a single CPU · (d) Interrupts cannot be disabled by hardware  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q47.** Which part of a process's code does NOT access shared data and can run at the same time as another process's critical section?  
(a) Entry section · (b) Critical section · (c) Exit section · (d) Remainder section  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>


## F. GATE previous-year questions

Question text and options copied from the exam pages; the accepted answer was seen on the source page named under each question.

**Q48.** GATE CS 1998: When the result of a computation depends on the speed of the processes involved there is said to be  
(a) Cycle stealing · (b) Race condition · (c) A time clock · (d) A deadlock  
<sub>✅ Seen in a prep list · Source: GATE CS 1998: examside question page (answer B shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q49.** GATE CS 1996: A critical section is a program segment  
(a) Which should run in certain specified amount of time · (b) Which avoids deadlocks · (c) Where shared resources are accessed · (d) Which must be enclosed by a pair of semaphore operations, P and V  
<sub>✅ Seen in a prep list · Source: GATE CS 1996: examside question page (answer C shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q50.** GATE CS 1987: A critical region is:  
(a) One which is enclosed by a pair of P and V operations on semaphores · (b) A program segment that has not been proved bug-free · (c) A program segment that often causes unexpected system crashes · (d) A program segment where shared resources are accessed  
<sub>✅ Seen in a prep list · Source: GATE CS 1987: examside question page (answer D shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q51.** GATE CS 2015 (Set 1): The following two functions P1 and P2 that share a variable B with an initial value of 2 execute concurrently. P1( ) { C = B - 1; B = 2 * C; } P2( ) { D = 2 * B; B = D - 1; } The number of distinct values that B can possibly take after the execution is ________.  
<sub>✅ Seen in a prep list · Source: GATE CS 2015 Set 1: examside question page ("Correct answer is 3") and Testbook question page (answer 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q52.** GATE CS 2019: Consider three concurrent processes P1, P2 and P3 as shown below, which access a shared variable D that has been initialized to 100. P1: D = D + 20; P2: D = D - 50; P3: D = D + 10. The processes are executed on a uniprocessor system running a time-shared operating system. If the minimum and maximum possible values of D after the three processes have completed execution are X and Y respectively, then the value of Y – X is ____.  
<sub>✅ Seen in a prep list · Source: GATE CS 2019: GATE Overflow question 302825 and Testbook question page (answer 80) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q53.** GATE CS 2024 (Set 1): Consider the following two threads T1 and T2 that update two shared variables a and b. Assume that initially a = 1 and b = 1. Though context switching between threads can happen at any time, each statement of T1 or T2 is executed atomically without interruption. T1: a = a + 1; b = b + 1; T2: b = 2 * b; a = 2 * a; Which one of the following options lists all the possible combinations of values of a and b after both T1 and T2 finish execution?  
(a) (a = 4, b = 4); (a = 3, b = 3); (a = 4, b = 3) · (b) (a = 3, b = 4); (a = 4, b = 3); (a = 3, b = 3) · (c) (a = 4, b = 4); (a = 4, b = 3); (a = 3, b = 4) · (d) (a = 2, b = 2); (a = 2, b = 3); (a = 3, b = 4)  
<sub>✅ Seen in a prep list · Source: GATE CS 2024 Set 1: examside question page (answer A shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q54.** GATE CS 2016 (Set 2): Consider the following two-process synchronization solution. Process 0: Entry: loop while (turn == 1); (critical section) Exit: turn = 1; Process 1: Entry: loop while (turn == 0); (critical section) Exit: turn = 0; The shared variable turn is initialized to zero. Which one of the following is TRUE?  
(a) This is a correct two-process synchronization solution. · (b) This solution violates mutual exclusion requirement. · (c) This solution violates progress requirement. · (d) This solution violates bounded wait requirement.  
<sub>✅ Seen in a prep list · Source: GATE CS 2016 Set 2: Testbook question page ("Option 3: This solution violates progress requirement") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>

**Q55.** GATE CS 2010: Consider the methods used by processes P1 and P2 for accessing their critical sections whenever needed, as given below. The initial values of shared boolean variables S1 and S2 are randomly assigned. Method used by P1: while (S1 == S2); Critical Section; S1 = S2; Method used by P2: while (S1 != S2); Critical Section; S2 = not(S1); Which one of the following statements describes the properties achieved?  
(a) Mutual exclusion but not progress · (b) Progress but not mutual exclusion · (c) Neither mutual exclusion nor progress · (d) Both mutual exclusion and progress  
<sub>✅ Seen in a prep list · Source: GATE CS 2010: examside question page (answer A shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q56.** count++ is a single atomic operation, so it is safe to use from two threads. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#race)</sub>

**Q57.** A race condition can happen even on a computer with only one CPU core. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q58.** If all threads only read a shared variable and none writes it, there is no harmful race condition. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#why)</sub>

**Q59.** Disabling interrupts is a complete solution to the critical section problem on multiprocessor systems. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#interrupts)</sub>

**Q60.** A solution that gives mutual exclusion is always a correct critical-section solution. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q61.** Bounded waiting guarantees that a process that has asked to enter its critical section will not starve. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#requirements)</sub>

**Q62.** The remainder section is where a process updates the shared data. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#cs)</sub>

**Q63.** If a program with a race condition gave the correct answer in 10 test runs, the race condition is not there. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/18-race-condition-critical-section/#relevance)</sub>

