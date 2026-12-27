# Lesson 14 Question Bank: FCFS and SJF / SRTF

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** Briefly explain FCFS.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q17) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q2.** Explain CPU scheduling algorithms such as FCFS, SJF, and Round Robin.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions (Operating Systems topic) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#what)</sub>

**Q3.** What are the different scheduling algorithms?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#what)</sub>

**Q4.** What is SJF (Shortest Job First) scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q5.** What is SRTF (Shortest Remaining Time First)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q6.** What is the convoy effect?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>

**Q7.** What is starvation in scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q8.** What is a Gantt chart in CPU scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#what)</sub>

**Q9.** What is exponential averaging in SJF?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>


## B. Concepts: the "why" and "how" questions

These check whether you really understand, not just memorised.

**Q10.** Why does SJF give the minimum average waiting time?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q11.** Why is SJF difficult to implement in a real operating system?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q12.** Why is there no starvation in FCFS?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q13.** Why is response time equal to waiting time in FCFS and non-preemptive SJF?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q14.** Why can response time be smaller than waiting time in SRTF?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q15.** Why does SRTF have more overhead than SJF?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q16.** How can the convoy effect be avoided?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>

**Q17.** In SRTF, a new process arrives. What exactly do you compare it with?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q18.** Which formula for waiting time always works, even when a process ran in pieces?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#what)</sub>


## C. Numericals: draw the Gantt chart first

Times in ms. Tie rule: equal time → earlier arrival → lower process number; SRTF: equal remaining time → no preemption. All answers checked with a simulator.

**Q19.** FCFS. All arrive at time 0 in the order P1, P2, P3 with burst times 6, 2, 4. Find the average waiting time and average turnaround time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q20.** FCFS with idle time. P1 (AT 1, BT 3), P2 (AT 2, BT 2), P3 (AT 8, BT 4). Draw the Gantt chart and find average WT and TAT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q21.** Convoy effect. All arrive at 0: one job of 20 ms and three jobs of 2 ms. Find the average WT in FCFS when (a) the long job is first, (b) the long job is last.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>

**Q22.** Non-preemptive SJF. All arrive at 0: P1 = 6, P2 = 8, P3 = 7, P4 = 3. Find the average waiting time. Compare with FCFS.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q23.** Non-preemptive SJF. P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) as (AT, BT). Find the average waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q24.** SRTF with a tie. P1 (0, 5), P2 (1, 3), P3 (2, 1), P4 (3, 2) as (AT, BT). Draw the Gantt chart and find average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q25.** SRTF. P1 (0, 4), P2 (1, 2), P3 (2, 3), P4 (3, 1). Find average WT and average RT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q26.** SRTF. P1 (0, 6), P2 (1, 3), P3 (2, 7). Find each process's WT and RT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q27.** P1 (0, 7), P2 (3, 3), P3 (5, 5), P4 (6, 2) as (arrival, burst) in ms. Using pre-emptive SRTF, the average waiting time across all processes is ______ ms.  
<sub>✅ Seen in a prep list · Source: GATE CS 2017, Shift 1 (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>

**Q28.** A (0, 6), B (3, 2), C (5, 4), D (7, 6), E (10, 3) as (arrival, execution time) in ms. Using SRTF, the average turnaround time is ______ ms.  
<sub>✅ Seen in a prep list · Source: GATE CS 2014, Set 1 Shift 1 (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>

**Q29.** SRTF. P1 (0, 12), P2 (2, 4), P3 (3, 6), P4 (8, 5) as (arrival, burst) in ms. The average waiting time is ______ ms.  
<sub>✅ Seen in a prep list · Source: GATE CS 2014, Shift 3 (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>


## D. Scenarios and differences

Apply the ideas to real situations and compare.

**Q30.** Difference between SJF and SRTF?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#differences)</sub>

**Q31.** Compare FCFS, SJF and SRTF on: preemption, average waiting time, starvation.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#differences)</sub>

**Q32.** Scenario: an office printer prints jobs in the order they were sent. A 200-page report is sent just before five 1-page jobs. Which algorithm is this, and what problem do you see?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#example)</sub>

**Q33.** Scenario: a server uses SJF. Short requests keep arriving all day. What happens to a long batch report job?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q34.** When is FCFS a reasonable choice?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q35.** How would you write a program for non-preemptive SJF?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#relevance)</sub>


## E. Interview follow-ups

Questions an interviewer may ask right after your first answer.

**Q36.** Is FCFS preemptive or non-preemptive? Which data structure does it use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q37.** Is SJF always non-preemptive?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q38.** Two processes have the same burst time in SJF. Which runs first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q39.** In SRTF, when does the scheduler make decisions?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q40.** Does SJF completely remove the convoy effect?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>


## F. MCQs: placement test and GATE style

Click an option. Numerical answers checked with a simulator.

**Q41.** Which scheduling algorithm suffers from the convoy effect?  
(a) Round Robin · (b) SRTF · (c) FCFS · (d) Multilevel feedback queue  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>

**Q42.** Which algorithm does NOT cause starvation?  
(a) SJF · (b) SRTF · (c) FCFS · (d) Both SJF and SRTF  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#differences)</sub>

**Q43.** SRTF is the preemptive version of:  
(a) FCFS · (b) Round Robin · (c) SJF · (d) Priority scheduling  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q44.** Which scheduling is also known as "shortest-next-CPU-burst" scheduling?  
(a) SJF · (b) FCFS · (c) Round Robin · (d) Multilevel queue  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#what)</sub>

**Q45.** CPU-bound processes with unequal burst lengths are submitted at the same time. Which algorithm minimizes the average waiting time in the ready queue?  
(a) Shortest remaining time first · (b) Round robin with time quantum less than the shortest CPU burst · (c) Uniform random · (d) Highest priority first with priority proportional to CPU burst length  
<sub>✅ Seen in a prep list · Source: GATE CS 2016, Shift 1 (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q46.** n tasks with known run times on a uniprocessor. Which algorithm gives the maximum throughput?  
(a) Round Robin · (b) Shortest Job First · (c) FCFS · (d) Priority scheduling  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q47.** FCFS. P1 = 24, P2 = 3, P3 = 3 ms, all arrive at 0 in that order. Average waiting time?  
(a) 3 ms · (b) 10 ms · (c) 17 ms · (d) 27 ms  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy)</sub>

**Q48.** Non-preemptive SJF. All arrive at 0 with burst times P1 = 6, P2 = 2, P3 = 4. Average waiting time?  
(a) 4.67 ms · (b) 2.67 ms · (c) 2 ms · (d) 6.67 ms  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q49.** P1 = 10, P2 = 5, P3 = 8, P4 = 6 ms, all arrive at 0. With non-preemptive SJF, the average turnaround time is:  
(a) 15 ms · (b) 16 ms · (c) 17 ms · (d) 18 ms  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q50.** Three processes arrive at time 0 with CPU bursts 16, 20 and 10 ms. With prior knowledge of burst lengths, the minimum achievable average waiting time for a non-preemptive scheduler (nearest integer) is:  
(a) 12 ms · (b) 15 ms · (c) 18 ms · (d) 20 ms  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q51.** P0 (0, 9), P1 (1, 4), P2 (2, 9) as (arrival, burst) in ms. Pre-emptive SJF; scheduling only at arrival or completion. Average waiting time?  
(a) 5.0 ms · (b) 4.33 ms · (c) 6.33 ms · (d) 7.33 ms  
<sub>✅ Seen in a prep list · Source: GATE CS 2011 (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>

**Q52.** A (0, 10), B (2, 6), C (4, 3), D (6, 7) as (arrival, burst). Average waiting times under SRTF and non-preemptive SJF are:  
(a) SRTF = 6, NP-SJF = 7 · (b) SRTF = 6, NP-SJF = 7.5 · (c) SRTF = 7, NP-SJF = 7.5 · (d) SRTF = 7, NP-SJF = 8.5  
<sub>✅ Seen in a prep list · Source: GATE CSE 2024, Set 2 (seen on ExamSide's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#gate)</sub>

**Q53.** P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) as (arrival, burst) in ms. Average waiting time with preemptive SJF (SRTF)?  
(a) 6.5 ms · (b) 7.5 ms · (c) 6.75 ms · (d) 7.75 ms  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q54.** P0 (0, 7), P1 (1, 3), P2 (2, 7) as (arrival, burst) in ms. Pre-emptive SJF, scheduling only at arrival or completion. Average waiting time?  
(a) 3 ms · (b) 3.67 ms · (c) 4.47 ms · (d) 4 ms  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q55.** P1 (0, 3), P2 (1, 1), P3 (3, 3), P4 (4, Z) as (arrival, burst). With SRTF the average waiting time is 1 ms. Find Z.  
(a) 3 · (b) 2 · (c) 5 · (d) 7  
<sub>✅ Seen in a prep list · Source: Testbook: "Shortest Job First MCQ" page (Q5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q56.** In SRTF, P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). What is P1's response time and waiting time?  
(a) RT 0, WT 0 · (b) RT 0, WT 9 · (c) RT 9, WT 9 · (d) RT 2, WT 9  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q57.** FCFS can cause starvation. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q58.** Basic SJF is a preemptive algorithm. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q59.** In SJF, at time 0 you may run the shortest job even if it arrives at time 4. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

**Q60.** Time when the CPU is idle is added to the waiting time of the next process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q61.** In SRTF, a newly arrived process is compared with the running process's original burst time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q62.** In SRTF, a process's response time can be less than its waiting time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf)</sub>

**Q63.** In non-preemptive scheduling, response time equals waiting time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs)</sub>

**Q64.** SRTF generally causes more context switches than FCFS. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#differences)</sub>

**Q65.** The OS knows exactly how long each process's next CPU burst will be. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf)</sub>

