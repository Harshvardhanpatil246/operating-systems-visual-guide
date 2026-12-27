# Lesson 17 Question Bank: Multilevel Queue & Multilevel Feedback Queue Scheduling

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 50 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What are the different CPU scheduling algorithms?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q12: its list includes multilevel queue) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>

**Q2.** Explain multilevel queue and multilevel feedback queue scheduling.  
<sub>✅ Seen in a prep list · Source: Skill-Lync: OS interview question "Multilevel Queue Scheduling" (difficulty: Medium) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q3.** What is multilevel queue (MLQ) scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q4.** What is multilevel feedback queue (MLFQ) scheduling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q5.** What is the difference between a foreground (interactive) and a background (batch) process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#why)</sub>

**Q6.** What does "feedback" mean in a multilevel feedback queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q7.** Which parameters define a multilevel feedback queue scheduler?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#params)</sub>

**Q8.** What is aging, and how is it done in an MLFQ?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q9.** Why is one ready queue with one algorithm not enough?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#why)</sub>

**Q10.** In a multilevel queue, how are the queues scheduled against each other?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q11.** Why can a multilevel queue cause starvation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q12.** How does a multilevel feedback queue prevent starvation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q13.** In the classic MLFQ, why does the top queue have a small quantum (8 ms) and lower queues a bigger one (16 ms, then FCFS)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q14.** How does an MLFQ favour interactive (I/O-bound) processes without being told which ones they are?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q15.** SJF needs to know burst times in advance. Why does MLFQ not need them?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#why)</sub>

**Q16.** What are the disadvantages of a multilevel feedback queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>


## C. Differences and comparisons

The MLQ vs MLFQ table is the most likely interview question on this topic.

**Q17.** Give at least four differences between multilevel queue and multilevel feedback queue scheduling.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>

**Q18.** Fixed priority vs time slicing between the queues of an MLQ: compare them.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q19.** List two advantages and two disadvantages of multilevel queue scheduling.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q20.** How is an MLFQ related to Priority scheduling and Round Robin?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>

**Q21.** Both SJF and MLFQ favour short jobs. What is the key difference?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>


## D. Numericals (GATE-style practice; draw the Gantt chart with the queue on each block)

Rules: new jobs enter the top queue; full quantum used → down one queue; a lower queue runs only when higher queues are empty; a higher-queue arrival preempts; context-switch time = 0.

**Q22.** MLFQ: Q0 = RR quantum 4, Q1 = RR quantum 8, Q2 = FCFS. Jobs A (burst 20), B (burst 3), C (burst 10) all arrive at 0 in the order A, B, C. Find the completion times and the average waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example)</sub>

**Q23.** Classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS). P1 (AT 0, BT 20), P2 (AT 4, BT 5). Find the Gantt chart and the average waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example)</sub>

**Q24.** MLFQ: Q0 = RR quantum 2, Q1 = RR quantum 4, Q2 = FCFS. P1 (AT 0, BT 7), P2 (AT 1, BT 3), P3 (AT 2, BT 1). Find the Gantt chart, completion times and average waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example)</sub>

**Q25.** Classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS). A single job with burst 40 ms runs alone. How long does it run in each queue, how many times is it demoted, and when does it finish?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example)</sub>

**Q26.** In the classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS), which jobs finish in Q0, which in Q1, and which reach Q2 (ignoring I/O and aging)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q27.** MLQ with fixed priority (preemptive): Queue 0 (foreground) = RR quantum 2, Queue 1 (background) = FCFS. P1 background (AT 0, BT 6), P2 foreground (AT 1, BT 3), P3 foreground (AT 2, BT 2). Find the Gantt chart and the average waiting time.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q28.** An MLQ system gives the foreground queue fixed priority. Users start interactive apps all day. What happens to a background backup job, and how would you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q29.** Your editor stays responsive while a big build runs in the background. Which scheduling idea explains this?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#relevance)</sub>

**Q30.** Interviewer: "Does Linux use a multilevel feedback queue?"  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#relevance)</sub>

**Q31.** Can a process cheat an MLFQ to keep high priority? How is it prevented?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q32.** A process is CPU-bound for a while (so it sinks to the lowest queue), then becomes interactive. What happens in MLQ and in MLFQ?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q33.** Design a simple 3-queue MLFQ for a laptop. State all five parameters.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#params)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q34.** Match List-I (algorithm) with List-II (feature). A. FCFS  B. Round Robin  C. Multi level queue scheduling  D. Multi-level Feedback Queue. I. FCFS + preemption  II. Allows the processes to move between queues  III. Often long average waiting time  IV. Permanent assignment of processes to one specific queue  
(a) A-II, B-II, C-II, D-IV · (b) A-III, B-I, C-IV, D-II · (c) A-I, B-II, C-IV, D-III · (d) A-III, B-IV, C-I, D-II  
<sub>✅ Seen in a prep list · Source: Testbook: "Multilevel Feedback Queue MCQ Quiz" page (no exam or year shown) (Questions 1–3, the same match question) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>

**Q35.** GATE CS 2002. Which of the following scheduling algorithms is non-preemptive?  
(a) Round Robin · (b) First-In-First-Out · (c) Multilevel Queue Scheduling · (d) Multilevel Queue Scheduling with feedback  
<sub>✅ Seen in a prep list · Source: GATE CS 2002 (1 mark); accepted answer (B) on questions.examside.com GATE CSE 2002 page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#gate)</sub>

**Q36.** In which scheduling algorithm are processes permanently assigned to one queue?  
(a) Round Robin · (b) Multilevel queue · (c) Multilevel feedback queue · (d) SRTF  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q37.** In the classic MLFQ (Q0 = RR 8 ms, Q1 = RR 16 ms, Q2 = FCFS), a job that does not finish within its 8 ms in Q0:  
(a) Stays in Q0 and goes to the back · (b) Is moved to Q1 · (c) Is moved directly to Q2 · (d) Is terminated  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q38.** In a multilevel queue with fixed priority between queues, a process in a lower queue runs:  
(a) Every alternate time slice · (b) Only when all higher-priority queues are empty · (c) Only after it has waited 1 second · (d) Never  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q39.** Which technique lets an MLFQ prevent starvation?  
(a) Demotion · (b) Aging (moving long-waiting processes up) · (c) A larger quantum in Q0 · (d) Permanent queue assignment  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q40.** In the textbook (Silberschatz) MLQ time-slice example, how is CPU time shared?  
(a) 50% foreground, 50% background · (b) 80% foreground (RR), 20% background (FCFS) · (c) 80% background (FCFS), 20% foreground (RR) · (d) 100% foreground until it is empty  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q41.** Which of these is NOT one of the parameters that define an MLFQ scheduler?  
(a) Number of queues · (b) Scheduling algorithm for each queue · (c) When to demote a process · (d) Size of main memory  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#params)</sub>

**Q42.** MLFQ: Q0 = RR quantum 2, Q1 = RR quantum 4, Q2 = FCFS. P1 (AT 0, BT 7), P2 (AT 1, BT 3), P3 (AT 2, BT 1). The completion time of P2 is:  
(a) 9 · (b) 10 · (c) 11 · (d) 5  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#example)</sub>

**Q43.** In an MLFQ, a process that gives up the CPU to wait for I/O before its quantum ends usually:  
(a) Is moved down one queue · (b) Stays in the same queue · (c) Is moved to the lowest queue · (d) Is terminated  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q44.** In a multilevel queue, a process can move between queues. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q45.** A multilevel feedback queue is more flexible than a multilevel queue, but more complex. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#differences)</sub>

**Q46.** In an MLFQ, a process that uses its full time quantum is moved to a higher-priority queue. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q47.** In a multilevel queue with fixed priority, background processes can starve. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlq)</sub>

**Q48.** Multilevel queue and multilevel feedback queue scheduling are always non-preemptive. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#gate)</sub>

**Q49.** In the classic MLFQ, every new process enters the lowest-priority queue. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#mlfq)</sub>

**Q50.** Linux's default scheduler for normal threads is a multilevel feedback queue. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/17-multilevel-queue-feedback/#relevance)</sub>

