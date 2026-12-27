/* Lesson 16 question bank: Round Robin (RR) Scheduling.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page):
 *   - tie rule: a process arriving at the same instant a quantum ends joins the queue BEFORE the preempted process
 *   - context switches: every change to a different process (also after a process finishes); not the first dispatch; context-switch time = 0
 * Every numerical answer was checked with a small RR simulator and by hand.
 */
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_CAP = 'placementpreparation.io: Capgemini interview questions (Operating Systems topic)';
const SRC_TB = 'Testbook: "Round Robin MCQ Quiz" page';
const QBANK = {
  lesson: 'Lesson 16: Round Robin (RR) Scheduling',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q18)', scene: 'what', q: 'What is the RR (Round Robin) scheduling algorithm?',
        a: 'A preemptive CPU scheduling algorithm in which each process in the ready queue gets the CPU for a fixed time quantum in cyclic order. If it does not finish within its quantum, it is preempted and placed at the back of the ready queue. It is like FCFS with a time limit (also called time slicing); no process gets priority and there is no starvation.' },
      { type: 'w', tag: 'verified', src: SRC_CAP, scene: 'differences', q: 'Explain CPU scheduling algorithms such as FCFS, SJF and Round Robin.',
        a: 'FCFS: runs processes in arrival order; non-preemptive; simple but a long job makes everyone wait (convoy effect). SJF: runs the process with the smallest burst time first; lowest average waiting time; long jobs may starve; needs burst times. Round Robin: each process gets the CPU for one time quantum in turn and goes to the back of the queue if unfinished; preemptive; no starvation; good response time; more context switches.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12)', scene: 'differences', q: 'What are the different CPU scheduling algorithms?',
        a: 'FCFS (first come first served), SJF (shortest job first), SRTF (shortest remaining time first, preemptive SJF), Priority scheduling (preemptive or non-preemptive), Round Robin (time quantum in cyclic order), and multilevel queue / multilevel feedback queue (Lesson 17).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a time quantum (time slice)?',
        a: 'The fixed maximum amount of CPU time a process gets in one turn under Round Robin, e.g. 4 ms. When it runs out, the timer interrupt lets the OS preempt the process. Typical values are 10–100 ms (Silberschatz slides).' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate: "Explain preemptive and non-preemptive scheduling"); also ' + SRC_GFG + ' (Q42)', scene: 'what', q: 'Explain preemptive and non-preemptive scheduling. Which one is Round Robin?',
        a: 'Preemptive: the OS can take the CPU away from a running process (e.g. when its time quantum ends or a higher-priority process arrives). Non-preemptive: a process keeps the CPU until it finishes or blocks for I/O. Round Robin is preemptive: the timer interrupt preempts the process at the end of each quantum.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q14)', scene: 'relevance', q: 'What is a time-sharing system, and which scheduling algorithm suits it?',
        a: 'A system where many users/programs share one CPU and each gets a small time slice (time quantum) in turn, switching so fast that each feels it has the CPU to itself. Round Robin is the classic algorithm for it, because it gives every process regular turns and quick response.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'Which data structure is used for the ready queue in Round Robin?',
        a: 'A FIFO queue used in a circular way (a circular queue): the CPU takes from the front, and new or preempted processes join at the back.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'Why is it called "Round Robin"?',
        a: 'Because the processes take turns in a circle: front of the queue → CPU for one quantum → back of the queue → front again, until each one finishes. Everyone gets an equal turn.' },
      { type: 'w', tag: 'core', scene: 'how', q: 'In RR, what happens when a process finishes before its time quantum ends?',
        a: 'It releases the CPU at once and leaves. The next process in the ready queue starts immediately; the CPU does not stay idle for the rest of the quantum.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate: "What are the goals of CPU scheduling?")', scene: 'why', q: 'What are the goals of CPU scheduling? Which goal does Round Robin serve best?',
        a: 'Goals: high CPU utilization, high throughput, low turnaround time, low waiting time, low response time and fairness. Round Robin serves fairness and response time best: every process gets its share of the CPU in regular turns.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why does Round Robin give better response time than FCFS?',
        a: 'In FCFS, a long job keeps the CPU until it finishes, so later processes wait for its entire burst before their first run. In RR, no process holds the CPU for more than one quantum, so every process gets its first turn quickly.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'Why can there be no starvation in Round Robin?',
        a: 'The queue is FIFO and every unfinished process goes back into it, so each process is guaranteed a turn. With n processes and quantum q, a process waits at most (n − 1) × q for its next turn (Silberschatz slides), ignoring switch time.' },
      { type: 'w', tag: 'core', scene: 'quantum', q: 'What happens if the time quantum is very large?',
        a: 'If q is larger than every burst, each process finishes in its first turn, so RR behaves exactly like FCFS (Silberschatz slides: "q large ⇒ FIFO"). Short jobs again wait behind long ones and response time becomes poor.' },
      { type: 'w', tag: 'core', scene: 'quantum', q: 'What happens if the time quantum is very small?',
        a: 'There are very many context switches. Each switch is pure overhead, so the CPU spends a large share of its time switching instead of running programs. Example (OSTEP): 10 ms slice + 1 ms switch ≈ 10% wasted; with a 100 ms slice, under 1%.' },
      { type: 'w', tag: 'core', scene: 'quantum', q: 'How should the time quantum be chosen?',
        a: 'Much larger than the context-switch time, but small enough for good response. Rule of thumb from Silberschatz\'s slides: about 80% of CPU bursts should be shorter than q. Typical q is 10–100 ms; a context switch takes less than 10 microseconds.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Why is the average waiting time of RR usually higher than that of SJF?',
        a: 'SJF finishes short jobs first, which minimises the total waiting. RR keeps cutting every job into slices and rotating, so all jobs, including short ones that arrive behind others, are stretched out. Silberschatz: RR has "higher average turnaround than SJF, but better response".' },
      { type: 'w', tag: 'core', scene: 'how', q: 'What is the role of the timer interrupt in Round Robin?',
        a: 'The OS sets a hardware timer for one quantum before giving the CPU to a process. When it fires, control returns to the OS, which preempts the running process (if unfinished), saves its state in the PCB (context switch) and dispatches the next process from the queue. Without the timer, the OS could not take the CPU back.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate: "What is context switching in an OS?")', scene: 'cswitch', q: 'What is context switching, and why does Round Robin do so much of it?',
        a: 'Context switching = saving the state of the running process (in its PCB) and loading the saved state of another process. RR switches at the end of every quantum whenever another process is waiting, so it has more context switches than FCFS or SJF; that is its main overhead.' },
    ]},

    { title: 'C. The queue rule and counting context switches', note: 'The two conventions that decide RR answers. Learn them carefully.', qs: [
      { type: 'w', tag: 'core', scene: 'how', q: 'A new process arrives at the exact moment a running process\'s quantum ends. Which one enters the ready queue first?',
        a: 'Common convention (used in GeeksforGeeks\' and Testbook\'s solved examples, and in this course): the new arrival joins first, then the preempted process goes behind it. Some exams state the opposite rule; if the question gives a rule, follow the question.' },
      { type: 'w', tag: 'new', scene: 'how', q: 'In RR, a process\'s quantum ends but the ready queue is empty. What happens? Is it a context switch?',
        a: 'The same process simply continues for another quantum. There is no other process to switch to, so it is not counted as a context switch.' },
      { type: 'w', tag: 'core', scene: 'cswitch', q: 'How do you count the number of context switches from a Gantt chart?',
        a: 'Merge neighbouring blocks of the same process, then count the changes from one process to a different one: switches = number of blocks − 1 (ignore idle gaps). Do not count the first dispatch at time 0. A switch after a process finishes also counts (GATE CS 2022 counted it). Some questions count only preemptions, so read the question.' },
      { type: 'w', tag: 'new', scene: 'how', q: 'A process\'s quantum ends while two other processes arrived during that quantum. In what order do the three join the queue?',
        a: 'The two new processes join first, in order of their arrival times, and the preempted process joins after them at the back.' },
      { type: 'w', tag: 'verified', src: 'Testbook: GATE CS 2022 question page', scene: 'gate', q: 'GATE CS 2022 type: four processes P, Q, R, S (all at time 0, order P, Q, R, S), RR with quantum 4. You are told the number of context switches between named pairs (exactly one S→Q, one R→Q, two Q→R, no S→P). How do you find which burst combination is impossible?',
        a: 'For each option, draw the RR Gantt chart, merge blocks of the same process, list every consecutive pair (X→Y), count each pair and compare with the given counts. In that question, bursts P = 3, Q = 7, R = 7, S = 3 give P Q R S Q R: there is no R→Q switch, so that option is impossible (official answer). A switch to a ready process after another terminates also counts.' },
    ]},

    { title: 'D. Numericals (solve with a Gantt chart)', note: 'Tie rule: a new arrival joins before the preempted process. Context-switch time = 0. Every answer was checked with a simulator and by hand.', qs: [
      { type: 'w', tag: 'core', scene: 'example1', q: 'P1 = 24, P2 = 3, P3 = 3 (all arrive at 0), quantum = 4. Draw the Gantt chart and find the average WT, average TAT and the number of context switches.',
        a: 'Gantt: P1 0–4, P2 4–7, P3 7–10, then P1 10–30. CT: 30, 7, 10. TAT = CT: 30, 7, 10 → avg 47/3 = 15.67. WT = TAT − BT: 6, 4, 7 → avg 17/3 = 5.67. Context switches = 3 (P1→P2, P2→P3, P3→P1). (Classic Silberschatz example.)' },
      { type: 'w', tag: 'new', scene: 'example2', q: 'P1 (AT 0, BT 5), P2 (1, 4), P3 (2, 2), P4 (4, 1), quantum = 2. Show the ready queue, Gantt chart, average TAT, average WT and context switches.',
        a: 'Queue: t2 tie → P2, P3, P1; t4 tie → P3, P1, P4, P2. Gantt: P1 0–2, P2 2–4, P3 4–6, P1 6–8, P4 8–9, P2 9–11, P1 11–12. CT: 12, 11, 6, 9. TAT: 12, 10, 4, 5 → 7.75. WT: 7, 6, 2, 4 → 4.75. RT: 0, 1, 2, 4 → 1.75. Context switches = 6.' },
      { type: 'w', tag: 'verified', src: 'Testbook: GATE CS 2020 official paper question page', scene: 'gate', q: 'GATE CS 2020: P1 = 8, P2 = 7, P3 = 2, P4 = 4 ms, all arrive at 0. Find |avg TAT (SJF) − avg TAT (RR, quantum 4 ms, order P1, P2, P3, P4)|.',
        a: '5.25. SJF: P3 0–2, P4 2–6, P2 6–13, P1 13–21 → avg TAT (2 + 6 + 13 + 21)/4 = 10.5. RR: P1 0–4, P2 4–8, P3 8–10, P4 10–14, P1 14–18, P2 18–21 → CT 18, 21, 10, 14 → avg 63/4 = 15.75. Difference = 5.25.' },
      { type: 'w', tag: 'verified', src: SRC_TB + ' (Question 9)', scene: 'example1', q: 'P1 = 5, P2 = 7, P3 = 6, P4 = 4 ms, all arrive at 0, RR with quantum 4 ms. What is the waiting time of P4?',
        a: '12 ms. Gantt: P1 0–4, P2 4–8, P3 8–12, P4 12–16 (P4 finishes in its first turn). WT(P4) = 16 − 0 − 4 = 12.' },
      { type: 'w', tag: 'verified', src: SRC_TB + ' (Question 13)', scene: 'example2', q: 'RR with a time slice of 2 ms: P1 (BT 3, AT 0), P2 (BT 4, AT 2), P3 (BT 5, AT 5). Find the average turnaround time and average waiting time.',
        a: '5.66 ms and 1.66 ms. At t = 2, P2 arrives as P1\'s quantum ends → P2 first. Gantt: P1 0–2, P2 2–4, P1 4–5, P2 5–7, P3 7–12. CT: 5, 7, 12. TAT: 5, 5, 7 → 17/3 = 5.67. WT: 2, 1, 2 → 5/3 = 1.67. (With the other tie rule you would get 5 and 1, which is not Testbook\'s answer.)' },
      { type: 'w', tag: 'verified', src: SRC_TB + ' (Question 2)', scene: 'cswitch', q: 'RR with quantum 4 ms. A process needs 17 ms of CPU time and never blocks for I/O. How many times is it preempted?',
        a: '4 times. It runs 4, 4, 4, 4 (preempted after each) and then 1 ms (finishes, not preempted). Formula: ⌈17/4⌉ − 1 = 5 − 1 = 4.' },
      { type: 'w', tag: 'verified', src: SRC_TB + ' (Question 11)', scene: 'why', q: 'RR with quantum 4 ms. The CPU is free and 20 processes are waiting in the ready queue. What is the maximum time a process waits before it gets the CPU?',
        a: '76 ms. The last process waits for the other 19 to use one quantum each: (n − 1) × q = 19 × 4 = 76 ms (switch time ignored).' },
      { type: 'w', tag: 'verified', src: 'examside.com GATE CSE past questions (GATE CSE 1996); answer 9 also given by Testbook for the same question in a PSPCL paper', scene: 'gate', q: 'GATE CS 1996: jobs A, B, C, D arrive at time 0+ in that order with bursts 4, 1, 8, 1. RR with time slice 1. What is the completion time of A?',
        a: '9. Gantt: A 0–1, B 1–2 (done), C 2–3, D 3–4 (done), A 4–5, C 5–6, A 6–7, C 7–8, A 8–9 (done). C then runs alone to 14.' },
      { type: 'w', tag: 'verified', src: 'examside.com GATE CSE past questions (GATE CSE 1993; answer is our own working, no official key seen)', scene: 'gate', q: 'GATE CS 1993: jobs p, q, r, s, t arrive at 0+ in that order with bursts 4, 1, 8, 1, 2. RR with time slice 1. What is the departure (completion) time of p?',
        a: '11. Order: p q r s t p r t p r p → q done at 2, s at 4, t at 8, p at 11; r runs alone from 11 to 16.' },
      { type: 'w', tag: 'new', scene: 'example1', q: 'P1 = 10, P2 = 5, P3 = 8 (all arrive at 0), quantum = 2. Find the average WT and the average TAT.',
        a: 'Gantt: P1 0–2, P2 2–4, P3 4–6, P1 6–8, P2 8–10, P3 10–12, P1 12–14, P2 14–15 (done), P3 15–17, P1 17–19, P3 19–21 (done), P1 21–23 (done). CT: 23, 15, 21. WT: 13, 10, 13 → avg 12. TAT: 23, 15, 21 → avg 59/3 = 19.67. (Matches the output of GeeksforGeeks\' RR program for the same data.)' },
      { type: 'w', tag: 'new', scene: 'quantum', q: 'P1 = 24, P2 = 3, P3 = 3 (all at 0). Find the average WT with quantum 24. Which algorithm does RR become, and why?',
        a: 'Gantt: P1 0–24, P2 24–27, P3 27–30. WT: 0, 24, 27 → average 17. It becomes FCFS, because the quantum is at least as long as the longest burst, so every process finishes in its first turn. (With quantum 4 the average WT was 5.67.)' },
      { type: 'w', tag: 'new', scene: 'example1', q: 'P1 = 10, P2 = 4, P3 = 6 (all at 0), quantum = 5. Find CT, average WT and the number of context switches.',
        a: 'Gantt: P1 0–5, P2 5–9 (done), P3 9–14, P1 14–19 (done), P3 19–20 (done). CT: 19, 9, 20. WT: 9, 5, 14 → average 28/3 = 9.33. Context switches = 4 (5 blocks − 1).' },
      { type: 'w', tag: 'new', scene: 'example2', q: 'P1 (AT 0, BT 2), P2 (AT 5, BT 3), P3 (AT 6, BT 2), quantum = 2. The CPU becomes idle at one point. Find CT and the average WT.',
        a: 'P1 0–2 (done). CPU idle 2–5. P2 5–7 (1 left); P3 arrived at 6, so queue P3, P2. P3 7–9 (done). P2 9–10 (done). CT: 2, 10, 9. WT = CT − AT − BT: 0, 2, 1 → average 1. Idle time is not waiting time for anyone.' },
      { type: 'w', tag: 'new', scene: 'example2', q: 'P1 (AT 0, BT 5), P2 (AT 4, BT 2), P3 (AT 5, BT 4), quantum = 2. Find the average WT and the number of context switches.',
        a: 'P1 0–2; at 2 the queue is empty, so P1 continues 2–4 (no switch). At 4, P2 arrives as P1\'s quantum ends → queue P2, P1. P2 4–6 (done). P3 arrived at 5 → queue P1, P3. P1 6–7 (done). P3 7–11 (done). CT: 7, 6, 11. WT: 2, 0, 2 → average 4/3 = 1.33. Blocks: P1, P2, P1, P3 → 3 context switches. (Same result as GeeksforGeeks\' solved example.)' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'GATE CS 2012: P1 (AT 0, BT 5), P2 (AT 1, BT 7), P3 (AT 3, BT 4). Completion order under FCFS and under RR with quantum 2? Options: (A) FCFS P1, P2, P3; RR P1, P2, P3 (B) FCFS P1, P3, P2; RR P1, P3, P2 (C) FCFS P1, P2, P3; RR P1, P3, P2 (D) FCFS P1, P3, P2; RR P1, P2, P3.',
        a: 'Answer: (C). FCFS: P1, P2, P3 (CT 5, 12, 16). RR with quantum 2, new arrival first: P1 0–2, P2 2–4, P1 4–6 (P1 re-joined the queue at 2, before P3 arrived at 3), P3 6–8, P2 8–10, P1 10–11, P3 11–13, P2 13–16. So RR order is P1 (11), P3 (13), P2 (16). Accepted answer on GATE Overflow and Testbook: (C)' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'quantum', q: 'A time-sharing system uses RR with a quantum of 1 second. Users complain that typing feels laggy. What would you change and why?',
        a: 'Reduce the quantum (e.g. to tens of milliseconds). With a 1 s quantum, a keypress may wait for several other processes\' full seconds, so RR is close to FCFS. A smaller quantum gives every process frequent turns. But keep it much larger than the context-switch time to avoid overhead.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Interviewer: "Does Linux use Round Robin?"',
        a: 'Linux offers SCHED_RR, a real-time policy where each thread runs for at most a time quantum and is then put at the end of the list for its priority (manual page sched(7)). Normal threads use a different default scheduler (sched(7) names CFS, since Linux 2.6.23), so Linux does not use pure RR for everything.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Give 4 differences between FCFS and Round Robin.',
        a: '1) FCFS is non-preemptive; RR is preemptive (timer). 2) FCFS suffers from the convoy effect; RR cuts long jobs into slices. 3) FCFS can have poor response time; RR has good response time. 4) FCFS has the fewest context switches; RR has more. Also: RR with a very large quantum becomes FCFS.' },
      { type: 'w', tag: 'new', scene: 'why', q: '20 processes are in the ready queue of an RR system with a 10 ms quantum (switch time ignored). In the worst case, how long does a process wait before its first turn? Why does this matter?',
        a: '(n − 1) × q = 19 × 10 = 190 ms. It shows RR gives a guaranteed upper bound on waiting, which is why it has no starvation and gives predictable response time.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Why does RR not need to know burst times, while SJF does?',
        a: 'RR just gives every process the same fixed quantum in queue order, so it never compares job lengths. SJF must pick the shortest job, so it needs the (usually unknown, estimated) burst time of each process.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'List two advantages and two disadvantages of Round Robin.',
        a: 'Advantages: fair (equal share, no starvation); good response time, so it suits interactive/time-sharing systems; simple, needs no burst times. Disadvantages: more context switches (overhead); average waiting/turnaround time usually higher than SJF; performance depends heavily on the quantum; no priorities.' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 1)', scene: 'what', q: 'Which scheduling algorithm uses a fixed time quantum?', opts: ['FCFS', 'SJF', 'Round Robin', 'Priority-based'], ans: 2, a: 'Round Robin gives every process a fixed time quantum per turn.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 6)', scene: 'relevance', q: 'Round Robin scheduling is most suitable for:', opts: ['Batch OS', 'Hard real-time OS', 'Soft real-time OS', 'Time-sharing OS'], ans: 3, a: 'Time-sharing OS: RR gives every user/process quick, regular turns.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 15)', scene: 'what', q: 'The best data structure for the ready queue in Round Robin is a:', opts: ['Stack', 'Queue', 'Circular queue', 'Tree'], ans: 2, a: 'Circular queue: processes go round from the front to the CPU and back to the end.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 12)', scene: 'quantum', q: 'In Round Robin, as the time quantum increases, the average turnaround time:', opts: ['Increases', 'Decreases', 'Remains constant', 'Varies irregularly'], ans: 3, a: 'It varies irregularly: it does not always go down (or up) as q grows. (Testbook answer; Silberschatz has a figure "Turnaround Time Varies With The Time Quantum".)' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 10)', scene: 'gate', q: 'A scheduler gives each process a priority proportional to its waiting time (starting at zero, re-evaluated every T time units, highest priority runs). If no process does I/O and all arrive at time 0, it is equivalent to:', opts: ['FCFS', 'Round Robin', 'SJF', 'SRTF'], ans: 1, a: 'Round Robin: the running process\'s waiting time stops growing, so after each interval T another (longer-waiting) process gets the CPU, giving turns in a cycle.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: GATE CS 2010 official paper question page', scene: 'gate', q: 'GATE CS 2010. Which are true? I. SRTF scheduling may cause starvation. II. Preemptive scheduling may cause starvation. III. Round robin is better than FCFS in terms of response time.', opts: ['I only', 'I and III only', 'II and III only', 'I, II and III'], ans: 3, a: 'All three are true (official answer). SRTF can starve long jobs; preemption (e.g. by priority) can starve low-priority jobs; RR gives better response time than FCFS.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: GATE CS 2022 question page', scene: 'gate', q: 'GATE CS 2022: RR, quantum 4, P, Q, R, S arrive at 0 in that order. Exactly one S→Q, one R→Q, two Q→R switches and no S→P switch. Which burst combination (P, Q, R, S) is NOT possible?', opts: ['4, 10, 6, 2', '2, 9, 5, 1', '4, 12, 5, 4', '3, 7, 7, 3'], ans: 3, a: '(3, 7, 7, 3): the schedule is P 0–3, Q 3–7, R 7–11, S 11–14, Q 14–17, R 17–20, so there is no R→Q switch. The other three all give P Q R S Q R Q, which matches every count.' },
      { type: 'mcq', tag: 'mcq', scene: 'quantum', q: 'If the time quantum is larger than the longest CPU burst, Round Robin behaves like:', opts: ['SJF', 'Priority', 'FCFS', 'SRTF'], ans: 2, a: 'FCFS: each process finishes in its first turn, in queue order.' },
      { type: 'mcq', tag: 'mcq', scene: 'quantum', q: 'A very small time quantum in RR mainly causes:', opts: ['Starvation of long jobs', 'High context-switch overhead', 'The convoy effect', 'Lower response time for everyone without any cost'], ans: 1, a: 'Very many context switches, and each one is pure overhead.' },
      { type: 'mcq', tag: 'mcq', scene: 'example2', q: 'P1 (AT 0, BT 8), P2 (1, 2), P3 (2, 7), P4 (3, 3), P5 (4, 5), RR with quantum 3. The average waiting time is:', opts: ['10.4', '9.6', '11.2', '8.8'], ans: 0, a: '10.4. Gantt: P1 0–3, P2 3–5, P3 5–8, P4 8–11, P1 11–14, P5 14–17, P3 17–20, P1 20–22, P5 22–24, P3 24–25. CT: 22, 5, 25, 11, 24. WT: 14, 2, 16, 5, 15 → 52/5 = 10.4. (At t = 3, P4 arrives as P1\'s quantum ends, so P4 goes before P1.)' },
      { type: 'mcq', tag: 'mcq', scene: 'cswitch', q: 'P1 (AT 0, BT 3), P2 (1, 6), P3 (4, 4), P4 (6, 2), RR with quantum 2. How many context switches happen (not counting the first dispatch)?', opts: ['6', '7', '8', '5'], ans: 1, a: '7. Gantt: P1 0–2, P2 2–4, P1 4–5, P3 5–7, P2 7–9, P4 9–11, P3 11–13, P2 13–15 → 8 blocks → 7 switches. (Average WT = (2 + 8 + 5 + 3)/4 = 4.5.)' },
      { type: 'mcq', tag: 'mcq', scene: 'example1', q: 'P1 = 4, P2 = 5, P3 = 3 ms (all arrive at 0), quantum = 2 ms. The average waiting time is:', opts: ['5.33 ms', '6.33 ms', '7.00 ms', '4.00 ms'], ans: 1, a: '6.33 ms. Gantt: P1 0–2, P2 2–4, P3 4–6, P1 6–8 (done), P2 8–10, P3 10–11 (done), P2 11–12 (done). CT: 8, 12, 11 → WT 4, 7, 8 → 19/3 = 6.33. (Same as GeeksforGeeks\' solved example.)' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'what', q: 'Round Robin is a non-preemptive scheduling algorithm.', ans: false, a: 'False. It is preemptive: the timer interrupt takes the CPU away when the quantum ends.' },
      { type: 'tf', tag: 'new', scene: 'how', q: 'In RR, if a process needs less time than the quantum, the next process starts as soon as it finishes.', ans: true, a: 'True. The CPU does not wait for the rest of the quantum.' },
      { type: 'tf', tag: 'new', scene: 'why', q: 'Round Robin can cause starvation.', ans: false, a: 'False. Every process gets a turn within (n − 1) × q.' },
      { type: 'tf', tag: 'new', scene: 'quantum', q: 'A smaller time quantum is always better.', ans: false, a: 'False. Too small a quantum causes too many context switches (overhead).' },
      { type: 'tf', tag: 'new', scene: 'quantum', q: 'If the quantum is larger than every burst time, RR gives the same schedule as FCFS.', ans: true, a: 'True. Each process finishes in its first turn, in queue order.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'Round Robin usually gives the lowest average waiting time of all algorithms.', ans: false, a: 'False. SJF/SRTF give the lowest average waiting time. RR\'s strengths are fairness and response time.' },
      { type: 'tf', tag: 'new', scene: 'cswitch', q: 'When the ready queue is empty and the running process\'s quantum ends, it continues; this still counts as a context switch.', ans: false, a: 'False. No other process is loaded, so it is not a context switch.' },
      { type: 'tf', tag: 'new', scene: 'relevance', q: 'Linux schedules all normal threads with pure Round Robin.', ans: false, a: 'False. Linux offers SCHED_RR as a real-time policy; normal threads use a different default scheduler (CFS, per sched(7)).' },
    ]},
  ],
};
