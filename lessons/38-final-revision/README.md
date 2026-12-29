<!-- Folder: Lesson 38 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/)
> Every part below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What do interview lists ask most? (ranking from 11 lists) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#how) |
| 2. How to answer: one shape for every question | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#answer) |
| 3. The most-asked "X vs Y" questions | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#differences) |
| 4. Numericals: one formula sheet | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#numericals) |
| 5. True or false? The classic traps | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#traps) |
| 6. What GATE and IBPS SO actually ask | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#exams) |
| 📋 **Question bank: 72 questions** (all modules, ranked) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/#practice) |

📄 Text versions: [questions.md](questions.md) (all 72 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** the ranking counts how many of 11 opened interview lists (678 questions) ask each question group, once per list. Company counts come from 59 prep pages for 13 companies. GATE and IBPS SO counts come from ExamSIDE's GATE OS chapters and 4 Adda247 memory-based IBPS SO papers. Every worked numerical was solved in its lesson and re-checked by hand.

---


**Priority:** 🔴 Must learn · **Module 8: Practical & Revision** · ~60 min

> **Recall:** Lessons 1–37 each taught one topic and had its own "what is asked" note. This lesson puts every topic side by side and ranks them by how many real interview lists ask them, so you revise the right things first.

---

## 1. How this revision was made (research, Dec 2026)

- **11 general OS interview lists** were opened and every OS question was copied exactly: GeeksforGeeks (103), Unstop (50), placementpreparation.io freshers (50), IndiaBIX (48), Masai School (32), igmGuru (60), Tpoint Tech (89), Guru99 (60), PrepInsta (50), HCL GUVI (47), CareerRide (89) = **678 questions**.
- Questions asking the same thing in different words were grouped by written rules. A group counts **once per list**: "9 of 11" = 9 different lists ask it.
- **13 companies' prep pages** (59 pages on placementpreparation.io, PrepInsta, heynatively, FACE Prep, GeeksforGeeks, TCS iON) were checked the same way.
- **Exams:** 4 IBPS SO IT Mains memory-based papers (Adda247, 2022–2025), the GATE 2026 syllabus, ExamSIDE's GATE OS chapters, NABARD / SEBI / RBI syllabi.

> Honest note: prep sites do not publish data on how often a question is really asked. Counting many lists reduces the effect of any one site.

## 2. The ranked list

### Tier 1: asked in 9–11 of 11 lists

| # | Question | Lists | Companies | Lesson |
|---|---|---|---|---|
| 1 | What is a deadlock? | 11 | 9 | 22 |
| 2 | What is thrashing? | 11 | 2 | 31 |
| 3 | What is an operating system? | 10 | 2 | 1 |
| 4 | What is a thread? | 10 | 1 | 10 |
| 5 | Functions of an OS | 9 | 0 | 1 |
| 6 | Multiprogramming / multitasking / multiprocessing | 9 | 2 | 2 |
| 7 | What is a kernel? | 9 | 2 | 3 |
| 8 | Process states | 9 | 0 | 8 |
| 9 | Context switching | 9 | 2 | 9 |
| 10 | Process vs thread | 9 | 8 | 10 |
| 11 | Semaphore | 9 | 3 | 19 |
| 12 | Conditions for deadlock | 9 | 5 | 22 |
| 13 | Paging | 9 | 5 | 27 |

### Tier 2: asked in 7–8 of 11 lists

Virtual memory ★ (8 lists, **7 companies**), CPU scheduling algorithms ★ (8, **5 companies**), system call, process, schedulers and dispatcher, zombie and orphan, IPC, preemptive vs non-preemptive, synchronization, fragmentation, paging vs segmentation (8 each); real-time OS, booting, spooling and buffering, handling deadlock, memory management / MMU, demand paging, Belady's anomaly, file system (7 each).

★ Treat virtual memory and CPU scheduling as Tier 1 because company pages list them so often.

### Tier 3: asked in 5–6 of 11 lists

Monolithic vs microkernel, interrupt, PCB, user vs kernel threads, critical section, Peterson / monitors, page replacement (6); security, user vs kernel mode, program vs process, multithreading, FCFS / SJF, mutual exclusion, logical vs physical address, caching and locality, page fault, disk scheduling, RAID, virtualization (5).

## 3. How to answer: one shape

1. **Define** in one sentence.
2. Give a small **example**.
3. State the **key facts** the examiner checks.
4. Say how it is **handled or used**.
5. Be ready for the **follow-ups** (the "vs" question and the trap).

Example, "What is a deadlock?": processes each wait for a resource another holds, so none can continue → P1 has the printer and wants the scanner, P2 the reverse → all four conditions together → prevention, avoidance (Banker's), detection and recovery, or ignore → deadlock vs starvation; Banker's is avoidance.

## 4. The most-asked differences

| Pair | Key difference |
|---|---|
| Process vs thread | Own memory, heavy vs shares the process's memory, light |
| Paging vs segmentation | Fixed size, internal fragmentation vs variable logical segments, external fragmentation |
| Preemptive vs non-preemptive | CPU can be taken away (RR, SRTF) vs kept until done or blocked (FCFS, SJF) |
| Internal vs external fragmentation | Waste inside a block vs free memory in small holes |
| Monolithic vs microkernel | All services in the kernel (fast) vs minimal kernel (reliable) |
| User vs kernel mode | Restricted, mode bit 1 vs full access, mode bit 0 |
| Program vs process | Passive file vs active, running in RAM |
| Logical vs physical address | From the CPU vs real RAM location; the MMU translates |
| Mutex vs semaphore | Lock with an owner vs counter with no owner |

## 5. Numerical formula sheet

| Type | Formula | Worked example |
|---|---|---|
| CPU scheduling | TAT = CT − AT, WT = TAT − BT | IBPS SO 2023: SJF bursts 6, 8, 7, 3 → average WT 7 ms |
| fork() | n forks → 2ⁿ processes, 2ⁿ − 1 children | 3 forks → 8 processes, 7 children |
| Deadlock-free minimum | n(k − 1) + 1 | GATE 1997: 3 × 1 + 1 = 4 |
| Banker's | Need = Max − Allocation | Classic table → ⟨P1, P3, P4, P0, P2⟩ |
| Page table size | 2^bits ÷ page size × entry size | GATE 2015: 2²⁰ × 4 B = 4 MB |
| EMAT with TLB | h(t + m) + (1 − h)(t + 2m) | GATE 2014: 0.6 × 90 + 0.4 × 170 = 122 |
| EAT with page faults | (1 − p) × ma + p × service time | GATE 2000: 1.9999 µs |
| Page replacement | Count with a frame table | Textbook string: FIFO 15, LRU 12, Optimal 9 |
| Disk head movement | Σ \|next − current\| | IBPS SO 2022: FCFS from 50 → 644 |
| RAID 5 capacity | (N − 1) × B | 4 × 2 TB → 6 TB |
| chmod | r 4, w 2, x 1 | rwxr-x--- → 750 |
| Address bits | n bits → 2ⁿ bytes | 32 bits → 4 GiB |

## 6. Classic traps

- Banker's algorithm **avoids** deadlock; it does not prevent it (GATE 2026 Set 1).
- Unsafe state ≠ deadlock.
- A cycle means deadlock only with single-instance resources.
- Waiting → Ready, never Waiting → Running.
- Each thread has its own stack.
- fork() returns 0 to the child.
- TAT = CT − AT (not CT − BT).
- Paging still has internal fragmentation.
- Only FIFO has Belady's anomaly.
- Thrashing: CPU idle, disk busy → reduce multiprogramming.
- printf is a library function, not a system call.
- RAID is not a backup; a container shares the host kernel.

## 7. Company by company (prep sites, not official lists)

- **Repeats across companies:** process vs thread, deadlock and its conditions, virtual memory and paging, CPU scheduling algorithms.
- TCS's official NQT pages list no OS topic; JPMorgan's pages that opened have no OS question.
- heynatively says its company questions are its own examples; several PrepInsta pages are from 2022–2024.

## 8. GATE and Govt exams

- **GATE 2018–2026:** 65 OS questions (106 marks): memory management 21, process and CPU scheduling 19, synchronization 10, deadlocks 9, file systems 6. Most common: CPU scheduling numericals, semaphore code, deadlock, TLB / EMAT.
- **IBPS SO IT Mains 2022–2025 (memory-based):** 24 of 240 questions on OS and Linux: Linux commands 9, CPU scheduling 4, file systems and disk 4, memory 3, processes 2, synchronization 1, deadlock 1.
- **NABARD IT:** "Operating Systems" (one bullet). **SEBI IT:** basic UNIX commands. **RBI DSIM:** no OS topic.

## 9. Revision plan

| When | Do this |
|---|---|
| One week before | Watch the Tier 1 and Tier 2 lessons; write a 30-second answer for each Tier 1 question |
| 3 days before | Solve one numerical of each type without looking |
| 2 days before | Say the differences aloud; read the traps |
| 1 day before | Rehearse your target company's row; do the question bank with "Not attempted yet" |

---

🎉 **This is the last lesson of the course.** ← Previous: Lesson 37: Windows vs Linux vs macOS, 32-bit vs 64-bit
