# OS Roadmap + Exam Analysis

## Part A: Where OS shows up in your exams (research, Dec 2026)

> These points come from pages that were opened and read (FacePrep, placementpreparation.io, CureBugs, Unstop, PracticeMock, and the official GATE 2026 syllabus PDF). Prep sites are not official company material. Always confirm on the official portal.

| Exam / Company | Where OS appears | What to focus on |
|---|---|---|
| **TCS NQT** (Ninja / Digital / Prime) | Technical interview: core CS (OS, DBMS, CN). "One or two conceptual questions are standard" at Ninja level (FacePrep). | Scheduling, memory management, deadlock, paging |
| **Capgemini** | Technical round | Process vs thread, paging vs segmentation, deadlock, FCFS / SJF / Round Robin |
| **Deloitte** | Technical interview | Deadlock + 4 conditions, synchronization, semaphore vs mutex, paging, segmentation, IPC |
| **Cognizant (GenC)** | Technical interview | Virtual memory, process vs thread, page table, deadlock detection |
| **HCLTech** | Online assessment MCQs | OS listed as an MCQ topic |
| **Infosys, Wipro, Accenture, Tech Mahindra, IBM, JPMorgan** | Core CS in technical rounds (no OS-specific company page verified) | Same core topics |
| **IBPS SO (IT Officer), RBI, NABARD, SEBI (IT)** | Professional Knowledge / IT section, MCQ | Types of OS, functions, scheduling, memory, deadlock, spooling/buffering |
| **GATE CS** | Full OS subject, numerical-heavy | System calls, processes, threads, IPC, synchronization, deadlock, CPU & I/O scheduling, memory & virtual memory, file systems. **Not your focus now.** |

**Conclusion:** One preparation covers all. Concepts for interviews first; numericals (scheduling, page replacement, Banker's, disk scheduling) for MCQ tests; GATE-only depth marked 🎯.

### Top questions you MUST be able to answer by the end
1. What is an operating system? What are its functions?
2. Types of OS (batch, multiprogramming, multitasking, real-time…).
3. What is a kernel? Monolithic vs microkernel. User mode vs kernel mode.
4. What is a system call?
5. Program vs process. Process states. PCB.
6. Process vs thread.
7. Context switching.
8. CPU scheduling: FCFS, SJF, Priority, Round Robin (+ solve a Gantt chart).
9. Preemptive vs non-preemptive scheduling. Starvation and aging.
10. Race condition, critical section.
11. Mutex vs semaphore.
12. Deadlock: 4 necessary conditions, prevention vs avoidance, Banker's algorithm.
13. Logical vs physical address.
14. Paging vs segmentation. Internal vs external fragmentation.
15. Virtual memory, demand paging, page fault, thrashing.
16. Page replacement: FIFO, LRU, Optimal; Belady's anomaly.
17. Zombie vs orphan process.
18. Basic Linux commands and `chmod 755`.

---

## Part B: Full Roadmap + Progress Tracker

Legend: 🔴 Must learn · 🟡 Important · 🟢 Awareness · 🎯 GATE/Govt mainly

### Module 1: Foundations
| # | Topic | Priority | Status |
|---|---|---|---|
| 01 | Introduction to Operating Systems (what, why, functions) | 🔴 | ✅ Lesson ready |
| 02 | Types of OS (batch, multiprogramming, multitasking, multiprocessing, real-time, distributed) | 🔴 | ✅ Lesson ready |
| 03 | Kernel, Shell, User mode vs Kernel mode, Monolithic vs Microkernel | 🔴 | ✅ Lesson ready |
| 04 | System Calls | 🔴 | ✅ Lesson ready |
| 05 | Booting process (BIOS/UEFI, bootloader) | 🟡 | ✅ Lesson ready |
| 06 | Interrupts, Buffering and Spooling | 🟡 | ✅ Lesson ready |

### Module 2: Processes & Threads
| # | Topic | Priority | Status |
|---|---|---|---|
| 07 | Program vs Process, process memory layout | 🔴 | ✅ Lesson ready |
| 08 | Process states and PCB | 🔴 | ✅ Lesson ready |
| 09 | Context switching, schedulers, dispatcher | 🟡 | ✅ Lesson ready |
| 10 | Threads, Process vs Thread, Multithreading | 🔴 | ✅ Lesson ready |
| 11 | fork(), Zombie and Orphan processes | 🟡 | ✅ Lesson ready |
| 12 | Inter-Process Communication (shared memory, message passing, pipes) | 🟡 | ✅ Lesson ready |

### Module 3: CPU Scheduling
| # | Topic | Priority | Status |
|---|---|---|---|
| 13 | Scheduling basics: criteria, AT/BT/WT/TAT, preemptive vs non-preemptive | 🔴 | ✅ Lesson ready |
| 14 | FCFS and SJF / SRTF (Gantt charts, convoy effect) | 🔴 | ✅ Lesson ready |
| 15 | Priority scheduling, starvation, aging | 🔴 | ✅ Lesson ready |
| 16 | Round Robin | 🔴 | ✅ Lesson ready |
| 17 | Multilevel queue and multilevel feedback queue | 🟢 (🎯) | ✅ Lesson ready |

### Module 4: Synchronization
| # | Topic | Priority | Status |
|---|---|---|---|
| 18 | Race condition and critical section | 🔴 | ✅ Lesson ready |
| 19 | Mutex and Semaphore (binary vs counting), Mutex vs Semaphore | 🔴 | ✅ Lesson ready |
| 20 | Classic problems: Producer-Consumer, Readers-Writers, Dining Philosophers | 🟡 | ✅ Lesson ready |
| 21 | Peterson's solution, Monitors | 🟢 (🎯) | ✅ Lesson ready |

### Module 5: Deadlock
| # | Topic | Priority | Status |
|---|---|---|---|
| 22 | Deadlock and its 4 necessary conditions | 🔴 | ✅ Lesson ready |
| 23 | Handling deadlock: prevention, avoidance, detection, recovery | 🔴 | ✅ Lesson ready |
| 24 | Banker's algorithm | 🟡 (🎯 numericals) | ✅ Lesson ready |

### Module 6: Memory Management
| # | Topic | Priority | Status |
|---|---|---|---|
| 25 | Memory basics: logical vs physical address, MMU, memory hierarchy | 🔴 | ✅ Lesson ready |
| 26 | Contiguous allocation: first/best/worst fit, internal vs external fragmentation | 🔴 | ✅ Lesson ready |
| 27 | Paging, page table, TLB | 🔴 | ✅ Lesson ready |
| 28 | Segmentation, Paging vs Segmentation | 🔴 | ✅ Lesson ready |
| 29 | Virtual memory, demand paging, page fault | 🔴 | ✅ Lesson ready |
| 30 | Page replacement: FIFO, LRU, Optimal, Belady's anomaly | 🔴 | ✅ Lesson ready |
| 31 | Thrashing | 🟡 | ✅ Lesson ready |

### Module 7: Storage & Files
| # | Topic | Priority | Status |
|---|---|---|---|
| 32 | File systems: files, directories, allocation methods | 🟡 | ✅ Lesson ready |
| 33 | Disk structure and disk scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK) | 🟡 (🎯) | ✅ Lesson ready |
| 34 | RAID levels | 🟢 | ✅ Lesson ready |

### Module 8: Practical & Revision
| # | Topic | Priority | Status |
|---|---|---|---|
| 35 | Linux basics for interviews: commands, permissions, `ps`, `top`, `kill` | 🟡 | ✅ Lesson ready |
| 36 | Virtualization: VM vs container, hypervisor | 🟢 | ✅ Lesson ready |
| 37 | Windows vs Linux vs macOS, 32-bit vs 64-bit OS | 🟢 | ✅ Lesson ready |
| 38 | Final revision: top OS interview Q&A | 🔴 | ✅ Lesson ready |

---

## Suggested pace
- **Week 1:** Module 1
- **Week 2:** Module 2
- **Week 3:** Module 3 (practise Gantt charts daily)
- **Week 4:** Module 4 + 5
- **Week 5:** Module 6
- **Week 6:** Module 7 + 8
- **Week 7+:** Revision, MCQ practice, mock interviews
