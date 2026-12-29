# Lesson 22 Question Bank: Deadlock and its 4 Necessary Conditions

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is meant by deadlock?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic) Q6; also GeeksforGeeks: "Operating Systems Interview Questions" Q74 "What is a Deadlock?" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>

**Q2.** What are the (four necessary) conditions for deadlock?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic) Q7; also GeeksforGeeks: "Operating Systems Interview Questions" Q70; placementpreparation.io: "Operating System Interview Questions for Freshers" Q13; placementpreparation.io: Deloitte interview questions page (Technical Round, Topic 6: Operating Systems) ("Coffman's conditions"); Masai School: OS interview questions Q21 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q3.** Explain the concept of deadlock in operating systems, with an example.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Deloitte interview questions page (Technical Round, Topic 6: Operating Systems): "Explain the concept of deadlock in operating systems." · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>

**Q4.** Explain the Resource Allocation Graph (RAG).  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" Q73 "Explain the Resource Allocation Graph (RAG)." · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q5.** What is a deadlock, and how can it be prevented? (Give the idea in 2–3 lines; details are in Lesson 23.)  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions page (Technical Round, Topic 4: Operating Systems): "What is a deadlock, and how can it be prevented?" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q6.** What is a resource, and what is an instance of a resource?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q7.** What are the three steps in which a process uses a resource?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q8.** What is the difference between a request edge and an assignment edge in a resource allocation graph?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q9.** What is livelock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q10.** Why are the four conditions called "necessary" conditions? What happens if one of them does not hold?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q11.** Does a cycle in a resource allocation graph always mean a deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#cycle)</sub>

**Q12.** Why does a cycle mean deadlock when every resource has only one instance?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#cycle)</sub>

**Q13.** How do you check whether a resource allocation graph with multi-instance resources is deadlocked?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#cycle)</sub>

**Q14.** Two threads take locks A and B in opposite order. Why does the program deadlock only sometimes, and why is that dangerous?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#code)</sub>

**Q15.** Can a single thread deadlock? What happens if a non-recursive mutex is locked twice by the same thread?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" Q99 (non-recursive mutex locked twice); also questions.examside.com: GATE CSE 2017 Set 1 (answer x = 1, y = 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#code)</sub>

**Q16.** Why is "circular wait" said to include "hold and wait"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q17.** A process waiting for a disk read is blocked. Is that a deadlock? What is the difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>


## C. Comparisons

Deadlock vs starvation is a very common follow-up.

**Q18.** What is the difference between deadlock and starvation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>

**Q19.** Is every deadlock a starvation? Is every starvation a deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>

**Q20.** Deadlock vs livelock: how are they different?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>

**Q21.** Mutual exclusion appears in Lesson 18 (critical section) and in the deadlock conditions. Is it good or bad?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>

**Q22.** Which statement about starvation and deadlock is TRUE?  
(a) Starvation always involves a circular wait · (b) In starvation, other processes may keep making progress · (c) Aging is used to recover from deadlock · (d) A deadlock ends by itself when the load reduces  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>


## D. Numericals (minimum instances, maximum processes, largest k)

Model: requests one at a time; a process with its full need finishes and releases everything. Minimum instances for no deadlock = n(k − 1) + 1. Every answer was checked by a brute-force search and by hand.

**Q23.** There are P = 3 processes, and each may need at most N = 4 instances of a resource. What is the minimum number of instances R so that deadlock never occurs?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Program for Deadlock free condition in Operating System" (example: Input P = 3, N = 4 → Output R >= 10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q24.** There are P = 7 processes, and each may need at most N = 2 instances. What is the minimum number of instances so that deadlock never occurs?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Program for Deadlock free condition in Operating System" (example: Input P = 7, N = 2 → Output R >= 8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q25.** 4 processes each need at most 3 instances of a resource. (a) Minimum instances so that deadlock never happens? (b) Show with a table that one fewer instance can deadlock.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q26.** A system has 10 instances of a resource, and each process needs at most 4. What is the maximum number of processes that is always deadlock free?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q27.** A system has 12 instances, and each process needs at most 3. Maximum number of processes that is guaranteed deadlock free?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q28.** 4 processes share 10 instances, requested one at a time. What is the largest k (maximum need of each process) that always avoids deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q29.** Three processes have maximum needs of 2, 3 and 4 instances of a resource. Minimum number of instances so that deadlock never happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q30.** 3 processes each need at most 4 instances. What is the LARGEST number of instances with which a deadlock is still possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q31.** A system has 8 identical instances. Each process may need at most 3, requested one at a time. What is the maximum number of processes for which the system is guaranteed to be deadlock free?  
(a) 2 · (b) 3 · (c) 4 · (d) 8  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>

**Q32.** 5 processes each need at most 3 instances of a resource. The minimum number of instances that guarantees no deadlock is:  
(a) 10 · (b) 11 · (c) 15 · (d) 16  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#numerical)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q33.** Thread T1 runs lock(A); lock(B); and thread T2 runs lock(B); lock(A);. Show how a deadlock happens, point to each of the 4 conditions, and fix it.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q34.** Two bank transfers run at the same time: transfer 1 locks account 11111 then account 22222; transfer 2 locks 22222 then 11111. What can happen, and what does a database such as PostgreSQL do about it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#relevance)</sub>

**Q35.** Your Java service suddenly stops responding. A thread dump shows thread X BLOCKED waiting for a lock held by thread Y, and Y BLOCKED waiting for a lock held by X. What is happening, and what would you change?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#relevance)</sub>

**Q36.** Traffic gridlock at a crossroads: show that all four deadlock conditions hold.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>

**Q37.** Dining philosophers (Lesson 20): all five pick up the left chopstick. Which deadlock conditions hold? Which one does the "lower-numbered chopstick first" fix break?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#code)</sub>

**Q38.** In producer–consumer (Lesson 20), the consumer does wait(mutex) before wait(full). Explain the deadlock in terms of resources, holding and waiting.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#code)</sub>


## F. MCQs (placement test / govt exam style)

Click an option. The correct answer is shown after you choose.

**Q39.** Two processes each hold one resource and wait indefinitely for the resource held by the other. Which deadlock condition is clearly present?  
(a) Mutual exclusion · (b) Circular wait · (c) Memory compaction · (d) CPU starvation  
<sub>✅ Seen in a prep list · Source: Testbook: "Conditions For Deadlock MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q40.** A system has three processes and three resources. P1 holds R1 and waits for R2. P2 holds R2 and waits for R3. P3 holds R3 and waits for R1. What situation exists?  
(a) Safe resource allocation · (b) Circular waiting condition · (c) Sequential process execution · (d) Normal resource utilization  
<sub>✅ Seen in a prep list · Source: Testbook: "Conditions For Deadlock MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q41.** In which of the following condition of Deadlock Prevention, at least one resource must be non-sharable?  
(a) Circular wait · (b) Hold and wait · (c) Mutual Exclusion · (d) No preemption  
<sub>✅ Seen in a prep list · Source: Testbook: "Conditions For Deadlock MCQ Quiz" page (Question 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q42.** In operating system, deadlock occurs is in 'Mutual Exclusion' condition when ________.  
(a) process needs a resource when it is busy · (b) processes cannot share resources · (c) process released the resources · (d) process shares resource to others  
<sub>✅ Seen in a prep list · Source: Testbook: "Conditions For Deadlock MCQ Quiz" page (Question 5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q43.** Which of the following is NOT a necessary condition for a deadlock to hold in a system?  
(a) Hold and wait · (b) No pre-emption · (c) Circular wait · (d) Mutual conclusion  
<sub>✅ Seen in a prep list · Source: Testbook question page: "previously asked in NVS Junior Secretariat Assistant (LDC) 2017 (S2)" (answer: Mutual conclusion) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q44.** What is a deadlock?  
(a) A condition where each process is blocked and Waiting for others to release resources · (b) Condition where each process is terminated and started again · (c) Condition where each process is ready to be executed one by one · (d) Condition where each process is blocked except the child process  
<sub>✅ Seen in a prep list · Source: Testbook question page: "previously asked in UPSSSC JE 2021 General Section Official Paper I (Held on 19 Dec 2021)" (answer: option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>

**Q45.** A situation where two or more processes are blocked, waiting for resources held by each other is called:  
(a) Pooling · (b) Deadlock · (c) Thrashing · (d) Paging  
<sub>✅ Seen in a prep list · Source: Testbook question page: "previously asked in CUET PG 2025 Computer Science and IT 27th March 2025 Shift 2" (answer: Deadlock) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#what)</sub>

**Q46.** Which of the following is NOT one of the four necessary conditions for deadlock?  
(a) Mutual exclusion · (b) Hold and wait · (c) Preemption · (d) Circular wait  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#conditions)</sub>

**Q47.** In a resource allocation graph, an edge from process P to resource R means:  
(a) R is assigned to P · (b) P has requested R and is waiting for it · (c) P has released R · (d) R is waiting for P  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#rag)</sub>

**Q48.** A resource allocation graph has a cycle, and one resource in the cycle has 2 instances. Then:  
(a) The system is definitely deadlocked · (b) The system is definitely not deadlocked · (c) The system may or may not be deadlocked · (d) A cycle is impossible when a resource has 2 instances  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#cycle)</sub>

**Q49.** In a livelock, the processes involved are:  
(a) Blocked and waiting in a queue · (b) Running and changing state, but making no progress · (c) Finished · (d) Waiting only for I/O  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#differences)</sub>


## G. GATE / Govt corner

Mainly for GATE / ISRO / IBPS SO / RBI / NABARD / SEBI. Read once. Every answer here was checked against the page that shows the accepted answer.

**Q50.** GATE CS 2014 (Set 3). A system contains three programs and each requires three tape units for its operation. The Minimum number of tape units which the system must have such that deadlocks never arise is _________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 3 (numerical, answer 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q51.** GATE CS 1997. An operating system contains 3 user processes each requiring 2 units of resource R. The minimum number of units of R such that no deadlocks will ever arise is  
(a) 3 · (b) 5 · (c) 4 · (d) 6  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q52.** GATE CS 1992. A computer system has 6 tape drives, with n process completing for them. Each process may need 3 tape drives. The maximum value of n for which the system is guaranteed to be deadlock free is:  
(a) 2 · (b) 3 · (c) 4 · (d) 1  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1992 (answer A; "completing" is printed on the page, meaning competing) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q53.** GATE CS 1998. A computer has six tape drives, with n processes competing for them. Each process may need two drives. What is the maximum value of n for the system to be deadlock free?  
(a) 6 · (b) 5 · (c) 4 · (d) 3  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1998 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q54.** GATE CS 2018. Consider a system with 3 processes that share 4 instances of the same resource type. Each process can request a maximum of K instances. Resource instances can be requested and released only one at a time. The largest value of K that will always avoid deadlock is ____.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2018 (numerical, answer 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q55.** GATE CS 1993. Consider a system having m resources of the same type. These resources are shared by 3 processes A, B and C, which have peak demands of 3, 4 and 6 respectively. For what value of m deadlock will not occur?  
(a) 7 · (b) 9 · (c) 10 · (d) 13  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1993 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q56.** GATE CS 2026 (Set 1). Consider a system consisting of k instances of a resource R, being shared by 5 processes. Assume that each process requires a maximum of two instances of resource R and a process can request or release only one instance at a time. Further, a process can request the second instance of the resource only after acquiring the first instance. The minimum value of K for the system to be deadlock-free is ____ . (answer in integer)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 1 (numerical, answer 6); also listed on GATE Overflow as GATE CSE 2026 Set 1 Q25 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q57.** GATE CS 2005. Suppose n processes, P1, ......., Pn share m identical resource units, which can be reserved and released one at a time. The maximum resource requirement of process Pi is Si, where Si > 0. Which one of the following is a sufficient condition for ensuring that deadlock does not occur?  
(a) For all i, Si < m · (b) For all i, Si < n · (c) S1 + S2 + … + Sn < (m + n) · (d) S1 + S2 + … + Sn < (m × n)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2005 (answer C; options written in plain text from the page's math notation) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q58.** GATE CS 2026 (Set 1), more than one correct. With respect to deadlocks in an operating system, which of the following statements is/are FALSE? (A) Banker's algorithm is used to prevent deadlocks (B) Deadlock formation can be prevented by ensuring that the hold and wait condition is not allowed (C) An assignment edge in a resource allocation graph is marked from a process to a resource (D) A safe state guarantees that all processes can finish without formation of a deadlock  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 1 (multiple correct; answer A and C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q59.** GATE CS 2022, more than one correct. Which of the following statements is/are TRUE with respect to deadlocks? (A) Circular wait is a necessary condition for the formation of deadlock. (B) In a system where each resource has more than one instance, a cycle in its wait for graph indicates the presence of a deadlock. (C) If the current allocation of resources to processes leads the system to unsafe state, then deadlock will necessarily occur. (D) In the resource-allocation graph of a system, if every edge is an assignment edge, then the system is not in deadlock state.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2022 (multiple correct; answer A and D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q60.** GATE CS 2017 (Set 1). A multithreaded program P executes with x number of threads and uses y number of locks for ensuring mutual exclusion while operating on shared memory locations. All locks in the program are non-reentrant, i.e., if a thread holds a lock l, then it cannot re-acquire lock l without releasing it. If a thread is unable to acquire a lock, it blocks until the lock becomes available. The minimum value of x and the minimum value of y together for which execution of P can result in a deadlock are:  
(a) x = 1, y = 2 · (b) x = 2, y = 1 · (c) x = 2, y = 2 · (d) x = 1, y = 1  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2017 Set 1 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q61.** GATE CS 2010. A system has n resources R0, …, Rn−1, and k processes P0, …, Pk−1. The implementation of the resource request logic of each process Pi is as follows: if (i%2==0) { if (i<n) request Ri; if (i+2 < n) request Ri+2; } else { if (i<n) request Rn−i; if (i+2<n) request Rn−i−2; } In which one of the following situations is a deadlock possible?  
(a) n = 40, k = 26 · (b) n = 21, k = 12 · (c) n = 20, k = 10 · (d) n = 41, k = 19  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2010 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q62.** GATE CS 2021 (Set 2), more than one correct. Each resource type has one instance and can be owned by only one process at a time. To own resource R, a process acquires a global lock L; if R is available it acquires R and releases L; else, if R is owned by another process P, it terminates P after releasing all resources owned by P, acquires R, restarts P and releases L. Which are correct? (A) The scheme may lead to starvation. (B) The scheme may lead to live-lock. (C) The scheme ensures that deadlocks will not occur. (D) The scheme violates the mutual exclusion property. (Question shortened; the full pseudocode is on the source page.)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2021 Set 2 (multiple correct; answer A, B and C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q63.** ISRO Scientist CS 2016. With single resource, deadlock occurs  
(a) If there are more than two processor competing for that resource · (b) If there are only two processes competing for that resource · (c) If there is a single process competing for that resource · (d) None of these  
<sub>✅ Seen in a prep list · Source: Testbook question page: "previously asked in ISRO Scientist CS 2016 Official Paper" (answer: None of these) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

**Q64.** Based on GATE CS 2015 (Set 2): a system has 6 identical resources and N processes competing for them. Each process can request at most 2 resources. What is the smallest N that could lead to a deadlock? (The printed options of the real question are disputed; solve it yourself.)  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#gate)</sub>

