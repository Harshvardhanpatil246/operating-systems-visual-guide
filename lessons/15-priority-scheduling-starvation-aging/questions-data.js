/* Lesson 15 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Convention in every question unless stated: LOWER number = HIGHER priority; equal priority -> FCFS (earlier arrival).
 * Every numerical answer was checked with a small simulator (non-preemptive + preemptive) AND by hand.
 * The simulator also reproduced GATE CS 2017's accepted answer (29) and three GeeksforGeeks worked examples.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_TB = 'Testbook: Process Scheduling MCQ quiz';
const QBANK = {
  lesson: 'Lesson 15: Priority Scheduling, Starvation, Aging',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'What is priority scheduling?',
        a: 'A CPU scheduling algorithm in which every process has a priority number and the CPU is given to the ready process with the highest priority. Equal priorities are usually served in FCFS order. It can be preemptive or non-preemptive.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q46)', scene: 'starvation', q: 'What are starvation and aging in an operating system?',
        a: 'Starvation (indefinite blocking): a ready process waits indefinitely because other (higher-priority) processes keep getting the CPU. Aging: a technique that prevents starvation by gradually increasing the priority of a process the longer it waits.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q18)', scene: 'inversion', q: 'Explain the concept of priority inversion.',
        a: 'A high-priority task waits for a resource (lock) held by a low-priority task, and a medium-priority task that does not need the resource preempts the low one. So the high task is delayed by lower-priority work. The usual fix is priority inheritance.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12)', scene: 'what', q: 'What are the different scheduling algorithms? (Name them, and say where priority scheduling fits.)',
        a: 'FCFS, SJF, SRTF, Priority (preemptive and non-preemptive), Round Robin, Multilevel Queue, Multilevel Feedback Queue. Priority scheduling picks the highest-priority ready process; SJF is a special case of it (priority = burst time).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is non-preemptive priority scheduling?',
        a: 'The highest-priority ready process gets the CPU and keeps it until it finishes (or blocks for I/O). A higher-priority process that arrives meanwhile waits until the running process finishes.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is preemptive priority scheduling?',
        a: 'If a process with strictly higher priority arrives, it immediately takes the CPU from the running process. The preempted process goes back to the ready queue with its remaining burst time.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is the tie-break rule in priority scheduling?',
        a: 'When two ready processes have the same priority, the one that arrived first runs first (FCFS). In preemptive scheduling, an equal-priority newcomer does not preempt the running process.' },
      { type: 'w', tag: 'core', scene: 'types', q: 'What is the difference between static and dynamic priority?',
        a: 'Static priority is fixed when the process is created and never changes. Dynamic priority changes while the process is in the system, for example aging raises it while the process waits.' },
      { type: 'w', tag: 'core', scene: 'inversion', q: 'What is priority inheritance?',
        a: 'A fix for priority inversion: while a low-priority task holds a lock that a high-priority task needs, the low task temporarily runs at the high task\'s priority, so medium-priority tasks cannot preempt it. It returns to its own priority after releasing the lock.' },
      { type: 'w', tag: 'core', scene: 'starvation', q: 'What is "indefinite blocking"?',
        a: 'Another name for starvation: a process that is ready to run waits for the CPU (or a resource) for an unbounded time because others are always chosen first.' },
    ]},

    { title: 'B. Concepts: the "why" and "how" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why do we need priority scheduling when FCFS is simpler?',
        a: 'Not all work is equally urgent. With FCFS an urgent job (keyboard input, a device or real-time task) may wait behind a long unimportant job. Priority scheduling lets important work run first.' },
      { type: 'w', tag: 'core', scene: 'starvation', q: 'Why does priority scheduling cause starvation?',
        a: 'The scheduler always picks the highest priority. If higher-priority processes keep arriving, a low-priority process is skipped every time and may never get the CPU.' },
      { type: 'w', tag: 'core', scene: 'aging', q: 'How does aging guarantee that a process will eventually run?',
        a: 'Its priority keeps improving as it waits. Because priorities have a limit (the best value), a waiting process eventually reaches the top priority and gets the CPU, no matter how many new processes arrive.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Explain why SJF is a special case of priority scheduling.',
        a: 'If each process\'s priority is set equal to its (predicted) burst time, with a smaller number meaning higher priority, the priority scheduler always picks the shortest job, which is exactly SJF.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'An exam question gives priority numbers but does not say whether a low or high number is more important. What do you do?',
        a: 'Use the common convention, lower number = higher priority (used by most textbooks and stated in GATE questions such as "0 is the highest priority"), and clearly write that assumption in the answer. Conventions differ: Windows uses 31 as the highest.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'In preemptive priority scheduling, when exactly does the scheduler check whether to switch?',
        a: 'Whenever a new process arrives (it may have higher priority) and whenever the running process finishes or blocks. In non-preemptive scheduling, only when the running process finishes or blocks.' },
      { type: 'w', tag: 'new', scene: 'nonpreemptive', q: 'Why is response time equal to waiting time for every process in non-preemptive priority scheduling?',
        a: 'Each process runs only once, from start to finish, without being interrupted. So all of its waiting happens before its first run: first CPU time − AT equals CT − AT − BT.' },
      { type: 'w', tag: 'new', scene: 'inversion', q: 'Why is priority inversion dangerous in real-time systems?',
        a: 'A high-priority (time-critical) task can be delayed for an unpredictable time by unrelated medium-priority work, so it may miss its deadline. On Mars Pathfinder (1997) this caused repeated computer resets.' },
    ]},

    { title: 'C. Numericals: Gantt chart, CT, TAT, WT, RT', note: 'Asked in online MCQ tests and GATE. Draw the Gantt chart first. Lower number = higher priority; ties → FCFS, unless the question says otherwise.', qs: [
      { type: 'w', tag: 'new', scene: 'nonpreemptive', q: 'Non-preemptive priority: P1 (AT 0, BT 5, pri 3), P2 (AT 1, BT 3, pri 1), P3 (AT 2, BT 1, pri 4), P4 (AT 3, BT 2, pri 2). Find the Gantt chart, average TAT and average WT.',
        a: 'Gantt: P1 0–5 | P2 5–8 | P4 8–10 | P3 10–11. CT: 5, 8, 11, 10. TAT: 5, 7, 9, 7 (total 28) → average TAT = 7. WT: 0, 4, 8, 5 (total 17) → <b>average WT = 4.25</b>.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'Preemptive priority, same table: P1 (0, 5, pri 3), P2 (1, 3, pri 1), P3 (2, 1, pri 4), P4 (3, 2, pri 2). Find the Gantt chart, average TAT and average WT.',
        a: 'Gantt: P1 0–1 | P2 1–4 | P4 4–6 | P1 6–10 | P3 10–11 (P2 preempts P1 at 1). CT: 10, 4, 11, 6. TAT: 10, 3, 9, 3 (total 25) → average TAT = 6.25. WT: 5, 0, 8, 1 (total 14) → <b>average WT = 3.5</b>.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'For the preemptive example above, find the response time of each process and the average response time.',
        a: 'First CPU times: P1 0, P2 1, P3 10, P4 4. RT = first CPU time − AT: 0, 0, 8, 1 → total 9 → <b>average RT = 2.25</b>.' },
      { type: 'w', tag: 'core', scene: 'nonpreemptive', q: 'All arrive at time 0. P1 (BT 10, pri 3), P2 (BT 1, pri 1), P3 (BT 2, pri 4), P4 (BT 1, pri 5), P5 (BT 5, pri 2). Find the average waiting time (classic textbook data).',
        a: 'Order by priority: P2 0–1 | P5 1–6 | P1 6–16 | P3 16–18 | P4 18–19. WT: P1 6, P2 0, P3 16, P4 18, P5 1 → total 41 → <b>average WT = 8.2</b>.' },
      { type: 'w', tag: 'verified', src: 'GATE CS 2017 (Set 2), seen on Testbook (accepted answer 29)', scene: 'gate', q: 'Preemptive priority, 0 is the highest priority, no I/O. P1 (AT 0, BT 11, pri 2), P2 (AT 5, BT 28, pri 0), P3 (AT 12, BT 2, pri 3), P4 (AT 2, BT 10, pri 1), P5 (AT 9, BT 16, pri 4). Average waiting time in ms?',
        a: 'Gantt: P1 0–2 | P4 2–5 | P2 5–33 | P4 33–40 | P1 40–49 | P3 49–51 | P5 51–67. CT: 49, 33, 51, 40, 67. WT = CT − AT − BT: 38, 0, 37, 28, 42 → total 145 → <b>average WT = 29 ms</b>.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Convention trap. All arrive at 0, non-preemptive: P1 (BT 7, priority 2), P2 (BT 4, priority 1), P3 (BT 6, priority 3). Find the average WT (a) if a lower number means higher priority, (b) if a higher number means higher priority.',
        a: '(a) Order P2 0–4, P1 4–11, P3 11–17 → WT 4, 0, 11 → average = 15 / 3 = <b>5</b>. (b) Order P3 0–6, P1 6–13, P2 13–17 → WT 6, 13, 0 → average = 19 / 3 ≈ <b>6.33</b>. Same data, different answer: always read the convention.' },
      { type: 'w', tag: 'new', scene: 'nonpreemptive', q: 'Non-preemptive with an idle gap: P1 (AT 0, BT 3, pri 2), P2 (AT 5, BT 2, pri 1), P3 (AT 6, BT 4, pri 3), P4 (AT 6, BT 1, pri 1). Find the Gantt chart and average WT.',
        a: 'Gantt: P1 0–3 | idle 3–5 | P2 5–7 | P4 7–8 | P3 8–12. CT: 3, 7, 12, 8. TAT: 3, 2, 6, 2. WT: 0, 0, 2, 1 → total 3 → <b>average WT = 0.75</b> (average TAT = 3.25). The CPU stays idle when no process has arrived.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'Preemptive with a tie: P1 (AT 0, BT 4, pri 2), P2 (AT 1, BT 3, pri 2), P3 (AT 2, BT 2, pri 1). Find the Gantt chart and average WT.',
        a: 'At 1, P2 has the same priority as P1 → no preemption. At 2, P3 (pri 1) preempts P1. At 4, P1 and P2 tie at 2 → P1 arrived first. Gantt: P1 0–2 | P3 2–4 | P1 4–6 | P2 6–9. CT: 6, 9, 4. WT: 2, 5, 0 → total 7 → <b>average WT = 7/3 ≈ 2.33</b>.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'Preemptive priority: P1 (AT 0, BT 4, pri 3), P2 (AT 1, BT 2, pri 2), P3 (AT 2, BT 3, pri 4), P4 (AT 3, BT 1, pri 1), P5 (AT 4, BT 2, pri 2). Find average WT and average RT.',
        a: 'Gantt: P1 0–1 | P2 1–3 | P4 3–4 | P5 4–6 | P1 6–9 | P3 9–12. CT: 9, 3, 12, 4, 6. WT: 5, 0, 7, 0, 0 → <b>average WT = 12/5 = 2.4</b>. RT: 0, 0, 7, 0, 0 → <b>average RT = 1.4</b>.' },
      { type: 'w', tag: 'new', scene: 'nonpreemptive', q: 'Solve the same 5 processes (P1 0/4/3, P2 1/2/2, P3 2/3/4, P4 3/1/1, P5 4/2/2 as AT/BT/priority) with non-preemptive priority. Average WT?',
        a: 'Gantt: P1 0–4 | P4 4–5 | P2 5–7 | P5 7–9 | P3 9–12 (at 5, P2 and P5 tie → P2 arrived first). WT: 0, 4, 7, 1, 3 → total 15 → <b>average WT = 3</b>. Higher than preemptive (2.4) for this input.' },
      { type: 'w', tag: 'new', scene: 'preemptive', q: 'P1 (AT 0, BT 8, pri 4), P2 (AT 2, BT 3, pri 2), P3 (AT 3, BT 1, pri 1), P4 (AT 5, BT 2, pri 3). Find the average WT with (a) preemptive and (b) non-preemptive priority.',
        a: '(a) Preemptive: P1 0–2 | P2 2–3 | P3 3–4 | P2 4–6 | P4 6–8 | P1 8–14. WT: 6, 1, 0, 1 → <b>average 2</b> (RT: 0, 0, 0, 1 → average 0.25). (b) Non-preemptive: P1 0–8 | P3 8–9 | P2 9–12 | P4 12–14. WT: 0, 7, 5, 7 → <b>average 4.75</b>.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'All arrive at 0. Priority = burst time (smaller = higher). P1 (BT 6), P2 (BT 8), P3 (BT 7), P4 (BT 3). Find the order and average WT. Which algorithm does this equal?',
        a: 'Order: P4 0–3 | P1 3–9 | P3 9–16 | P2 16–24. WT: P1 3, P2 16, P3 9, P4 0 → total 28 → <b>average WT = 7</b>. This is exactly <b>SJF</b>.' },
      { type: 'w', tag: 'new', scene: 'aging', q: 'Aging rule: a waiting process\'s priority number decreases by 1 for every 4 ms it waits (lower = higher). A process starts at priority 20. After how long does it reach priority 5?',
        a: 'It must improve by 20 − 5 = 15 levels. 15 × 4 ms = <b>60 ms</b> of waiting.' },
      { type: 'w', tag: 'core', scene: 'aging', q: 'Textbook aging example: priorities 0 (high) to 127 (low). A waiting process\'s priority improves by 1 every 15 minutes. How long does a priority-127 process take to reach 0?',
        a: '127 × 15 = 1905 minutes ≈ 31.75 hours, so <b>less than 32 hours</b>.' },
      { type: 'w', tag: 'new', scene: 'aging', q: 'Process L has priority 5 and arrives at 0. A new priority-1 job (burst 2) arrives every 2 units. Aging: every 2 units of waiting, L\'s priority number drops by 1; ties go to the earlier arrival. When does L first get the CPU?',
        a: 'L\'s priority: 5 at 0, 4 at 2, 3 at 4, 2 at 6, 1 at 8. At time 8 it ties with the new job (priority 1) and arrived earlier, so <b>L starts at time 8</b>. Without aging it might never run.' },
    ]},

    { title: 'D. Real-world scenarios', note: 'Interviewers like to see you connect theory to real systems.', qs: [
      { type: 'w', tag: 'new', scene: 'example', q: 'Explain priority scheduling, starvation and aging using a hospital emergency room.',
        a: 'Patients get a priority by seriousness (priority scheduling). A heart attack is treated before a sprained ankle that came earlier. If serious cases never stop, the ankle patient waits forever (starvation). A rule like "anyone waiting over 4 hours moves up" is aging.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'You start a long video export on Linux and do not want it to slow down your other work. What can you do, and which OS idea is this?',
        a: 'Start it with a higher nice value (for example with nice, or change it later with renice). On Linux, nice values run from −20 (high priority) to +19 (low priority). This is priority scheduling controlled by the user.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'A developer sets a Windows thread to the highest priority and it runs a long loop. What can go wrong?',
        a: 'Other threads may not get processor time, i.e. starvation. Microsoft\'s documentation warns that a thread running at the highest priority for extended periods stops other threads from getting processor time; high priority should be used only briefly for time-critical work.' },
      { type: 'w', tag: 'new', scene: 'starvation', q: 'A server uses non-preemptive priority. Users complain that some low-priority report jobs never finish during busy hours. Diagnose and fix.',
        a: 'The report jobs are starving: higher-priority requests keep arriving, so they are always skipped. Fix: add aging (raise their priority the longer they wait), or reserve some CPU share for them.' },
      { type: 'w', tag: 'new', scene: 'inversion', q: 'What happened on Mars Pathfinder in 1997, in 3 lines?',
        a: 'The lander kept resetting its computer. A high-priority task was blocked by a low-priority task holding a shared lock while medium-priority tasks ran (priority inversion). Engineers reproduced it on Earth and fixed it by enabling priority inheritance on that lock, sent as a software patch.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Why does typing in VS Code still feel instant while a big backup runs in the background?',
        a: 'The OS gives interactive work a higher priority than the background backup, so whenever you press a key the editor gets the CPU quickly (preemptive priority behaviour).' },
    ]},

    { title: 'E. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Difference between preemptive and non-preemptive priority scheduling?',
        a: 'Preemptive: a newly arrived higher-priority process takes the CPU immediately; more context switches; better response for urgent work. Non-preemptive: the running process finishes first; fewer switches; urgent work may wait. Both can cause starvation.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Difference between starvation and deadlock?',
        a: 'Starvation: one process waits very long or forever while other processes keep running; caused by unfair scheduling; fixed by aging. Deadlock: a group of processes wait for each other forever and none can continue; caused by circular waiting for resources (Module 5).' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Difference between starvation and priority inversion?',
        a: 'Starvation: a low-priority process waits too long because higher priorities keep coming; fix = aging. Priority inversion: a high-priority process waits for a lower-priority one that holds a resource, while medium-priority work runs; fix = priority inheritance.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Difference between priority scheduling and SJF?',
        a: 'SJF chooses by burst time only. Priority scheduling chooses by any priority (importance, system need, user setting). SJF is the special case where priority = burst time. Both can starve processes.' },
      { type: 'w', tag: 'new', scene: 'aging', q: 'Difference between starvation and aging?',
        a: 'Starvation is the problem (a process may wait forever). Aging is the solution (raise the priority of waiting processes over time so they eventually run).' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2023 (seen on ExamSIDE; original is multiple-correct: Priority and SJF)', scene: 'starvation', q: 'Which pair of CPU scheduling algorithms can potentially cause starvation?', opts: ['First-in First-out and Round Robin', 'Priority Scheduling and Shortest Job First', 'First-in First-out and Priority Scheduling', 'Round Robin and Shortest Job First'], ans: 1, a: 'Priority can starve low-priority processes; SJF can starve long jobs. FIFO and Round Robin give everyone a turn.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Q10)', scene: 'aging', q: 'Which technique solves indefinite blockage of low-priority jobs in general priority scheduling?', opts: ['Dirty bit', 'Compaction', 'Aging', 'Swapping'], ans: 2, a: 'Aging raises the priority of jobs that wait a long time.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Q13)', scene: 'aging', q: 'What is aging?', opts: ['Keeping track of cache contents', 'Keeping track of which pages are in memory', 'Keeping track of how many times a page is referenced', 'Increasing the priority of jobs to ensure termination in a finite time'], ans: 3, a: 'Aging = increasing the priority of waiting jobs so that they finish in finite time.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Q2)', scene: 'aging', q: 'Under preemptive priority scheduling, a low-priority process keeps getting interrupted by newly arriving higher-priority processes. Which mechanism most directly prevents indefinite postponement?', opts: ['Increasing the CPU burst estimate periodically', 'Increasing the process priority while it waits', 'Decreasing the time quantum after every interrupt', 'Increasing the number of ready queues periodically'], ans: 1, a: 'That is aging.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2010, seen on Testbook (accepted answer: I, II and III)', scene: 'gate', q: 'Which are true? I. Shortest remaining time first scheduling may cause starvation. II. Preemptive scheduling may cause starvation. III. Round robin is better than FCFS in terms of response time.', opts: ['I only', 'I and III only', 'II and III only', 'I, II and III'], ans: 3, a: 'All three are true. SRTF and preemptive priority can starve processes; RR gives better response time than FCFS.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2013, seen on Testbook (accepted answer: round robin)', scene: 'gate', q: 'A scheduler assigns priority proportional to waiting time. Every process starts with priority 0, priorities are re-evaluated every T time units, all processes arrive at time 0 and have no I/O. This algorithm is equivalent to:', opts: ['First-come-first-serve', 'Round robin', 'Shortest job first', 'Shortest remaining time first'], ans: 1, a: 'Every T units the process that waited longest gets the CPU next, so each gets T units in turn: Round Robin with quantum T.' },
      { type: 'mcq', tag: 'mcq', scene: 'nonpreemptive', q: 'All arrive at 0: P1 (BT 6, pri 2), P2 (BT 3, pri 1), P3 (BT 4, pri 3). Lower number = higher priority. Waiting time of P3?', opts: ['3', '6', '9', '13'], ans: 2, a: 'Order P2 0–3, P1 3–9, P3 9–13. P3 waits 9.' },
      { type: 'mcq', tag: 'mcq', scene: 'preemptive', q: 'Preemptive priority: P1 (AT 0, BT 5, pri 3), P2 (AT 1, BT 3, pri 1), P3 (AT 2, BT 1, pri 4), P4 (AT 3, BT 2, pri 2). Completion time of P1?', opts: ['5', '8', '10', '11'], ans: 2, a: 'P1 0–1, P2 1–4, P4 4–6, P1 6–10, P3 10–11. P1 completes at 10.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'Priority scheduling in which priority = predicted CPU burst time (smaller = higher) is the same as:', opts: ['FCFS', 'SJF', 'Round Robin', 'Multilevel queue'], ans: 1, a: 'SJF is a special case of priority scheduling.' },
      { type: 'mcq', tag: 'mcq', scene: 'inversion', q: 'A high-priority task is blocked on a lock held by a low-priority task, while a medium-priority task runs. This is called:', opts: ['Starvation', 'Deadlock', 'Priority inversion', 'Thrashing'], ans: 2, a: 'Priority inversion. Fix: priority inheritance.' },
      { type: 'mcq', tag: 'mcq', scene: 'inversion', q: 'The standard fix for priority inversion is:', opts: ['Aging', 'Priority inheritance', 'Increasing the time quantum', 'Paging'], ans: 1, a: 'Priority inheritance (also: priority ceiling protocol). Aging is the fix for starvation.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'In preemptive priority scheduling, a newly arrived process has the SAME priority as the running process. What happens (FCFS tie rule)?', opts: ['It preempts the running process', 'The running process continues', 'Both share the CPU equally', 'The newcomer is discarded'], ans: 1, a: 'Only a strictly higher priority preempts; equal priority waits (FCFS).' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'what', q: 'In every operating system, a bigger priority number means a more important process.', ans: false, a: 'False. Conventions differ: Linux nice uses −20 as high priority; Windows uses 31 as highest. Many textbooks and GATE use lower number = higher priority. Always read the question.' },
      { type: 'tf', tag: 'new', scene: 'nonpreemptive', q: 'In non-preemptive priority scheduling, a newly arrived higher-priority process immediately takes the CPU.', ans: false, a: 'False. It waits until the running process finishes. Taking the CPU immediately is preemptive scheduling.' },
      { type: 'tf', tag: 'new', scene: 'starvation', q: 'Only preemptive priority scheduling can cause starvation.', ans: false, a: 'False. Both preemptive and non-preemptive priority scheduling can starve low-priority processes.' },
      { type: 'tf', tag: 'new', scene: 'aging', q: 'Aging reduces the burst time of a waiting process.', ans: false, a: 'False. Aging changes only the priority, not the burst time.' },
      { type: 'tf', tag: 'new', scene: 'starvation', q: 'FCFS scheduling cannot cause starvation.', ans: true, a: 'True. Every process is served in arrival order, so each one eventually runs (assuming every process finishes).' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'Starvation and deadlock are the same thing.', ans: false, a: 'False. In starvation other processes keep running; in deadlock the processes in the group all wait for each other and none runs.' },
      { type: 'tf', tag: 'new', scene: 'inversion', q: 'In priority inversion, a low-priority process waits too long.', ans: false, a: 'False. That is starvation. In priority inversion, a high-priority process waits for a lower-priority one.' },
      { type: 'tf', tag: 'new', scene: 'nonpreemptive', q: 'In non-preemptive priority scheduling, each process\'s response time equals its waiting time.', ans: true, a: 'True. Each process runs once without interruption, so all its waiting happens before it first gets the CPU.' },
    ]},
  ],
};
