# Lesson 15 Question Bank: Priority Scheduling, Starvation, Aging

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 64 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is priority scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q2.** What are starvation and aging in an operating system?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q46) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q3.** Explain the concept of priority inversion.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q18) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q4.** What are the different scheduling algorithms? (Name them, and say where priority scheduling fits.)  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q5.** What is non-preemptive priority scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q6.** What is preemptive priority scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q7.** What is the tie-break rule in priority scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q8.** What is the difference between static and dynamic priority?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#types)</sub>

**Q9.** What is priority inheritance?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q10.** What is "indefinite blocking"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>


## B. Concepts: the "why" and "how" questions

These check whether you really understand, not just memorised.

**Q11.** Why do we need priority scheduling when FCFS is simpler?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#why)</sub>

**Q12.** Why does priority scheduling cause starvation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q13.** How does aging guarantee that a process will eventually run?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q14.** Explain why SJF is a special case of priority scheduling.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q15.** An exam question gives priority numbers but does not say whether a low or high number is more important. What do you do?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q16.** In preemptive priority scheduling, when exactly does the scheduler check whether to switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q17.** Why is response time equal to waiting time for every process in non-preemptive priority scheduling?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q18.** Why is priority inversion dangerous in real-time systems?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>


## C. Numericals: Gantt chart, CT, TAT, WT, RT

Asked in online MCQ tests and GATE. Draw the Gantt chart first. Lower number = higher priority; ties → FCFS, unless the question says otherwise.

**Q19.** Non-preemptive priority: P1 (AT 0, BT 5, pri 3), P2 (AT 1, BT 3, pri 1), P3 (AT 2, BT 1, pri 4), P4 (AT 3, BT 2, pri 2). Find the Gantt chart, average TAT and average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q20.** Preemptive priority, same table: P1 (0, 5, pri 3), P2 (1, 3, pri 1), P3 (2, 1, pri 4), P4 (3, 2, pri 2). Find the Gantt chart, average TAT and average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q21.** For the preemptive example above, find the response time of each process and the average response time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q22.** All arrive at time 0. P1 (BT 10, pri 3), P2 (BT 1, pri 1), P3 (BT 2, pri 4), P4 (BT 1, pri 5), P5 (BT 5, pri 2). Find the average waiting time (classic textbook data).  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q23.** Preemptive priority, 0 is the highest priority, no I/O. P1 (AT 0, BT 11, pri 2), P2 (AT 5, BT 28, pri 0), P3 (AT 12, BT 2, pri 3), P4 (AT 2, BT 10, pri 1), P5 (AT 9, BT 16, pri 4). Average waiting time in ms?  
<sub>✅ Seen in a prep list · Source: GATE CS 2017 (Set 2), seen on Testbook (accepted answer 29) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#gate)</sub>

**Q24.** Convention trap. All arrive at 0, non-preemptive: P1 (BT 7, priority 2), P2 (BT 4, priority 1), P3 (BT 6, priority 3). Find the average WT (a) if a lower number means higher priority, (b) if a higher number means higher priority.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q25.** Non-preemptive with an idle gap: P1 (AT 0, BT 3, pri 2), P2 (AT 5, BT 2, pri 1), P3 (AT 6, BT 4, pri 3), P4 (AT 6, BT 1, pri 1). Find the Gantt chart and average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q26.** Preemptive with a tie: P1 (AT 0, BT 4, pri 2), P2 (AT 1, BT 3, pri 2), P3 (AT 2, BT 2, pri 1). Find the Gantt chart and average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q27.** Preemptive priority: P1 (AT 0, BT 4, pri 3), P2 (AT 1, BT 2, pri 2), P3 (AT 2, BT 3, pri 4), P4 (AT 3, BT 1, pri 1), P5 (AT 4, BT 2, pri 2). Find average WT and average RT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q28.** Solve the same 5 processes (P1 0/4/3, P2 1/2/2, P3 2/3/4, P4 3/1/1, P5 4/2/2 as AT/BT/priority) with non-preemptive priority. Average WT?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q29.** P1 (AT 0, BT 8, pri 4), P2 (AT 2, BT 3, pri 2), P3 (AT 3, BT 1, pri 1), P4 (AT 5, BT 2, pri 3). Find the average WT with (a) preemptive and (b) non-preemptive priority.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q30.** All arrive at 0. Priority = burst time (smaller = higher). P1 (BT 6), P2 (BT 8), P3 (BT 7), P4 (BT 3). Find the order and average WT. Which algorithm does this equal?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q31.** Aging rule: a waiting process's priority number decreases by 1 for every 4 ms it waits (lower = higher). A process starts at priority 20. After how long does it reach priority 5?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q32.** Textbook aging example: priorities 0 (high) to 127 (low). A waiting process's priority improves by 1 every 15 minutes. How long does a priority-127 process take to reach 0?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q33.** Process L has priority 5 and arrives at 0. A new priority-1 job (burst 2) arrives every 2 units. Aging: every 2 units of waiting, L's priority number drops by 1; ties go to the earlier arrival. When does L first get the CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>


## D. Real-world scenarios

Interviewers like to see you connect theory to real systems.

**Q34.** Explain priority scheduling, starvation and aging using a hospital emergency room.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#example)</sub>

**Q35.** You start a long video export on Linux and do not want it to slow down your other work. What can you do, and which OS idea is this?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#relevance)</sub>

**Q36.** A developer sets a Windows thread to the highest priority and it runs a long loop. What can go wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#relevance)</sub>

**Q37.** A server uses non-preemptive priority. Users complain that some low-priority report jobs never finish during busy hours. Diagnose and fix.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q38.** What happened on Mars Pathfinder in 1997, in 3 lines?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q39.** Why does typing in VS Code still feel instant while a big backup runs in the background?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#example)</sub>


## E. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q40.** Difference between preemptive and non-preemptive priority scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#differences)</sub>

**Q41.** Difference between starvation and deadlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#differences)</sub>

**Q42.** Difference between starvation and priority inversion?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#differences)</sub>

**Q43.** Difference between priority scheduling and SJF?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q44.** Difference between starvation and aging?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q45.** Which pair of CPU scheduling algorithms can potentially cause starvation?  
(a) First-in First-out and Round Robin · (b) Priority Scheduling and Shortest Job First · (c) First-in First-out and Priority Scheduling · (d) Round Robin and Shortest Job First  
<sub>✅ Seen in a prep list · Source: GATE CS 2023 (seen on ExamSIDE; original is multiple-correct: Priority and SJF) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q46.** Which technique solves indefinite blockage of low-priority jobs in general priority scheduling?  
(a) Dirty bit · (b) Compaction · (c) Aging · (d) Swapping  
<sub>✅ Seen in a prep list · Source: Testbook: Process Scheduling MCQ quiz (Q10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q47.** What is aging?  
(a) Keeping track of cache contents · (b) Keeping track of which pages are in memory · (c) Keeping track of how many times a page is referenced · (d) Increasing the priority of jobs to ensure termination in a finite time  
<sub>✅ Seen in a prep list · Source: Testbook: Process Scheduling MCQ quiz (Q13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q48.** Under preemptive priority scheduling, a low-priority process keeps getting interrupted by newly arriving higher-priority processes. Which mechanism most directly prevents indefinite postponement?  
(a) Increasing the CPU burst estimate periodically · (b) Increasing the process priority while it waits · (c) Decreasing the time quantum after every interrupt · (d) Increasing the number of ready queues periodically  
<sub>✅ Seen in a prep list · Source: Testbook: Process Scheduling MCQ quiz (Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q49.** Which are true? I. Shortest remaining time first scheduling may cause starvation. II. Preemptive scheduling may cause starvation. III. Round robin is better than FCFS in terms of response time.  
(a) I only · (b) I and III only · (c) II and III only · (d) I, II and III  
<sub>✅ Seen in a prep list · Source: GATE CS 2010, seen on Testbook (accepted answer: I, II and III) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#gate)</sub>

**Q50.** A scheduler assigns priority proportional to waiting time. Every process starts with priority 0, priorities are re-evaluated every T time units, all processes arrive at time 0 and have no I/O. This algorithm is equivalent to:  
(a) First-come-first-serve · (b) Round robin · (c) Shortest job first · (d) Shortest remaining time first  
<sub>✅ Seen in a prep list · Source: GATE CS 2013, seen on Testbook (accepted answer: round robin) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#gate)</sub>

**Q51.** All arrive at 0: P1 (BT 6, pri 2), P2 (BT 3, pri 1), P3 (BT 4, pri 3). Lower number = higher priority. Waiting time of P3?  
(a) 3 · (b) 6 · (c) 9 · (d) 13  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q52.** Preemptive priority: P1 (AT 0, BT 5, pri 3), P2 (AT 1, BT 3, pri 1), P3 (AT 2, BT 1, pri 4), P4 (AT 3, BT 2, pri 2). Completion time of P1?  
(a) 5 · (b) 8 · (c) 10 · (d) 11  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#preemptive)</sub>

**Q53.** Priority scheduling in which priority = predicted CPU burst time (smaller = higher) is the same as:  
(a) FCFS · (b) SJF · (c) Round Robin · (d) Multilevel queue  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q54.** A high-priority task is blocked on a lock held by a low-priority task, while a medium-priority task runs. This is called:  
(a) Starvation · (b) Deadlock · (c) Priority inversion · (d) Thrashing  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q55.** The standard fix for priority inversion is:  
(a) Aging · (b) Priority inheritance · (c) Increasing the time quantum · (d) Paging  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q56.** In preemptive priority scheduling, a newly arrived process has the SAME priority as the running process. What happens (FCFS tie rule)?  
(a) It preempts the running process · (b) The running process continues · (c) Both share the CPU equally · (d) The newcomer is discarded  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q57.** In every operating system, a bigger priority number means a more important process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#what)</sub>

**Q58.** In non-preemptive priority scheduling, a newly arrived higher-priority process immediately takes the CPU. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

**Q59.** Only preemptive priority scheduling can cause starvation. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q60.** Aging reduces the burst time of a waiting process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#aging)</sub>

**Q61.** FCFS scheduling cannot cause starvation. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#starvation)</sub>

**Q62.** Starvation and deadlock are the same thing. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#differences)</sub>

**Q63.** In priority inversion, a low-priority process waits too long. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#inversion)</sub>

**Q64.** In non-preemptive priority scheduling, each process's response time equals its waiting time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/15-priority-scheduling-starvation-aging/#nonpreemptive)</sub>

