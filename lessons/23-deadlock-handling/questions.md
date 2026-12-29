# Lesson 23 Question Bank: Deadlock Prevention, Avoidance, Detection, Recovery

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is a deadlock, and how can it be prevented?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions page (Topic 4: Operating Systems, sample question) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q2.** How can deadlocks be prevented or avoided in an operating system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ways)</sub>

**Q3.** How are deadlocks prevented, avoided and handled?  
<sub>✅ Seen in a prep list · Source: Masai School: "OS interview questions" fresher list (Q22) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ways)</sub>

**Q4.** When is a system in a safe state?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q51 "When is a System in a Safe State?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q5.** What is Banker's algorithm? (one-line answer; full numericals in Lesson 24)  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q20 "What is Banker's Algorithm?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q6.** How do you implement a deadlock detection algorithm in an operating system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Cognizant GenC interview questions page (Topic 8: Advanced Technical Questions) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q7.** How can a system recover from a deadlock?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q102 "How can a System Recover from a deadlock?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q8.** What is a wait-for graph?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q9.** What is the ostrich algorithm (deadlock ignorance)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ostrich)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q10.** What factors determine whether a deadlock detection algorithm should be used?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q103 "What factors determine whether a Deadlock Detection Algorithm should be used?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q11.** Why does numbering resources and requesting them only in increasing order prevent deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q12.** Why is mutual exclusion usually not broken to prevent deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q13.** What is the cost of breaking hold and wait by making processes request all resources at the start?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q14.** How is the "no preemption" condition broken, and why does it not work for every resource?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q15.** Why does avoidance need each process's maximum need in advance, and why is that a problem in practice?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q16.** Why is an unsafe state not necessarily a deadlock? Give an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q17.** Why can a cycle not prove deadlock when resources have several instances?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q18.** How is the deadlock detection algorithm different from the safety check of Banker's algorithm?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detect-multi)</sub>

**Q19.** Recovery by resource preemption: what three issues must be handled?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q20.** Why do general-purpose operating systems like Windows and UNIX ignore deadlocks?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ostrich)</sub>


## C. Comparisons

The most asked area. Learn the prevention vs avoidance table perfectly.

**Q21.** What is the difference between deadlock prevention and deadlock avoidance?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#differences)</sub>

**Q22.** Compare prevention, avoidance and detection + recovery on: when the decision is made, information needed, and main cost.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#differences)</sub>

**Q23.** Unsafe state vs deadlock: give three differences.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#differences)</sub>

**Q24.** One instance of each resource vs several instances: which method do you use for avoidance, and which for detection?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#claim)</sub>

**Q25.** Deadlock vs livelock: what is the difference, and how can a deadlock fix create a livelock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>


## D. Numericals and graph problems

Need = Max − Allocation. Safe = a safe sequence exists. Detection uses the current Request. Every answer was checked with a script and by hand.

**Q26.** Suppose a system has 12 magnetic tape drives and at time t0, three processes are allotted tape drives out of their as given below: p0: maximum needs 10, current needs 5; p1: maximum needs 4, current needs 2; p2: maximum needs 9, current needs 2 (current need = currently allocated). At time t0, the system is in safe state. Which of the following is safe sequence so that deadlock is avoided?  
(a) (p0, p1, p2) · (b) (p1, p0, p2) · (c) (p2, p1, p0) · (d) (p0, p2, p1)  
<sub>✅ Seen in a prep list · Source: Testbook: "Detection MCQ Quiz" page (Detection Question 3; also on the Deadlock Handling quiz) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q27.** Same 12-drive system (P0: Max 10, has 5; P1: Max 4, has 2; P2: Max 9, has 2). P2 requests 1 more drive. Should the avoidance algorithm grant it? Show the check.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q28.** 10 instances of one resource. A: Max 7, has 3. B: Max 4, has 2. C: Max 5, has 2. (a) Need and Available? (b) Is the state safe? Give a safe sequence. (c) A asks for 2 more: grant? (d) Instead, C asks for 1 more: grant?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q29.** GATE CSE 2007. A single processor system has three resource types X, Y, and Z, which are shared by three processes. There are 5 units of each resource type. Consider the following scenario, where the column alloc denotes the number of units of each resource type allocated to each process, and the column request denotes the number of units of each resource type requested by a process in order to complete execution. Which of these processes will finish LAST? P0: alloc (1, 2, 1), request (1, 0, 3); P1: alloc (2, 0, 1), request (0, 1, 2); P2: alloc (2, 2, 1), request (1, 2, 0).  
(a) P0 · (b) P1 · (c) P2 · (d) None of the above, since the system is in a deadlock.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2007 (answer C, P2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detect-multi)</sub>

**Q30.** In the GATE 2007 system, suppose P1's request were (0, 2, 2) instead of (0, 1, 2), everything else the same. Run the detection algorithm. Is there a deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detect-multi)</sub>

**Q31.** Textbook example (Silberschatz slides). Resources A = 7, B = 2, C = 6 instances. Allocation: P0 (0,1,0), P1 (2,0,0), P2 (3,0,3), P3 (2,1,1), P4 (0,0,2). Request: P0 (0,0,0), P1 (2,0,2), P2 (0,0,0), P3 (1,0,0), P4 (0,0,2). (a) Is the system deadlocked? (b) Now P2 requests one more C, so P2's request becomes (0,0,1). Deadlocked now? Who?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detect-multi)</sub>

**Q32.** Single-instance resources. P1 holds R1 and waits for R2; P2 holds R2 and waits for R3; P3 holds R3 and waits for R1; P4 holds R4 and waits for nothing. (a) List the wait-for graph edges. (b) Is there a deadlock? (c) What if P3 waited for R4 instead of R1?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q33.** Single-instance R1–R4. P1 holds R1, waits for R3. P2 holds R2, waits for R1. P3 holds R3, waits for R2. P4 holds R4, waits for nothing. (a) Wait-for graph? (b) Deadlock? (c) If the OS aborts exactly one process, which choices end the deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q34.** Three threads each take two locks: T1 takes A then B, T2 takes B then C, T3 takes C then A. Can they deadlock? Fix it with one rule.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ordering)</sub>

**Q35.** Claim-edge graph: R1 is held by P1, P2 has requested R1, and both P1 and P2 have a claim edge to R2 (which is free). (a) P2 requests R2: grant or refuse? (b) If instead P1 requests R2: grant or refuse?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#claim)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q36.** A Java "transfer money" method locks the from-account and then the to-account. Under load, two transfers sometimes freeze forever. Why, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ordering)</sub>

**Q37.** Your application gets an error saying a database transaction was aborted because of a deadlock. What happened, and what should the code do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#relevance)</sub>

**Q38.** A teammate suggests using Banker's algorithm to manage all the locks in your web server. Is that practical?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q39.** Dining philosophers (Lesson 20): which deadlock condition is broken by (a) "always pick up the lower-numbered chopstick first" and (b) "pick up both chopsticks only when both are free, in one step"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q40.** A thread uses tryLock with a timeout: if it cannot get the second lock, it releases the first and tries again later. Which condition does this break, and what new risk appears?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q41.** A deadlock involves three processes: a batch report job that has run 2 hours and is 95% done, an interactive editor the user opened a minute ago, and a low-priority batch log-cleaner that is 10% done and holds few resources. Which would you choose as the victim, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q42.** Your OS runs deadlock detection every time a request cannot be granted, and the system has become slow. What can you change, and what do you lose?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>


## F. MCQs (placement test / IBPS SO / GATE style)

Click an option. The correct answer is shown after you choose.

**Q43.** Which of the following is the guaranteed solution for avoidance of deadlock?  
(a) Semaphore · (b) Monitors · (c) Banker's Algorithm · (d) None of these  
<sub>✅ Seen in a prep list · Source: Testbook: "Prevention MCQ Quiz" page (Prevention Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q44.** Suppose that a system is in unsafe state. Is it possible for the processes to complete their execution without entering a deadlock state? (1) Yes, it is possible that a system in an unsafe state may still allow all processes to complete without deadlock occurring. (2) It is not possible since only one process can be in the critical section at any time. (3) Yes, it is possible that some of the processes can complete their execution.  
(a) 1 only · (b) 2 only · (c) 3 only · (d) 1 and 3  
<sub>✅ Seen in a prep list · Source: Testbook: "Prevention MCQ Quiz" page (Prevention Question 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q45.** Which of the following is/are not true about the deadlock scheme? I. In deadlock avoidance, number the resource uniquely and never requests a lower-numbered resource. II. In deadlock avoidance, the request for the resources is always granted if the resulting state is safe. III. In deadlock prevention, never request a resource after releasing any resource.  
(a) Only II · (b) Only II and III · (c) Only I and III · (d) Only I, II and III  
<sub>✅ Seen in a prep list · Source: Testbook: "Prevention MCQ Quiz" page (Prevention Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#differences)</sub>

**Q46.** Which of the following statements is true? 1. Resources must be allocated to processes at any time in an exclusive manner and not on a shared basis for a deadlock to be possible. 2. A deadlock avoidance algorithm dynamically examines the resource allocation state to ensure that a circular wait condition can never exist. 3. The request for resources is always granted if the resulting state is safe in deadlock prevention.  
(a) Only 1 · (b) Only 2 · (c) Both 1 and 2 · (d) All 1, 2 and 3  
<sub>✅ Seen in a prep list · Source: Testbook: "Prevention MCQ Quiz" page (Prevention Question 14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#differences)</sub>

**Q47.** Which of the following statements is false? 1. The system is in a safe state if there exists a sequence of all the processes such that for each Pi, the resources that Pi can still request can be satisfied by the currently available resources plus the resources held by all Pj with j < i. 2. If the resource allocation graph contains a cycle, it implies that deadlock will definitely occur. 3. In the case of preemption, in a system that selects victims for rollback primarily on the basis of cost factors, starvation may occur, and the selected process can never complete its designated task.  
(a) Only 1 and 2 · (b) Only 2 · (c) Only 3 · (d) All 1, 2 and 3  
<sub>✅ Seen in a prep list · Source: Testbook: "Prevention MCQ Quiz" page (Prevention Question 9; statement 1 condensed: the page text is cut after "where j") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q48.** Which of the following is NOT a requirement for Banker's algorithm to grant a resource request?  
(a) The requested resources must be available. · (b) The system must be in a safe state after granting the request. · (c) The request must not exceed the maximum resources the process can request. · (d) The process must be the only one requesting resources.  
<sub>✅ Seen in a prep list · Source: Testbook: "Avoidance MCQ Quiz" page (Avoidance Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>

**Q49.** The wait-for graph is a deadlock detection algorithm that is applicable when:  
(a) All resources have a single instance · (b) All resources have multiple instances · (c) Every process holds exactly one resource · (d) There is only one process  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Gem Points For IBPS SO (Specialist Officer) – Part -15 (Deadlock -2)" (Deadlock Detection point 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#detection)</sub>

**Q50.** In recovery by resource preemption, resources may always be preempted from the same process. The solution to this starvation is:  
(a) Abort all deadlocked processes · (b) Include the number of rollbacks in the cost factor · (c) Use the ostrich algorithm · (d) Give the victim the highest priority forever  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Gem Points For IBPS SO (Specialist Officer) – Part -15 (Deadlock -2)" (Deadlock Recovery point 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#recovery)</sub>

**Q51.** The disadvantage of a process being allocated all its resources before beginning its execution is:  
(a) Low resource utilization · (b) Circular wait · (c) High CPU speed · (d) Mutual exclusion is removed  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Gem Points For IBPS SO (Specialist Officer) – Part -14 (Deadlock)" (point 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q52.** Banker's algorithm is used for:  
(a) Deadlock prevention · (b) Deadlock avoidance · (c) Deadlock detection · (d) Deadlock recovery  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#ways)</sub>

**Q53.** Numbering all resource types and making every process request them only in increasing order breaks which condition?  
(a) Mutual exclusion · (b) Hold and wait · (c) No preemption · (d) Circular wait  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#prevention)</sub>

**Q54.** Which statement is TRUE?  
(a) Every unsafe state is a deadlock · (b) A safe state can lead to deadlock · (c) A deadlocked state is always an unsafe state · (d) Avoidance needs no information about future requests  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#avoidance)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once. Question text and options copied from the pages named.

**Q55.** GATE CSE 2026 (Set 1), more than one correct. With respect to deadlocks in an operating system, which of the following statements is/are FALSE? (A) Banker's algorithm is used to prevent deadlocks (B) Deadlock formation can be prevented by ensuring that the hold and wait condition is not allowed (C) An assignment edge in a resource allocation graph is marked from a process to a resource (D) A safe state guarantees that all processes can finish without formation of a deadlock  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 1 (MSQ; explanation marks A and C false); GATE Overflow GATE CSE 2026 Set 1 Question 19 (Answer: A;C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q56.** GATE CSE 2022, more than one correct. Which of the following statements is/are TRUE with respect to deadlocks? (A) Circular wait is a necessary condition for the formation of deadlock. (B) In a system where each resource has more than one instance, a cycle in its wait for graph indicates the presence of a deadlock. (C) If the current allocation of resources to processes leads the system to unsafe state, then deadlock will necessarily occur. (D) In the resource-allocation graph of a system, if every edge is an assignment edge, then the system is not in deadlock state.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2022 (MSQ; explanation: A and D true); Testbook GATE CS 2022 page ("Option 1 and option 4 are correct") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q57.** GATE CSE 2008. Which of the following is NOT true of deadlock prevention and deadlock avoidance schemes?  
(a) In deadlock prevention, the request for resources is always granted if the resulting state is safe. · (b) In deadlock avoidance, the request for resources is always granted if the resulting state is safe. · (c) Deadlock avoidance is less restrictive than deadlock prevention. · (d) Deadlock avoidance requires knowledge of resource requirements a priori.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2008 (answer A); also GATE CS 2008 Q70 on electrical4u and an ISRO 2017 version on GATE Overflow (same answer) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q58.** GATE CSE 2000. Which of the following is NOT a valid deadlock prevention scheme?  
(a) Release all resources before requesting a new resource · (b) Number the resources uniquely and never request a lower numbered resource than the last one requested. · (c) Never request a resource after releasing any resource · (d) Request and all required resources be allocated before execution.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2000 (answer C); also Testbook: "Prevention MCQ Quiz" page (Prevention Question 1, answer option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q59.** GATE CSE 2015 (Set 3). Consider the following policies for preventing deadlock in a system with mutually exclusive resources. I. Processes should acquire all their resources at the beginning of execution. If any resource is not available, all resources acquired so far are released. II. The resources are numbered uniquely, and processes are allowed to request for resources only in increasing resource numbers. III. The resources are numbered uniquely, and processes are allowed to request for resources only in decreasing resource numbers. IV. The resources are numbered uniquely. A process is allowed to request only for a resource with resource number larger than its currently held resources. Which of the above policies can be used for preventing deadlock?  
(a) Any one of I and III but not II or IV · (b) Any one of I, III, and IV but not II · (c) Any one of II and III but not I or IV · (d) Any one of I, II, III, and IV  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 3 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q60.** GATE CSE 2010. A system has n resources R0, ..., Rn-1, and k processes P0, ..., Pk-1. The implementation of the resource request logic of each process Pi is as follows: if (i%2==0) { if (i<n) request Ri; if (i+2 < n) request Ri+2; } else { if (i<n) request Rn-i; if (i+2<n) request Rn-i-2; } In which one of the following situations is a deadlock possible?  
(a) n = 40, k = 26 · (b) n = 21, k = 12 · (c) n = 20, k = 10 · (d) n = 41, k = 19  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2010 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q61.** GATE CSE 2025 (Set 2), more than one correct. P = {P1, P2, P3, P4} consists of all active processes in an operating system. R = {R1, R2, R3, R4} consists of single instances of distinct types of resources in the system. The resource allocation graph has the following assignment and claim edges. Assignment edges: R1 → P1, R2 → P2, R3 → P3, R4 → P4 (the assignment edge R1 → P1 means resource R1 is assigned to process P1, and so on for others). Claim edges: P1 → R2, P2 → R3, P3 → R1, P2 → R4, P4 → R2 (the claim edge P1 → R2 means process P1 is waiting for resource R2, and so on for others). Which of the following statement(s) is/are CORRECT? (A) Aborting P1 makes the system deadlock free. (B) Aborting P3 makes the system deadlock free. (C) Aborting P2 makes the system deadlock free. (D) Aborting P1 and P4 makes the system deadlock free.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2025 Set 2 (MSQ; explanation: options C and D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

**Q62.** IBPS SO style fill in the blank. Deadlock prevention is a set of methods ________.  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Gem Points For IBPS SO (Specialist Officer) – Part -14 (Deadlock)" (point 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/23-deadlock-handling/#gate)</sub>

