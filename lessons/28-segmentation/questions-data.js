/* Lesson 28 question bank: Segmentation, Paging vs Segmentation.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Convention used in every numerical (stated on the lesson page, as in OSTEP and GeeksforGeeks):
 *   logical address (s, d) is valid only if d < limit of segment s (offsets 0 .. limit − 1); then physical = base + d; else trap.
 * Every numerical answer was checked with a small Node script and by hand.
 * Note: q and a are HTML, so "<" is written as &lt;.
 */
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_CAP = 'placementpreparation.io: Capgemini interview questions page (Technical Round, Topic 4: Operating Systems, sample questions)';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_TBS = 'Testbook: "Segmentation MCQ Quiz" page';
const SRC_SHEET = 'University course question sheet: UMass Lowell EECE.4810 Operating Systems, Spring 2018, Lecture 16 "Key Questions" (M. Geiger)';
const QBANK = {
  lesson: 'Lesson 28: Segmentation, Paging vs Segmentation',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q22)', scene: 'why', q: 'What is segmentation in memory management?',
        a: 'Segmentation is a memory-management technique that divides a process into variable-sized segments, each one a logical part of the program such as code, data, stack or heap. Each segment is stored as one contiguous block, but different segments can be anywhere in RAM. A per-process segment table (base and limit for every segment) translates the logical address (s, d) into a physical address.' },
      { type: 'w', tag: 'verified', src: SRC_CAP, scene: 'differences', q: 'Explain paging and segmentation.',
        a: 'Both place a process in RAM non-contiguously. Paging cuts the process into fixed-size pages that go into equal-size frames; the address is (page number p, offset d), translated through a page table; it has no external fragmentation but some internal fragmentation in the last page. Segmentation cuts the process into variable-size logical segments (code, data, stack, heap); the address is (segment number s, offset d); the segment table gives base and limit; if d &lt; limit the physical address is base + d, otherwise a trap. It has no internal fragmentation but suffers from external fragmentation.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is a segment? Give examples.',
        a: 'A segment is one logical part of a program, of any size: for example the code (main() and the functions), the global data, the stack, the heap, or even one function or one large array. Its size depends on the program, not on the hardware.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'What is a segment table, and what does each entry contain?',
        a: 'A table the OS keeps for each process, with one entry (row) per segment. Each entry has the base (the starting physical address of the segment) and the limit (the length of the segment), and often protection bits such as read / write / execute.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'What do base and limit mean in a segment-table entry?',
        a: 'Base = where the segment starts in physical memory. Limit = the length of the segment. Valid offsets are 0 to limit − 1, so the last valid physical address of the segment is base + limit − 1. The limit is a length, not an end address.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'What does a logical address look like in segmentation?',
        a: 'A pair (s, d): s = the segment number (which segment) and d = the offset (how far inside that segment). Compare paging: (p, d) = page number and offset.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'How is a logical address translated into a physical address in segmentation?',
        a: '1) The MMU uses s to read entry s of the segment table (base, limit). 2) It checks d &lt; limit. 3) If yes, physical address = base + d. If no, the hardware traps to the OS (illegal address), and the OS usually ends the program.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'What happens if the offset d is greater than or equal to the limit?',
        a: 'The address is illegal. The MMU does not add the base; it traps to the operating system, which usually terminates the process (the origin of the name "segmentation fault"). Note that d = limit already traps, because valid offsets are 0 to limit − 1.' },
      { type: 'w', tag: 'core', scene: 'segpaging', q: 'What is segmentation with paging (segmented paging)?',
        a: 'A combination: the process is divided into segments, and each segment is divided into pages. Each segment-table entry points to that segment\'s page table instead of to the segment in RAM. The logical address becomes (s, p, d): s → segment table → page table of segment s → p → frame → frame × page size + d.' },
      { type: 'w', tag: 'verified', src: SRC_SHEET + ' (Q1 and Q2)', scene: 'translate', q: 'Explain how segmentation can be used to manage address spaces. What information is included in a typical segment table?',
        a: 'The address space of a process is split into logical segments (code, data, stack, heap); each segment is placed in RAM as its own block, and each process has a segment table that maps (s, d) to base + d after checking d &lt; limit. A typical entry holds the base, the limit (bounds), and access/protection bits (read, write, execute); the sheet\'s example table also has a valid bit (V) per segment.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why do we need segmentation when paging already exists?',
        a: '(1) It matches the programmer\'s view: code, data, stack and heap are separate parts, while paging cuts blindly and one page can hold the end of the code and the start of the data. (2) With one base/limit pair, even the unused gap between heap and stack must sit in RAM; a base/limit pair per segment means only used parts take memory (OSTEP: "generalized base/bounds"). (3) Protection and sharing per logical part: code read-only and shared, data private.' },
      { type: 'w', tag: 'core', scene: 'fragmentation', q: 'Why does segmentation cause external fragmentation?',
        a: 'Segments have different sizes, and each must be placed in one contiguous hole. As segments are loaded and removed, RAM fills with small free holes of odd sizes. A new segment may not fit in any single hole even though the total free memory is enough.' },
      { type: 'w', tag: 'core', scene: 'fragmentation', q: 'Why is there no internal fragmentation in pure segmentation?',
        a: 'Each segment is given exactly the size it needs (GeeksforGeeks: memory "is allocated according to the actual size of segments"). There is no fixed block size to round up to, so nothing is wasted inside an allocated block. In paging, the last page of a process is usually not full: that is internal fragmentation.' },
      { type: 'w', tag: 'core', scene: 'translate', q: 'Why must the MMU check the offset against the limit before adding the base?',
        a: 'Without the check, an offset larger than the segment would produce an address inside another segment or another process\'s memory, which could read or damage it. The limit check keeps every access inside its own segment (protection). If the check fails, the hardware traps.' },
      { type: 'w', tag: 'core', scene: 'protection', q: 'Why is sharing code easy with segmentation, and why must the shared segment be read-only?',
        a: 'The code is one segment, so two processes can share it by putting the same base in their segment tables: one copy in RAM. It must be read-only so that no process can change the code under the others (OSTEP: "By setting a code segment to read-only, the same code can be shared across multiple processes"). Data and stack stay private.' },
      { type: 'w', tag: 'core', scene: 'protection', q: 'What are protection bits in a segment table, and what happens if a process breaks them?',
        a: 'Bits in each entry that say whether the segment may be read, written or executed, for example code = read-execute, data and stack = read-write (OSTEP\'s example). If a process tries to write to a read-only segment or execute a non-executable one, the hardware raises an exception (trap) and the OS deals with the process.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'In segmentation, is the whole process contiguous in RAM? Is a single segment contiguous?',
        a: 'The whole process is NOT contiguous: different segments can be in different places. But each single segment IS one contiguous block, which is why it needs one hole big enough and why external fragmentation appears.' },
      { type: 'w', tag: 'new', scene: 'fragmentation', q: 'What is compaction, and why is it expensive?',
        a: 'Compaction moves the allocated segments together so that all the free holes join into one big hole. It is expensive because the OS must copy segments in memory (a lot of memory work and CPU time) and update their base values; processes being moved cannot run meanwhile (OSTEP: "compaction is expensive").' },
      { type: 'w', tag: 'new', scene: 'translate', q: 'What happens to the segment table on a context switch?',
        a: 'Each process has its own segment table, so on a context switch the hardware must start using the new process\'s segment information. OSTEP: the segment registers "must be saved and restored". (Context switch: Lesson 9.)' },
      { type: 'w', tag: 'core', scene: 'segpaging', q: 'Why do systems combine segmentation with paging?',
        a: 'To keep the logical view of segmentation (protection and sharing per segment) while removing its external fragmentation: a segment no longer needs one big contiguous hole, because its pages can go into any free frames. The cost: a little internal fragmentation in the last page of each segment and an extra table lookup.' },
    ]},

    { title: 'C. Paging vs segmentation: comparisons', note: 'The most asked area of this lesson. Learn the table perfectly.', qs: [
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q24); also ' + SRC_GFG + ' (Q86 "Write a difference between paging and segmentation?")', scene: 'differences', q: 'What is the difference between paging and segmentation?',
        a: 'Paging: fixed-size pages; size set by the hardware; invisible to the programmer; address (p, d); page table (page → frame); internal fragmentation, no external; any free frame fits. Segmentation: variable-size logical segments (code, data, stack); size set by the program/compiler; visible to the programmer; address (s, d); segment table (base, limit); external fragmentation, no internal; needs one hole big enough. GeeksforGeeks\' table also lists paging as faster and sharing/protection as easier with segmentation.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q27); also ' + SRC_GFG + ' (Q82)', scene: 'fragmentation', q: 'What is the difference between internal and external fragmentation? Which one does paging have, and which one segmentation?',
        a: 'Internal fragmentation = wasted space INSIDE an allocated block (the block is bigger than needed), e.g. the unused part of the last page. External fragmentation = enough free memory in total, but split into holes that are too small, so a request cannot be met. Paging → internal (no external). Segmentation → external (no internal).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Which is visible to the programmer, paging or segmentation? Why?',
        a: 'Segmentation. Segments follow the program\'s own structure (code, data, stack, heap), which the programmer and the compiler know about. Paging cuts the program into equal pages chosen by the hardware, so the programmer does not see it.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Who decides the size of a page, and who decides the size of a segment?',
        a: 'The page size is fixed by the hardware (one size for the system). A segment\'s size comes from the program: the compiler creates segments for code, data, stack and so on (an ISRO 2023 question asks exactly this: the compiler assigns segment numbers).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Which is faster, paging or segmentation? Explain carefully.',
        a: 'Standard comparison tables (e.g. GeeksforGeeks) list paging as faster and segmentation as slower, without a reason. Honest view: the address arithmetic of segmentation itself is simple and fast (OSTEP). The extra cost of segmentation is in managing free memory: searching for a big enough hole (first fit, best fit) and sometimes compacting, while in paging any free frame works.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Compare the page table and the segment table.',
        a: 'Page table: one entry per page; gives the frame number; the offset always fits inside a page, so no length check per entry is needed. Segment table: one entry per segment; gives base and limit (and protection bits); the offset must be checked against the limit. Both are kept per process and used by the MMU.' },
      { type: 'w', tag: 'new', scene: 'segpaging', q: 'Compare pure segmentation and segmented paging.',
        a: 'Pure segmentation: the segment-table entry points to the segment in RAM; address (s, d); each segment needs one contiguous hole → external fragmentation; no internal fragmentation. Segmented paging: the entry points to the segment\'s page table; address (s, p, d); pages go in any free frames → no external fragmentation of segments; a little internal fragmentation in the last page of each segment.' },
    ]},

    { title: 'D. Numericals (segment table translation, address bits)', note: 'Rule: valid only if d &lt; limit (offsets 0 to limit − 1); then physical = base + d; otherwise trap. Every answer was checked with a script and by hand.', qs: [
      { type: 'w', tag: 'new', scene: 'numerical', q: 'Segment table: 0 (code) base 2000, limit 1200; 1 (data) base 5000, limit 300; 2 (stack) base 7400, limit 600; 3 (heap) base 3500, limit 800. Translate (0, 450), (2, 120), (1, 350), (3, 799) and (3, 800).',
        a: '(0, 450): 450 &lt; 1200 ✔ → 2000 + 450 = 2450. (2, 120): 120 &lt; 600 ✔ → 7520. (1, 350): 350 &lt; 300 ✖ → trap. (3, 799): 799 &lt; 800 ✔ → 3500 + 799 = 4299 (last byte of the heap). (3, 800): 800 &lt; 800 ✖ → trap (d = limit is outside).' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'Using the same table (segment 2: base 7400, limit 600), the logical address (2, 120) maps to:', opts: ['7400', '7520', '120', 'Trap'], ans: 1,
        a: '120 &lt; 600, so it is legal: 7400 + 120 = 7520.' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'Using the same table (segment 3: base 3500, limit 800), the logical address (3, 800) gives:', opts: ['4300', '4299', 'A trap', '3500'], ans: 2,
        a: 'A trap. Valid offsets are 0 to 799; 800 &lt; 800 is false. 4300 is the trap answer you get by forgetting the check (3500 + 800).' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'Segment 3 has base 3500 and limit 800. Which physical addresses does it occupy? What is its last valid offset?',
        a: 'Physical addresses 3500 to 3500 + 800 − 1 = 4299. The last valid offset is 799 (limit − 1).' },
      { type: 'mcq', tag: 'verified', src: SRC_TBS + ' (Question 4; no exam named on the page)', scene: 'numerical', q: 'Consider the following segment table: Segment 0: Base 227, Length 598; Segment 1: Base 2200, Length 15; Segment 2: Base 92, Length 102; Segment 3: Base 1325, Length 550; Segment 4: Base 1943, Length 100. Calculate the physical address of the logical address: &lt;1, 10&gt;', opts: ['2210', '2225', '2205', 'Invalid'], ans: 0,
        a: '2210. Segment 1: base 2200, length 15. 10 &lt; 15 ✔ → 2200 + 10 = 2210.' },
      { type: 'w', tag: 'verified', src: SRC_SHEET + ' (Q3)', scene: 'numerical', q: 'Given the segment table (segment, valid bit V, base, bounds, access): 0: V 1, 219, 600, read/write; 1: V 1, 2300, 14, read/write; 2: V 1, 90, 100, read/exec; 3: V 1, 1327, 580, read/write; 4: V 0, 1952, 96, read. What is the physical address for each virtual address (segment, offset)? a. 0, 430  b. 1, 10  c. 2, 500  d. 3, 400  e. 4, 112',
        a: 'a. 430 &lt; 600 ✔ → 219 + 430 = 649. b. 10 &lt; 14 ✔ → 2300 + 10 = 2310. c. 500 &lt; 100 ✖ → trap. d. 400 &lt; 580 ✔ → 1327 + 400 = 1727. e. trap: segment 4 is marked invalid (V = 0), and 112 is not less than 96 anyway. (The sheet gives no answers; these were computed and checked with a script. The same base/limit numbers appear in the classic textbook exercise without the V and access columns.)' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: ISRO Scientist CS 2014 Official Paper question page (correct answer: Option 2, "A trap is generated"); the same question appears in ' + SRC_TBS, scene: 'numerical', q: 'ISRO Scientist CS 2014. Consider the following segment table in segmentation scheme: Segment Id 0: Base 200, Limit 200; Segment Id 1: Base 5000, Limit 1210; Segment Id 2: Base 1527, Limit 498; Segment Id 3: Base 2500, Limit 50. What happens if the logical address requested is - Segment Id 2 and offset 1000?', opts: ['Fetches the entry at the physical address 2527 for Segment Id 2', 'A trap is generated', 'Deadlock', 'Fetches the entry at offset 27 in Segment Id 3'], ans: 1,
        a: 'A trap is generated. Segment 2 has limit 498, and 1000 &lt; 498 is false, so the address is illegal. 2527 = 1527 + 1000 is what you get if you skip the limit check. (The GeeksforGeeks copy of this question shows segment 1 as 500 / 12510; that row does not affect the answer.)' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'Same ISRO 2014 table (segment 2: base 1527, limit 498). Where does the logical address (2, 27) go?', opts: ['1527', '1554', '2527', 'Trap'], ans: 1,
        a: '27 &lt; 498 ✔ → 1527 + 27 = 1554.' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow "segmentation" tag page (question title lists the options; no exam named)', scene: 'numerical', q: 'With segmentation, if there are 64 segments and maximum segment size is 512 words; the length of logical address is how many bits', opts: ['12', '6', '15', '9'], ans: 2,
        a: '15. Segment number: log₂64 = 6 bits. Offset: log₂512 = 9 bits. Total 6 + 9 = 15 bits.' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'A system allows 16 segments per process, and the maximum segment size is 4 KB (byte-addressable). How many bits are in a logical address?', opts: ['12', '14', '16', '20'], ans: 2,
        a: '16. log₂16 = 4 bits for the segment number + log₂4096 = 12 bits for the offset = 16 bits.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'With the lesson\'s table (code at base 2000, limit 1200), the MMU produced physical address 2450. Which segment and offset did the CPU ask for?',
        a: '2450 lies between 2000 and 3199, the code segment (segment 0). Offset = 2450 − 2000 = 450, and 450 &lt; 1200 ✔. So the logical address was (0, 450).' },
      { type: 'w', tag: 'new', scene: 'segpaging', q: 'Segmented paging, page size 1 KB (1024 bytes). Segment 1 is 3000 bytes long, and its page table maps page 2 → frame 5. Find the physical address of byte 2100 of segment 1.',
        a: 'Limit check: 2100 &lt; 3000 ✔. Split: 2100 = 2 × 1024 + 52 → p = 2, d = 52. Page 2 → frame 5. Physical = 5 × 1024 + 52 = 5172.' },
      { type: 'w', tag: 'new', scene: 'segpaging', q: 'In segmented paging with 1 KB pages, segment 1 is 3000 bytes long. How many pages does it need, and how much internal fragmentation is there?',
        a: '3000 / 1024 = 2.93 → 3 pages (pages 0, 1, 2) = 3072 bytes. Internal fragmentation = 3072 − 3000 = 72 bytes in the last page. Pure segmentation would waste nothing inside.' },
      { type: 'w', tag: 'new', scene: 'fragmentation', q: 'RAM has free holes of 300 KB, 700 KB and 500 KB (not next to each other). A new segment of 1000 KB arrives. Can it be loaded? What if the OS compacts memory first?',
        a: 'Total free = 300 + 700 + 500 = 1500 KB, but the biggest hole is 700 KB &lt; 1000 KB, so it cannot be loaded (external fragmentation). After compaction the holes join into one 1500 KB hole: the segment fits and 500 KB remain free.' },
      { type: 'w', tag: 'new', scene: 'protection', q: 'Three users run the same editor. Its code segment is 1200 KB. How much RAM do the code segments take without sharing and with sharing?',
        a: 'Without sharing: 3 × 1200 = 3600 KB. With sharing (all three segment tables point to the same read-only code segment): 1200 KB. Saving: 2400 KB. Each process still has its own data and stack.' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Your C program crashes and prints "Segmentation fault". What does it mean? Give common causes.',
        a: 'The program tried to access memory it is not allowed to access, so the hardware trapped and the OS killed it (on Linux with the signal SIGSEGV, "Invalid memory reference"). Common causes (Wikipedia): dereferencing a NULL pointer, using a pointer after free(), a buffer overflow, a stack overflow (e.g. recursion without a base case, Lesson 7), writing to read-only memory.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Does Linux on a 64-bit x86 laptop manage memory with segmentation? Then why is the error called "segmentation fault"?',
        a: 'Mostly no: on x86-64, segmentation is largely switched off in 64-bit mode (Wikipedia: x86-64 "does not use segmentation in long mode") and memory is managed with paging. The name is historical: it comes from segmented machines, and OSTEP notes that "the term persists, even on machines with no support for segmentation at all".' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Explain step by step what happens when this C code runs: int *p = NULL; *p = 5;',
        a: 'p holds address 0. Writing to *p asks the hardware to store 5 at address 0, which is not a valid address for the process. The memory hardware detects it and traps to the kernel. The kernel sends the process the SIGSEGV signal (default action: terminate and dump core). The shell prints "Segmentation fault". On Windows the same bug is an access violation.' },
      { type: 'w', tag: 'new', scene: 'protection', q: 'A buggy pointer in a process tries to write into the process\'s own code. What happens, and why is that useful?',
        a: 'The code segment is marked read/execute only, so the write breaks the protection bits; the hardware raises an exception (trap) and the OS usually stops the process. It is useful because the bug is caught immediately instead of silently changing the program\'s instructions.' },
      { type: 'w', tag: 'new', scene: 'protection', q: 'How can two processes of the same program share code safely with segmentation?',
        a: 'Both segment tables put the same base (and limit) in their code entries, so they point to one copy of the code in RAM. The code segment is read-only, so neither process can change it. Data and stack segments have different bases: each process keeps its own.' },
      { type: 'w', tag: 'new', scene: 'translate', q: 'A process has 4 segments (0 to 3), and the CPU generates segment number 5. What should happen?',
        a: 'There is no valid entry for segment 5, so the address is illegal and the hardware must trap to the OS, just as for an offset beyond the limit. (Some segment tables mark entries with a valid bit, as in the course-sheet table in section D.)' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Interviewer: "Which is used more today, paging or segmentation?"',
        a: 'Paging. Modern 64-bit x86 systems use paging for memory management, and segmentation is mostly switched off in 64-bit mode (Wikipedia). Paging has no external fragmentation (any free frame fits). Ideas from segmentation still live on: separate code, data, stack and heap regions with their own protection, and shared read-only code.' },
    ]},

    { title: 'F. MCQs (placement test / govt exam style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TBS + ' (Question 5)', scene: 'fragmentation', q: 'Which of the following memory allocation scheme suffers from External fragmentation?', opts: ['Segmentation', 'Pure demand paging', 'Swapping', 'Paging'], ans: 0,
        a: 'Segmentation: variable-size segments leave holes between them. Paging has no external fragmentation.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBS + ' (Question 9)', scene: 'why', q: '_____________ is an extension of the ideas suggested by the use of relocation limit registers for relocating and bound checking blocks of memory.', opts: ['Segmentation', 'Paging', 'Partitioning', 'Overlaying'], ans: 0,
        a: 'Segmentation: one base (relocation) and limit pair per segment instead of one for the whole process (OSTEP calls it "generalized base/bounds").' },
      { type: 'mcq', tag: 'verified', src: SRC_TBS + ' (Question 3)', scene: 'segpaging', q: 'Consider a system with Segmented Paging. Which of the following is NOT true about the system?', opts: ['Paging is applied on the Segmentation', 'Segmentation is applied on Paging', 'Number of entries in the page table of the segment = Number of pages on the segment', 'All of the above'], ans: 1,
        a: '"Segmentation is applied on Paging" is not true: in segmented paging the segments are divided into pages (paging applied on segments), and each segment\'s page table has one entry per page of that segment.' },
      { type: 'mcq', tag: 'mcq', scene: 'translate', q: 'In pure segmentation, a logical address consists of:', opts: ['A page number and an offset', 'A segment number and an offset', 'A frame number and an offset', 'A base and a limit'], ans: 1,
        a: 'A segment number and an offset: (s, d). Base and limit are stored in the segment table, not in the address.' },
      { type: 'mcq', tag: 'mcq', scene: 'translate', q: 'The limit field of a segment-table entry stores:', opts: ['The ending physical address of the segment', 'The length of the segment', 'The starting physical address of the segment', 'The page number of the segment'], ans: 1,
        a: 'The length. The starting address is the base; the last valid address is base + limit − 1.' },
      { type: 'mcq', tag: 'mcq', scene: 'numerical', q: 'A segment has base 4300 and limit 400. The CPU generates offset 400 in this segment. What happens?', opts: ['Physical address 4700 is accessed', 'Physical address 4699 is accessed', 'A trap is generated', 'Physical address 4300 is accessed'], ans: 2,
        a: 'A trap: valid offsets are 0 to 399. (Offset 53 would go to 4353; offset 399 to 4699.)' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which statement about segmentation is TRUE?', opts: ['All segments of a process have the same size', 'Segments match logical units of the program and are visible to the programmer', 'Segmentation has no external fragmentation', 'An offset may be larger than the limit'], ans: 1,
        a: 'Segments are variable-size logical units (code, data, stack, heap) visible to the programmer. Segmentation does suffer from external fragmentation, and an offset ≥ limit traps.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Paging suffers from ___ fragmentation and segmentation suffers from ___ fragmentation.', opts: ['external, internal', 'internal, external', 'internal, internal', 'external, external'], ans: 1,
        a: 'Paging: internal (last page not full). Segmentation: external (holes between variable-size segments).' },
      { type: 'mcq', tag: 'mcq', scene: 'segpaging', q: 'In segmentation with paging, each segment-table entry points to:', opts: ['The first byte of the segment in RAM', 'The page table of that segment', 'The TLB', 'The frame of the first page of the process'], ans: 1,
        a: 'The page table of that segment. Then the page number p selects a frame from that page table.' },
      { type: 'tf', tag: 'new', scene: 'why', q: 'In segmentation, all segments of a process must be placed next to each other in RAM.', ans: false,
        a: 'False. Each segment is contiguous by itself, but different segments can be anywhere in RAM.' },
      { type: 'tf', tag: 'new', scene: 'relevance', q: 'A "segmentation fault" on 64-bit Linux proves that the OS manages memory with segmentation.', ans: false,
        a: 'False. The name is historical. On x86-64, segmentation is mostly switched off in 64-bit mode and memory is managed with paging; the invalid access is still reported with the old name (signal SIGSEGV).' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Mainly for GATE / ISRO / NIELIT / IBPS SO style exams. Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow Q2594 "GATE CSE 1995 | Question: 1.7" (answer key A); also questions.examside.com (explanation: A)', scene: 'gate', q: 'GATE CS 1995. In a paged segmented scheme of memory management, the segment table itself must have a page table because', opts: ['The segment table is often too large to fit in one page', 'Each segment is spread over a number of pages', 'Segment tables point to page tables and not to the physical locations of the segment', 'The processor\'s description base register points to a page table'], ans: 0,
        a: '(A). With many segments, the segment table itself becomes large; keeping it as one contiguous block would bring back external fragmentation, so it is paged too. (B) explains why each segment has a page table, not why the segment table needs one.' },
      { type: 'w', tag: 'verified', src: 'questions.examside.com: GATE CSE 1999, 5 marks (answer for part a: 128 bytes); parts (b) and (c) are left out here', scene: 'gate', q: 'GATE CS 1999. A certain computer system has the segmented paging architecture for virtual memory. The memory is byte addressable. Both virtual and physical address spaces contain 2^16 bytes each. The virtual address space is divided into 8 non-overlapping equal size segments. The memory management unit (MMU) has a hardware segment table, each entry of which contains the physical address of the page table for the segment. Page tables are stored in the main memory and consists of 2 byte page table entries. (a) What is the minimum page size in bytes so that the page table for a segment requires at most one page to store it? Assume that the page size can only be a power of 2.',
        a: '128 bytes. Each segment = 2^16 / 8 = 2^13 bytes. With page size 2^k, a segment has 2^(13−k) pages, so its page table = 2^(13−k) × 2 = 2^(14−k) bytes. It fits in one page when 2^(14−k) ≤ 2^k → k ≥ 7 → minimum page size 2^7 = 128 bytes. (Checked: page size 64 gives a 256-byte table, too big; 128 gives a 128-byte table, fits.)' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow Q51212 "ISRO2015-31" (answer C)', scene: 'gate', q: 'ISRO 2015. If there are 32 segments, each size 1 k bytes, then the logical address should have', opts: ['13 bits', '14 bits', '15 bits', '16 bits'], ans: 2,
        a: '15 bits: 5 bits choose one of 32 segments (2^5 = 32) and 10 bits give the offset inside 1 KB (2^10 = 1024).' },
      { type: 'mcq', tag: 'verified', src: 'Testbook question page: "This question was previously asked in ISRO Scientist CS 2023 Official Paper" (correct answer: Option 1, Compiler)', scene: 'gate', q: 'ISRO Scientist CS 2023. As part of segmentation memory allocation strategy, which of the following assigns segment numbers for various segments of a program like code segment and data segment ?', opts: ['Compiler', 'Assembler', 'Loader', 'Linker'], ans: 0,
        a: 'Compiler. It builds the program\'s logical segments (code, data, stack…) while translating the source, which is why segment sizes follow the program, not the hardware.' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow Q336829 "NIELIT 2017 DEC Scientific Assistant A - Section B: 17" (answer D)', scene: 'gate', q: 'NIELIT 2017 (Dec), Scientific Assistant A. Non-contiguous memory allocation splits program into blocks of memory called ________ that can be loaded in non-adjacent holes in main memory.', opts: ['Pages', 'Frames', 'Partition', 'Segments'], ans: 3,
        a: 'Segments (answer key D). The answer on GATE Overflow explains that pages would be "fixed size" blocks; the question speaks of program blocks loaded into non-adjacent holes, which describes segmentation.' },
    ]},
  ],
};
