/* Lesson 30 question bank: Page Replacement (FIFO, LRU, Optimal, Belady's anomaly).
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page):
 *   - frames start empty and every miss is a page fault, INCLUDING the first loads into empty frames
 *     (unless the question says some pages are already in memory);
 *   - FIFO evicts the page loaded earliest; LRU the page used longest ago; Optimal the page whose next use is farthest
 *     (never used again = farthest).
 * Every numerical answer was checked with a small Node simulator (FIFO, LRU, Optimal, Clock, LIFO, MRU) and by hand.
 */
const SRC_BC = 'BosscoderAcademy blog: "Page Replacement in OS" (its interview-questions list; the page says the topic is asked in product-based company interviews)';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_TB_PR = 'Testbook: "Page Replacement MCQ Quiz" page';
const SRC_TB_PRP = 'Testbook: "Page Replacement Policy MCQ Quiz" page';
const SRC_TB_LRU = 'Testbook: "Least Recently Used MCQ Quiz" page';
const SRC_TB_OPT = 'Testbook: "Optimal Replacement Policy MCQ Quiz" page';
const SRC_EX = 'questions.examside.com: GATE CSE ';
const QBANK = {
  lesson: 'Lesson 30: Page Replacement: FIFO, LRU, Optimal',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_BC, scene: 'why', q: 'What do you mean by page replacement in an operating system?',
        a: 'When a page fault happens and no frame in RAM is free, the OS must remove one page that is already in memory (the victim) to make room for the needed page. If the victim was modified (dirty), it is written back to disk first. The rule that picks the victim is the page replacement algorithm (FIFO, LRU, Optimal, Clock …). Its goal is the fewest page faults.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'When exactly does the OS run a page replacement algorithm?',
        a: 'Only when two things happen together: (1) a page fault occurs (the needed page is not in RAM; its page-table entry is marked invalid), and (2) there is no free frame. If a free frame exists, the page is simply loaded into it: still a page fault, but no replacement.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is a reference string?',
        a: 'The list of page numbers that a process asks for, in order. Example: 7, 0, 1, 2, 0, 3, 0, 4, … Page replacement numericals give a reference string and the number of frames, and ask how many page faults (or hits) happen.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'Define page hit, page fault, hit ratio and page fault rate.',
        a: 'Page hit: the requested page is already in a frame. Page fault: it is not, so it must be loaded from disk. Hit ratio = hits ÷ total requests. Page fault rate = faults ÷ total requests. Hits + faults = total requests. Example: 15 faults in 20 requests → fault rate 15/20 = 0.75, hit ratio 5/20 = 0.25.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is a victim page?',
        a: 'The page that the replacement algorithm chooses to remove from its frame, so that the needed page can be loaded there. If the victim is dirty (modified), it is written back to disk before the frame is reused.' },
      { type: 'w', tag: 'verified', src: SRC_BC, scene: 'fifo', q: 'What is FIFO page replacement? Give an example.',
        a: 'First In First Out: when memory is full, replace the page that was loaded earliest (the oldest page), like the front of a queue. A hit does not change the order. Example (GeeksforGeeks): 1, 3, 0, 3, 5, 6, 3 with 3 frames → 1, 3, 0 fault (3); 3 hit; 5 replaces 1; 6 replaces 3; 3 replaces 0 → 6 faults. Simple, but it can throw out a heavily used page and it suffers from Belady\'s anomaly.' },
      { type: 'w', tag: 'core', scene: 'optimal', q: 'What is the Optimal (OPT) page replacement algorithm?',
        a: 'Replace the page that will not be used for the longest time in the future (a page never used again is the best victim). It gives the fewest page faults possible for any reference string. It is also called OPT, MIN or Belady\'s algorithm. It needs knowledge of future requests, so a real OS cannot use it; it is used as a benchmark.' },
      { type: 'w', tag: 'core', scene: 'lru', q: 'What is LRU page replacement?',
        a: 'Least Recently Used: replace the page that has not been used for the longest time in the past. It uses the recent past as a guess for the near future (programs tend to reuse recently used pages). Every hit updates that page\'s "last used" time. It does not suffer from Belady\'s anomaly.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q98 "What is Belady\'s Anomaly?"); also ' + SRC_BC, scene: 'belady', q: 'What is Belady\'s anomaly?',
        a: 'For some reference strings, increasing the number of frames increases the number of page faults instead of reducing them. It happens with FIFO (also Second Chance and Random). Classic example: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with FIFO → 9 faults with 3 frames but 10 faults with 4 frames. LRU and Optimal never show it (they are stack algorithms).' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'verified', src: SRC_BC + '; also ' + SRC_TB_OPT + ' (Q1: "mainly a theoretical benchmark")', scene: 'compare', q: 'Why does Optimal page replacement not find use in any OS?',
        a: 'To pick its victim it must know which page will be needed farthest in the future, i.e. the future reference string. A real OS does not know which pages a program will ask for next, so it cannot be implemented in practice.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'If Optimal cannot be implemented, why do we study it?',
        a: 'It gives the minimum possible number of page faults for a reference string, so it is the benchmark: we measure a real algorithm by how close it gets to Optimal (OSTEP: comparing against optimal tells you how much room for improvement is left). It is also asked in every exam.' },
      { type: 'w', tag: 'verified', src: SRC_BC, scene: 'compare', q: 'Why is LRU usually better than FIFO? Is it always better?',
        a: 'LRU uses how recently a page was used; FIFO only uses when it was loaded, so FIFO can throw out a page that is used all the time. Because programs tend to reuse recently used pages, LRU usually makes fewer faults (textbook string: FIFO 15, LRU 12). But not always: on 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with 3 frames, FIFO makes 9 faults and LRU 10; in GATE 2012 it was FIFO 6, LRU 9. Only Optimal is never beaten.' },
      { type: 'w', tag: 'core', scene: 'belady', q: 'Why does FIFO suffer from Belady\'s anomaly while LRU and Optimal do not?',
        a: 'LRU and Optimal are stack algorithms: the set of pages in memory with N frames is always a subset of the set with N + 1 frames, so a hit with N frames is also a hit with N + 1 frames and more frames can never mean more faults. FIFO decides only by arrival order, so this inclusion can break: on Belady\'s string after the 7th request, 3 frames hold {1, 2, 5} but 4 frames hold {2, 3, 4, 5}. The next request for 1 hits with 3 frames and faults with 4.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'What is a stack algorithm? Name two.',
        a: 'A page replacement algorithm for which the pages kept in memory with N frames are always also kept with N + 1 frames (the "stack" or inclusion property; GeeksforGeeks: "Pages in memory with N frames will always be a subset of those with N+1 frames"). Such algorithms can never show Belady\'s anomaly. Examples: LRU and Optimal.' },
      { type: 'w', tag: 'verified', src: SRC_BC, scene: 'approx', q: 'What is a Clock (or Second Chance) page replacement algorithm?',
        a: 'An LRU approximation built on FIFO. Each page has a reference (use) bit that the hardware sets to 1 when the page is used. Pages are kept in a circle with a clock hand. On replacement, look at the page under the hand: if its bit is 1, clear it to 0 (a second chance) and move on; if its bit is 0, replace that page. If every bit is 1, the hand clears them all and the algorithm acts like FIFO.' },
      { type: 'w', tag: 'core', scene: 'approx', q: 'Why is exact LRU hard to implement? How can it be implemented?',
        a: 'It must update its record on every memory access, not just on page faults, which is very costly without special hardware. Textbook methods: (1) counters / time stamps: store the time of each page\'s last use and evict the smallest; (2) a stack (doubly linked list): move a page to the top on every use, the bottom page is the LRU page. Real systems approximate LRU with reference bits (clock / second chance).' },
      { type: 'w', tag: 'verified', src: SRC_BC, scene: 'approx', q: 'What is the page replacement algorithm used in modern operating systems?',
        a: 'Approximations of LRU, not exact LRU or FIFO. The BosscoderAcademy page says Clock (Second Chance) is often used. Linux keeps page-cache pages in "active" and "inactive" LRU lists (Wikipedia), and newer kernels also offer a "multi-gen LRU" (kernel documentation). Say: "LRU approximations using reference bits, like the clock algorithm."' },
      { type: 'w', tag: 'core', scene: 'why', q: 'Do the first loads into empty frames count as page faults?',
        a: 'Yes, in the standard convention: the page was not in memory, so it is a page fault (OSTEP calls these compulsory or cold-start misses). GeeksforGeeks, Testbook and GATE answers all count them. Only if the question says pages are already loaded, or says "excluding the initial loads", do you leave them out.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PRP + ' (Q6)', scene: 'relevance', q: 'Increasing the RAM of a computer typically improves performance because:', opts: ['Virtual memory increases', 'Larger RAMs are faster', 'Fewer page faults occur', 'Fewer segmentation faults occur'], ans: 2,
        a: 'More RAM means more frames, so more pages stay in memory and fewer page faults occur. RAM speed does not depend on its size. (For FIFO there can be rare exceptions: Belady\'s anomaly.)' },
    ]},

    { title: 'C. Numericals: count the page faults', note: 'Draw the table: one column per request, one row per frame, and an H/F row. Count the first loads into empty frames as faults unless the question says otherwise.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB_PR + ' (Q6); same question on ' + SRC_TB_PRP + ' (Q12)', scene: 'fifo', q: 'FIFO with 3 frames, initially empty. Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?', opts: ['17', '14', '16', '15'], ans: 3,
        a: '15 faults (5 hits). Victims in order: 7, 0, 1, 2, 3, 0, 4, 2, 3, 0, 1, 2. Fault rate = 15/20 = 0.75. This is the textbook (Silberschatz) string; the lesson solves it frame by frame.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PRP + ' (Q13)', scene: 'optimal', q: 'Optimal with 3 frames on the same string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?', opts: ['10', '7', '9', '8'], ans: 2,
        a: '9 faults (11 hits). Victims: 7 (next use at 18), 1 (at 14), 0 (at 11), 4 (never again), 3 (never again), 2 (never again).' },
      { type: 'mcq', tag: 'core', scene: 'lru', q: 'LRU with 3 frames on the same string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1. Number of page faults?', opts: ['9', '10', '12', '15'], ans: 2,
        a: '12 faults (8 hits). Victims: 7, 1, 2, 3, 0, 4, 0, 3, 2. The UIC (Silberschatz-based) notes give the same totals: FIFO 15, LRU 12, Optimal 9.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PR + ' (Q8)', scene: 'fifo', q: 'FIFO with 3 frames, initially empty. Page sequence: A, B, C, D, A, B, E, A, B, C, D, E. Number of page faults?', opts: ['8', '10', '9', '7'], ans: 2,
        a: '9. This is Belady\'s string with letters (1 = A … 5 = E): A, B, C, D, A, B, E fault; A, B hit; C, D fault; E hit.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PRP + ' (comprehension Q5; wording condensed)', scene: 'lru', q: 'Three frames, initially empty. Reference string: 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3. Number of page faults with LRU?', opts: ['8', '9', '10', '11'], ans: 2,
        a: '10. 1, 2, 3 fault; 2 hit; then 4 (out 1), 1 (out 3), 3 (out 2), 2 (out 4), 5 (out 1) and 1 (out 3) are all faults; 2 hit; 3 (out 5) fault. 10 faults, 2 hits. On this same string FIFO gives 8 and Optimal 7, so here FIFO beats LRU.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PRP + ' (comprehension Q4; wording condensed)', scene: 'optimal', q: 'Same string 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3 with 3 empty frames. Number of page faults with Optimal?', opts: ['6', '7', '8', '9'], ans: 1,
        a: '7. 1, 2, 3 fault; 2 hit; 4 replaces 2 (next uses: 1 at 6, 3 at 7, 2 at 8 → 2 is farthest); 1, 3 hit; 2 replaces 4 (never used again); 5 replaces 3 (needed last, at 12); 1, 2 hit; 3 replaces 1 (none is used again). Faults: 1, 2, 3, 4, 2, 5, 3 = 7, the minimum of the three (FIFO 8, LRU 10).' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PRP + ' (comprehension Q3; wording condensed)', scene: 'compare', q: 'Same string 1, 2, 3, 2, 4, 1, 3, 2, 5, 1, 2, 3 with 3 empty frames. When page 5 is referenced for the first time, which page is replaced under FIFO, LRU and Optimal respectively?', opts: ['4, 1, 3', '4, 3, 1', '1, 4, 3', '2, 1, 3'], ans: 0,
        a: '4, 1, 3. Page 5 is request 9. FIFO\'s frames then hold 4, 1, 2, loaded at requests 5, 6, 8 → 4 is the oldest. LRU\'s frames hold 2, 3, 1, last used at 8, 7, 6 → 1 is the least recent. Optimal\'s frames hold 1, 2, 3, next used at 10, 11, 12 → 3 is the farthest.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_LRU + ' (Q7); same on ' + SRC_TB_PRP + ' (Q10)', scene: 'lru', q: 'LRU with 3 frames, initially empty. Reference string: 5, 1, 2, 3, 4, 3, 2, 3, 1, 2, 4, 3. Number of page faults?', opts: ['7', '8', '9', '10'], ans: 1,
        a: '8. Faults at 5, 1, 2, 3, 4, 1, 4, 3; hits at the second 3, 2, 3 and the second 2.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_LRU + ' (Q1)', scene: 'lru', q: 'LRU with 3 frames. Reference string: 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2. Total page faults?', opts: ['10', '8', '9', '11'], ans: 2,
        a: '9 (the first 13 requests of the textbook string): 7, 0, 1, 2 fault; 0 hit; 3 fault; 0 hit; 4, 2, 3, 0 fault; 3, 2 hit.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_LRU + ' (Q14; wording condensed)', scene: 'lru', q: 'LRU with 3 frames. Pages 1 and 2 are already in memory (1 was loaded before 2). Reference order: 1, 2, 4, 5, 2, 1, 2, 4. Number of page faults?', opts: ['3', '5', '4', 'None of these'], ans: 2,
        a: '4. The preloaded 1 and 2 are hits and are NOT counted as faults. 4 fills the empty frame (fault); 5 replaces 1 (fault); 2 hit; 1 replaces 4 (fault); 2 hit; 4 replaces 5 (fault). Lesson: read whether pages are preloaded.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_OPT + ' (Q9)', scene: 'optimal', q: 'Optimal with 3 frames. Reference string: 1, 2, 3, 4, 2, 1, 5, 2, 4. Number of page faults?', opts: ['7', '5', '8', '6'], ans: 1,
        a: '5. 1, 2, 3 fault; 4 replaces 3 (never used again); 2, 1 hit; 5 replaces 1 (never used again); 2, 4 hit.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PR + ' (Q13)', scene: 'fifo', q: 'FIFO with 4 frames, initially empty. The system accesses 50 distinct pages in some order, then the same 50 pages in reverse order. Number of page faults?', opts: ['96', '100', '97', '92'], ans: 0,
        a: '96. First pass: all 50 are new → 50 faults. At the end the last 4 pages are in memory, and the reverse pass starts with exactly those 4 → 4 hits; the other 46 fault. 50 + 46 = 96. (GATE 2010 asks the same with 100 pages → 196.)' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Reference string 4, 1, 2, 4, 3, 1, 5, 2, 4, 1 with 3 empty frames. Find the page faults with FIFO, LRU and Optimal. What surprises you?',
        a: 'FIFO 7, LRU 9, Optimal 6. Surprise: LRU is worse than FIFO here. LRU throws out 1 when 3 arrives (1 was used longest ago), but 1 is needed next. "LRU is usually better than FIFO" is not a rule; only "Optimal ≤ every algorithm" always holds.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'On Belady\'s string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, find the faults with LRU and with Optimal for 3 frames and for 4 frames. Does either show Belady\'s anomaly?',
        a: 'LRU: 10 (3 frames) → 8 (4 frames). Optimal: 7 (3 frames) → 6 (4 frames). Both go down when frames increase: no anomaly, as expected for stack algorithms. FIFO on the same string: 9 → 10.' },
      { type: 'mcq', tag: 'new', scene: 'why', q: 'A reference string uses 6 different pages. The process has 6 frames (or more), all empty at the start. With ANY replacement algorithm, how many page faults happen?', opts: ['0', '6', 'It depends on the algorithm', 'It depends on the length of the string'], ans: 1,
        a: '6. Every page can stay in memory once loaded, so only the first request for each different page faults (compulsory misses), and no replacement is ever needed. So the minimum faults for any string = the number of distinct pages.' },
    ]},

    { title: 'D. Differences: compare two things', note: 'Interviewers love "what is the difference between X and Y".', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare FIFO, LRU and Optimal page replacement.',
        a: 'Victim: FIFO = loaded earliest; LRU = used longest ago; Optimal = needed farthest in the future. Looks at: arrival order / the past / the future. Implementable: yes (a queue) / yes but costly, so approximated / no. Faults: usually highest / usually close to Optimal / lowest possible. Belady\'s anomaly: possible / never / never. Textbook string with 3 frames: 15 / 12 / 9.' },
      { type: 'w', tag: 'core', scene: 'approx', q: 'What is the difference between LRU and LFU?',
        a: 'LRU (Least Recently Used) looks at WHEN a page was last used and removes the one used longest ago. LFU (Least Frequently Used) looks at HOW MANY TIMES a page was used and removes the page with the lowest count. A page used 100 times long ago is safe in LFU but may be removed by LRU.' },
      { type: 'w', tag: 'core', scene: 'approx', q: 'What are LFU and MFU page replacement?',
        a: 'Counting-based algorithms. LFU: replace the page with the lowest reference count (idea: a heavily used page will be used again). MFU: replace the page with the highest count (idea: a page with a small count was probably just brought in and is still needed). Both are rarely used in practice; they mostly appear as MCQ options.' },
      { type: 'w', tag: 'core', scene: 'approx', q: 'How is Second Chance (Clock) different from plain FIFO?',
        a: 'Plain FIFO removes the oldest page even if it is used all the time. Second Chance also goes in FIFO order, but checks the page\'s reference bit: if it is 1, the page was used recently, so it gets a second chance (bit cleared, move on). Only a page with bit 0 is removed. If all bits are 1, it degrades to FIFO.' },
      { type: 'w', tag: 'core', scene: 'approx', q: 'What happens when a clean page and when a dirty page is chosen as the victim?',
        a: 'Clean (dirty bit 0): the copy on disk is already the same, so the frame is simply reused: no write. Dirty (dirty bit 1): the page was modified in RAM, so it must be written back to disk first, which adds a slow disk write to the page fault. That is why many systems prefer clean victims (OSTEP: scan for pages that are both unused and clean first).' },
    ]},

    { title: 'E. Scenario and real-world questions', note: 'Apply the idea to a real situation.', qs: [
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Design an LRU cache with a fixed capacity where get(key) and put(key, value) both run in O(1). Which data structures do you use?',
        a: 'A hash map from key to node, plus a doubly linked list ordered by recency (most recent at the front). get: look up the node in the map, move it to the front, return its value (−1 if missing). put: if the key exists, update and move to front; else create a node at the front, and if the size exceeds the capacity, remove the node at the back (the least recently used) and delete it from the map. Both are O(1) (GeeksforGeeks LRU cache page). This is the same rule as LRU page replacement.' },
      { type: 'w', tag: 'new', scene: 'fifo', q: 'A page holds a variable that was initialised at the very start of the program and is used all the time. Which algorithm may throw this page out, and why?',
        a: 'FIFO. FIFO only remembers when a page was loaded, and this page was loaded first, so it is the oldest and becomes the victim, even though it is in constant use (then it faults right back in). LRU keeps it, because it is always recently used; Clock keeps it, because its reference bit keeps being set.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Use a study desk with room for 3 books to explain FIFO, LRU and Optimal to a friend.',
        a: 'Desk = RAM frames, shelf = disk, books = pages. When you need a 4th book: FIFO puts back the book you brought to the desk first; LRU puts back the book you have not opened for the longest time; Optimal puts back the book you will not need for the longest time from now (but you would need to know your future study plan, which is why no real OS can do it).' },
    ]},

    { title: 'F. Quick MCQ and true/false checks', note: 'Typical one-mark questions from placement and bank-IT tests.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TB_LRU + ' (Q2; the page has a 5th option "None of the above")', scene: 'compare', q: 'Which page replacement algorithm has the lowest page faults?', opts: ['FIFO', 'Least Recently Used', 'Optimal Page Replacement', 'LIFO'], ans: 2,
        a: 'Optimal: it replaces the page not needed for the longest time, which gives the minimum number of faults for any reference string.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_OPT + ' (Q7)', scene: 'optimal', q: 'Which replacement algorithm requires future information about page references?', opts: ['FIFO', 'LRU', 'Second chance', 'Optimal'], ans: 3,
        a: 'Optimal: it must know when each page in memory will be used next.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB_PR + ' (Q2; options condensed, the page has a 5th option about thrashing)', scene: 'belady', q: 'Which statement describes Belady\'s anomaly?', opts: ['Increasing the number of frames always reduces page faults', 'LRU always causes more page faults than FIFO', 'Optimal sometimes causes more page faults than FIFO', 'Increasing the number of frames can increase page faults, as seen in FIFO but not in LRU'], ans: 3,
        a: 'More frames can mean more faults for some strings with FIFO; LRU and Optimal never show it. Optimal is never worse than FIFO, and LRU is not always worse than FIFO.' },
      { type: 'tf', tag: 'mcq', scene: 'compare', q: 'The LRU page replacement algorithm suffers from Belady\'s anomaly.', ans: false,
        a: 'False. LRU is a stack algorithm (pages kept with N frames are always kept with N + 1 frames), so it never shows Belady\'s anomaly. Testbook and GATE 2017 both use this statement.' },
      { type: 'tf', tag: 'mcq', scene: 'belady', q: 'With FIFO, every reference string shows Belady\'s anomaly.', ans: false,
        a: 'False. Only certain reference strings show it (GeeksforGeeks says so too). For most strings, more frames still mean fewer or equal faults with FIFO. The anomaly means it CAN happen.' },
      { type: 'tf', tag: 'mcq', scene: 'fifo', q: 'In FIFO page replacement, a page hit moves that page to the back of the queue.', ans: false,
        a: 'False. In FIFO the order changes only when a page is loaded. A hit changes nothing. (Moving a page on every use is what LRU does.)' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Mainly for GATE / ISRO / UGC NET / IBPS SO / RBI / NABARD / SEBI. Questions copied from the exam papers. Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1992 (answer C)', scene: 'gate', q: 'GATE CS 1992. Which page replacement policy sometimes leads to more page faults when size of memory is increased?', opts: ['Optimal', 'LRU', 'FIFO', 'None of these'], ans: 2,
        a: 'FIFO: that is Belady\'s anomaly.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1997 (answer A)', scene: 'gate', q: 'GATE CS 1997. Dirty bit for a page in a page table', opts: ['Helps avoid unnecessary writes on a paging device', 'Helps maintain LRU information', 'Allows only read on a page', 'None of the above.'], ans: 0,
        a: 'A clean page already has an identical copy on the paging device (disk), so its frame is simply reused without a write. LRU information is kept with reference bits or counters; read-only access is set by protection bits.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2001 (answer C)', scene: 'gate', q: 'GATE CS 2001. Consider a virtual memory system with FIFO page replacement policy. For an arbitrary page access pattern, increasing the number of page frames in main memory will', opts: ['Always decrease the number of page faults.', 'Always increase the number of page faults.', 'Sometimes increase the number of page faults.', 'Never affect the number of page faults.'], ans: 2,
        a: 'Sometimes increase: Belady\'s anomaly happens only for certain reference strings.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2002 (answer B)', scene: 'gate', q: 'GATE CS 2002. The optimal page replacement algorithm will select the page that.', opts: ['Has not been used for the longest time in the past.', 'Will not be used for the longest time in the future.', 'Has been used least number of times.', 'Has been used most number of times.'], ans: 1,
        a: 'Will not be used for the longest time in the future. (A is LRU, C is LFU, D is MFU.)' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2007 (answer A)', scene: 'gate', q: 'GATE CS 2007. A process has been allocated 3 page frames. Assume that none of the pages of the process are available in the memory initially. The process makes the following sequence of page references (reference string): 1, 2, 1, 3, 7, 4, 5, 6, 3, 1. If optimal page replacement policy is used, how many page faults occur for the above reference string?', opts: ['7', '8', '9', '10'], ans: 0,
        a: '7. 1, 2 fault; 1 hit; 3 fault; 7 replaces 2 (never used again); 4 replaces 7; 5 replaces 4; 6 replaces 5; 3 and 1 hit.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2007 (answer C)', scene: 'gate', q: 'GATE CS 2007. A process has been allocated 3 page frames. Assume that none of the pages of the process are available in the memory initially. The process makes the following sequence of page references (reference string): 1, 2, 1, 3, 7, 4, 5, 6, 3, 1. Least Recently Used (LRU) page replacement policy is a practical approximation to optimal page replacement. For the above reference string, how many more page faults occur with LRU than with the optimal page replacement policy?', opts: ['0', '1', '2', '3'], ans: 2,
        a: '2. LRU makes 9 faults (only the second request for 1 is a hit), Optimal makes 7 → 9 − 7 = 2.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2007 (answer B)', scene: 'gate', q: 'GATE CS 2007. A virtual memory system uses First In First Out (FIFO) page replacement policy and allocates a fixed number of frames to a process. Consider the following statements: P: Increasing the number of page frames allocated to a process sometimes increases the page fault rate. Q: Some programs do not exhibit locality of reference. Which one of the following is TRUE?', opts: ['Both P and Q are true, and Q is the reason for P', 'Both P and Q are true, but Q is not the reason for P.', 'P is false, but Q is true', 'Both P and Q are false.'], ans: 1,
        a: 'Both true, but Q is not the reason for P. P is Belady\'s anomaly, caused by FIFO not being a stack algorithm, not by a lack of locality.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2009 (answer A); also on GATE Overflow as GATE CSE 2009 Q9 = ISRO 2016 Q52', scene: 'gate', q: 'GATE CS 2009. In which one of the following page replacement policies, Belady\'s anomaly may occur?', opts: ['FIFO', 'Optimal', 'LRU', 'MRU'], ans: 0,
        a: 'FIFO. Optimal and LRU are stack algorithms (GATE Overflow\'s answer also lists MRU as one).' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2010 (answer A)', scene: 'gate', q: 'GATE CS 2010. A system uses FIFO policy for page replacement. It has 4 page frames with no pages loaded to begin with. The system first accesses 100 distinct pages in some order and then accesses the same 100 pages but now in the reverse order. How many page faults will occur?', opts: ['196', '192', '197', '195'], ans: 0,
        a: '196 = 100 (first pass, all new) + 96 (the reverse pass starts with the 4 pages still in memory, so 4 hits).' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2012 (answer B)', scene: 'gate', q: 'GATE CS 2012. Consider the virtual page reference string 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 on a demand paged virtual memory system running on a computer system that has main memory size of 3 page frames which are initially empty. Let LRU, FIFO and OPTIMAL denote the number of page faults under the corresponding page replacement policy. Then', opts: ['OPTIMAL < LRU < FIFO', 'OPTIMAL < FIFO < LRU', 'OPTIMAL = LRU', 'OPTIMAL = FIFO'], ans: 1,
        a: 'OPTIMAL (5) < FIFO (6) < LRU (9). A real exam case where LRU is worse than FIFO.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2014 Set 1 (numerical answer 7)', scene: 'gate', q: 'GATE CS 2014 (Set 1). Assume that there are 3 page frames which are initially empty. If the page reference string is 1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6, the number of page faults using the optimal replacement policy is______________.',
        a: '7. 1, 2, 3 fault; 4 replaces 3 (next uses: 2 at 5, 1 at 6, 3 at 8 → 3 is farthest); 2, 1 hit; 5 replaces 1 (never used again); 3 replaces 5 (never used again); 2, 4 hit; 6 is a fault (it replaces any page: none is used again). Faults: 1, 2, 3, 4, 5, 3, 6 = 7.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2014 Set 3 (numerical answer 6)', scene: 'gate', q: 'GATE CS 2014 (Set 3). A system uses 3 page frames for storing process pages in main memory. It uses the Least Recently Used (LRU) page replacement policy. Assume that all the page frames are initially empty. What is the total number of page faults that will occur while processing the page reference string given below? 4, 7, 6, 1, 7, 6, 1, 2, 7, 2',
        a: '6. 4, 7, 6 fault; 1 replaces 4; 7, 6, 1 hit; 2 replaces 7 (least recent); 7 replaces 6; 2 hit. Faults: 4, 7, 6, 1, 2, 7.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2015 Set 1 (answer A)', scene: 'gate', q: 'GATE CS 2015 (Set 1). Consider a main memory with five page frames and the following sequence of page references: 3, 8, 2, 3, 9, 1, 6, 3, 8, 9, 3, 6, 2, 1, 3. Which one of the following is true with respect to page replacement policies First In First Out (FIFO) and Least Recently Used (LRU)?', opts: ['Both incur the same number of page faults', 'FIFO incurs 2 more page faults than LRU', 'LRU incurs 2 more page faults than FIFO', 'FIFO incurs 1 more page faults than LRU'], ans: 0,
        a: 'Both incur 9 page faults.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2016 Set 2 (answer D)', scene: 'gate', q: 'GATE CS 2016 (Set 2). In which one of the following page replacement algorithms it is possible for the page fault rate to increase even when the number of allocated frames increases?', opts: ['LRU (Least Recently Used)', 'OPT (Optimal Page Replacement)', 'MRU (Most Recently Used)', 'FIFO (First In First Out)'], ans: 3,
        a: 'FIFO: Belady\'s anomaly.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: GATE CS 2017 Official Paper Shift 1 page (exact text, answer option 2); answer also on ' + SRC_EX + '2017 Set 1 (B)', scene: 'gate', q: 'GATE CS 2017 (Set 1). Recall that Belady\'s anomaly is that the page-fault rate may increase as the number of allocated frames increases. Now, consider the following statements: S1: Random page replacement algorithm (where a page chosen at random is replaced) suffers from Belady\'s anomaly. S2: LRU page replacement algorithm suffers from Belady\'s anomaly. Which of the following is CORRECT?', opts: ['S1 is true, S2 is true', 'S1 is true, S2 is false', 'S1 is false, S2 is true', 'S1 is false, S2 is false'], ans: 1,
        a: 'S1 true, S2 false. Random is not a stack algorithm: if it happens to pick the oldest page every time, it behaves exactly like FIFO and can show the anomaly. LRU is a stack algorithm.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2022 (numerical answer 0.6)', scene: 'gate', q: 'GATE CS 2022. Consider a demand paging system with four page frames (initially empty) and LRU page replacement policy. For the following page reference string 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1 the page fault rate, defined as the ratio of number of page faults to the number of memory accesses (rounded off to one decimal place) is ______.',
        a: '0.6. 9 faults in 15 accesses (faults at 7, 2, 3, 5, 4, 6, 7, 1, 5) → 9/15 = 0.6.' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow: ISRO CSE 2025 Q56 (accepted user answer D; no official key shown) and ' + SRC_TB_OPT + ' (same string, answer 8)', scene: 'gate', q: 'ISRO CSE 2025. Consider the following reference strings and assume 3 frames are available, then the number of page faults that occur using Optimal page replacement algorithm is: 6, 0, 5, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 5, 2', opts: ['15 Page Faults', '9 Page Faults', '12 Page Faults', '8 Page Faults'], ans: 3,
        a: '8. 6, 0, 5 fault; 2 replaces 6 (never used again); 0 hit; 3 replaces 5 (needed only at 14); 0 hit; 4 replaces 0 (needed at 11, later than 2 and 3); 2, 3 hit; 0 replaces 4 (never used again); 3, 2 hit; 5 replaces 0 or 3 (neither is used again); 2 hit. Faults: 6, 0, 5, 2, 3, 4, 0, 5 = 8. Checked with the simulator.' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow: UGC NET CSE June 2026 Paper 2 Q66 (answer shown: A) and ' + SRC_TB_OPT + ' (Q12, same question, 11/20)', scene: 'gate', q: 'UGC NET CSE June 2026. For the reference string: (given that number of frames is 3) 7 0 1 2 0 3 0 4 2 3 0 3 2 1 2 0 1 7 0 1 for the optimal page replacement algorithm, which of the following will represent the hit ratio?', opts: ['11/20', '10/20', '9/20', '12/20'], ans: 0,
        a: '11/20. Optimal makes 9 faults on this string, so hits = 20 − 9 = 11 → hit ratio 11/20.' },
    ]},
  ],
};
