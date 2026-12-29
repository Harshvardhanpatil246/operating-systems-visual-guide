/* Lesson 31 question bank: Thrashing.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page):
 *   - working set at time t = distinct pages referenced at times t−Δ+1 … t (the last Δ references)
 *   - working-set policy: memory holds exactly the working set; a reference faults if its page is not in the working set just before it
 *   - total demand D = Σ WSS; D > m (frames in RAM) → at least one process thrashes → suspend a process
 * Every numerical answer was checked with a small script (working-set simulator, LRU/FIFO, sums) and by hand.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_IGM = 'igmguru: "Operating System Interview Questions"';
const SRC_TB = 'Testbook: "Thrashing MCQ Quiz" page';
const SRC_EX = 'questions.examside.com: GATE CSE ';
const QBANK = {
  lesson: 'Lesson 31: Thrashing',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q6 "What is a Thrashing?"); also IndiaBix OS interview questions (Q4 "What is thrashing?")', scene: 'what', q: 'What is thrashing?',
        a: 'Thrashing is a condition in a virtual-memory system where the OS spends more time handling page faults (moving pages between RAM and the disk) than executing processes. CPU utilization becomes low, the disk is busy all the time, and the system becomes very slow.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q3)', scene: 'what', q: 'What is thrashing, and what causes it to occur?',
        a: 'Thrashing = the system spends more time paging than executing. Cause: the degree of multiprogramming is too high, so each process gets fewer frames than its current locality / working set. It faults again and again, waits for the disk, CPU utilization drops, and an old-style scheduler that sees the idle CPU admits even more processes, which makes it worse.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q28)', scene: 'what', q: 'What is thrashing, and how does it affect system performance?',
        a: 'Thrashing is excessive paging: the system keeps moving pages in and out instead of running processes. Performance collapses: CPU utilization and throughput fall, the page-fault rate and disk I/O are very high, processes spend most of their time in the Waiting state, and response time becomes very slow.' },
      { type: 'w', tag: 'verified', src: SRC_IGM + ' (Intermediate, Q1)', scene: 'fixes', q: 'What is thrashing and how can it be minimized?',
        a: 'Thrashing: the OS spends most of its time swapping pages between RAM and disk. Minimize it by: reducing the degree of multiprogramming (suspend / swap out processes), the working-set model, page-fault frequency control, local page replacement (limits the spread), and adding RAM. A better replacement algorithm helps only a little.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q80; Q88 asks "What is Locality of Reference?")', scene: 'workingset', q: 'What is locality of reference and why is it important in memory management?',
        a: 'Locality of reference is the tendency of a program to keep using the same small group of memory locations / pages for a while (one loop, one function and its data). It is why paging and caches work: if a process has enough frames for its current locality, page faults are rare. If it has fewer frames than its locality, it thrashes. The working-set model is built on this idea.' },
      { type: 'w', tag: 'core', scene: 'workingset', q: 'What is the working set of a process? What are the working-set window (Δ) and the working set size (WSS)?',
        a: 'The working-set window Δ is how far the OS looks back: the last Δ page references. The working set is the set of distinct pages used in those Δ references. WSS is the number of pages in it. Example: references 1, 2, 3, 1, 4, 2, 3, 5 with Δ = 4 → last four are 4, 2, 3, 5 → working set {2, 3, 4, 5}, WSS = 4.' },
      { type: 'w', tag: 'core', scene: 'workingset', q: 'In the working-set model, what is the total demand D, and what does the OS do when D > m?',
        a: 'D = Σ WSS_i, the sum of the working set sizes of all processes; m = total frames in RAM. If D > m, at least one process will thrash, so the OS suspends (swaps out) a process and gives its frames to the others. If D is well below m, the OS can start more processes.' },
      { type: 'w', tag: 'core', scene: 'fixes', q: 'What is page-fault frequency (PFF) control?',
        a: 'The OS measures each process\'s page-fault rate and keeps it between a lower and an upper bound. Above the upper bound → the process has too few frames → give it more. Below the lower bound → it has more than it needs → take some away for others. If it needs more and none are free → suspend a process.' },
      { type: 'w', tag: 'core', scene: 'graph', q: 'What is the degree of multiprogramming? Which schedulers control it, and which one helps during thrashing?',
        a: 'The number of processes in memory at the same time (Lesson 9). The long-term scheduler controls it by admitting jobs. The medium-term scheduler reduces it by swapping processes out (suspending them); that is the scheduler that helps recover from thrashing, because the swapped-out process frees its frames.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'Explain the vicious cycle of thrashing step by step.',
        a: '(1) Too many processes in RAM → (2) each gets too few frames → (3) page faults again and again → (4) processes wait for the disk, so none is ready to run → (5) CPU utilization drops → (6) an old scheduler sees the low CPU utilization and admits more processes → back to (2), even worse. The cure is the opposite: fewer processes, enough frames each.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'Why does CPU utilization fall during thrashing, even though the system is extremely busy?',
        a: 'The busy part is the disk (paging I/O), not the CPU. Almost every process is in the Waiting state, waiting for a page to be read from the disk, so the ready queue is nearly empty and the CPU has nothing to run.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What mistake did early operating systems make that made thrashing worse?',
        a: 'Their schedulers controlled the degree of multiprogramming using CPU utilization: when CPU utilization was low, they admitted more processes. During thrashing CPU utilization is low because of paging, so adding processes gave each one even fewer frames, more faults, and even lower CPU utilization (UIC notes: the system would "grind to a halt").' },
      { type: 'w', tag: 'core', scene: 'workingset', q: 'Why does a process thrash when it gets fewer frames than its current locality?',
        a: 'Its locality is the set of pages it keeps using right now. If they do not all fit, every new page throws out a page that will be needed again very soon, which causes another fault, and so on. Example: a loop over pages 1, 2, 3, 4 with only 3 frames and LRU faults on every reference.' },
      { type: 'w', tag: 'core', scene: 'workingset', q: 'How does the working-set model prevent thrashing?',
        a: 'It tracks each process\'s working set (pages used in the last Δ references) and tries to keep it in RAM. It compares the total demand D = Σ WSS with the frames m. If D > m, it suspends a process so the rest fit; if D is well below m, it can admit more. This keeps the degree of multiprogramming as high as possible without thrashing.' },
      { type: 'w', tag: 'core', scene: 'fixes', q: 'How does page-fault frequency (PFF) control prevent thrashing?',
        a: 'It watches the fault rate directly. A rate above the upper bound means too few frames, so the process gets more; a rate below the lower bound means extra frames, so some are taken away for others. If a process needs frames and none are free, a process is suspended. So no process stays in the high-fault zone for long.' },
      { type: 'w', tag: 'core', scene: 'fixes', q: 'How does local page replacement limit thrashing? Does it fully solve it?',
        a: 'With local replacement a process can replace only its own pages, so a thrashing process cannot steal frames from others and drag them into thrashing. It does not fully solve it: the thrashing process still thrashes and keeps the disk (I/O) queue busy, which slows down every other process that needs to page (UIC notes).' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q8; its answer warns that too much swapping can cause thrashing)', scene: 'fixes', q: 'Explain swapping in memory management.',
        a: 'Swapping moves a whole process from RAM to a swap area on the disk and later back again, so other processes can use the memory (done by the medium-term scheduler, Lesson 9). Too much swapping and paging can cause thrashing. But a planned swap-out of one process is also a cure for thrashing: it lowers the degree of multiprogramming and frees frames for the rest.' },
      { type: 'w', tag: 'core', scene: 'workingset', q: 'How should the working-set window Δ be chosen? What goes wrong if it is too small or too large?',
        a: 'Δ should cover the current locality. Too small → the working set misses pages the process is still using, so it gets too few frames and faults. Too large → the working set also includes old pages no longer used, so the process holds frames it does not need and fewer processes fit. Example: refs 1 2 3 1 2 3 7 8 7 8 7 8 at t = 12: Δ = 1 → {8}, Δ = 4 → {7, 8}, Δ = 8 → {2, 3, 7, 8}.' },
      { type: 'w', tag: 'new', scene: 'fixes', q: 'Will switching from FIFO to LRU page replacement stop thrashing?',
        a: 'Not really. A better algorithm can lower the number of faults a little (some prep sites list it as a mitigation), but if a process has fewer frames than its locality, even LRU faults on every reference: GATE 1991 says LRU may cause thrashing for some programs. The real cure is enough frames per process (working set, PFF) or fewer processes.' },
    ]},

    { title: 'C. Comparisons', note: 'Interviewers love "difference between" questions. Learn the key point of each.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare local and global page replacement.',
        a: 'Local: the victim page comes only from the faulting process\'s own frames; frames per process stay fixed; a thrashing process cannot steal from others (but still clogs the disk queue); more predictable per-process performance. Global: the victim can come from any process; frames per process change; thrashing can spread; more efficient overall and the more common approach (UIC notes).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare the working-set model and page-fault frequency (PFF) control.',
        a: 'Working set: watches the pages used in the last Δ references; if D = Σ WSS > m, suspend a process; tracking it exactly is costly, so it is approximated with reference bits. PFF: watches each process\'s page-fault rate; above the upper bound → add frames, below the lower bound → remove frames; more direct. Both aim to give each process the frames it needs right now.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Thrashing vs deadlock vs starvation: how are they different?',
        a: 'Thrashing: processes run, but spend most of their time waiting for pages because of too few frames; the disk is busy and the CPU idle; fix with fewer processes / more frames. Deadlock: processes wait for each other forever (the 4 conditions, e.g. Circular wait); fix with prevention, avoidance or detection. Starvation: one process waits a very long time while others keep running (e.g. low priority); fix with aging.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Is every page fault a sign of thrashing? What is the difference between normal paging and thrashing?',
        a: 'No. Page faults are normal in demand paging, especially when a process starts or moves to a new locality. Thrashing is when faults are so frequent that the system spends more time paging than executing: CPU utilization falls sharply and the disk is busy all the time.' },
    ]},

    { title: 'D. Numericals (working set and D vs m)', note: 'Working set at t = distinct pages in the last Δ references (t−Δ+1 … t). A reference faults if its page is not in the working set just before it. Every answer was checked with a script and by hand.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Question 1, answer option 2)', scene: 'workingset', q: 'A process has the following page-reference pattern: 1, 2, 3, 1, 4, 2, 3, 5. If the working-set window is 4 references, what is the working set immediately after the final reference?', opts: ['{1, 2, 3, 4}', '{2, 3, 4, 5}', '{1, 2, 3, 5}', '{1, 2, 4, 5}'], ans: 1,
        a: '{2, 3, 4, 5}. The last 4 references are 4, 2, 3, 5. Page 1 was last used at the 4th reference, which is outside the window.' },
      { type: 'w', tag: 'verified', src: 'GATE CSE 1992 (Q12-b, 5 marks): GATE Overflow question 43582, best answer (80 votes): 5 page faults, average 3.2 frames. examside shows "4" and "4" without working; the step-by-step table, our simulator and a hand check all give 5 and 3.2', scene: 'numerical', q: 'GATE CSE 1992. Let the page reference and the working set window be c c d b c e c e a d and 4, respectively. The initial working set at time t = 0 contains the pages {a, d, e}, where a was referenced at time t = 0, d was referenced at time t = −1, and e was referenced at time t = −2. Determine the total number of page faults and the average number of page frames used by computing the working set at each reference.',
        a: '5 page faults; average 3.2 frames. Working sets after each reference: t1 c → {a,c,d,e} 4 fault; t2 c → {a,c,d} 3 hit; t3 d → {a,c,d} 3 hit; t4 b → {b,c,d} 3 fault; t5 c → {b,c,d} 3 hit; t6 e → {b,c,d,e} 4 fault; t7 c → {b,c,e} 3 hit; t8 e → {c,e} 2 hit; t9 a → {a,c,e} 3 fault; t10 d → {a,c,d,e} 4 fault. Faults at t = 1, 4, 6, 9, 10 = 5. Average = (4+3+3+3+3+4+3+2+3+4) ÷ 10 = 32 ÷ 10 = 3.2.' },
      { type: 'w', tag: 'new', scene: 'workingset', q: 'Three processes have working set sizes 4, 5 and 3. RAM has m = 10 frames. (a) What is D? (b) Will the system thrash? (c) The OS suspends the process with the largest working set: which one, and what is the new D? (d) What if m were 15?',
        a: '(a) D = 4 + 5 + 3 = 12. (b) 12 > 10 → yes, at least one process thrashes. (c) P2 (WSS 5) → D = 4 + 3 = 7 ≤ 10, no thrashing. (d) With m = 15: D = 12 ≤ 15, no thrashing, and 3 frames are spare (a new process with WSS ≤ 3 could be admitted).' },
      { type: 'w', tag: 'new', scene: 'fixes', q: 'Four processes have working set sizes 6, 4, 9 and 5. RAM has m = 20 frames. (a) What is D? (b) Will the system thrash? (c) If the OS suspends one process, which choices bring D within m, and which one leaves the most free frames?',
        a: '(a) D = 24. (b) 24 > 20 → yes. (c) Suspend P1 → 18; P2 → 20; P3 → 15; P4 → 19. Any one works (P2 fits exactly, 0 spare). Suspending P3 leaves the most: 20 − 15 = 5 free frames.' },
      { type: 'w', tag: 'new', scene: 'workingset', q: 'A loop references pages 1 2 3 4 1 2 3 4 1 2 3 4 (12 references). Using LRU, how many page faults occur with (a) 3 frames and (b) 4 frames? What are the fault rates? What does this show?',
        a: '(a) 3 frames: 12 faults (100%): LRU always throws out the page needed next (FIFO gives the same here). (b) 4 frames: 4 faults (the first loading of each page), rate 4 ÷ 12 ≈ 33.3%, falling further if the loop continues. It shows that with fewer frames than the locality (4 pages) a process thrashes; one more frame removes the problem.' },
      { type: 'w', tag: 'new', scene: 'workingset', q: 'References at times 1 to 10: 1 2 1 3 2 4 4 4 3 5. Window Δ = 3. Give the working set and WSS at (a) t = 5, (b) t = 8, (c) t = 10.',
        a: '(a) t = 5: references at t = 3, 4, 5 are 1, 3, 2 → {1, 2, 3}, WSS 3. (b) t = 8: 4, 4, 4 → {4}, WSS 1. (c) t = 10: 4, 3, 5 → {3, 4, 5}, WSS 3. The working set changes as the process moves between localities.' },
      { type: 'w', tag: 'new', scene: 'workingset', q: 'References at t = 1 … 12: 1 2 3 1 2 3 7 8 7 8 7 8. Give the working set at t = 12 for Δ = 1, Δ = 4 and Δ = 8. Which Δ is too small, and which is too large?',
        a: 'Δ = 1 → {8}: too small, misses page 7 of the current locality. Δ = 4 → {7, 8}: matches the current locality. Δ = 8 → references 2 3 7 8 7 8 7 8 → {2, 3, 7, 8}: too large, keeps old pages 2 and 3.' },
      { type: 'mcq', tag: 'new', scene: 'workingset', q: 'References at t = 1 … 7: 5 7 5 8 9 9 8. With a working-set window of 4, what is the working set at t = 7?', opts: ['{5, 7, 8, 9}', '{8, 9}', '{5, 8, 9}', '{7, 8, 9}'], ans: 1,
        a: '{8, 9}. The last 4 references (t = 4 … 7) are 8, 9, 9, 8. Pages 5 and 7 are outside the window.' },
      { type: 'w', tag: 'new', scene: 'fixes', q: 'PFF control uses a lower bound of 2% and an upper bound of 8% (page faults per reference). Process A faults at 12%, B at 5%, C at 1%. What does the OS do with each? What if A needs more frames but none are free?',
        a: 'A (12% > 8%): give it more frames. B (5%, between the bounds): no change. C (1% < 2%): take some frames away, which can go to A. If A still needs frames and none are free, the OS suspends (swaps out) a process to free its frames.' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'verified', src: SRC_IGM + ' (Scenario-based, Q1; the question\'s opening is quoted, the ending is condensed)', scene: 'relevance', q: 'Your e-commerce application slows down heavily during peak traffic and monitoring shows very high page fault rates. What is likely happening, and what would you do?',
        a: 'It is likely thrashing: the active processes / threads together need more memory than the RAM has, so the system keeps paging. Steps: check memory use and working set sizes; reduce the degree of multiprogramming (fewer worker processes or concurrent jobs, or move load to other servers); add RAM; reduce the application\'s memory use; plan capacity and load-test for peak traffic.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Your laptop with little RAM becomes very slow when many browser tabs and apps are open, and the disk is busy all the time. Explain what is happening and give two fixes as a user.',
        a: 'The open programs together need more frames than the RAM has (D > m), so pages are constantly thrown out and read back: page fault after page fault, which is thrashing. Fixes as a user: close some tabs and apps (fewer processes competing for memory), or add more RAM.' },
      { type: 'w', tag: 'new', scene: 'graph', q: 'A server shows low CPU utilization and a disk that is busy all the time. A manager says, "The CPU is idle, so let\'s run more batch jobs on it." What do you answer?',
        a: 'That would probably make it worse. Low CPU utilization with a very busy disk is the sign of thrashing: processes are waiting for pages, not short of CPU. More jobs means fewer frames each and more page faults. The right move is the opposite: run fewer jobs at once (or add RAM), then check whether CPU utilization rises.' },
      { type: 'w', tag: 'new', scene: 'fixes', q: 'Under global page replacement, one memory-hungry program starts thrashing and soon the other programs slow down too. Why? What changes with local replacement?',
        a: 'With global replacement, the thrashing program takes victim frames from other programs, so they lose frames and start faulting too: thrashing spreads. With local replacement it can replace only its own pages, so the others keep their frames. It still keeps the disk queue busy, so others\' paging is slower, and it still needs more frames itself.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'On a Linux server, vmstat shows high values in the si and so columns and a high wa value. What does each column mean, and what does this suggest?',
        a: 'man7.org: si = "Amount of memory swapped in from disk (/s)", so = "Amount of memory swapped to disk (/s)", wa = "Time spent waiting for IO". High si/so that stay high, with high wa while the CPU does little real work, suggest heavy paging, possibly thrashing. Next: find the memory-hungry processes, reduce how many run at once, or add RAM.' },
    ]},

    { title: 'F. MCQs (placement test / govt exam style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: 'IBPS SO IT Officer Mains 2023 memory-based paper (held 28 January 2024; Adda247 PDF, Q44, Ans (b)); the paper has a fifth option, (e) Bottleneck, left out here because this bank shows four options', scene: 'what', q: 'Which of the following is a condition that occurs in computer systems when the system spends more time in swapping data between RAM and the hard drive than executing actual tasks?', opts: ['Deadlock', 'Thrashing', 'Starvation', 'Fragmentation'], ans: 1,
        a: 'Thrashing. Deadlock = processes waiting for each other forever; starvation = one process waiting indefinitely; fragmentation = wasted memory space.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Questions 2, 6, 11, 14, answer option 3; two copies have a fifth option "None of the above/More than one of the above")', scene: 'workingset', q: 'The working set model is used in memory management to implement the concept of:', opts: ['Thrashing', 'Segmentation', 'Principle of locality', 'Paging'], ans: 2,
        a: 'Principle of locality: the working set is the pages of the current locality, measured over the last Δ references.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Questions 3 and 13, answer option 3)', scene: 'differences', q: 'Which of the following techniques to handle thrashing allows the system to be thrashing free?', opts: ['Working Set Model', 'Page Fault Frequency', 'Both 1 and 2', 'None of the above'], ans: 2,
        a: 'Both: the working-set model and page-fault frequency control both give each process the frames it needs and suspend processes when memory is short.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Questions 4, 7, 12, answer option 4)', scene: 'what', q: 'Thrashing', opts: ['is a natural consequence of virtual memory systems', 'can always be avoided by swapping', 'always occurs on large computers', 'None of these'], ans: 3,
        a: 'None of these. Thrashing is not automatic in virtual memory (it happens only when frames are too few), swapping does not "always" avoid it, and computer size does not decide it.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ' (Questions 5, 8, 15, answer option 1)', scene: 'workingset', q: 'Thrashing can be avoided if', opts: ['the pages, belonging to the working set of the programs, are in main memory', 'the speed of CPU is increased', 'the speed of CPU is decreased.', 'None of these'], ans: 0,
        a: 'If each program\'s working set is in main memory, its references mostly hit and it does not thrash. CPU speed is not the bottleneck.' },
      { type: 'mcq', tag: 'mcq', scene: 'fixes', q: 'In page-fault frequency control, a process\'s page-fault rate goes above the upper bound. The OS should:', opts: ['Take some frames away from it', 'Give it more frames', 'Admit more processes', 'Do nothing'], ans: 1,
        a: 'Give it more frames. Below the lower bound it takes frames away; if no frames are free it suspends a process.' },
      { type: 'mcq', tag: 'mcq', scene: 'fixes', q: 'Which of the following does NOT help reduce thrashing?', opts: ['Suspending (swapping out) some processes', 'Adding more RAM', 'Increasing the degree of multiprogramming', 'Using the working-set model'], ans: 2,
        a: 'Increasing the degree of multiprogramming makes thrashing worse: more processes, fewer frames each.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'With which kind of page replacement can a thrashing process NOT take frames from other processes?', opts: ['Global replacement', 'Local replacement', 'FIFO replacement', 'Optimal replacement'], ans: 1,
        a: 'Local replacement: the victim page always comes from the faulting process\'s own frames. FIFO and Optimal are algorithms, not the scope (local/global).' },
      { type: 'mcq', tag: 'mcq', scene: 'graph', q: 'Which pair of observations most strongly suggests thrashing?', opts: ['High CPU utilization and low disk activity', 'Low CPU utilization and very high paging (disk) activity', 'High CPU utilization and high network traffic', 'Low CPU utilization and an idle disk'], ans: 1,
        a: 'Low CPU utilization with very high paging activity: processes are waiting for pages instead of running.' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Mainly for GATE / ISRO / IBPS SO / RBI / NABARD / SEBI. Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1997 (1 mark, answer C)', scene: 'gate', q: 'GATE CSE 1997. Thrashing', opts: ['Reduces page I/O', 'Decreases the degree of multiprogramming', 'Implies excessive page I/O', 'Improves the system performance'], ans: 2,
        a: 'Implies excessive page I/O. Thrashing increases page I/O and hurts performance. A too high degree of multiprogramming causes it; decreasing it is the cure, not an effect.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1997 (1 mark, answer B)', scene: 'gate', q: 'GATE CSE 1997. Locality of reference implies that the page reference being made by a process', opts: ['Will always be to the page used in the previous page reference', 'Is likely to be to one of the pages used in the last few page references', 'Will always be to one of the pages existing in memory', 'Will always lead to a page fault'], ans: 1,
        a: 'Is likely to be to one of the pages used in the last few page references. Locality is a tendency ("likely"), not a guarantee ("always").' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1995 (1 mark, answer D)', scene: 'gate', q: 'GATE CSE 1995. The principle of locality justifies the use of', opts: ['Interrupts', 'DMA', 'Polling', 'Cache Memory'], ans: 3,
        a: 'Cache Memory. A cache (like RAM frames for paging) works because programs keep reusing recently used data and nearby data.' },
      { type: 'tf', tag: 'verified', src: SRC_EX + '1991 (2 marks, True/False, answer TRUE)', scene: 'gate', q: 'GATE CSE 1991. The LRU page-replacement policy may cause thrashing for some type of programs.', ans: true,
        a: 'True. Example: a program that loops over 4 pages with only 3 frames. LRU always throws out the page needed next, so every reference faults.' },
      { type: 'mcq', tag: 'verified', src: 'GATE CSE 2005 (Q22, also ISRO 2015 Q36): GATE Overflow question 1358, best answer (101 votes): C; examside lists it as GATE CSE 2005', scene: 'gate', q: 'GATE CSE 2005. Increasing the RAM of a computer typically improves performance because:', opts: ['Virtual Memory increases', 'Larger RAMs are faster', 'Fewer page faults occur', 'Fewer segmentation faults occur'], ans: 2,
        a: 'Fewer page faults occur: more frames, so more of each process\'s pages stay in memory. Virtual memory size does not depend on RAM, and a bigger RAM chip is not faster.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '1990 (2 marks, answer A-q, B-p, C-r, D-s)', scene: 'gate', q: 'GATE CSE 1990. Match the pairs. List I: (A) Critical region (B) Wait/Signal (C) Working set (D) Deadlock. List II: (p) Hoare\'s monitor (q) Mutual exclusion (r) Principle of locality (s) Circular wait.',
        a: 'A-q, B-p, C-r, D-s. Critical region ↔ mutual exclusion; Wait/Signal ↔ Hoare\'s monitor (monitors use wait and signal on condition variables); Working set ↔ principle of locality; Deadlock ↔ circular wait.' },
      { type: 'mcq', tag: 'verified', src: 'ISRO SDSC 2024, Scientific Assistant (CS), Q18: GATE Overflow question 553196 (answer C marked)', scene: 'gate', q: 'ISRO SDSC 2024. When a process is operating in low memory allocation and has high page fault rate, this process spends lot of time in', opts: ['Running state', 'Pending state', 'Blocked state', 'Ready state'], ans: 2,
        a: 'Blocked state (the Waiting state in our notation): after each page fault the process waits for its page to be read from the disk. This is a thrashing process.' },
      { type: 'mcq', tag: 'verified', src: 'ISRO 2013, Q54: GATE Overflow question 44400 (selected answer A, 11 votes; some commenters argued for "too many users")', scene: 'gate', q: 'ISRO 2013. Which of the following are the likely causes of thrashing?', opts: ['Page size was very small.', 'There are too many users connected to the system.', 'Least recently used policy is used for page replacement.', 'First in First out policy is used for page replacement.'], ans: 0,
        a: 'The accepted answer is "Page size was very small": with very small pages, a locality spans many more pages, so there are many more page faults. Note: for interviews, the main textbook cause is too many processes for the available frames (too high a degree of multiprogramming).' },
    ]},
  ],
};
