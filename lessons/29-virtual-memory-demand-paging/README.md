<!-- Folder: Lesson 29 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Virtual memory: a game bigger than RAM | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#what) |
| 2. Demand paging and the valid–invalid bit | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#demand) |
| 3. Page fault: the 6 handling steps | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#fault) |
| 4. Effective access time: how slow is a page fault? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#eat) |
| 5. The reverse question: the largest page fault rate for a 10% slowdown | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#reverse) |
| 6. Copy-on-write: a fast fork() | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#cow) |
| 7. Why it works, what comes next, and your own computer | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#realworld) |
| 📋 **Question bank: 63 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every numerical uses EAT = (1 − p) × memory access time + p × page fault service time, with p = page fault rate and all times converted to the same unit first (1 ms = 1,000,000 ns). OSTEP's form (memory access time + p × disk time) is explained too; it differs only by p × memory access time. All numbers were checked with a small script and by hand.

---

# Lesson 29: Virtual Memory, Demand Paging, Page Fault 🔴 MUST LEARN

**Module 6: Memory Management**

> **Quick recall (Lessons 25, 27, 9, 3 lines):** A program uses **logical (virtual) addresses**; the **MMU** turns them into **physical addresses** in RAM, and RAM is fast but small while the disk is big but very slow (Lesson 25). **Paging** cuts a process into fixed-size **pages** and RAM into same-size **frames**; the **page table** says which frame holds each page, and the **TLB** caches recent entries (Lesson 27). The **medium-term scheduler** can move a **whole process** out to the **swap space** on the disk and back (Lesson 9).
>
> **Today's question:** what if a program is **bigger than RAM**, or 20 programs together are? Do we really need **every** page in RAM before a program can start?

## 0. In one line
**Virtual memory** lets a process use **more memory than the RAM has**: only the pages it needs **right now** are kept in RAM, and the rest wait on the **disk** (swap space). With **demand paging**, a page is loaded **only when it is first needed**. If the CPU needs a page that is not in RAM, a **page fault** happens: the OS stops the process, brings the page in from the disk, and **restarts** the instruction.

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning |
|---|---|
| **Page / frame** | (Lesson 27) A fixed-size block of a **program** / of **RAM**. One page fits exactly in one frame |
| **Logical (virtual) address space** | All the addresses a process **can** use. With virtual memory it can be **bigger than RAM** |
| **Swap space** (backing store) | A reserved area on the **disk** where pages that are not in RAM are kept. Windows calls it the **page file**; Linux uses a **swap partition** or a **swap file** |
| **Trap** | (Lessons 3, 6) The hardware stops the current instruction and jumps into the OS kernel. A page fault is one of these (Lesson 6 put it under **exceptions**) |
| **Page fault service time** | How long the OS takes to handle one page fault (mostly the disk read). **Milliseconds**, while a RAM access takes **nanoseconds** |

### 1.1 Virtual memory 🔴
**Virtual memory** is a memory-management technique in which a process **does not have to be fully in RAM** to run. Only the **needed pages** are in RAM; the rest are on the **disk**. The OS and the MMU hide this, so each process **thinks it has one big, continuous memory**.

- GeeksforGeeks (interview Q8): it "gives each process the illusion of having a large, continuous memory space, even when physical memory is limited."
- Unstop (Basic Q8): it uses "a part of the hard drive as "virtual" RAM."

```
  A game: 6 pages (logical)        RAM: 4 frames                 DISK: swap space
  ┌──────────────────┐          ┌──────────────────────┐       ┌─────────────┐
  │ 0  Menu          │ ───────▶ │ Frame 0: Level 1     │       │  Level 2    │
  │ 1  Level 1       │ ───────▶ │ Frame 1: (free)      │       │  Level 3    │
  │ 2  Level 2       │  on disk │ Frame 2: Menu        │       │  Settings   │
  │ 3  Level 3       │  on disk │ Frame 3: Player data │       └─────────────┘
  │ 4  Settings      │  on disk └──────────────────────┘
  │ 5  Player data   │ ───────▶
  └──────────────────┘
  The game "sees" all 6 pages. Only 3 are in RAM. 1 frame is still free.
```

### 1.2 Demand paging 🔴
**Demand paging** = load a page into RAM **only when it is needed** ("on demand"), not when the program starts.

- placementpreparation.io (Q25): "Demand paging loads pages into memory only when they are needed".
- Because it never loads a page early, it is called a **lazy swapper**. The UIC course notes (based on the Silberschatz textbook) add that "a pager is a more accurate term": a **swapper** moves **whole processes** (Lesson 9), a **pager** moves **single pages**.

### 1.3 Page fault 🔴
A **page fault** happens when a process uses a page that is **not in RAM** at that moment. The hardware **traps** to the OS, and the OS loads the page from the disk.

- placementpreparation.io (Q26): "A page fault occurs when a process tries to access a page not currently in memory."
- ⚠️ A page fault is **not an error**. It is a **normal event** in demand paging. Only an access to an address that does not belong to the process at all is an error (section 3.2, step 2).

---

## 2. Why do we need it? 🔴

| Problem without virtual memory | How virtual memory solves it |
|---|---|
| A program **bigger than RAM** cannot run at all | Only the needed pages are in RAM, so the program can be **larger than RAM** |
| Each process takes RAM for **all** its pages, even ones it never uses (rare error handlers, unused features, levels you never reach) | Unused pages stay on the disk, so **more processes fit in RAM**: a higher **degree of multiprogramming** (Lesson 9), so better CPU use |
| Starting a program means reading **all** of it from the disk | Read only the first few pages: **less I/O**, faster start |
| Every `fork()` copies the whole parent (Lesson 11) | Parent and child can **share** pages (copy-on-write, section 3.6) |

The UIC (Silberschatz-based) notes list these same benefits: programs "for a much larger address space … than physically exists", "more memory left for other programs, improving CPU utilization and system throughput", and "Less I/O is needed for swapping processes in and out of RAM".

**The price:** a page fault needs a **disk read**, which is thousands of times slower than RAM. Virtual memory only works well if page faults are **rare** (section 3.4), and they are rare because of **locality of reference** (section 3.5).

---

## 3. How does it work?

### 3.1 The valid–invalid bit 🔴
How does the hardware know whether a page is in RAM? Each **page table entry** gets one extra bit:

```
  Page table of the game
  ┌──────┬─────────┬──────────────┐
  │ Page │  Frame  │ Valid-invalid│
  ├──────┼─────────┼──────────────┤
  │  0   │    2    │      v       │   ← in RAM: use frame 2
  │  1   │    0    │      v       │
  │  2   │    –    │      i       │   ← not in RAM (on the disk)
  │  3   │    –    │      i       │
  │  4   │    –    │      i       │
  │  5   │    3    │      v       │
  └──────┴─────────┴──────────────┘
```
- **v (valid)** = the page is in RAM; the MMU uses the frame number as in Lesson 27.
- **i (invalid)** = you cannot use this entry directly: the page is **on the disk**, or the address is **not part of the process at all**. That is why the OS first checks which case it is (step 2 below).
- UIC notes: "Pages that are not loaded into memory are marked as invalid in the page table". OSTEP and GeeksforGeeks call the same idea the **present bit** (1 = in RAM).

### 3.2 Page fault handling: the 6 steps 🔴 (the most asked "how")
The CPU needs page 2 (Level 2). The MMU looks in the page table and finds **i**. Then:

```
 CPU uses page 2 ──▶ MMU: page table says "i" ──▶ ① TRAP to the OS (page fault)
                                                        │
                                   ② Valid reference? ──┤── no ──▶ terminate the process
                                                        │ yes      ("segmentation fault")
                                   ③ Find a FREE FRAME (frame 1)
                                                        │
                                   ④ READ page 2 from the disk into frame 1
                                      (the process waits; the CPU runs another process)
                                                        │
                                   ⑤ UPDATE the page table: page 2 → frame 1, bit = v
                                                        │
                                   ⑥ RESTART the instruction: now it finds the page ✔
```

| Step | What the OS does | Why |
|---|---|---|
| ① **Trap to the OS** | The hardware raises a page-fault trap; the CPU switches to kernel mode and the process's state (registers, program counter) is saved (Lessons 3, 6) | Only the OS knows where the page is on the disk |
| ② **Check the reference** | Is the address inside the process's logical address space? **No** → the process is **terminated** ("segmentation fault" on Linux, "access violation" on Windows). **Yes** → the page must be brought in | A bad pointer must not be "fixed" by loading something |
| ③ **Find a free frame** | Take one from the **free-frame list**. If there is **none**, a **page replacement** algorithm picks a victim page (Lesson 30) | The page needs a place in RAM |
| ④ **Read the page from the disk** | Schedule a disk read from the swap space into that frame. The process goes to the **Waiting** state (Lesson 8) and the CPU runs another process meanwhile | This is the **slow** step: milliseconds |
| ⑤ **Update the page table** | Write the frame number and set the bit to **v** | Next time the MMU finds it directly |
| ⑥ **Restart the instruction** | The instruction that caused the fault runs again **from the beginning**, and this time the page is there | The first attempt could not finish |

- These steps follow the UIC (Silberschatz) notes: the address "is first checked, to make sure it was a valid memory request"; "A free frame is located, possibly from a free-frame list"; "A disk operation is scheduled"; the page table "is updated with the new frame number"; "The instruction that caused the page fault must now be restarted from the beginning".
- OSTEP adds: "while the I/O is in flight, the process will be in the blocked state", so "the OS will be free to run other ready processes".

**Memory trick:** *Trap → Check → Frame → Read → Update → Restart.*

### 3.3 Pure demand paging 🟡
**Pure demand paging** = start the process with **no pages at all** in RAM. Even the very first instruction causes a page fault, and every page comes in only on its first use. UIC notes: "NO pages are swapped in for a process until they are requested by page faults."

**Small trace** (enough free frames, so nothing is ever thrown out): reference string **3, 5, 3, 7, 5, 9, 3**

| Reference | 3 | 5 | 3 | 7 | 5 | 9 | 3 |
|---|---|---|---|---|---|---|---|
| Result | fault | fault | hit | fault | hit | fault | hit |

→ **4 page faults** (one per different page: 3, 5, 7, 9) out of 7 references. **Page fault rate = 4/7 ≈ 0.57.** With fewer frames, pages must be thrown out and more faults happen: that is Lesson 30.

### 3.4 Effective access time (EAT) 🔴🎯 (asked in GATE and placement MCQs)
A memory access is either **fast** (page in RAM) or **very slow** (page fault). The **effective access time** is the **average**:

```
EAT = (1 − p) × memory access time  +  p × page fault service time
```
- **p** = **page fault rate**: the fraction of memory accesses that cause a page fault (0 ≤ p ≤ 1). "1 fault every 1,000 accesses" → p = 0.001.
- ⚠️ In Lesson 27, **p** meant the **page number**. In this formula, **p** means the **page fault rate**.
- GeeksforGeeks (interview Q90) uses this exact formula: "EAT = (1 − p) × Memory Access Time + p × Page Fault Time".
- Same idea as Lesson 27's EMAT with a TLB: an average of the fast case and the slow case, weighted by how often each happens.

**⚠️ Units first!** 1 ms = 1,000 µs = 1,000,000 ns. Convert everything to the **same unit** before you multiply.

**Solved example 1 (UIC / Silberschatz notes):** memory access = 200 ns, page fault service time = 8 ms, 1 access in 1,000 causes a page fault.

| Step | Work | Result |
|---|---|---|
| 1. Same unit | 8 ms = 8 × 1,000,000 ns | 8,000,000 ns |
| 2. p | 1 in 1,000 | p = 0.001, so 1 − p = 0.999 |
| 3. No-fault part | 0.999 × 200 | 199.8 ns |
| 4. Fault part | 0.001 × 8,000,000 | 8,000 ns |
| 5. Add | 199.8 + 8,000 | **8,199.8 ns ≈ 8.2 µs** |
| 6. Compare | 8,199.8 ÷ 200 ≈ 41 | **about 40 times slower** (the notes say "a factor of 40") |

One fault in a thousand accesses already makes memory about 40 times slower. So **p must be tiny**.

**Solved example 2 (GATE CS 2011):** page fault service time 10 ms, memory access 20 ns, one page fault every 10⁶ accesses.

| Step | Work | Result |
|---|---|---|
| 1. Same unit | 10 ms = 10,000,000 ns | 10⁷ ns |
| 2. p | 1 in 10⁶ | p = 0.000001 |
| 3. No-fault part | (1 − 0.000001) × 20 | 19.99998 ns |
| 4. Fault part | 0.000001 × 10,000,000 | 10 ns |
| 5. Add | 19.99998 + 10 | **29.99998 ≈ 30 ns** → option (B) |

**Solved example 3 (GATE CS 2000):** page fault service = 10 ms, memory access = 1 µs, **hit ratio 99.99 %** → p = 1 − 0.9999 = 0.0001.
EAT = 0.9999 × 1 µs + 0.0001 × 10,000 µs = 0.9999 + 1 = **1.9999 µs** (option D).

**The reverse question 🎯: the largest p for a given slowdown.** Same numbers as example 1. Keep the slowdown **below 10 %**:

| Step | Work | Result |
|---|---|---|
| 1. Allowed EAT | 10 % more than 200 ns | 220 ns |
| 2. Set up | (1 − p) × 200 + p × 8,000,000 < 220 | |
| 3. Open the brackets | 200 + 7,999,800 p < 220 | |
| 4. Move 200 across | 7,999,800 p < 20 | |
| 5. Divide | p < 20 ÷ 7,999,800 | **p < 0.0000025** (about 2.5 in a million) |
| 6. As "1 in N" | 1 ÷ p = 7,999,800 ÷ 20 | **at most 1 fault in 399,990 accesses** |

This matches the UIC notes: "the page fault rate must be less than 0.0000025, or one in 399,990 accesses." **General trick:** p < (allowed extra time) ÷ (page fault service time − memory access time).

**GATE CS 2018 (formula version):** M = access time without a fault, D = access time with a fault, X = measured average. X = (1 − p)M + pD → **p = (X − M) / (D − M)**.

> **Two forms of the formula.** OSTEP writes the average as **memory access time + p × disk time** (you always pay the memory access; on a miss you also pay the disk). The two forms differ only by p × memory access time, which is tiny. GATE 2011 gives 30 ns either way. ✅ This course uses **EAT = (1 − p) × ma + p × page fault service time** unless the question says otherwise.

All numbers in this section were checked with a small script and by hand.

### 3.5 Why demand paging works: locality of reference 🟡
If p must be below 1 in 400,000, how can demand paging be practical? Because of **locality of reference** (Lesson 25): over a short time, a program uses only a **small set of pages**.

- **Temporal locality:** a page used now will probably be used again soon (a loop runs the same code 1,000 times).
- **Spatial locality:** pages **near** a used page will probably be used soon (walking through an array).
- So after a few faults bring in the current pages, almost every access is a **hit**. GATE 1997: locality means the next reference "is likely to be to one of the pages used in the last few page references". (Likely, not always.)

### 3.6 Copy-on-write with fork() 🟡
In Lesson 11, `fork()` made the child a **copy** of the parent. Copying every page is slow and often wasted, because the child usually calls `exec()` right away and throws that copy away.

**Copy-on-write (COW):**
1. After `fork()`, parent and child **share the same frames**. Each shared page is marked **copy-on-write**.
2. While both only **read**, nothing is copied.
3. When one of them **writes** to a shared page, the OS makes a **private copy of that one page** for the writer. The other pages stay shared.

```
 After fork():          Parent ─┬─▶ [A] ◀─┬─ Child     (A, B, C shared)
                                ├─▶ [B] ◀─┤
                                └─▶ [C] ◀─┘
 Child writes to B:     Parent ───▶ [B]      Child ───▶ [B'] (its own copy)
                        A and C are still shared.
```
- UIC notes: the pages "can be simply shared between the two processes", "with a bit set that the page needs to be copied if it ever gets written to."
- Linux man page fork(2): "Under Linux, fork() is implemented using copy-on-write pages, so the only penalty that it incurs is the time and memory required to duplicate the parent's page tables, and to create a unique task structure for the child."

### 3.7 What if RAM is full? And what if faults never stop? 🟡
- **No free frame in step ③** → the OS picks a **victim page** to throw out (**page replacement**: FIFO, LRU, Optimal: **Lesson 30**). If the victim was **modified** (its **dirty bit** is set), it must be **written back** to the disk first; a clean page can simply be overwritten. (GATE 1997: the dirty bit "helps avoid unnecessary writes on a paging device".)
- **Too many page faults** → the system spends more time moving pages than running programs: **thrashing** (**Lesson 31**).

---

## 4. Real-world example 🔴
**A big game on an 8 GB laptop.** You start the game. The OS loads the menu and level 1, not all 40 levels. While you play level 1, levels 2–40 stay on the disk. When you reach level 2, its pages are touched for the first time → page faults → the OS reads them in. If RAM is full, pages of an old level (or a Chrome tab you haven't touched for an hour) are pushed out to the page file.

**On your own computer:**
- **Windows:** the swap space is the **page file**, a hidden system file (`pagefile.sys`). Microsoft Learn: "A page file (also known as a "paging file") is an optional, hidden system file on a hard disk." Task Manager's **Performance** tab shows the **commit charge** and the **commit limit**, and Microsoft Learn says the commit limit is "the sum of physical memory and all page files combined".
- **Linux:** a **swap partition** or a **swap file**, turned on with `swapon` ("used to specify devices on which paging and swapping are to take place", man7). `free -h` shows a **Swap** line: free "displays the total amount of free and used physical and swap memory".

---

## 5. Practical relevance: why a software engineer cares
- **"My laptop is slow with 50 tabs open."** RAM is full, so pages go to the disk and come back: many page faults. **More RAM → fewer page faults** (a common MCQ).
- **Segmentation fault in C / NullPointer-style crashes:** an access to an address the process does not own → step ② terminates it. Same trap, different outcome.
- **Servers:** a Linux server that starts using swap heavily becomes slow; engineers watch swap use and page faults. GNU `time` can print a program's **major** (`%F`) and **minor** (`%R`) page faults.
- **fork() is cheap** on Linux because of copy-on-write.
- **Data structures:** code that walks an array in order has good **locality**, so it causes fewer page faults (and cache misses) than code that jumps around randomly.

---

## 6. Important differences

### 6.1 Swapping (Lesson 9) vs demand paging 🔴
| | Swapping | Demand paging |
|---|---|---|
| What moves | A **whole process** | **Single pages** |
| Who does it | Medium-term scheduler (swapper) | The **pager** (page-fault handler) |
| When | When memory is short, to suspend a process | When a page is **first needed** (a page fault) |
| Name | Swapper | "Lazy swapper", more accurately a **pager** |

### 6.2 Minor (soft) vs major (hard) page fault 🎯
| | Minor / soft page fault | Major / hard page fault |
|---|---|---|
| Disk read needed? | **No** | **Yes** |
| Example | The page is already in RAM (shared with another process, or not yet reused), only the page table must be fixed | The page must be read from the swap space or the program file |
| Speed | Fast | Slow (milliseconds) |
| Source | man7 getrusage: minor = "serviced without any I/O activity"; Microsoft Learn: "A soft page fault can be resolved without accessing the backing store" | man7: major = "required I/O activity"; Microsoft Learn: a hard page fault "must be resolved by reading page contents from the page's backing store" |

Linux says **minor/major**; Windows says **soft/hard**. In EAT numericals, the "page fault service time" is the slow, major kind (a disk read).

### 6.3 Page fault vs segmentation fault 🟡
| Page fault (valid) | Invalid access → "segmentation fault" |
|---|---|
| The address **belongs** to the process; the page is just on the disk | The address does **not** belong to the process (e.g. a NULL pointer) |
| The OS **loads** the page and **restarts** the instruction | The OS **terminates** the process (Linux: SIGSEGV; Windows: "access violation") |
| Normal, happens all the time | A **bug** in the program |

### 6.4 Physical memory vs virtual address space vs disk 🎯
**Physical memory (RAM) < virtual address space < secondary storage (disk)** (GATE 1995). The virtual space is **larger** than RAM (that is the point) but must **fit** in the disk, because pages not in RAM live there.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Virtual memory is a memory-management technique that lets a process run even if it does not fit completely in RAM. Only the pages it needs right now are kept in RAM, and the rest are kept on the disk in swap space. The OS and the MMU give every process the illusion of a large, continuous memory."
>
> "Demand paging loads a page only when it is needed. If a process uses a page that is not in RAM, a page fault occurs and the OS loads that page from the disk."

### 🗣️ 30-second answer (what happens on a page fault?)
> "With demand paging, pages are loaded only when they are needed. Each page table entry has a valid–invalid bit. When the CPU uses a page whose bit is invalid, the MMU raises a page fault, which is a trap to the OS. The OS first checks that the address is legal; if not, it terminates the process. If it is legal, the OS finds a free frame, or uses page replacement if there is none, reads the page from the swap space on disk while the process waits, updates the page table with the frame number and the valid bit, and restarts the instruction. Because a disk read takes milliseconds, page faults must be rare, and locality of reference keeps them rare. The cost is measured by effective access time: (1 − p) × memory access time + p × page fault service time."

### ❓ Most asked questions
**Q1. What is virtual memory in an OS? (Unstop, GeeksforGeeks)**
A technique that lets a process be larger than RAM: only the needed pages are in RAM, the rest are on the disk (swap space). Each process gets the illusion of a large, continuous memory.

**Q2. How does virtual memory work, and what are its benefits? (Cognizant GenC page on placementpreparation.io; placementpreparation.io freshers list)**
Works: logical addresses → page table → frame in RAM, or a page fault if the page is on the disk. Benefits: programs larger than RAM, more processes in RAM (higher degree of multiprogramming), less I/O to start programs, sharing of pages (copy-on-write, shared libraries), isolation of processes.

**Q3. What is demand paging, and how does it work? (Unstop Advanced, GeeksforGeeks Q10, placementpreparation.io Q25)**
Load a page only when it is first used. The page table's valid–invalid bit shows which pages are in RAM. Using an invalid page causes a page fault; the OS loads the page and restarts the instruction.

**Q4. What is a page fault, and how is it handled by the OS? (placementpreparation.io Q26)**
Using a page that is not in RAM. Steps: trap to OS → check the reference is valid → find a free frame → read the page from the disk → update the page table → restart the instruction.

**Q5. Write down the advantages of virtual memory. (GeeksforGeeks Q89)**
Runs programs bigger than RAM; more multiprogramming; less I/O; no external fragmentation (it uses paging); efficient swapping; process isolation.

**Q6. How is performance calculated in virtual memory? (GeeksforGeeks Q90)**
Effective access time: EAT = (1 − p) × memory access time + p × page fault service time, where p is the page fault rate. A higher p means a higher EAT.

**Q7. Explain swapping. How is it different from demand paging? (Unstop Intermediate Q8; GeeksforGeeks Q26)**
Swapping moves a whole process between RAM and the disk; demand paging moves single pages, only when needed.

### 🔁 Follow-up questions interviewers may ask
- **Is a page fault an error?** → No. It is a normal event. Only an access outside the process's address space is an error (segmentation fault).
- **What happens if there is no free frame?** → Page replacement chooses a victim (Lesson 30); a dirty victim is written back first.
- **What does the process do while its page is being read?** → It waits (Waiting state); the CPU runs another process.
- **Why restart the instruction?** → It could not finish the first time; now the page is there.
- **What is a lazy swapper?** → Demand paging: it never loads a page until it is needed. "Pager" is the more accurate name.
- **Why does demand paging work in practice?** → Locality of reference: a program uses a small set of pages at a time.
- **Does adding RAM make a computer faster?** → Usually, because fewer page faults occur.
- **How is fork() fast on Linux?** → Copy-on-write: pages are shared and copied only when written.

### ⚠️ Common mistakes
- Saying "virtual memory = extra RAM". ❌ It is **disk space plus a trick**; the disk is much slower than RAM.
- Mixing **units**: putting 10 ms and 20 ns into the formula without converting. ✅ Convert to ns first (10 ms = 10,000,000 ns).
- Thinking **p** is the page number here. ❌ In the EAT formula, p = **page fault rate**.
- Saying "every page fault kills the program". ❌ Only an **invalid** reference does.
- Forgetting the **check** step and the **restart** step in the page-fault list.
- Calling the swapper and the pager the same thing. Swapper = whole process; pager = single pages.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2011:** 10 ms page fault service, 20 ns memory access, 1 fault per 10⁶ accesses → EAT ≈ **30 ns**.
- **GATE CS 2000:** 10 ms fault, 1 µs access, 99.99 % hit ratio → **1.9999 µs**.
- **GATE CS 2018:** access time M without a fault, D with a fault, measured average X → page fault rate **(X − M)/(D − M)**.
- **GATE CS 1998:** an instruction takes i µs, a page fault adds j µs, one fault every k instructions → effective instruction time **i + j/k**.
- **GATE CS 1995:** pure demand paging, 100 records per page, 1 free frame, addresses 0100, 0200, 0430, 0499, 0510, 0530, 0560, 0120, 0220, 0240, 0260, 0320, 0370 → pages 1, 2, 4, 4, 5, 5, 5, 1, 2, 2, 2, 3, 3 → **7 page faults**.
- **GATE CS 2001:** FALSE statement → "Virtual memory reduces the context switching overhead." (It does not.)
- **GATE CS 1999:** advantages of virtual memory → **protected address spaces** and **programs larger than physical memory** (not "faster access").
- **GATE CS 1995:** virtual address space must be **larger** than physical memory and **smaller** than secondary storage.
- **GATE CS 2001 / 2005:** swap space resides on the **disk** and is used for **saving process data**.
- **GATE CS 1997:** locality → the next reference "is likely to be to one of the pages used in the last few page references". **GATE CS 1995:** the principle of locality justifies **cache memory**.
- **GATE CS 1997:** the dirty bit helps avoid unnecessary writes on the paging device. **IBPS SO IT Officer Mains 2022** (memory-based paper, Adda247) also asked what the dirty bit identifies: pages modified in memory but not written to disk.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/29-virtual-memory-demand-paging/) | A game bigger than RAM, the valid–invalid bit, a page fault handled step by step, EAT worked out, copy-on-write after fork(). |
| [BitLemon: Virtual Memory Explained (including Paging) (YouTube)](https://www.youtube.com/watch?v=fGP6VHxqkIM) | About 8 minutes, English, animated: why programs should not use RAM directly, and how virtual memory and paging fix it. (Checked: YouTube confirms the title and channel.) |
| [Gate Smashers: L-5.19: Virtual Memory, Page fault, Significance of virtual memory (YouTube, Hindi)](https://www.youtube.com/watch?v=o2_iCzS9-ZQ) | About 20 minutes, exam style: virtual memory, page fault and its steps. (Checked: YouTube confirms the title and channel.) |
| [YouTube search: effective access time page fault numerical (search link)](https://www.youtube.com/results?search_query=effective+access+time+page+fault+demand+paging+numerical) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [GeeksforGeeks: Virtual Memory in Operating System](https://www.geeksforgeeks.org/operating-systems/virtual-memory-in-operating-system/) | Text: definition, how it works, advantages and disadvantages, the EAT formula. |
| [GeeksforGeeks: Page Fault Handling](https://www.geeksforgeeks.org/operating-systems/page-fault-handling-in-operating-system/) | The page-fault steps, and minor / major / invalid faults. |
| [UIC course notes: Virtual Memory (Silberschatz-based)](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html) | Demand paging, the page-fault steps, the 200 ns / 8 ms EAT example, copy-on-write. Optional. |
| [OSTEP: Beyond Physical Memory: Mechanisms (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf) | Free textbook chapter: swap space, present bit, the page-fault control flow. Optional, deeper. |

---

## 10. Quick revision
1. **Virtual memory** = only the needed pages in RAM, the rest on the disk (swap space). Programs can be **bigger than RAM**, more processes fit, less I/O.
2. **Demand paging** = load a page only when it is first needed ("lazy swapper"; more accurately a **pager**). **Pure** demand paging starts with **no** pages in RAM.
3. **Valid–invalid bit:** v = in RAM; i = on the disk (or not part of the process). Using an i page → **page fault** (a trap).
4. **Page fault steps:** **Trap → Check valid → Free frame → Read from disk → Update page table → Restart the instruction.** No free frame → page replacement (Lesson 30).
5. **EAT = (1 − p) × memory access time + p × page fault service time.** Convert units first. p must be tiny (below 1 in 400,000 for a 10 % slowdown with 200 ns / 8 ms). Locality keeps it tiny. Copy-on-write makes fork() cheap.

---

## 11. Practice
👉 Go to [practice.md](practice.md) and answer the questions **before** checking any answers.

**Next: Lesson 30: Page Replacement: FIFO, LRU, Optimal.**
