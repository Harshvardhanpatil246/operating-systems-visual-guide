# Lesson 24 Question Bank: Banker's Algorithm

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is Banker's Algorithm?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q20 "What is Banker's Algorithm?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>

**Q2.** When is a system in a safe state?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q51 "When is a System in a Safe State?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>

**Q3.** How can deadlocks be prevented or avoided in an operating system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q14; its answer names Banker's algorithm for avoidance) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q4.** What is a safe sequence?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>

**Q5.** What is an unsafe state? Is it the same as a deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#bank)</sub>

**Q6.** Why is it called the Banker's algorithm? Who developed it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>

**Q7.** Name the data structures used by Banker's algorithm and give their sizes (n processes, m resource types).  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures)</sub>

**Q8.** How is the Need matrix calculated, and what does it mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures)</sub>

**Q9.** What are the two parts of Banker's algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q10.** Write the steps of the safety algorithm.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Write the steps of the resource-request algorithm for process Pi.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q12.** Why does Banker's algorithm need every process's Max in advance?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q13.** Why can Banker's algorithm refuse a request even when the requested resources are free right now?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q14.** In the safety algorithm, when a process can finish, why do we add its Allocation (and not its Need) to Work?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>

**Q15.** Why is Banker's algorithm used when resources have multiple instances, while a resource allocation graph is enough for single instances?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q16.** What happens if a process requests more than its Need?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q17.** What are the limitations of Banker's algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q18.** Is Banker's algorithm used in real operating systems like Windows and Linux?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q19.** Can a system have more than one safe sequence? Which one is correct?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>

**Q20.** Does the order in which the safety algorithm checks processes change whether it says "safe" or "unsafe"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>


## C. Comparisons

Short tables you should be able to draw in an interview.

**Q21.** Compare a safe state, an unsafe state and a deadlocked state.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q22.** Safety algorithm vs resource-request algorithm: what is the difference?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q23.** Banker's algorithm vs the resource allocation graph (claim-edge) algorithm.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q24.** Deadlock prevention vs deadlock avoidance: give one technique of each.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q25.** How is the deadlock detection algorithm similar to the safety algorithm, and how is it different?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>


## D. Numericals: Need, safe sequence, requests

Need = Max − Allocation. Need ≤ Work means every entry is ≤. Add Allocation when a process finishes. Any valid safe sequence is accepted. Every answer was checked with a program and by hand.

**Q26.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). Find the Need matrix, and check the totals.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures)</sub>

**Q27.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). Is the system in a safe state? Give a safe sequence and Work after each step.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>

**Q28.** In a Banker's snapshot, Available = (3, 3, 2) and the columns of the Allocation matrix add up to (7, 2, 5). How many instances of A, B and C does the system have in total?  
(a) (10, 5, 7) · (b) (7, 2, 5) · (c) (4, 1, 3) · (d) (3, 3, 2)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures)</sub>

**Q29.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). Which of these is NOT a safe sequence?  
(a) P1, P3, P4, P0, P2 · (b) P3, P1, P4, P2, P0 · (c) P1, P2, P3, P4, P0 · (d) P1, P3, P0, P2, P4  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>

**Q30.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). P1 requests (1, 0, 2). Can it be granted? Show all checks.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q31.** Continue from the previous question (P1's request (1, 0, 2) has been granted, so Available = (2, 3, 0)). Now P4 requests (3, 3, 0). Can it be granted?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q32.** Same state (after P1's request was granted; Available = (2, 3, 0)). Now P0 requests (0, 2, 0). Can it be granted?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q33.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). In this original state, P1 requests (2, 0, 0). What does the OS do?  
(a) Grants it: the new state is safe · (b) P1 waits: not enough resources are available · (c) P1 waits: the new state would be unsafe · (d) Error: the request is more than P1's Need  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q34.** Classic textbook table (5 processes, A = 10, B = 5, C = 7): Allocation P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2); Max P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3); Available (3,3,2). In this original state, P4 requests (3, 3, 1). What does the OS do?  
(a) Error: the request is more than P4's Need · (b) P4 waits: not enough resources are available · (c) P4 waits: the new state would be unsafe · (d) Grants it: the new state is safe  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q35.** A system has 12 tape drives. P0 has a maximum need of 10 and holds 5; P1 has a maximum of 4 and holds 2; P2 has a maximum of 9 and holds 2. (a) Is the state safe? Give a safe sequence. (b) If P2 now requests and is given 1 more drive, is the state still safe?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#bank)</sub>

**Q36.** GATE CSE 2017 (Set 2). A system shares 9 tape drives. The current allocation and maximum requirement of tape drives for three processes are shown below:<br>Process | Current Allocation | Maximum Requirement<br>P1 | 3 | 7<br>P2 | 1 | 6<br>P3 | 3 | 5<br>Which of the following best describes current state of the system?  
(a) Safe, Deadlocked · (b) Safe, Not Deadlocked · (c) Not Safe, Deadlocked · (d) Not Safe, Not Deadlocked  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2017 Set 2 (answer B); also GATE Overflow: GATE CSE 2017 Set 2 Question 33 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#numerical)</sub>

**Q37.** UGC NET (June 2013). An operating system using banker's algorithm for deadlock avoidance has ten dedicated devices (of same type) and has three processes P1, P2 and P3 with maximum resource requirements of 4, 5 and 8 respectively. There are two states of allocation of devices as follows:<br>State 1: P1 2, P2 3, P3 4 (devices allocated)<br>State 2: P1 0, P2 2, P3 4 (devices allocated)<br>Which of the following is correct?  
(a) State 1 is unsafe and State 2 is safe · (b) State 1 is safe and State 2 is unsafe · (c) Both State 1 and State 2 are safe · (d) Both State 1 and State 2 are unsafe  
<sub>✅ Seen in a prep list · Source: GATE Overflow: UGC NET CSE June 2013 Paper 3 Question 61 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#numerical)</sub>

**Q38.** GATE CSE 2014 (Set 1). An operating system uses the Banker's algorithm for deadlock avoidance when managing the allocation of three resource types X, Y, and Z to three processes P0, P1, and P2. The table given below presents the current system state. Here, the Allocation matrix shows the current number of resources of each type allocated to each process and the Max matrix shows the maximum number of resources of each type required by each process during its execution.<br>Process | Allocation X Y Z | Max X Y Z<br>P0 | 0 0 1 | 8 4 3<br>P1 | 3 2 0 | 6 2 0<br>P2 | 2 1 1 | 3 3 3<br>There are 3 units of type X, 2 units of type Y and 2 units of type Z still available. The system is currently in a safe state. Consider the following independent requests for additional resources in the current state:<br>REQ1: P0 requests 0 units of X, 0 units of Y and 2 units of Z<br>REQ2: P1 requests 2 units of X, 0 units of Y and 0 units of Z<br>Which one of the following is TRUE?  
(a) Only REQ1 can be permitted. · (b) Only REQ2 can be permitted. · (c) Both REQ1 and REQ2 can be permitted. · (d) Neither REQ1 nor REQ2 can be permitted  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 1 (answer B); also Testbook question page (Option 2: Only REQ2 can be permitted); the same question appears as NIELIT 2022 April Scientist B Q100 on GATE Overflow (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#numerical)</sub>

**Q39.** GATE CSE 2018. In a system, there are three types of resources: E, F and G. Four processes P0, P1, P2 and P3 execute concurrently. At the outset, the processes have declared their maximum resource requirements using a matrix named Max as given below. For example, Max[P2, F] is the maximum number of instances of F that P2 would require. The number of instances of the resources allocated to the various processes at any given state is given by a matrix named Allocation. Consider a state of the system with the Allocation matrix as shown below, and in which 3 instances of E and 3 instances of F are only resources available.<br>Allocation (E F G): P0 1 0 1 · P1 1 1 2 · P2 1 0 3 · P3 2 0 0<br>Max (E F G): P0 4 3 1 · P1 2 1 4 · P2 1 3 3 · P3 5 4 1<br>From the perspective of deadlock avoidance, which one of the following is true?  
(a) The system is in safe state · (b) The system is not in safe state, but would be safe if one more instance of E were available · (c) The system is not in safe state, but would be safe if one more instance of F were available · (d) The system is not in safe state, but would be safe if one more instance of G were available  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2018 Question 39 (answer A); also questions.examside.com: GATE CSE 2018 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#numerical)</sub>

**Q40.** A system has 4 processes and 3 resource types. The following matrices are given:<br>Allocation Matrix (R1 R2 R3): P1 0 1 0 · P2 2 0 0 · P3 3 0 2 · P4 2 1 1<br>Maximum Matrix (R1 R2 R3): P1 7 5 3 · P2 3 2 2 · P3 9 0 2 · P4 2 2 2<br>Available Resources (R1 R2 R3): 3 2 1<br>Using Banker's Algorithm, determine the number of safe sequences possible.  
(a) 0 · (b) 1 · (c) 2 · (d) 3  
<sub>✅ Seen in a prep list · Source: Adda247: "IBPS SO IT Officer" mock-test question page (correct option A: 0); a mock question, not a previous-year paper. The page has a fifth option "4". · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>

**Q41.** 4 processes; A, B, C have 6, 4, 5 instances in total. Allocation: P0 (1,0,1), P1 (2,1,0), P2 (1,1,2), P3 (0,1,1). Max: P0 (3,2,2), P1 (2,2,1), P2 (4,1,3), P3 (2,3,1). (a) Need? (b) Available? (c) Safe? Give a safe sequence with Work. (d) P0 requests (1,1,0): grant?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>

**Q42.** 10 identical printers. P0: max 8, holds 4. P1: max 3, holds 1. P2: max 5, holds 2. (a) Free printers? Safe? (b) P0 asks for 2 more: grant? (c) Instead, P1 asks for 2 more: grant?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#bank)</sub>

**Q43.** Two resource types (X, Y). Available = (1, 1). Allocation: P0 (1,1), P1 (2,1), P2 (3,2). Max: P0 (4,3), P1 (3,2), P2 (7,4). Which is the ONLY safe sequence?  
(a) P0, P1, P2 · (b) P1, P0, P2 · (c) P1, P2, P0 · (d) P2, P1, P0  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>

**Q44.** Same system as the previous question (Available (1,1); Need P0 (3,2), P1 (1,1), P2 (4,2)). P2 requests (1, 0). What does the OS do?  
(a) Grants it: the new state is safe · (b) P2 waits: not enough resources are available · (c) P2 waits: the new state would be unsafe · (d) Error: the request is more than P2's Need  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q45.** A process declared Max = (5, 2) for resource types (A, B). It now holds (3, 1) and requests (3, 0). What does the OS do, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q46.** A new process wants to start while the system is running Banker's algorithm. What must it do, and what is the practical problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q47.** The system is in an unsafe state right now. Will it definitely deadlock?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q48.** Interviewer: "Explain Banker's algorithm with a real-life example."  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#bank)</sub>

**Q49.** During the safety check of a pretend allocation, a full pass finds no unfinished process whose Need fits in Work. What do you conclude, and what does the resource-request algorithm do next?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q50.** Why is deadlock avoidance usually better than deadlock prevention for resource use? What does it cost?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>


## F. MCQs (placement test / govt exam style)

Click an option. The correct answer is shown after you choose.

**Q51.** ISRO CSE 2017. What problem is solved by Dijikstra banker' algorithm?  
(a) Mutual exclusion · (b) Deadlock recovery · (c) Deadlock avoidance · (d) Cache coherence  
<sub>✅ Seen in a prep list · Source: GATE Overflow: ISRO CSE 2017 Question 48 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>

**Q52.** NIELIT 2016 (Scientist B, IT). The Banker's algorithm is used:  
(a) to rectify deadlock. · (b) to prevent deadlock. · (c) to detect deadlock. · (d) to detect and solve deadlock.  
<sub>✅ Seen in a prep list · Source: GATE Overflow: NIELIT 2016 DEC Scientist B (IT) Section B Q48 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#why)</sub>

**Q53.** Which of the following is NOT a requirement for Banker's algorithm to grant a resource request?  
(a) The requested resources must be available. · (b) The system must be in a safe state after granting the request. · (c) The request must not exceed the maximum resources the process can request. · (d) The process must be the only one requesting resources.  
<sub>✅ Seen in a prep list · Source: Testbook: "Avoidance MCQ Quiz" page (Question 5, a passage-based question) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request)</sub>

**Q54.** In the safety algorithm, the vector Work is first initialised to:  
(a) Available · (b) Max · (c) Need · (d) Allocation  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety)</sub>

**Q55.** Which information must every process give the OS in advance for Banker's algorithm?  
(a) Its maximum need of each resource type (Max) · (b) Its current allocation · (c) The number of available resources · (d) Its CPU burst time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures)</sub>

**Q56.** Banker's algorithm (instead of the resource-allocation-graph algorithm) is needed when:  
(a) Resource types have multiple instances · (b) Every resource type has a single instance · (c) There is only one process · (d) No process holds any resource  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits)</sub>

**Q57.** Every unsafe state is a deadlocked state. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#differences)</sub>

**Q58.** A system in a safe state can have more than one safe sequence. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q59.** GATE CSE 2026 (Set 1), multiple correct. With respect to deadlocks in an operating system, which of the following statements is/are FALSE? (A) Banker's algorithm is used to prevent deadlocks (B) Deadlock formation can be prevented by ensuring that the hold and wait condition is not allowed (C) An assignment edge in a resource allocation graph is marked from a process to a resource (D) A safe state guarantees that all processes can finish without formation of a deadlock  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2026 Set 1 Question 19 (answer A;C); also on the Testbook "Deadlock MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#gate)</sub>

**Q60.** GATE CSE 1996. A computer system uses the Banker's Algorithm to deal with deadlocks. Its current state is shown in the table below, where P0, P1, P2 are processes, and R0, R1, R2 are resources types.<br>Maximum Need (R0 R1 R2): P0 4 1 2 · P1 1 5 1 · P2 1 2 3<br>Current Allocation (R0 R1 R2): P0 1 0 2 · P1 0 3 1 · P2 1 0 2<br>Available (R0 R1 R2): 2 2 0<br>(a) Show that the system can be in this state. (b) What will the system do on a request by process P0 for one unit of resource type R1?  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 1996 Question 22 (question text); answer key from questions.examside.com: GATE CSE 1996: "(a) System is in the safe state. The safe state is P1,P2,P0 (b) … the system goes into unsafe state so system would delay the request" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#gate)</sub>

**Q61.** GATE CSE 2007. A single processor system has three resource types X, Y and Z, which are shared by three processes. There are 5 units of each resource type. Consider the following scenario, where the column alloc denotes the number of units of each resource type allocated to each process, and the column request denotes the number of units of each resource type requested by a process in order to complete execution. Which of these processes will finish LAST?<br>Process | alloc X Y Z | request X Y Z<br>P0 | 1 2 1 | 1 0 3<br>P1 | 2 0 1 | 0 1 2<br>P2 | 2 2 1 | 1 2 0  
(a) P0 · (b) P1 · (c) P2 · (d) None of the above, since the system is in a deadlock  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2007 Question 57 (answer C); also questions.examside.com: GATE CSE 2007 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#gate)</sub>

**Q62.** UGC NET (Aug 2016). Consider a system which have 'n' number of processes and 'm' number of resource types. The time complexity of the safety algorithm, which checks whether a system is in safe state or not, is of the order of:  
(a) O(mn) · (b) O(m²n²) · (c) O(m²n) · (d) O(mn²)  
<sub>🎯 GATE / Govt · Source: GATE Overflow: UGC NET CSE Aug 2016 Paper 3 Question 50. ⚠️ The page's answer line shows (b), but its selected best answer works out O(n·n·m), i.e. (d); this course uses (d). · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#gate)</sub>

