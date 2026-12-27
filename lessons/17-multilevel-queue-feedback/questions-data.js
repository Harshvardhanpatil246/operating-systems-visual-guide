/* Lesson 17 question bank: Multilevel Queue (MLQ) & Multilevel Feedback Queue (MLFQ) Scheduling.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Rules used in every numerical (stated on the lesson page): new jobs enter the top queue; a job that uses its
 * full quantum moves down one queue; a lower queue runs only when all higher queues are empty; a higher-queue
 * arrival preempts a lower-queue job; a new arrival joins a queue before a job moved there at the same instant;
 * context-switch time = 0. Every numerical was checked with a small MLQ/MLFQ simulator and by hand, and each
 * gives the same answer under every convention for where a preempted job waits.
 */
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_SL = 'Skill-Lync: OS interview question "Multilevel Queue Scheduling" (difficulty: Medium)';
const SRC_TB = 'Testbook: "Multilevel Feedback Queue MCQ Quiz" page (no exam or year shown)';
const QBANK = {
  lesson: 'Lesson 17: Multilevel Queue & Multilevel Feedback Queue Scheduling',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12: its list includes multilevel queue)', scene: 'differences', q: 'What are the different CPU scheduling algorithms?',
        a: 'FCFS (first come first served), SJF (shortest job first), SRTF (preemptive SJF), Priority scheduling, Round Robin (fixed time quantum in cyclic order), Multilevel queue (several queues, each with its own policy) and Multilevel feedback queue (several queues, processes can move between them).' },
      { type: 'w', tag: 'verified', src: SRC_SL, scene: 'mlfq', q: 'Explain multilevel queue and multilevel feedback queue scheduling.',
        a: 'Multilevel queue: the ready queue is split into several queues by process type (e.g. foreground, background); each queue has its own algorithm (e.g. RR, FCFS); a process stays in its queue; queues are served by fixed priority or by a time slice each. Multilevel feedback queue: same structure, but processes move between queues by behaviour: a process that uses its full quantum moves down, interactive/I/O-bound ones stay up, and aging moves long-waiting ones up.' },
      { type: 'w', tag: 'core', scene: 'mlq', q: 'What is multilevel queue (MLQ) scheduling?',
        a: 'The ready queue is partitioned into several separate queues. Each process is permanently assigned to one queue based on its type, and each queue has its own scheduling algorithm (Silberschatz example: foreground → RR, background → FCFS). A second level of scheduling decides which queue gets the CPU.' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'What is multilevel feedback queue (MLFQ) scheduling?',
        a: 'A multilevel queue in which a process can move between the queues. New jobs start in the top queue; a job that uses its full quantum is moved to a lower queue; a job that waits too long in a low queue can be moved up (aging). So short and interactive jobs stay at high priority, CPU-bound jobs sink.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is the difference between a foreground (interactive) and a background (batch) process?',
        a: 'Foreground: the user is interacting with it now (editor, browser); it has short CPU bursts and needs quick response. Background: runs without the user waiting (report, backup, video export); it has long bursts and just needs to finish eventually.' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'What does "feedback" mean in a multilevel feedback queue?',
        a: 'The scheduler watches how a process actually behaves (did it use its full quantum or give up the CPU early?) and feeds that back into its queue: it is moved down, kept, or moved up. Its priority is adjusted from observed behaviour instead of being fixed.' },
      { type: 'w', tag: 'core', scene: 'params', q: 'Which parameters define a multilevel feedback queue scheduler?',
        a: '1) The number of queues. 2) The scheduling algorithm for each queue. 3) When to upgrade a process. 4) When to demote a process. 5) Which queue a process enters when it needs service. (Silberschatz slides.)' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'What is aging, and how is it done in an MLFQ?',
        a: 'Aging = gradually raising the priority of a process the longer it waits (Lesson 15). In an MLFQ it is done by moving a process that has waited too long in a low queue up to a higher queue (Silberschatz: "aging can be implemented this way"). OSTEP\'s version is a periodic priority boost that moves all jobs to the top queue.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why is one ready queue with one algorithm not enough?',
        a: 'Processes have different needs. Interactive processes need quick response (RR suits them); batch processes just need to finish (FCFS is enough, and RR only adds context switches). FCFS for everyone freezes interactive jobs behind long ones; RR for everyone chops long jobs into many slices. Separate queues let each group use a suitable algorithm.' },
      { type: 'w', tag: 'core', scene: 'mlq', q: 'In a multilevel queue, how are the queues scheduled against each other?',
        a: '1) Fixed priority: serve all of the higher queue first; a lower queue runs only when all higher queues are empty, and a higher-queue arrival preempts it. Starvation is possible. 2) Time slice: each queue gets a fixed share of CPU time, e.g. 80% to foreground (RR) and 20% to background (FCFS) (Silberschatz slides).' },
      { type: 'w', tag: 'core', scene: 'mlq', q: 'Why can a multilevel queue cause starvation?',
        a: 'With fixed priority between queues, a lower queue runs only when every higher queue is empty. If higher-queue processes keep arriving, lower-queue processes never get the CPU, and since MLQ assignment is permanent, they cannot move up either.' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'How does a multilevel feedback queue prevent starvation?',
        a: 'By aging: a process that waits too long in a low-priority queue is moved to a higher-priority queue, so it eventually runs. OSTEP does this with a periodic priority boost (all jobs move to the top queue after some time S).' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'In the classic MLFQ, why does the top queue have a small quantum (8 ms) and lower queues a bigger one (16 ms, then FCFS)?',
        a: 'Short and interactive jobs finish (or block for I/O) within the small top quantum, so they get fast service. A job that keeps using full quanta is CPU-bound; giving it longer slices lower down means fewer context switches (Lesson 16), and it runs when no short work is waiting.' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'How does an MLFQ favour interactive (I/O-bound) processes without being told which ones they are?',
        a: 'An interactive process gives up the CPU early to wait for input, before its quantum ends, so it is not demoted and stays in a high queue. A CPU-bound process keeps using its full quantum and is moved down. Behaviour decides the queue.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'SJF needs to know burst times in advance. Why does MLFQ not need them?',
        a: 'MLFQ learns from what a job does: every job starts at the top, and only jobs that use their full quanta move down. Short jobs therefore finish early in high queues, giving SJF-like results for them, without predicting any burst time. OSTEP: MLFQ "observes the execution of a job and prioritizes it accordingly".' },
      { type: 'w', tag: 'core', scene: 'mlfq', q: 'What are the disadvantages of a multilevel feedback queue?',
        a: 'It is the most complex scheduler to design and tune (many parameters); it has more overhead than MLQ because processes move between queues; without aging/boost, low queues can still starve; and a process can try to "game" it by giving up the CPU just before its quantum ends (OSTEP).' },
    ]},

    { title: 'C. Differences and comparisons', note: 'The MLQ vs MLFQ table is the most likely interview question on this topic.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Give at least four differences between multilevel queue and multilevel feedback queue scheduling.',
        a: '1) MLQ: permanent assignment; MLFQ: processes move between queues. 2) MLQ: queue chosen by process type; MLFQ: by behaviour (CPU time used). 3) MLQ: fixed priority; MLFQ: dynamic. 4) MLQ: starvation possible; MLFQ: prevented by aging. 5) MLQ: low overhead, inflexible; MLFQ: flexible but complex, more overhead. (GeeksforGeeks comparison page; Silberschatz slides.)' },
      { type: 'w', tag: 'core', scene: 'mlq', q: 'Fixed priority vs time slicing between the queues of an MLQ: compare them.',
        a: 'Fixed priority: higher queue always first; best response for the high queue; lower queues can starve. Time slicing: each queue gets a fixed share (e.g. 80% / 20%); the high queue is still favoured, but every queue gets some CPU time, so no queue starves completely.' },
      { type: 'w', tag: 'core', scene: 'mlq', q: 'List two advantages and two disadvantages of multilevel queue scheduling.',
        a: 'Advantages: each type of process gets a suitable algorithm; low scheduling overhead and predictable behaviour (interactive/system work gets priority). Disadvantages: starvation of low queues under fixed priority; inflexible: a process can never change its queue even if its behaviour changes.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'How is an MLFQ related to Priority scheduling and Round Robin?',
        a: 'Between queues it is priority scheduling (a higher queue always runs first), with priorities that change automatically by behaviour and waiting (aging). Inside a queue it typically uses Round Robin with that queue\'s quantum (the bottom queue may use FCFS).' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Both SJF and MLFQ favour short jobs. What is the key difference?',
        a: 'SJF must know (or estimate) each burst time in advance and pick the shortest. MLFQ does not know burst times: it gives every job a short turn at the top and demotes those that use their full quantum, so short jobs finish early automatically. MLFQ is also preemptive and uses aging to avoid starvation.' },
    ]},

    { title: 'D. Numericals (GATE-style practice; draw the Gantt chart with the queue on each block)', note: 'Rules: new jobs enter the top queue; full quantum used → down one queue; a lower queue runs only when higher queues are empty; a higher-queue arrival preempts; context-switch time = 0.', qs: [
      { type: 'w', tag: 'new', scene: 'example', q: 'MLFQ: Q0 = RR quantum 4, Q1 = RR quantum 8, Q2 = FCFS. Jobs A (burst 20), B (burst 3), C (burst 10) all arrive at 0 in the order A, B, C. Find the completion times and the average waiting time.',
        a: 'Gantt: A(Q0) 0–4 | B(Q0) 4–7 | C(Q0) 7–11 | A(Q1) 11–19 | C(Q1) 19–25 | A(Q2) 25–33. CT: A 33, B 7, C 25. WT = CT − BT: 13, 4, 15 → average 32/3 = 10.67. Check: 20 + 3 + 10 = 33 = last CT.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS). P1 (AT 0, BT 20), P2 (AT 4, BT 5). Find the Gantt chart and the average waiting time.',
        a: 'P1 runs 0–8 in Q0 (P2 arrives at 4, but it is in the same queue, so P1 keeps its quantum). P1 used its full 8 → Q1 (12 left). P2 runs 8–13 in Q0, done at 13. Q0 empty → P1 runs 13–25 in Q1, done at 25 (needs only 12 of its 16). CT: 25, 13. WT = CT − AT − BT: 5, 4 → average 4.5.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'MLFQ: Q0 = RR quantum 2, Q1 = RR quantum 4, Q2 = FCFS. P1 (AT 0, BT 7), P2 (AT 1, BT 3), P3 (AT 2, BT 1). Find the Gantt chart, completion times and average waiting time.',
        a: 'P1(Q0) 0–2 → Q1 (5 left). Q0 has P2 (arrived 1), P3 (arrived 2). P2(Q0) 2–4 → Q1 (1 left). P3(Q0) 4–5, done at 5. Q0 empty → Q1 order P1, P2: P1(Q1) 5–9 → Q2 (1 left); P2(Q1) 9–10, done at 10. P1(Q2) 10–11, done at 11. CT: 11, 10, 5. WT = CT − AT − BT: 4, 6, 2 → average 12/3 = 4.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS). A single job with burst 40 ms runs alone. How long does it run in each queue, how many times is it demoted, and when does it finish?',
        a: 'Q0: 8 ms (0–8) → demoted. Q1: 16 ms (8–24) → demoted. Q2: the remaining 16 ms (24–40), FCFS, finishes at 40. Demoted 2 times. (No other job, so no waiting.)' },
      { type: 'w', tag: 'new', scene: 'mlfq', q: 'In the classic MLFQ (Q0 = RR 8, Q1 = RR 16, Q2 = FCFS), which jobs finish in Q0, which in Q1, and which reach Q2 (ignoring I/O and aging)?',
        a: 'Burst ≤ 8 ms: finishes in Q0. Burst 9 to 24 ms: uses 8 in Q0, finishes in Q1 (needs at most 16 more). Burst > 24 ms: reaches Q2 and finishes there under FCFS.' },
      { type: 'w', tag: 'new', scene: 'mlq', q: 'MLQ with fixed priority (preemptive): Queue 0 (foreground) = RR quantum 2, Queue 1 (background) = FCFS. P1 background (AT 0, BT 6), P2 foreground (AT 1, BT 3), P3 foreground (AT 2, BT 2). Find the Gantt chart and the average waiting time.',
        a: 'P1 runs 0–1 (only process). P2 arrives at 1 in Queue 0 → preempts P1. P2 1–3 (1 left); P3 arrived at 2, so Queue 0 = P3, P2. P3 3–5, done at 5. P2 5–6, done at 6. Queue 0 empty → P1 6–11, done at 11. CT: 11, 6, 5. WT = CT − AT − BT: 5, 2, 1 → average 8/3 = 2.67. (Processes never change queue: this is MLQ, not MLFQ.)' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'mlq', q: 'An MLQ system gives the foreground queue fixed priority. Users start interactive apps all day. What happens to a background backup job, and how would you fix it?',
        a: 'It starves: the background queue runs only when the foreground queue is empty, which never happens. Fixes: time-slice between queues (e.g. 80% foreground, 20% background), or use an MLFQ with aging so a long-waiting job is moved up.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Your editor stays responsive while a big build runs in the background. Which scheduling idea explains this?',
        a: 'Multilevel (feedback) queue scheduling: the editor\'s short, interactive bursts keep it in a high-priority queue, while the CPU-hungry build uses its full quanta and sinks to lower queues, running when the editor has nothing to do. OSTEP says BSD-derived UNIX, Solaris and Windows NT-family systems use a form of MLFQ.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Interviewer: "Does Linux use a multilevel feedback queue?"',
        a: 'Don\'t claim that. The sources used here say Linux\'s default scheduler for normal threads is CFS (manual page sched(7)). OSTEP names BSD UNIX derivatives, Solaris and Windows NT and later as systems using a form of MLFQ; Silberschatz\'s slides say Solaris\' time-sharing class is an MLFQ.' },
      { type: 'w', tag: 'new', scene: 'mlfq', q: 'Can a process cheat an MLFQ to keep high priority? How is it prevented?',
        a: 'Yes (OSTEP): a process can issue a tiny I/O just before its quantum ends, so it never uses a full quantum and is never demoted, while still taking most of the CPU. OSTEP\'s fix: count the total CPU time a job uses at a level (its allotment), regardless of how often it gives up the CPU, and demote it once the allotment is used.' },
      { type: 'w', tag: 'new', scene: 'mlfq', q: 'A process is CPU-bound for a while (so it sinks to the lowest queue), then becomes interactive. What happens in MLQ and in MLFQ?',
        a: 'MLQ: nothing changes, it stays in whatever queue it was assigned. MLFQ: without a way up it would stay low; aging or OSTEP\'s periodic priority boost moves it back to the top, and then it stays there because it now gives up the CPU early. OSTEP notes the boost handles a "CPU-bound job [that] has become interactive".' },
      { type: 'w', tag: 'new', scene: 'params', q: 'Design a simple 3-queue MLFQ for a laptop. State all five parameters.',
        a: 'Example: 1) 3 queues. 2) Q0 = RR 8 ms, Q1 = RR 16 ms, Q2 = FCFS. 3) Upgrade: a job waiting more than a set time in Q1/Q2 moves up one queue (aging). 4) Demote: a job that uses its full quantum moves down one queue. 5) New jobs enter Q0. Lower queues run only when higher ones are empty.' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Questions 1–3, the same match question)', scene: 'differences', q: 'Match List-I (algorithm) with List-II (feature). A. FCFS  B. Round Robin  C. Multi level queue scheduling  D. Multi-level Feedback Queue. I. FCFS + preemption  II. Allows the processes to move between queues  III. Often long average waiting time  IV. Permanent assignment of processes to one specific queue',
        opts: ['A-II, B-II, C-II, D-IV', 'A-III, B-I, C-IV, D-II', 'A-I, B-II, C-IV, D-III', 'A-III, B-IV, C-I, D-II'], ans: 1,
        a: 'A-III, B-I, C-IV, D-II. FCFS often gives a long average waiting time; RR = FCFS + preemption (time quantum); MLQ = permanent assignment to one queue; MLFQ = processes can move between queues. (Testbook\'s answer: option 2.)' },
      { type: 'mcq', tag: 'verified', src: 'GATE CS 2002 (1 mark); accepted answer (B) on questions.examside.com GATE CSE 2002 page', scene: 'gate', q: 'GATE CS 2002. Which of the following scheduling algorithms is non-preemptive?',
        opts: ['Round Robin', 'First-In-First-Out', 'Multilevel Queue Scheduling', 'Multilevel Queue Scheduling with feedback'], ans: 1,
        a: '(B) First-In-First-Out: a process keeps the CPU until it finishes or blocks. RR preempts when the quantum expires; MLQ preempts a lower-queue process when higher-queue work arrives; MLQ with feedback does both.' },
      { type: 'mcq', tag: 'mcq', scene: 'mlq', q: 'In which scheduling algorithm are processes permanently assigned to one queue?', opts: ['Round Robin', 'Multilevel queue', 'Multilevel feedback queue', 'SRTF'], ans: 1, a: 'Multilevel queue. In a multilevel feedback queue, processes can move.' },
      { type: 'mcq', tag: 'mcq', scene: 'mlfq', q: 'In the classic MLFQ (Q0 = RR 8 ms, Q1 = RR 16 ms, Q2 = FCFS), a job that does not finish within its 8 ms in Q0:', opts: ['Stays in Q0 and goes to the back', 'Is moved to Q1', 'Is moved directly to Q2', 'Is terminated'], ans: 1, a: 'Moved to Q1 (Silberschatz slides: "If it does not finish in 8 milliseconds, job is moved to queue Q1").' },
      { type: 'mcq', tag: 'mcq', scene: 'mlq', q: 'In a multilevel queue with fixed priority between queues, a process in a lower queue runs:', opts: ['Every alternate time slice', 'Only when all higher-priority queues are empty', 'Only after it has waited 1 second', 'Never'], ans: 1, a: 'Only when all higher queues are empty. That is why starvation is possible.' },
      { type: 'mcq', tag: 'mcq', scene: 'mlfq', q: 'Which technique lets an MLFQ prevent starvation?', opts: ['Demotion', 'Aging (moving long-waiting processes up)', 'A larger quantum in Q0', 'Permanent queue assignment'], ans: 1, a: 'Aging: a process that waits too long in a low queue is moved to a higher queue.' },
      { type: 'mcq', tag: 'mcq', scene: 'mlq', q: 'In the textbook (Silberschatz) MLQ time-slice example, how is CPU time shared?', opts: ['50% foreground, 50% background', '80% foreground (RR), 20% background (FCFS)', '80% background (FCFS), 20% foreground (RR)', '100% foreground until it is empty'], ans: 1, a: '80% to the foreground queue (RR) and 20% to the background queue (FCFS).' },
      { type: 'mcq', tag: 'mcq', scene: 'params', q: 'Which of these is NOT one of the parameters that define an MLFQ scheduler?', opts: ['Number of queues', 'Scheduling algorithm for each queue', 'When to demote a process', 'Size of main memory'], ans: 3, a: 'Size of main memory. The five parameters: number of queues, algorithm per queue, when to upgrade, when to demote, which queue a new process enters.' },
      { type: 'mcq', tag: 'mcq', scene: 'example', q: 'MLFQ: Q0 = RR quantum 2, Q1 = RR quantum 4, Q2 = FCFS. P1 (AT 0, BT 7), P2 (AT 1, BT 3), P3 (AT 2, BT 1). The completion time of P2 is:', opts: ['9', '10', '11', '5'], ans: 1, a: '10. Gantt: P1(Q0) 0–2, P2(Q0) 2–4, P3(Q0) 4–5, P1(Q1) 5–9, P2(Q1) 9–10, P1(Q2) 10–11.' },
      { type: 'mcq', tag: 'mcq', scene: 'mlfq', q: 'In an MLFQ, a process that gives up the CPU to wait for I/O before its quantum ends usually:', opts: ['Is moved down one queue', 'Stays in the same queue', 'Is moved to the lowest queue', 'Is terminated'], ans: 1, a: 'Stays in the same queue (Wikipedia: it goes back to "the tail of the same queue"). That is how interactive jobs stay high.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'mlq', q: 'In a multilevel queue, a process can move between queues.', ans: false, a: 'False. That is a multilevel feedback queue. MLQ assignment is permanent.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'A multilevel feedback queue is more flexible than a multilevel queue, but more complex.', ans: true, a: 'True. Movement between queues makes it adaptable, but it has more parameters to tune and more overhead.' },
      { type: 'tf', tag: 'new', scene: 'mlfq', q: 'In an MLFQ, a process that uses its full time quantum is moved to a higher-priority queue.', ans: false, a: 'False. It is moved down. Moving up is aging.' },
      { type: 'tf', tag: 'new', scene: 'mlq', q: 'In a multilevel queue with fixed priority, background processes can starve.', ans: true, a: 'True. They run only when the foreground queue is empty.' },
      { type: 'tf', tag: 'new', scene: 'gate', q: 'Multilevel queue and multilevel feedback queue scheduling are always non-preemptive.', ans: false, a: 'False. They are normally preemptive: a higher-queue arrival preempts a lower-queue process (GATE CS 2002 answer: only FIFO was non-preemptive).' },
      { type: 'tf', tag: 'new', scene: 'mlfq', q: 'In the classic MLFQ, every new process enters the lowest-priority queue.', ans: false, a: 'False. A new job enters the top queue (Q0).' },
      { type: 'tf', tag: 'new', scene: 'relevance', q: 'Linux\'s default scheduler for normal threads is a multilevel feedback queue.', ans: false, a: 'False. Per the sched(7) manual page it is CFS. OSTEP names BSD-derived UNIX, Solaris and the Windows NT family as using a form of MLFQ.' },
    ]},
  ],
};
