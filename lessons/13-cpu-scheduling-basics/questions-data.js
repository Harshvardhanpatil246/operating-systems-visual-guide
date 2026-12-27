/* Lesson 13 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Every numerical answer was computed with a small Node script and checked by hand.
 * Convention: TAT = CT − AT, WT = TAT − BT, RT = (first time on CPU) − AT.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_CAP = 'placementpreparation.io: Capgemini interview questions page (listed under "Sample Questions"; the page does not say whether they come from real interviews)';
const SRC_ISRO = 'ISRO Scientist CS 2014 official paper (seen on Testbook\'s question page)';
const SRC_GATE02 = 'GATE CS 2002, Question 22 (seen on GeeksforGeeks\' GATE question page)';
const QBANK = {
  lesson: 'Lesson 13: CPU Scheduling Basics',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines, with the formula where there is one.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'What is CPU scheduling?',
        a: 'The OS deciding which process in the ready queue gets the CPU next. The short-term (CPU) scheduler makes the choice using a scheduling algorithm, and the dispatcher gives the CPU to that process.' },
      { type: 'w', tag: 'core', scene: 'burst', q: 'What are a CPU burst and an I/O burst?',
        a: 'A CPU burst is a stretch of time when a process uses the CPU without stopping. An I/O burst is a stretch of time when it waits for I/O (disk, network, keyboard). Processes alternate between the two: the CPU–I/O burst cycle.' },
      { type: 'w', tag: 'core', scene: 'preemptive', q: 'What is preemptive scheduling?',
        a: 'Scheduling in which the OS can take the CPU away from a running process before it finishes, for example when its time slice ends or a higher-priority process arrives. The process goes back to the ready queue (Running → Ready).' },
      { type: 'w', tag: 'core', scene: 'preemptive', q: 'What is non-preemptive scheduling?',
        a: 'Scheduling in which a process, once it gets the CPU, keeps it until it finishes or goes to wait for I/O. The OS cannot take the CPU away. Also called cooperative scheduling.' },
      { type: 'w', tag: 'core', scene: 'terms', q: 'Define arrival time, burst time and completion time.',
        a: 'Arrival time (AT): when the process enters the ready queue. Burst time (BT): the CPU time it needs. Completion time (CT): when it finishes.' },
      { type: 'w', tag: 'core', scene: 'terms', q: 'Define turnaround time. Give the formula.',
        a: 'The total time from arrival to completion. TAT = CT − AT. It includes both waiting and running time.' },
      { type: 'w', tag: 'core', scene: 'terms', q: 'Define waiting time. Give the formula.',
        a: 'The total time a process spends waiting in the ready queue. WT = TAT − BT (assuming the process does no I/O).' },
      { type: 'w', tag: 'core', scene: 'terms', q: 'Define response time. Give the formula.',
        a: 'The time from arrival until the process gets the CPU for the first time. RT = (first time on CPU) − AT. (The textbook phrases it as the time until the first response is produced; numericals use first CPU time.)' },
      { type: 'w', tag: 'core', scene: 'criteria', q: 'What is throughput? What is CPU utilization?',
        a: 'Throughput: the number of processes completed per unit time. CPU utilization: the percentage of time the CPU is busy doing work.' },
      { type: 'w', tag: 'core', scene: 'gantt', q: 'What is a Gantt chart in CPU scheduling?',
        a: 'A horizontal time bar that shows which process runs on the CPU in each time interval, with the start and end times written below the boxes. The end of a process\'s last box is its completion time.' },
    ]},

    { title: 'B. Concepts: the "why" and "how" questions', note: 'These are the most common interview questions on this topic. Answer in 3–4 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q2)', scene: 'preemptive', q: 'Explain preemptive and non-preemptive scheduling.',
        a: 'Preemptive: the OS can interrupt a running process and give the CPU to another one (time slice over, higher-priority arrival); the interrupted process goes back to the ready queue. Examples: Round Robin, SRTF, preemptive Priority. Non-preemptive: a process keeps the CPU until it finishes or waits for I/O. Examples: FCFS, SJF, non-preemptive Priority.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q15); also ' + SRC_GFG + ' (Q57)', scene: 'criteria', q: 'What are the goals of CPU scheduling?',
        a: 'Maximize CPU utilization and throughput; minimize turnaround time, waiting time and response time; and be fair, so that no process waits forever.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Why does an OS need CPU scheduling?',
        a: 'One CPU core runs one process at a time, and processes often stop to wait for I/O. Without scheduling, the CPU would sit idle during that wait. The scheduler gives the CPU to another ready process, keeping the CPU busy and waiting times low.' },
      { type: 'w', tag: 'core', scene: 'preemptive', q: 'At which moments can the CPU scheduler make a decision?',
        a: '(1) Running → Waiting (asks for I/O), (2) Running → Ready (timer interrupt), (3) Waiting → Ready (I/O done), (4) the process terminates. If decisions happen only at 1 and 4, scheduling is non-preemptive; otherwise it is preemptive.' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'Why is waiting time = turnaround time − burst time?',
        a: 'Turnaround time is the whole stay in the system. During BT units of it the process is running; for the rest it is waiting. So WT = TAT − BT (assuming no I/O).' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'When is response time equal to waiting time, and when is it smaller?',
        a: 'In non-preemptive scheduling a process runs in one go once it starts, so RT = WT. In preemptive scheduling it can be stopped and wait again later, so WT can be larger than RT.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'Why does preemptive scheduling have more overhead?',
        a: 'Every preemption causes a context switch (save one process\'s state, load another\'s), which is pure overhead. Preemptive scheduling switches more often than non-preemptive.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q3)', scene: 'why', q: 'What is the role of a dispatcher in CPU scheduling?',
        a: 'It gives the CPU to the process chosen by the short-term scheduler: it performs the context switch, switches to user mode and jumps to the right place in the program. The time it takes is the dispatch latency (Lesson 9).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12)', scene: 'algorithms', q: 'What are the different scheduling algorithms?',
        a: 'FCFS (first come first serve), SJF (shortest job first), SRTF (shortest remaining time first, preemptive SJF), Priority, Round Robin (fixed time slice in turns), and Multilevel Queue / Multilevel Feedback Queue. Details: Lessons 14–17.' },
      { type: 'w', tag: 'verified', src: SRC_CAP, scene: 'algorithms', q: 'Explain CPU scheduling algorithms such as FCFS, SJF, and Round Robin. (Lesson-13-level answer; full solutions come in Lessons 14 and 16.)',
        a: 'FCFS: the process that arrives first runs first; non-preemptive. SJF: the process with the shortest burst time runs first; minimizes average waiting time; non-preemptive (its preemptive version is SRTF). Round Robin: every process gets a fixed time slice in turns; preemptive; good response time for time-sharing systems.' },
    ]},

    { title: 'C. Numericals: Gantt chart, CT, TAT, WT, RT', note: 'Asked in online MCQ tests and GATE. Always draw the Gantt chart first. Use TAT = CT − AT, WT = TAT − BT, RT = first CPU − AT. A process starts at the later of (previous completion, its arrival).', qs: [
      { type: 'w', tag: 'new', scene: 'gantt', q: 'P1 (AT 0, BT 4), P2 (AT 1, BT 3), P3 (AT 2, BT 1) get the CPU in the order P1 → P2 → P3, non-preemptive. Find CT, TAT, WT for each and the averages.',
        a: 'Gantt: P1 0–4, P2 4–7, P3 7–8. CT = 4, 7, 8. TAT = 4, 6, 6 (average 16/3 = 5.33). WT = 0, 3, 5 (average 8/3 = 2.67). RT = WT = 0, 3, 5.' },
      { type: 'w', tag: 'new', scene: 'gantt', q: 'Three processes all arrive at time 0 with burst times P1 = 5, P2 = 3, P3 = 2. They run in the order P1, P2, P3 (non-preemptive). Find the average waiting time and average turnaround time.',
        a: 'Gantt: P1 0–5, P2 5–8, P3 8–10. CT = 5, 8, 10 = TAT (AT is 0). WT = 0, 5, 8. Average WT = 13/3 = 4.33. Average TAT = 23/3 = 7.67.' },
      { type: 'w', tag: 'new', scene: 'idle', q: 'P1 (AT 0, BT 2) and P2 (AT 4, BT 3) run in order. Draw the Gantt chart. What are CT, TAT and WT of P2, and the CPU utilization?',
        a: 'Gantt: P1 0–2, idle 2–4, P2 4–7. P2: CT 7, TAT 7 − 4 = 3, WT 0. CPU busy 5 of 7 units → utilization 5/7 ≈ 71.43%.' },
      { type: 'w', tag: 'new', scene: 'idle', q: 'P1 (AT 0, BT 3), P2 (AT 1, BT 2), P3 (AT 8, BT 2) run in the given order, non-preemptive. Find CT, TAT, WT for each, and the idle time.',
        a: 'Gantt: P1 0–3, P2 3–5, idle 5–8, P3 8–10. CT = 3, 5, 10. TAT = 3, 4, 2 (average 3). WT = 0, 2, 0 (average 2/3 ≈ 0.67). CPU idle for 3 units (utilization 7/10 = 70%).' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'Here is a Gantt chart: | P1 0–2 | P2 2–4 | P1 4–7 |. P1 has AT 0, BT 5; P2 has AT 1, BT 2. Find TAT, WT and RT of both processes.',
        a: 'P1: CT 7, TAT 7, WT 7 − 5 = 2, RT 0 − 0 = 0. P2: CT 4, TAT 4 − 1 = 3, WT 3 − 2 = 1, RT 2 − 1 = 1. Note P1\'s WT (2) is larger than its RT (0) because it was preempted.' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'Gantt chart: | P1 0–1 | P2 1–3 | P1 3–6 | P3 6–9 |. AT/BT: P1 (0, 4), P2 (1, 2), P3 (2, 3). Find the average WT and average RT.',
        a: 'CT = 6, 3, 9. TAT = 6, 2, 7. WT = 2, 0, 4 → average 6/3 = 2. RT = 0, 0, 4 → average 4/3 ≈ 1.33.' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'A process arrives at time 3, needs 4 units of CPU and completes at time 12. Find its turnaround time and waiting time.',
        a: 'TAT = 12 − 3 = 9. WT = 9 − 4 = 5.' },
      { type: 'w', tag: 'new', scene: 'terms', q: 'A process has turnaround time 10 and waiting time 6. What is its burst time?',
        a: 'BT = TAT − WT = 10 − 6 = 4.' },
      { type: 'w', tag: 'new', scene: 'criteria', q: 'A system completes 4 processes in 20 ms. The CPU was busy for 18 of those 20 ms. Find the throughput and CPU utilization.',
        a: 'Throughput = 4/20 = 0.2 processes per ms (one every 5 ms, i.e. 200 per second). CPU utilization = 18/20 = 90%.' },
      { type: 'w', tag: 'new', scene: 'idle', q: 'P1 (AT 0, BT 3), P2 (AT 2, BT 4), P3 (AT 4, BT 1), P4 (AT 10, BT 2) run in the given order, non-preemptive. Find the average TAT and average WT.',
        a: 'Gantt: P1 0–3, P2 3–7, P3 7–8, idle 8–10, P4 10–12. CT = 3, 7, 8, 12. TAT = 3, 5, 4, 2 → average 14/4 = 3.5. WT = 0, 1, 3, 0 → average 4/4 = 1.' },
    ]},

    { title: 'D. Real-world scenarios', note: 'Interviewers like to see you connect the terms to real systems.', qs: [
      { type: 'w', tag: 'new', scene: 'example', q: 'Map a doctor\'s clinic to CPU scheduling: what are the CPU, the ready queue, arrival time, burst time, turnaround time and waiting time?',
        a: 'Doctor = CPU; waiting room = ready queue; time the patient walks in = arrival time; time the doctor needs = burst time; walk-out minus walk-in = turnaround time; time sitting in the waiting room = waiting time.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'A long video export is running, and you click a button in another app. With non-preemptive scheduling, what might you notice? Why do desktop OSes use preemptive scheduling?',
        a: 'With non-preemptive scheduling the click might not be handled until the export gives up the CPU, so the app would feel frozen (poor response time). Preemptive scheduling lets the OS stop the export and run the interactive app quickly.' },
      { type: 'w', tag: 'new', scene: 'criteria', q: 'A backend team says "we finished more requests per second, but each user waits longer for the first byte". Which two scheduling criteria are they talking about?',
        a: 'Throughput (requests completed per second) went up, but response time (time until the first response) got worse. Criteria can trade off against each other.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'While VS Code waits for your next key press, what does the OS do with the CPU?',
        a: 'VS Code moves to the waiting state (I/O), so the scheduler gives the CPU to another ready process, e.g. Spotify. When the key press arrives, VS Code becomes ready again and soon gets the CPU.' },
      { type: 'w', tag: 'new', scene: 'idle', q: 'In a Gantt chart question, a student starts P2 at time 5 (when P1 finished), but P2 arrives at time 8. What is wrong, and what should the chart show?',
        a: 'P2 cannot run before it arrives. The CPU is idle from 5 to 8, and P2 starts at 8. Rule: start time = later of (previous completion, arrival).' },
    ]},

    { title: 'E. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q42)', scene: 'differences', q: 'What is the difference between preemptive and non-preemptive scheduling?',
        a: 'Preemptive: the OS can take the CPU away before the process finishes; more context switches; better response time; more complex; risk of starvation for low-priority processes. Non-preemptive: the process keeps the CPU until it finishes or waits for I/O; simpler, less overhead; a long process can block short ones.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q43)', scene: 'differences', q: 'What is the difference between cooperative multitasking and preemptive multitasking?',
        a: 'Cooperative: each process gives up the CPU by itself (same idea as non-preemptive scheduling); one misbehaving process can hog the CPU. Preemptive: the OS takes the CPU away using a timer, so it stays in control and the system stays responsive.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Turnaround time vs waiting time vs response time?',
        a: 'Turnaround: arrival → completion (CT − AT), includes running time. Waiting: total time in the ready queue (TAT − BT). Response: arrival → first time on the CPU (first CPU − AT).' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Burst time vs completion time?',
        a: 'Burst time is a duration (how much CPU time the process needs), given in the question. Completion time is a moment (when it finishes), which you read from the Gantt chart.' },
      { type: 'w', tag: 'new', scene: 'criteria', q: 'Throughput vs CPU utilization?',
        a: 'Throughput counts finished processes per unit time. Utilization is the percentage of time the CPU is busy. The CPU can be 100% busy with one huge job, giving high utilization but low throughput.' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_ISRO, scene: 'criteria', q: 'Which of the following is not an optimization criterion in the design of a CPU scheduling algorithm?', opts: ['Minimum CPU utilization', 'Maximum throughput', 'Minimum turnaround time', 'Minimum waiting time'], ans: 0, a: 'We want maximum CPU utilization, not minimum.' },
      { type: 'mcq', tag: 'verified', src: SRC_GATE02, scene: 'gate', q: 'Which of the following scheduling algorithms is non-preemptive?', opts: ['Round Robin', 'First-In First-Out', 'Multilevel Queue Scheduling', 'Multilevel Queue Scheduling with Feedback'], ans: 1, a: 'FIFO (FCFS) never takes the CPU away. Round Robin preempts when the time slice ends; the multilevel queues preempt when a higher-priority queue gets a process.' },
      { type: 'mcq', tag: 'mcq', scene: 'terms', q: 'Turnaround time of a process is:', opts: ['Completion time − Burst time', 'Completion time − Arrival time', 'Waiting time − Burst time', 'Arrival time + Burst time'], ans: 1, a: 'TAT = CT − AT.' },
      { type: 'mcq', tag: 'mcq', scene: 'terms', q: 'Waiting time of a process is:', opts: ['Turnaround time − Burst time', 'Completion time − Arrival time', 'Burst time − Arrival time', 'Turnaround time + Burst time'], ans: 0, a: 'WT = TAT − BT.' },
      { type: 'mcq', tag: 'mcq', scene: 'terms', q: 'The time from the arrival of a process until it gets the CPU for the first time is called:', opts: ['Turnaround time', 'Burst time', 'Response time', 'Completion time'], ans: 2, a: 'Response time = first CPU time − arrival time.' },
      { type: 'mcq', tag: 'mcq', scene: 'criteria', q: 'The number of processes completed per unit time is called:', opts: ['CPU utilization', 'Throughput', 'Turnaround time', 'Response time'], ans: 1, a: 'Throughput.' },
      { type: 'mcq', tag: 'mcq', scene: 'criteria', q: 'A good CPU scheduling algorithm should:', opts: ['Maximize waiting time', 'Minimize throughput', 'Maximize CPU utilization and minimize turnaround time', 'Maximize response time'], ans: 2, a: 'Maximize utilization and throughput; minimize turnaround, waiting and response time.' },
      { type: 'mcq', tag: 'mcq', scene: 'preemptive', q: 'Which algorithm is preemptive?', opts: ['FCFS', 'Non-preemptive SJF', 'Round Robin', 'Non-preemptive Priority'], ans: 2, a: 'Round Robin takes the CPU away when the time slice ends.' },
      { type: 'mcq', tag: 'mcq', scene: 'preemptive', q: 'In non-preemptive scheduling, a running process leaves the CPU only when it:', opts: ['Uses up its time slice', 'Finishes or goes to wait for I/O', 'A higher-priority process arrives', 'The timer interrupts'], ans: 1, a: 'The OS cannot take the CPU away; the process gives it up by finishing or blocking for I/O.' },
      { type: 'mcq', tag: 'mcq', scene: 'preemptive', q: 'A state change from Running to Ready happens because of:', opts: ['An I/O request', 'Process termination', 'Preemption (e.g. timer interrupt)', 'I/O completion'], ans: 2, a: 'Running → Ready means the OS took the CPU away: preemption.' },
      { type: 'mcq', tag: 'mcq', scene: 'gantt', q: 'Processes A, B, C all arrive at time 0 with burst times 4, 2 and 6, and run in the order A, B, C. The average waiting time is:', opts: ['2.00', '3.33', '4.00', '7.33'], ans: 1, a: 'Gantt: A 0–4, B 4–6, C 6–12. WT = 0, 4, 6 → 10/3 ≈ 3.33. (7.33 is the average turnaround time.)' },
      { type: 'mcq', tag: 'mcq', scene: 'terms', q: 'A process arrives at time 2, has burst time 5 and completes at time 11. Its waiting time is:', opts: ['9', '4', '6', '2'], ans: 1, a: 'TAT = 11 − 2 = 9; WT = 9 − 5 = 4.' },
      { type: 'mcq', tag: 'mcq', scene: 'idle', q: 'P1 (AT 0, BT 2) and P2 (AT 4, BT 3) run in order. For how long is the CPU idle?', opts: ['0', '1', '2', '4'], ans: 2, a: 'P1 ends at 2, P2 arrives at 4 → idle from 2 to 4 = 2 units.' },
      { type: 'mcq', tag: 'mcq', scene: 'gantt', q: 'In a Gantt chart, the completion time of a process is:', opts: ['The start of its first box', 'The end of its last box', 'The length of its box', 'Its arrival time plus its burst time, always'], ans: 1, a: 'The end of its last box. (AT + BT is correct only if it never waited.)' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which statement about preemptive scheduling is true?', opts: ['It has fewer context switches than non-preemptive', 'It never causes starvation', 'It usually gives better response time for interactive processes', 'It is simpler to implement'], ans: 2, a: 'Preemptive scheduling responds faster, but has more context switches, is more complex, and low-priority processes can starve.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'terms', q: 'Turnaround time = completion time − burst time.', ans: false, a: 'False. TAT = CT − AT; WT = TAT − BT.' },
      { type: 'tf', tag: 'new', scene: 'terms', q: 'In non-preemptive scheduling, the response time of a process equals its waiting time.', ans: true, a: 'True. Once it starts, it runs to the end, so it waits only once.' },
      { type: 'tf', tag: 'new', scene: 'criteria', q: 'A good scheduler tries to minimize throughput.', ans: false, a: 'False. Throughput (work finished per unit time) should be maximized.' },
      { type: 'tf', tag: 'new', scene: 'preemptive', q: 'FCFS is a preemptive algorithm.', ans: false, a: 'False. FCFS is non-preemptive.' },
      { type: 'tf', tag: 'new', scene: 'preemptive', q: 'SJF and SRTF are the same algorithm.', ans: false, a: 'False. SJF is non-preemptive; SRTF is its preemptive version (Lesson 14).' },
      { type: 'tf', tag: 'new', scene: 'terms', q: 'Turnaround time can be smaller than burst time.', ans: false, a: 'False. TAT = WT + BT and WT ≥ 0, so TAT ≥ BT.' },
      { type: 'tf', tag: 'new', scene: 'idle', q: 'If the next process has not arrived yet, the CPU stays idle until it arrives.', ans: true, a: 'True. Show an idle box in the Gantt chart; the process starts at its arrival time.' },
      { type: 'tf', tag: 'new', scene: 'preemptive', q: 'Preemptive scheduling causes more context switches than non-preemptive scheduling.', ans: true, a: 'True. Every preemption is an extra context switch (overhead).' },
      { type: 'tf', tag: 'new', scene: 'why', q: 'The dispatcher decides which process should run next.', ans: false, a: 'False. The short-term scheduler decides; the dispatcher hands over the CPU.' },
      { type: 'tf', tag: 'new', scene: 'gate', q: 'If a process state diagram has a Running → Ready transition, the OS uses preemptive scheduling.', ans: true, a: 'True. Running → Ready means the CPU was taken away before the process finished or blocked.' },
    ]},
  ],
};
