# Lesson 16 Question Bank: Round Robin (RR) Scheduling

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is the RR (Round Robin) scheduling algorithm?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q18) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q2.** Explain CPU scheduling algorithms such as FCFS, SJF and Round Robin.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions (Operating Systems topic) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q3.** What are the different CPU scheduling algorithms?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q4.** What is a time quantum (time slice)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q5.** Explain preemptive and non-preemptive scheduling. Which one is Round Robin?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate: "Explain preemptive and non-preemptive scheduling"); also GeeksforGeeks: "Operating Systems Interview Questions" (Q42) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q6.** What is a time-sharing system, and which scheduling algorithm suits it?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#relevance)</sub>

**Q7.** Which data structure is used for the ready queue in Round Robin?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q8.** Why is it called "Round Robin"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q9.** In RR, what happens when a process finishes before its time quantum ends?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q10.** What are the goals of CPU scheduling? Which goal does Round Robin serve best?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate: "What are the goals of CPU scheduling?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why does Round Robin give better response time than FCFS?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>

**Q12.** Why can there be no starvation in Round Robin?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>

**Q13.** What happens if the time quantum is very large?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q14.** What happens if the time quantum is very small?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q15.** How should the time quantum be chosen?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q16.** Why is the average waiting time of RR usually higher than that of SJF?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q17.** What is the role of the timer interrupt in Round Robin?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q18.** What is context switching, and why does Round Robin do so much of it?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate: "What is context switching in an OS?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#cswitch)</sub>


## C. The queue rule and counting context switches

The two conventions that decide RR answers. Learn them carefully.

**Q19.** A new process arrives at the exact moment a running process's quantum ends. Which one enters the ready queue first?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q20.** In RR, a process's quantum ends but the ready queue is empty. What happens? Is it a context switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q21.** How do you count the number of context switches from a Gantt chart?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#cswitch)</sub>

**Q22.** A process's quantum ends while two other processes arrived during that quantum. In what order do the three join the queue?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q23.** GATE CS 2022 type: four processes P, Q, R, S (all at time 0, order P, Q, R, S), RR with quantum 4. You are told the number of context switches between named pairs (exactly one S→Q, one R→Q, two Q→R, no S→P). How do you find which burst combination is impossible?  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2022 question page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>


## D. Numericals (solve with a Gantt chart)

Tie rule: a new arrival joins before the preempted process. Context-switch time = 0. Every answer was checked with a simulator and by hand.

**Q24.** P1 = 24, P2 = 3, P3 = 3 (all arrive at 0), quantum = 4. Draw the Gantt chart and find the average WT, average TAT and the number of context switches.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1)</sub>

**Q25.** P1 (AT 0, BT 5), P2 (1, 4), P3 (2, 2), P4 (4, 1), quantum = 2. Show the ready queue, Gantt chart, average TAT, average WT and context switches.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2)</sub>

**Q26.** GATE CS 2020: P1 = 8, P2 = 7, P3 = 2, P4 = 4 ms, all arrive at 0. Find |avg TAT (SJF) − avg TAT (RR, quantum 4 ms, order P1, P2, P3, P4)|.  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2020 official paper question page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q27.** P1 = 5, P2 = 7, P3 = 6, P4 = 4 ms, all arrive at 0, RR with quantum 4 ms. What is the waiting time of P4?  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1)</sub>

**Q28.** RR with a time slice of 2 ms: P1 (BT 3, AT 0), P2 (BT 4, AT 2), P3 (BT 5, AT 5). Find the average turnaround time and average waiting time.  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2)</sub>

**Q29.** RR with quantum 4 ms. A process needs 17 ms of CPU time and never blocks for I/O. How many times is it preempted?  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#cswitch)</sub>

**Q30.** RR with quantum 4 ms. The CPU is free and 20 processes are waiting in the ready queue. What is the maximum time a process waits before it gets the CPU?  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>

**Q31.** GATE CS 1996: jobs A, B, C, D arrive at time 0+ in that order with bursts 4, 1, 8, 1. RR with time slice 1. What is the completion time of A?  
<sub>✅ Seen in a prep list · Source: examside.com GATE CSE past questions (GATE CSE 1996); answer 9 also given by Testbook for the same question in a PSPCL paper · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q32.** GATE CS 1993: jobs p, q, r, s, t arrive at 0+ in that order with bursts 4, 1, 8, 1, 2. RR with time slice 1. What is the departure (completion) time of p?  
<sub>✅ Seen in a prep list · Source: examside.com GATE CSE past questions (GATE CSE 1993; answer is our own working, no official key seen) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q33.** P1 = 10, P2 = 5, P3 = 8 (all arrive at 0), quantum = 2. Find the average WT and the average TAT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1)</sub>

**Q34.** P1 = 24, P2 = 3, P3 = 3 (all at 0). Find the average WT with quantum 24. Which algorithm does RR become, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q35.** P1 = 10, P2 = 4, P3 = 6 (all at 0), quantum = 5. Find CT, average WT and the number of context switches.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1)</sub>

**Q36.** P1 (AT 0, BT 2), P2 (AT 5, BT 3), P3 (AT 6, BT 2), quantum = 2. The CPU becomes idle at one point. Find CT and the average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2)</sub>

**Q37.** P1 (AT 0, BT 5), P2 (AT 4, BT 2), P3 (AT 5, BT 4), quantum = 2. Find the average WT and the number of context switches.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2)</sub>

**Q38.** GATE CS 2012: P1 (AT 0, BT 5), P2 (AT 1, BT 7), P3 (AT 3, BT 4). Completion order under FCFS and under RR with quantum 2? Options: (A) FCFS P1, P2, P3; RR P1, P2, P3 (B) FCFS P1, P3, P2; RR P1, P3, P2 (C) FCFS P1, P2, P3; RR P1, P3, P2 (D) FCFS P1, P3, P2; RR P1, P2, P3.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q39.** A time-sharing system uses RR with a quantum of 1 second. Users complain that typing feels laggy. What would you change and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q40.** Interviewer: "Does Linux use Round Robin?"  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#relevance)</sub>

**Q41.** Give 4 differences between FCFS and Round Robin.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q42.** 20 processes are in the ready queue of an RR system with a 10 ms quantum (switch time ignored). In the worst case, how long does a process wait before its first turn? Why does this matter?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>

**Q43.** Why does RR not need to know burst times, while SJF does?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q44.** List two advantages and two disadvantages of Round Robin.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q45.** Which scheduling algorithm uses a fixed time quantum?  
(a) FCFS · (b) SJF · (c) Round Robin · (d) Priority-based  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q46.** Round Robin scheduling is most suitable for:  
(a) Batch OS · (b) Hard real-time OS · (c) Soft real-time OS · (d) Time-sharing OS  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#relevance)</sub>

**Q47.** The best data structure for the ready queue in Round Robin is a:  
(a) Stack · (b) Queue · (c) Circular queue · (d) Tree  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q48.** In Round Robin, as the time quantum increases, the average turnaround time:  
(a) Increases · (b) Decreases · (c) Remains constant · (d) Varies irregularly  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q49.** A scheduler gives each process a priority proportional to its waiting time (starting at zero, re-evaluated every T time units, highest priority runs). If no process does I/O and all arrive at time 0, it is equivalent to:  
(a) FCFS · (b) Round Robin · (c) SJF · (d) SRTF  
<sub>✅ Seen in a prep list · Source: Testbook: "Round Robin MCQ Quiz" page (Question 10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q50.** GATE CS 2010. Which are true? I. SRTF scheduling may cause starvation. II. Preemptive scheduling may cause starvation. III. Round robin is better than FCFS in terms of response time.  
(a) I only · (b) I and III only · (c) II and III only · (d) I, II and III  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2010 official paper question page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q51.** GATE CS 2022: RR, quantum 4, P, Q, R, S arrive at 0 in that order. Exactly one S→Q, one R→Q, two Q→R switches and no S→P switch. Which burst combination (P, Q, R, S) is NOT possible?  
(a) 4, 10, 6, 2 · (b) 2, 9, 5, 1 · (c) 4, 12, 5, 4 · (d) 3, 7, 7, 3  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2022 question page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#gate)</sub>

**Q52.** If the time quantum is larger than the longest CPU burst, Round Robin behaves like:  
(a) SJF · (b) Priority · (c) FCFS · (d) SRTF  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q53.** A very small time quantum in RR mainly causes:  
(a) Starvation of long jobs · (b) High context-switch overhead · (c) The convoy effect · (d) Lower response time for everyone without any cost  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q54.** P1 (AT 0, BT 8), P2 (1, 2), P3 (2, 7), P4 (3, 3), P5 (4, 5), RR with quantum 3. The average waiting time is:  
(a) 10.4 · (b) 9.6 · (c) 11.2 · (d) 8.8  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example2)</sub>

**Q55.** P1 (AT 0, BT 3), P2 (1, 6), P3 (4, 4), P4 (6, 2), RR with quantum 2. How many context switches happen (not counting the first dispatch)?  
(a) 6 · (b) 7 · (c) 8 · (d) 5  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#cswitch)</sub>

**Q56.** P1 = 4, P2 = 5, P3 = 3 ms (all arrive at 0), quantum = 2 ms. The average waiting time is:  
(a) 5.33 ms · (b) 6.33 ms · (c) 7.00 ms · (d) 4.00 ms  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#example1)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q57.** Round Robin is a non-preemptive scheduling algorithm. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#what)</sub>

**Q58.** In RR, if a process needs less time than the quantum, the next process starts as soon as it finishes. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#how)</sub>

**Q59.** Round Robin can cause starvation. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#why)</sub>

**Q60.** A smaller time quantum is always better. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q61.** If the quantum is larger than every burst time, RR gives the same schedule as FCFS. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#quantum)</sub>

**Q62.** Round Robin usually gives the lowest average waiting time of all algorithms. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#differences)</sub>

**Q63.** When the ready queue is empty and the running process's quantum ends, it continues; this still counts as a context switch. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#cswitch)</sub>

**Q64.** Linux schedules all normal threads with pure Round Robin. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/16-round-robin/#relevance)</sub>

