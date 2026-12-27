# Lesson 13 Question Bank: CPU Scheduling Basics

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines, with the formula where there is one.

**Q1.** What is CPU scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why)</sub>

**Q2.** What are a CPU burst and an I/O burst?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#burst)</sub>

**Q3.** What is preemptive scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q4.** What is non-preemptive scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q5.** Define arrival time, burst time and completion time.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q6.** Define turnaround time. Give the formula.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q7.** Define waiting time. Give the formula.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q8.** Define response time. Give the formula.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q9.** What is throughput? What is CPU utilization?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q10.** What is a Gantt chart in CPU scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt)</sub>


## B. Concepts: the "why" and "how" questions

These are the most common interview questions on this topic. Answer in 3–4 lines.

**Q11.** Explain preemptive and non-preemptive scheduling.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q12.** What are the goals of CPU scheduling?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q15); also GeeksforGeeks: "Operating System Interview Questions" (Q57) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q13.** Why does an OS need CPU scheduling?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why)</sub>

**Q14.** At which moments can the CPU scheduler make a decision?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q15.** Why is waiting time = turnaround time − burst time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q16.** When is response time equal to waiting time, and when is it smaller?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q17.** Why does preemptive scheduling have more overhead?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q18.** What is the role of a dispatcher in CPU scheduling?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why)</sub>

**Q19.** What are the different scheduling algorithms?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#algorithms)</sub>

**Q20.** Explain CPU scheduling algorithms such as FCFS, SJF, and Round Robin. (Lesson-13-level answer; full solutions come in Lessons 14 and 16.)  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Capgemini interview questions page (listed under "Sample Questions"; the page does not say whether they come from real interviews) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#algorithms)</sub>


## C. Numericals: Gantt chart, CT, TAT, WT, RT

Asked in online MCQ tests and GATE. Always draw the Gantt chart first. Use TAT = CT − AT, WT = TAT − BT, RT = first CPU − AT. A process starts at the later of (previous completion, its arrival).

**Q21.** P1 (AT 0, BT 4), P2 (AT 1, BT 3), P3 (AT 2, BT 1) get the CPU in the order P1 → P2 → P3, non-preemptive. Find CT, TAT, WT for each and the averages.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt)</sub>

**Q22.** Three processes all arrive at time 0 with burst times P1 = 5, P2 = 3, P3 = 2. They run in the order P1, P2, P3 (non-preemptive). Find the average waiting time and average turnaround time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt)</sub>

**Q23.** P1 (AT 0, BT 2) and P2 (AT 4, BT 3) run in order. Draw the Gantt chart. What are CT, TAT and WT of P2, and the CPU utilization?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>

**Q24.** P1 (AT 0, BT 3), P2 (AT 1, BT 2), P3 (AT 8, BT 2) run in the given order, non-preemptive. Find CT, TAT, WT for each, and the idle time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>

**Q25.** Here is a Gantt chart: | P1 0–2 | P2 2–4 | P1 4–7 |. P1 has AT 0, BT 5; P2 has AT 1, BT 2. Find TAT, WT and RT of both processes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q26.** Gantt chart: | P1 0–1 | P2 1–3 | P1 3–6 | P3 6–9 |. AT/BT: P1 (0, 4), P2 (1, 2), P3 (2, 3). Find the average WT and average RT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q27.** A process arrives at time 3, needs 4 units of CPU and completes at time 12. Find its turnaround time and waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q28.** A process has turnaround time 10 and waiting time 6. What is its burst time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q29.** A system completes 4 processes in 20 ms. The CPU was busy for 18 of those 20 ms. Find the throughput and CPU utilization.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q30.** P1 (AT 0, BT 3), P2 (AT 2, BT 4), P3 (AT 4, BT 1), P4 (AT 10, BT 2) run in the given order, non-preemptive. Find the average TAT and average WT.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>


## D. Real-world scenarios

Interviewers like to see you connect the terms to real systems.

**Q31.** Map a doctor's clinic to CPU scheduling: what are the CPU, the ready queue, arrival time, burst time, turnaround time and waiting time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#example)</sub>

**Q32.** A long video export is running, and you click a button in another app. With non-preemptive scheduling, what might you notice? Why do desktop OSes use preemptive scheduling?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q33.** A backend team says "we finished more requests per second, but each user waits longer for the first byte". Which two scheduling criteria are they talking about?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q34.** While VS Code waits for your next key press, what does the OS do with the CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why)</sub>

**Q35.** In a Gantt chart question, a student starts P2 at time 5 (when P1 finished), but P2 arrives at time 8. What is wrong, and what should the chart show?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>


## E. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q36.** What is the difference between preemptive and non-preemptive scheduling?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q42) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#differences)</sub>

**Q37.** What is the difference between cooperative multitasking and preemptive multitasking?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q43) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#differences)</sub>

**Q38.** Turnaround time vs waiting time vs response time?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#differences)</sub>

**Q39.** Burst time vs completion time?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#differences)</sub>

**Q40.** Throughput vs CPU utilization?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q41.** Which of the following is not an optimization criterion in the design of a CPU scheduling algorithm?  
(a) Minimum CPU utilization · (b) Maximum throughput · (c) Minimum turnaround time · (d) Minimum waiting time  
<sub>✅ Seen in a prep list · Source: ISRO Scientist CS 2014 official paper (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q42.** Which of the following scheduling algorithms is non-preemptive?  
(a) Round Robin · (b) First-In First-Out · (c) Multilevel Queue Scheduling · (d) Multilevel Queue Scheduling with Feedback  
<sub>✅ Seen in a prep list · Source: GATE CS 2002, Question 22 (seen on GeeksforGeeks' GATE question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gate)</sub>

**Q43.** Turnaround time of a process is:  
(a) Completion time − Burst time · (b) Completion time − Arrival time · (c) Waiting time − Burst time · (d) Arrival time + Burst time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q44.** Waiting time of a process is:  
(a) Turnaround time − Burst time · (b) Completion time − Arrival time · (c) Burst time − Arrival time · (d) Turnaround time + Burst time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q45.** The time from the arrival of a process until it gets the CPU for the first time is called:  
(a) Turnaround time · (b) Burst time · (c) Response time · (d) Completion time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q46.** The number of processes completed per unit time is called:  
(a) CPU utilization · (b) Throughput · (c) Turnaround time · (d) Response time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q47.** A good CPU scheduling algorithm should:  
(a) Maximize waiting time · (b) Minimize throughput · (c) Maximize CPU utilization and minimize turnaround time · (d) Maximize response time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q48.** Which algorithm is preemptive?  
(a) FCFS · (b) Non-preemptive SJF · (c) Round Robin · (d) Non-preemptive Priority  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q49.** In non-preemptive scheduling, a running process leaves the CPU only when it:  
(a) Uses up its time slice · (b) Finishes or goes to wait for I/O · (c) A higher-priority process arrives · (d) The timer interrupts  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q50.** A state change from Running to Ready happens because of:  
(a) An I/O request · (b) Process termination · (c) Preemption (e.g. timer interrupt) · (d) I/O completion  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q51.** Processes A, B, C all arrive at time 0 with burst times 4, 2 and 6, and run in the order A, B, C. The average waiting time is:  
(a) 2.00 · (b) 3.33 · (c) 4.00 · (d) 7.33  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt)</sub>

**Q52.** A process arrives at time 2, has burst time 5 and completes at time 11. Its waiting time is:  
(a) 9 · (b) 4 · (c) 6 · (d) 2  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q53.** P1 (AT 0, BT 2) and P2 (AT 4, BT 3) run in order. For how long is the CPU idle?  
(a) 0 · (b) 1 · (c) 2 · (d) 4  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>

**Q54.** In a Gantt chart, the completion time of a process is:  
(a) The start of its first box · (b) The end of its last box · (c) The length of its box · (d) Its arrival time plus its burst time, always  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gantt)</sub>

**Q55.** Which statement about preemptive scheduling is true?  
(a) It has fewer context switches than non-preemptive · (b) It never causes starvation · (c) It usually gives better response time for interactive processes · (d) It is simpler to implement  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#differences)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q56.** Turnaround time = completion time − burst time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q57.** In non-preemptive scheduling, the response time of a process equals its waiting time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q58.** A good scheduler tries to minimize throughput. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#criteria)</sub>

**Q59.** FCFS is a preemptive algorithm. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q60.** SJF and SRTF are the same algorithm. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q61.** Turnaround time can be smaller than burst time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#terms)</sub>

**Q62.** If the next process has not arrived yet, the CPU stays idle until it arrives. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#idle)</sub>

**Q63.** Preemptive scheduling causes more context switches than non-preemptive scheduling. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#preemptive)</sub>

**Q64.** The dispatcher decides which process should run next. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#why)</sub>

**Q65.** If a process state diagram has a Running → Ready transition, the OS uses preemptive scheduling. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/13-cpu-scheduling-basics/#gate)</sub>

