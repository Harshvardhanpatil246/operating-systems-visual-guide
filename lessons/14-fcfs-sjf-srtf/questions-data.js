/* Lesson 14 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Every numerical answer was checked with a small FCFS / SJF / SRTF simulator AND by hand.
 * Tie rule (unless the question says otherwise): equal time → earlier arrival → lower process number;
 * in SRTF, equal remaining time → the running process continues (no preemption).
 */
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_CAP = 'placementpreparation.io: Capgemini interview questions (Operating Systems topic)';
const SRC_TB_SJF = 'Testbook: "Shortest Job First MCQ" page';
const SRC_G11 = 'GATE CS 2011 (seen on Testbook\'s question page)';
const SRC_G14A = 'GATE CS 2014, Set 1 Shift 1 (seen on Testbook\'s question page)';
const SRC_G14C = 'GATE CS 2014, Shift 3 (seen on Testbook\'s question page)';
const SRC_G16 = 'GATE CS 2016, Shift 1 (seen on Testbook\'s question page)';
const SRC_G17 = 'GATE CS 2017, Shift 1 (seen on Testbook\'s question page)';
const SRC_G24 = 'GATE CSE 2024, Set 2 (seen on ExamSide\'s question page)';
const QBANK = {
  lesson: 'Lesson 14: FCFS and SJF / SRTF',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q17)', scene: 'fcfs', q: 'Briefly explain FCFS.',
        a: 'First Come First Served: a non-preemptive scheduling algorithm. The process that arrives first in the ready queue (a FIFO queue) gets the CPU first and runs until it finishes. Simple, but short processes can wait a long time behind long ones (convoy effect).' },
      { type: 'w', tag: 'verified', src: SRC_CAP, scene: 'what', q: 'Explain CPU scheduling algorithms such as FCFS, SJF, and Round Robin.',
        a: 'FCFS runs processes in arrival order, non-preemptive; simple, no starvation, but convoy effect. SJF runs the process with the smallest burst time next (among arrived ones); minimum average waiting time, but burst times must be predicted and long jobs can starve. Round Robin gives each process a fixed time slice in turn, preemptive (Lesson 16).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12)', scene: 'what', q: 'What are the different scheduling algorithms?',
        a: 'FCFS, Shortest Job First (SJF / SJN), Shortest Remaining Time First (SRTF), Priority scheduling, Round Robin, and Multilevel Queue scheduling. This lesson covers the first three; Priority and Round Robin come in Lessons 15 and 16.' },
      { type: 'w', tag: 'core', scene: 'sjf', q: 'What is SJF (Shortest Job First) scheduling?',
        a: 'Among the processes that have arrived, the one with the smallest CPU burst time runs next. In its basic form it is non-preemptive: once a process starts, it runs to completion.' },
      { type: 'w', tag: 'core', scene: 'srtf', q: 'What is SRTF (Shortest Remaining Time First)?',
        a: 'The preemptive version of SJF. At every arrival and completion, the process with the smallest remaining time runs; a new arrival with less remaining time than the running process preempts it.' },
      { type: 'w', tag: 'core', scene: 'convoy', q: 'What is the convoy effect?',
        a: 'In FCFS, many short processes wait behind one long process that holds the CPU, so the average waiting time becomes large (and devices can sit idle). Like small cars stuck behind a slow truck on a one-lane road.' },
      { type: 'w', tag: 'core', scene: 'sjf', q: 'What is starvation in scheduling?',
        a: 'A ready process waits indefinitely because other processes are always chosen before it. In SJF/SRTF, long jobs can starve if short jobs keep arriving. Fix: aging (Lesson 15).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a Gantt chart in CPU scheduling?',
        a: 'A horizontal time bar that shows which process ran on the CPU in each time interval (including idle gaps). Completion times are read from it.' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'What is exponential averaging in SJF?',
        a: 'A way to predict the next CPU burst from past bursts: next prediction = α × (last actual burst) + (1 − α) × (last prediction), with 0 ≤ α ≤ 1.' },
    ]},

    { title: 'B. Concepts: the "why" and "how" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'sjf', q: 'Why does SJF give the minimum average waiting time?',
        a: 'Running a short job first makes fewer processes wait for it; a long job first makes everyone behind it wait longer. So putting shorter jobs earlier always lowers (or keeps) the total waiting time. It is a known result: SJF is optimal for average waiting time (non-preemptive, jobs available together); SRTF is optimal when jobs arrive at different times.' },
      { type: 'w', tag: 'core', scene: 'sjf', q: 'Why is SJF difficult to implement in a real operating system?',
        a: 'The OS cannot know the length of the next CPU burst in advance. It can only predict it from past bursts (exponential averaging), so real SJF is only an approximation.' },
      { type: 'w', tag: 'core', scene: 'fcfs', q: 'Why is there no starvation in FCFS?',
        a: 'Each process waits only for the processes that arrived before it. Their number is finite, so every process eventually reaches the front of the queue and runs.' },
      { type: 'w', tag: 'new', scene: 'fcfs', q: 'Why is response time equal to waiting time in FCFS and non-preemptive SJF?',
        a: 'In non-preemptive scheduling a process starts once and runs to the end. All its waiting happens before its first run, so RT = first CPU time − AT = WT.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'Why can response time be smaller than waiting time in SRTF?',
        a: 'A process may start early (small RT) and then be preempted, waiting again later. WT counts all the waiting pieces; RT counts only the wait before the first run. Example: P1 in the lesson has RT 0 but WT 9.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'Why does SRTF have more overhead than SJF?',
        a: 'Every preemption is a context switch: the OS saves the running process\'s state (PCB) and loads another. SRTF preempts often; non-preemptive SJF never does.' },
      { type: 'w', tag: 'new', scene: 'convoy', q: 'How can the convoy effect be avoided?',
        a: 'Run short jobs first (SJF/SRTF), or use a preemptive, time-sliced algorithm such as Round Robin so a long job cannot hold the CPU for long.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'In SRTF, a new process arrives. What exactly do you compare it with?',
        a: 'Its burst time with the REMAINING time of the running process (not the running process\'s original burst). If the new one is smaller, it preempts. If equal, by the usual rule the running process continues.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Which formula for waiting time always works, even when a process ran in pieces?',
        a: 'WT = TAT − BT = CT − AT − BT. (Start time − AT gives the response time, not the waiting time, for a preempted process.)' },
    ]},

    { title: 'C. Numericals: draw the Gantt chart first', note: 'Times in ms. Tie rule: equal time → earlier arrival → lower process number; SRTF: equal remaining time → no preemption. All answers checked with a simulator.', qs: [
      { type: 'w', tag: 'new', scene: 'fcfs', q: 'FCFS. All arrive at time 0 in the order P1, P2, P3 with burst times 6, 2, 4. Find the average waiting time and average turnaround time.',
        a: 'Gantt: P1 0–6, P2 6–8, P3 8–12. CT 6, 8, 12 → TAT 6, 8, 12 (avg 26/3 ≈ 8.67). WT 0, 6, 8 → avg 14/3 ≈ 4.67 ms.' },
      { type: 'w', tag: 'new', scene: 'fcfs', q: 'FCFS with idle time. P1 (AT 1, BT 3), P2 (AT 2, BT 2), P3 (AT 8, BT 4). Draw the Gantt chart and find average WT and TAT.',
        a: 'Gantt: idle 0–1, P1 1–4, P2 4–6, idle 6–8, P3 8–12. CT 4, 6, 12 → TAT 3, 4, 4 (avg 11/3 ≈ 3.67). WT 0, 2, 0 → avg 2/3 ≈ 0.67 ms. Idle time is not anyone\'s waiting time.' },
      { type: 'w', tag: 'new', scene: 'convoy', q: 'Convoy effect. All arrive at 0: one job of 20 ms and three jobs of 2 ms. Find the average WT in FCFS when (a) the long job is first, (b) the long job is last.',
        a: '(a) Long first: WT 0, 20, 22, 24 → avg 66/4 = 16.5 ms. (b) Long last: WT 0, 2, 4, 6 → avg 12/4 = 3 ms. Same work; the big difference is the convoy effect.' },
      { type: 'w', tag: 'new', scene: 'sjf', q: 'Non-preemptive SJF. All arrive at 0: P1 = 6, P2 = 8, P3 = 7, P4 = 3. Find the average waiting time. Compare with FCFS.',
        a: 'SJF order: P4 0–3, P1 3–9, P3 9–16, P2 16–24. WT: P1 3, P2 16, P3 9, P4 0 → avg 28/4 = 7 ms. FCFS (P1, P2, P3, P4): WT 0, 6, 14, 21 → avg 41/4 = 10.25 ms.' },
      { type: 'w', tag: 'new', scene: 'sjf', q: 'Non-preemptive SJF. P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) as (AT, BT). Find the average waiting time.',
        a: 'P1 0–8 (only P1 at 0, cannot be stopped). At 8: P2 (4), P3 (9), P4 (5) → P2 8–12, P4 12–17, P3 17–26. WT: P1 0, P2 7, P3 15, P4 9 → avg 31/4 = 7.75 ms.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'SRTF with a tie. P1 (0, 5), P2 (1, 3), P3 (2, 1), P4 (3, 2) as (AT, BT). Draw the Gantt chart and find average WT.',
        a: 'P1 0–1; at 1 P2 (3) < P1 (4) → P2 1–2; at 2 P3 (1) < P2 (2) → P3 2–3; at 3 P4 arrives with 2 and P2 has 2 left → tie → P2 continues 3–5; P4 5–7; P1 7–11. WT: P1 6, P2 1, P3 0, P4 2 → avg 9/4 = 2.25 ms. (SJF on the same data gives 3.25, FCFS gives 4.)' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'SRTF. P1 (0, 4), P2 (1, 2), P3 (2, 3), P4 (3, 1). Find average WT and average RT.',
        a: 'P1 0–1; P2 (2) < P1 (3) → P2 1–3; at 3: P1 3, P3 3, P4 1 → P4 3–4; P1 (3) and P3 (3) tie → earlier arrival P1 4–7; P3 7–10. WT: P1 3, P2 0, P3 5, P4 0 → avg 8/4 = 2 ms. RT: P1 0, P2 0, P3 5, P4 0 → avg 5/4 = 1.25 ms.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'SRTF. P1 (0, 6), P2 (1, 3), P3 (2, 7). Find each process\'s WT and RT.',
        a: 'P1 0–1, P2 1–4 (3 < 5), P1 4–9, P3 9–16. WT: P1 3, P2 0, P3 7 (avg 10/3 ≈ 3.33). RT: P1 0, P2 0, P3 7 (avg 7/3 ≈ 2.33). P1 shows RT < WT.' },
      { type: 'w', tag: 'verified', src: SRC_G17, scene: 'gate', q: 'P1 (0, 7), P2 (3, 3), P3 (5, 5), P4 (6, 2) as (arrival, burst) in ms. Using pre-emptive SRTF, the average waiting time across all processes is ______ ms.',
        a: 'P1 0–3, P2 3–6, P4 6–8, P1 8–12, P3 12–17. WT: P1 5, P2 0, P3 7, P4 0 → 12/4 = 3 ms (official answer 3).' },
      { type: 'w', tag: 'verified', src: SRC_G14A, scene: 'gate', q: 'A (0, 6), B (3, 2), C (5, 4), D (7, 6), E (10, 3) as (arrival, execution time) in ms. Using SRTF, the average turnaround time is ______ ms.',
        a: 'A 0–3, B 3–5, A 5–8, C 8–12, E 12–15, D 15–21. TAT: A 8, B 2, C 7, D 14, E 5 → 36/5 = 7.2 ms (official answer 7.2).' },
      { type: 'w', tag: 'verified', src: SRC_G14C, scene: 'gate', q: 'SRTF. P1 (0, 12), P2 (2, 4), P3 (3, 6), P4 (8, 5) as (arrival, burst) in ms. The average waiting time is ______ ms.',
        a: 'P1 0–2, P2 2–6, P3 6–12, P4 12–17, P1 17–27. WT: P1 15, P2 0, P3 3, P4 4 → 22/4 = 5.5 ms (official answer 5.5).' },
    ]},

    { title: 'D. Scenarios and differences', note: 'Apply the ideas to real situations and compare.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Difference between SJF and SRTF?',
        a: 'SJF (basic) is non-preemptive: once a job starts, it finishes. SRTF is preemptive: a new arrival with less remaining time takes the CPU. SRTF gives lower average WT but more context switches.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare FCFS, SJF and SRTF on: preemption, average waiting time, starvation.',
        a: 'Preemption: FCFS no, SJF no, SRTF yes. Average WT: FCFS usually highest, SJF low, SRTF lowest. Starvation: FCFS none; SJF and SRTF can starve long jobs.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Scenario: an office printer prints jobs in the order they were sent. A 200-page report is sent just before five 1-page jobs. Which algorithm is this, and what problem do you see?',
        a: 'FCFS. The five short jobs wait behind the long one: the convoy effect. Printing short jobs first (SJF idea) would cut the average wait.' },
      { type: 'w', tag: 'new', scene: 'sjf', q: 'Scenario: a server uses SJF. Short requests keep arriving all day. What happens to a long batch report job?',
        a: 'It may wait indefinitely: starvation. The fix is aging, which slowly raises the priority of jobs that have waited long (Lesson 15).' },
      { type: 'w', tag: 'new', scene: 'fcfs', q: 'When is FCFS a reasonable choice?',
        a: 'When jobs are of similar length (no convoy problem), in simple batch systems, or when simplicity, low overhead and no starvation matter more than average waiting time.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'How would you write a program for non-preemptive SJF?',
        a: 'Sort processes by arrival. Keep a current time. Repeatedly: add all arrived processes to a min-heap keyed by (burst, arrival, id); if the heap is empty, jump time to the next arrival (idle); else pop the smallest, run it to completion, record CT. Then TAT = CT − AT, WT = TAT − BT.' },
    ]},

    { title: 'E. Interview follow-ups', note: 'Questions an interviewer may ask right after your first answer.', qs: [
      { type: 'w', tag: 'new', scene: 'fcfs', q: 'Is FCFS preemptive or non-preemptive? Which data structure does it use?',
        a: 'Non-preemptive. The ready queue is a simple FIFO queue.' },
      { type: 'w', tag: 'new', scene: 'sjf', q: 'Is SJF always non-preemptive?',
        a: 'SJF can be non-preemptive or preemptive. The preemptive form has its own name: SRTF. When people say just "SJF" they usually mean the non-preemptive one.' },
      { type: 'w', tag: 'new', scene: 'sjf', q: 'Two processes have the same burst time in SJF. Which runs first?',
        a: 'Follow the question\'s tie rule. If none is given, the usual convention is the earlier arrival first (i.e. FCFS among equals), then the lower process number.' },
      { type: 'w', tag: 'new', scene: 'srtf', q: 'In SRTF, when does the scheduler make decisions?',
        a: 'Only when a process arrives or completes. Between these events, the remaining-time order does not change, so no new decision is needed.' },
      { type: 'w', tag: 'new', scene: 'convoy', q: 'Does SJF completely remove the convoy effect?',
        a: 'Mostly, but not fully in the non-preemptive form: if a long job has already started, short jobs that arrive later still wait for it. SRTF removes this by preempting.' },
    ]},

    { title: 'F. MCQs: placement test and GATE style', note: 'Click an option. Numerical answers checked with a simulator.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'convoy', q: 'Which scheduling algorithm suffers from the convoy effect?', opts: ['Round Robin', 'SRTF', 'FCFS', 'Multilevel feedback queue'], ans: 2, a: 'FCFS: it is non-preemptive and runs in arrival order, so short jobs wait behind a long one.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which algorithm does NOT cause starvation?', opts: ['SJF', 'SRTF', 'FCFS', 'Both SJF and SRTF'], ans: 2, a: 'FCFS: every process eventually reaches the front of the queue.' },
      { type: 'mcq', tag: 'mcq', scene: 'srtf', q: 'SRTF is the preemptive version of:', opts: ['FCFS', 'Round Robin', 'SJF', 'Priority scheduling'], ans: 2, a: 'SRTF = preemptive SJF.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q14)', scene: 'what', q: 'Which scheduling is also known as "shortest-next-CPU-burst" scheduling?', opts: ['SJF', 'FCFS', 'Round Robin', 'Multilevel queue'], ans: 0, a: 'SJF: it depends on the length of the next CPU burst.' },
      { type: 'mcq', tag: 'verified', src: SRC_G16, scene: 'sjf', q: 'CPU-bound processes with unequal burst lengths are submitted at the same time. Which algorithm minimizes the average waiting time in the ready queue?', opts: ['Shortest remaining time first', 'Round robin with time quantum less than the shortest CPU burst', 'Uniform random', 'Highest priority first with priority proportional to CPU burst length'], ans: 0, a: 'SRTF (preemptive SJF) is optimal for average waiting time. Official answer: option 1.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q8)', scene: 'sjf', q: 'n tasks with known run times on a uniprocessor. Which algorithm gives the maximum throughput?', opts: ['Round Robin', 'Shortest Job First', 'FCFS', 'Priority scheduling'], ans: 1, a: 'SJF: short jobs finish early, so the most jobs complete in any given time.' },
      { type: 'mcq', tag: 'mcq', scene: 'convoy', q: 'FCFS. P1 = 24, P2 = 3, P3 = 3 ms, all arrive at 0 in that order. Average waiting time?', opts: ['3 ms', '10 ms', '17 ms', '27 ms'], ans: 2, a: 'WT 0, 24, 27 → 51/3 = 17 ms. (Short jobs first would give 3 ms: the convoy effect.)' },
      { type: 'mcq', tag: 'mcq', scene: 'sjf', q: 'Non-preemptive SJF. All arrive at 0 with burst times P1 = 6, P2 = 2, P3 = 4. Average waiting time?', opts: ['4.67 ms', '2.67 ms', '2 ms', '6.67 ms'], ans: 1, a: 'Order P2 0–2, P3 2–6, P1 6–12. WT 6, 0, 2 → 8/3 ≈ 2.67 ms. (4.67 is the FCFS answer.)' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q2)', scene: 'sjf', q: 'P1 = 10, P2 = 5, P3 = 8, P4 = 6 ms, all arrive at 0. With non-preemptive SJF, the average turnaround time is:', opts: ['15 ms', '16 ms', '17 ms', '18 ms'], ans: 1, a: 'Order P2 0–5, P4 5–11, P3 11–19, P1 19–29. TAT 5 + 11 + 19 + 29 = 64 → 16 ms.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q11)', scene: 'sjf', q: 'Three processes arrive at time 0 with CPU bursts 16, 20 and 10 ms. With prior knowledge of burst lengths, the minimum achievable average waiting time for a non-preemptive scheduler (nearest integer) is:', opts: ['12 ms', '15 ms', '18 ms', '20 ms'], ans: 0, a: 'Shortest first: 10, 16, 20 → WT 0, 10, 26 → 36/3 = 12 ms. (Testbook lists it as a numerical-entry question; options added here. Search results attribute it to GATE CS 2021 Set 1, not confirmed on an opened page.)' },
      { type: 'mcq', tag: 'verified', src: SRC_G11, scene: 'gate', q: 'P0 (0, 9), P1 (1, 4), P2 (2, 9) as (arrival, burst) in ms. Pre-emptive SJF; scheduling only at arrival or completion. Average waiting time?', opts: ['5.0 ms', '4.33 ms', '6.33 ms', '7.33 ms'], ans: 0, a: 'P0 0–1, P1 1–5, P0 5–13, P2 13–22. WT 4, 0, 11 → 15/3 = 5.0 ms.' },
      { type: 'mcq', tag: 'verified', src: SRC_G24, scene: 'gate', q: 'A (0, 10), B (2, 6), C (4, 3), D (6, 7) as (arrival, burst). Average waiting times under SRTF and non-preemptive SJF are:', opts: ['SRTF = 6, NP-SJF = 7', 'SRTF = 6, NP-SJF = 7.5', 'SRTF = 7, NP-SJF = 7.5', 'SRTF = 7, NP-SJF = 8.5'], ans: 1, a: 'SRTF: A 0–2, B 2–4, C 4–7, B 7–11, D 11–18, A 18–26 → WT 16, 3, 0, 5 = 24/4 = 6. NP-SJF: A 0–10, C 10–13, B 13–19, D 19–26 → WT 0, 11, 6, 13 = 30/4 = 7.5.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q10)', scene: 'srtf', q: 'P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) as (arrival, burst) in ms. Average waiting time with preemptive SJF (SRTF)?', opts: ['6.5 ms', '7.5 ms', '6.75 ms', '7.75 ms'], ans: 0, a: 'P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. WT 9, 0, 15, 2 → 26/4 = 6.5 ms. (Non-preemptive SJF would give 7.75.)' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q12)', scene: 'srtf', q: 'P0 (0, 7), P1 (1, 3), P2 (2, 7) as (arrival, burst) in ms. Pre-emptive SJF, scheduling only at arrival or completion. Average waiting time?', opts: ['3 ms', '3.67 ms', '4.47 ms', '4 ms'], ans: 1, a: 'P0 0–1, P1 1–4, P0 4–10, P2 10–17. WT 3, 0, 8 → 11/3 ≈ 3.67 ms.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_SJF + ' (Q5)', scene: 'srtf', q: 'P1 (0, 3), P2 (1, 1), P3 (3, 3), P4 (4, Z) as (arrival, burst). With SRTF the average waiting time is 1 ms. Find Z.', opts: ['3', '2', '5', '7'], ans: 1, a: 'Z = 2: P1 0–1, P2 1–2, P1 2–4, P4 4–6, P3 6–9. WT 1, 0, 3, 0 → 4/4 = 1 ms.' },
      { type: 'mcq', tag: 'mcq', scene: 'srtf', q: 'In SRTF, P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4). What is P1\'s response time and waiting time?', opts: ['RT 0, WT 0', 'RT 0, WT 9', 'RT 9, WT 9', 'RT 2, WT 9'], ans: 1, a: 'P1 starts at 0 (RT 0) but finishes at 16: WT = 16 − 0 − 7 = 9.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'fcfs', q: 'FCFS can cause starvation.', ans: false, a: 'False. FCFS has no starvation; its problem is the convoy effect.' },
      { type: 'tf', tag: 'new', scene: 'sjf', q: 'Basic SJF is a preemptive algorithm.', ans: false, a: 'False. Basic SJF is non-preemptive; the preemptive version is SRTF.' },
      { type: 'tf', tag: 'new', scene: 'sjf', q: 'In SJF, at time 0 you may run the shortest job even if it arrives at time 4.', ans: false, a: 'False. Only processes that have already arrived can be chosen.' },
      { type: 'tf', tag: 'new', scene: 'fcfs', q: 'Time when the CPU is idle is added to the waiting time of the next process.', ans: false, a: 'False. If the CPU is idle, nobody is waiting. A process that arrives to a free CPU has WT 0.' },
      { type: 'tf', tag: 'new', scene: 'srtf', q: 'In SRTF, a newly arrived process is compared with the running process\'s original burst time.', ans: false, a: 'False. It is compared with the running process\'s REMAINING time.' },
      { type: 'tf', tag: 'new', scene: 'srtf', q: 'In SRTF, a process\'s response time can be less than its waiting time.', ans: true, a: 'True. It can start early and then be preempted (e.g. RT 0, WT 9).' },
      { type: 'tf', tag: 'new', scene: 'fcfs', q: 'In non-preemptive scheduling, response time equals waiting time.', ans: true, a: 'True. A process starts once and never stops.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'SRTF generally causes more context switches than FCFS.', ans: true, a: 'True. Each preemption is an extra context switch.' },
      { type: 'tf', tag: 'new', scene: 'sjf', q: 'The OS knows exactly how long each process\'s next CPU burst will be.', ans: false, a: 'False. It can only predict it (e.g. exponential averaging).' },
    ]},
  ],
};
