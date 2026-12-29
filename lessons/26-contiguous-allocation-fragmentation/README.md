<!-- Folder: Lesson 26 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Contiguous allocation: one continuous block per process | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#why) |
| 2. Fixed partitioning and internal fragmentation | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fixed) |
| 3. Variable partitioning, holes and external fragmentation | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#variable) |
| 4. First fit, best fit, worst fit (and next fit) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fits) |
| 5. Solved numerical: first, best and worst fit | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#numerical) |
| 6. Real-world example: parking a bus (internal vs external) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#fragmentation) |
| 7. Compaction, the 50-percent rule, and why paging exists | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#compaction) |
| 📋 **Question bank: 63 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** in every numerical, first check whether the question uses fixed partitions (one process per partition; the leftover is wasted) or variable holes (the leftover stays a smaller hole); processes are placed in the given order, and a process with no big-enough hole waits. All numbers were checked with a small first/best/worst/next-fit simulator (both modes) and by hand.

---

# Lesson 26: Contiguous Allocation & Fragmentation 🔴 MUST LEARN


**Module 6: Memory Management** (lesson 2 of 7)

> **Quick recall (Lessons 7 and 25):** A **process** needs memory for its text, data, heap and stack (Lesson 7). The CPU makes **logical addresses**; the **MMU** turns them into **physical addresses** (real RAM addresses) using two registers: the **base (relocation) register** (where the process starts in RAM) and the **limit register** (how big it is). Physical address = base + logical address, and the logical address must be less than the limit (Lesson 25).
>
> **Today's question:** one base and one limit means the process sits in **one continuous piece** of RAM. So how does the OS cut RAM into such pieces for many processes, and what memory gets wasted?

## 0. In one line
**Contiguous allocation** gives each process **one continuous block** of RAM, using **fixed partitions** (cut in advance) or **variable partitions** (cut to size from a free **hole**, chosen by **first fit, best fit or worst fit**). The memory that is free but can't be used is **fragmentation**: **internal** (wasted *inside* a given block) or **external** (free memory split into small holes *between* blocks).

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **Contiguous** | Continuous, side by side, with no gap | Seats 11, 12, 13, 14 in one row |
| **Partition** | One block of RAM given to a process | "The 8 MB partition" |
| **Hole** | A block of **free** RAM | A 100 KB gap left after a process ended |
| **Fragmentation** | Free memory that is wasted because it can't be used | 150 KB free, but in two pieces too small for a 120 KB process |
| **Degree of multiprogramming** | How many processes are in RAM at the same time | 4 partitions → at most 4 processes |
| **KB, MB** | Kilobyte, megabyte (sizes in this lesson). Exam questions use them like plain numbers | 1K = 2¹⁰ (as GATE 2026 states) |

### 1.1 Contiguous allocation 🔴
**Contiguous memory allocation** = the OS loads each process into **one single continuous block** of physical memory (UIC course notes, based on the Silberschatz textbook: "One approach to memory management is to load each process into a contiguous space").

```
 RAM (low addresses on the left)
 ┌──────────┬────────────────┬──────────┬───────────────────────┐
 │    OS    │  P1 (one block) │ P2       │        free           │
 └──────────┴────────────────┴──────────┴───────────────────────┘
 0         200 K           500 K      650 K                  1000 K
            ↑ P1: base = 200 K, limit = 300 K → P1 uses 200 K to 500 K
```
- Each process needs **only one base and one limit**. Translation is simple and fast.
- But a process can start only if there is **one free gap big enough** for the whole process. That is where the trouble (fragmentation) begins.

### 1.2 Two ways to cut memory into partitions 🔴
| | **Fixed (static) partitioning** | **Variable (dynamic) partitioning** |
|---|---|---|
| When are partitions made? | Once, at system start (boot) | At run time, when each process arrives |
| Partition size | Decided in advance (equal or unequal sizes) | **Exactly** the size the process needs |
| Processes per partition | One | One (the partition *is* the process's block) |
| Main waste | **Internal fragmentation** | **External fragmentation** |

---

## 2. Why do we need it? 🟡
- Many processes must be in RAM together (multiprogramming), and each one needs its own protected area. Contiguous allocation is the **simplest** way: one block, one base, one limit.
- Testbook MCQ: "Among all memory management techniques ______ is simple to implement little operating system overhead." → **Fixed partitioning**.
- This lesson also explains **why paging and segmentation were invented** (Lessons 27, 28): contiguous allocation wastes memory through fragmentation.

---

## 3. How does it work?

### 3.1 Fixed partitioning → internal fragmentation 🔴
At boot, RAM is cut into a fixed number of partitions. Each partition holds **one** process. (Example from GeeksforGeeks' fixed-partitioning page.)

```
 Partitions:   4 MB          8 MB           8 MB            16 MB
 ┌────┬─────────────┬──────────────┬──────────────┬──────────────────┐
 │ OS │ P1=1 │░░ 3 ░│ P2=7    │░1░ │ P3=7    │░1░ │ P4=14       │░2░ │
 └────┴─────────────┴──────────────┴──────────────┴──────────────────┘
 ░ = unused space INSIDE a partition = internal fragmentation
 Total = 3 + 1 + 1 + 2 = 7 MB
```
- **Internal fragmentation** = memory given to a process but **not used by it**, because the block is bigger than the request. GeeksforGeeks: "The unused space is the difference between the allocated memory and the memory actually required by the process."
- Now P5 (7 MB) arrives. 7 MB is free **in total**, but it is in 4 pieces, each locked inside a busy partition → **P5 must wait**. (GeeksforGeeks counts this 7 MB as external fragmentation too, so fixed partitioning can show both. The **main** problem of fixed partitioning is still internal fragmentation.)
- A 20 MB process can **never** run (largest partition = 16 MB), and at most **4** processes fit (degree of multiprogramming = number of partitions).

| ✅ Pros (fixed) | ❌ Cons (fixed) |
|---|---|
| Very simple, low OS overhead | Internal fragmentation |
| Fast to decide where a process goes | Process size limited to the biggest partition |
| | Number of processes limited to the number of partitions |

### 3.2 Variable partitioning, holes → external fragmentation 🔴
No partitions at boot. When a process arrives, the OS cuts a block of **exactly** its size from a free hole. (Silberschatz slides: "Hole – block of available memory; holes of various size are scattered throughout memory".)

```
 Addresses (KB): 0     100        250      350        500        650 700
                 ┌─────┬──────────┬────────┬──────────┬──────────┬────┐
 4 processes:    │ OS  │ P1 150   │ P2 100 │ P3 150   │ P4 150   │ 50 │
                 └─────┴──────────┴────────┴──────────┴──────────┴────┘
 P2 finishes:    │ OS  │ P1 150   │hole 100│ P3 150   │ P4 150   │ 50 │
 P5 needs 120 KB → free = 100 + 50 = 150 KB, but no single hole ≥ 120 KB → P5 waits ✖
```
- **No internal fragmentation:** every process gets exactly what it asked for.
- But as processes leave, free memory breaks into **holes**. **External fragmentation** = the **total** free memory is enough, but it is **not contiguous**, so the request fails. Silberschatz slides: "total memory space exists to satisfy a request, but it is not contiguous". OSTEP (a free OS textbook): requests "may fail because there is no single contiguous space that can satisfy the request, even though the total amount of free space exceeds the size of the request."
- When a process ends and its hole touches another hole, the two **merge** into one bigger hole (slides: "adjacent free partitions combined").

| ✅ Pros (variable) | ❌ Cons (variable) |
|---|---|
| No internal fragmentation | External fragmentation |
| Any process size (up to free memory) | OS must track holes; allocation is more complex |
| Number of processes not fixed | Compaction (3.5) costs CPU time |

### 3.3 Placement algorithms: which hole? 🔴
When more than one hole is big enough, the OS needs a rule. (Silberschatz slides call this the "dynamic storage-allocation problem".)

| Algorithm | Rule | Search | Leftover hole |
|---|---|---|---|
| **First fit** | The **first** hole (from the start) that is big enough | Stops at the first fit → **fast** | Any size |
| **Best fit** | The **smallest** hole that is big enough | Whole list (unless sorted by size) | **Smallest** leftover |
| **Worst fit** | The **largest** hole | Whole list | **Largest** leftover |
| **Next fit** 🟡 | Like first fit, but starts searching **from where the last search ended** | Stops at first fit | Any size |

**Tiny example (OSTEP):** holes of 10, 30 and 20 KB (in address order); a request for 15 KB.
- First fit → 10 is too small, **30** fits → leftover 15.
- Best fit → smallest that fits is **20** → leftover 5 (a tiny hole).
- Worst fit → largest is **30** → leftover 15.

**Which is better?** 🔴 Standard textbook line (Silberschatz slides): "**First-fit and best-fit better than worst-fit in terms of speed and storage utilization.**" The UIC notes add: "First and best fits are about equal in terms of storage utilization, but first fit is faster." OSTEP on worst fit: "most studies show that it performs badly". ⚠️ This is the *general* result: in one particular question, any of them can win (see 3.4 and the GATE corner).

**Best fit is not perfect:** it leaves **tiny** holes (like the 5 KB above) that are too small to use. Testbook: "Best Fit may cause excessive fragmentation by creating many small unusable holes." 🎯 GATE 1991: "The best-fit techniques for memory allocation ensures the memory will never be fragmented" → **FALSE**.

### 3.4 Solved numerical 🔴 (asked in placement MCQs and GATE)
**Holes (in address order): 100, 500, 200, 300, 600 KB. Processes (in order): 212, 417, 112, 426 KB.** (This exact set appears on Testbook's quiz pages.)

⚠️ **First read the question: can a leftover be used again?**
- **Variable holes** ("variable partitioning", "free blocks", "holes", "allocated portions are removed"): the leftover stays as a **smaller hole** that the next process may use.
- **Fixed partitions** ("fixed size partitions", "partitions … allotted", "space left is not used by any other process"): **one process per partition**; the leftover is wasted (internal fragmentation).

**(a) Variable holes: leftover stays a hole**

| Process | First fit | Best fit | Worst fit |
|---|---|---|---|
| 212 KB | 500 → left **288** | 300 → left **88** | 600 → left **388** |
| 417 KB | 600 → left **183** | 500 → left **83** | 500 → left **83** |
| 112 KB | 288 (rest of the 500) → left **176** | 200 → left **88** | 388 (rest of the 600) → left **276** |
| 426 KB | **waits** ✖ (holes: 100, 176, 200, 300, 183) | 600 → left **174** | **waits** ✖ (holes: 100, 83, 200, 300, 276) |

Step by step for first fit: 212 → scan 100 (too small), 500 ✔. 417 → 100 ✖, 288 ✖, 200 ✖, 300 ✖, 600 ✔. 112 → 100 ✖, **288 ✔**. 426 → no hole is 426 or more → waits.
**Result here:** best fit places all 4; first fit and worst fit make 426 KB wait.

**(b) Same numbers, fixed partitions: one process per partition**

| Process | First fit | Best fit | Worst fit |
|---|---|---|---|
| 212 KB | 500 (waste 288) | 300 (waste 88) | 600 (waste 388) |
| 417 KB | 600 (waste 183) | 500 (waste 83) | 500 (waste 83) |
| 112 KB | 200 (waste 88) | 200 (waste 88) | 300 (waste 188) |
| 426 KB | **waits** (free: 100, 300) | 600 (waste 174) | **waits** (free: 100, 200) |
| Internal fragmentation | 559 KB | 433 KB | 659 KB |

**Recipe for any such question**
1. Fixed partitions or variable holes? (Read the wording.)
2. Write the holes in address order.
3. For each process **in the given order**, pick the hole by the rule; if none fits, the process **waits**.
4. Update the list: fixed → mark the partition used; variable → replace the hole by its leftover.

> Every number in this lesson was checked with a small first/best/worst/next-fit simulator (both modes) and by hand.

### 3.5 Compaction 🟡
**Compaction** = move the processes together so that all the free holes join into **one big hole**. Silberschatz slides: "Shuffle memory contents to place all free memory together in one large block."

```
 Before: │ OS │ P1 150 │ hole 100 │ P3 150 │ P4 150 │ hole 50 │   P5 (120 KB) waits
 After:  │ OS │ P1 150 │ P3 150 │ P4 150 │      hole 150      │   P5 fits (30 KB left)
 P3's base register: 350 K → 250 K     P4's base register: 500 K → 400 K
```
- It fixes **external** fragmentation (not internal).
- **Condition:** "Compaction is possible only if relocation is dynamic, and is done at execution time" (Silberschatz slides). That means the process's addresses are turned into physical addresses **while it runs** (execution-time binding, Lesson 25), so the OS only has to copy the process and **change its base register**. (UIC: "This only involves updating the relocation register for each process.")
- **Cost:** it is slow. OSTEP: "compaction is expensive, as copying segments is memory-intensive and generally uses a fair amount of processor time". The moved processes must pause while they are copied.

### 3.6 The 50-percent rule 🎯
Silberschatz slides: "First fit analysis reveals that given N blocks allocated, 0.5 N blocks lost to fragmentation; 1/3 may be unusable → **50-percent rule**".
```
 Used: N blocks   Lost: 0.5 N blocks   Total: 1.5 N
 Fraction lost = 0.5 N / 1.5 N = 1/3   → up to one third of memory may be unusable
```

### 3.7 Why non-contiguous allocation exists 🟡
The root problem is the rule "**one continuous block per process**". Remove the rule:
- **Paging (Lesson 27):** cut the process into equal-size **pages** and RAM into equal-size **frames**; any free frame can hold any page. Silberschatz slides: paging "Avoids external fragmentation" but "Still have Internal fragmentation" (the last page is usually not full).
- **Segmentation (Lesson 28):** cut the process into variable-size logical parts (code, data, stack). Each segment is still contiguous, so **external fragmentation can still happen** (OSTEP).

---

## 4. Real-world example: parking a bus 🟡
- **Fixed parking slots (fixed partitioning):** every slot is bus-sized. A small car parks in one → the empty space **inside** that slot can't be used by anyone → **internal fragmentation**.
- **Park anywhere (variable partitioning):** cars come and go and leave gaps. Three gaps together are longer than a bus, but each gap is too short → the bus can't park → **external fragmentation**.
- **Compaction:** ask the parked cars to move up and close the gaps → one long space → the bus parks. It works, but every car has to move (slow).
- **Paging idea:** if the "bus" could split into coaches like a train, each coach could use a different gap (Lesson 27).

---

## 5. Practical relevance: why a software engineer cares
- **`malloc()`/`free()` in C:** the heap (Lesson 7) has the same problem. OSTEP: free space "gets chopped into little pieces", so a big `malloc()` can fail even though enough bytes are free in total. C can't compact the heap, because the program holds pointers to its blocks.
- **Garbage-collected languages** (like Java): OSTEP notes that in such languages compaction becomes possible, because the runtime can find and update all references.
- **Modern desktop and server OSes** use paging (Lessons 27–29) instead of one contiguous block per process. Contiguous allocation still matters as the base idea, in simple embedded systems, and in exam questions.
- **Disks have the same idea:** contiguous **file** allocation also suffers from external fragmentation (Lesson 32).

---

## 6. Important differences

### 6.1 Internal vs external fragmentation 🔴 (most asked)
| Point | **Internal fragmentation** | **External fragmentation** |
|---|---|---|
| Where is the waste? | **Inside** an allocated block | **Between** allocated blocks (free holes) |
| Cause | Block given is **bigger** than needed (fixed-size blocks) | Processes leave, free memory **splits into scattered holes** (variable sizes) |
| Total free memory | Not free to others: it belongs to the block | Enough in total, but **not contiguous** |
| Typical in | **Fixed partitioning**, **paging** (last page) | **Variable partitioning**, **segmentation** |
| Fix / reduce | Smaller or better-sized blocks; variable partitioning; smaller page size | **Compaction**; **paging** (non-contiguous allocation) |
| Example | 1 MB process in a 4 MB partition → 3 MB wasted | Holes of 100 + 50 KB; a 120 KB process can't load |

### 6.2 First fit vs best fit vs worst fit 🔴
| Point | First fit | Best fit | Worst fit |
|---|---|---|---|
| Picks | First hole big enough | Smallest hole big enough | Largest hole |
| Search | Until the first fit (fastest) | Whole list | Whole list |
| Leftover | Any | Smallest (often too tiny to use) | Largest (idea: still usable) |
| Textbook verdict | Good, fastest | Good, about equal to first fit in storage use | Worse than both (time and storage) |

### 6.3 Contiguous vs non-contiguous allocation 🟡
| Contiguous | Non-contiguous (paging, segmentation) |
|---|---|
| One continuous block per process | A process can be spread over many separate blocks |
| One base + limit; simple, fast translation | Needs page tables / segment tables (Lessons 27, 28) |
| External fragmentation (variable) or internal (fixed) | Paging: no external fragmentation (some internal) |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Contiguous memory allocation gives each process one single continuous block of physical memory, using either fixed partitions created in advance or variable partitions cut to the exact size from a free hole. Fragmentation is free memory that cannot be used. Internal fragmentation is unused space inside an allocated block, because the block is bigger than the process needs. External fragmentation is when the total free memory is enough but it is split into small non-contiguous holes, so a large request still fails."

### 🗣️ 30-second answer: "Internal vs external fragmentation?"
> "Both are wasted memory, but in different places. Internal fragmentation is waste inside an allocated block. For example, with fixed partitions, a 1 MB process in a 4 MB partition wastes 3 MB that nobody else can use. It happens with fixed-size blocks, like fixed partitioning and paging. External fragmentation is waste between blocks. With variable partitions, processes come and go and leave holes, so we may have 150 KB free in total but in pieces of 100 and 50, and a 120 KB process can't load. It is reduced by compaction, which moves processes together to make one big hole, or avoided by paging, which doesn't need contiguous memory. The placement rules first fit, best fit and worst fit decide which hole a process gets; first fit and best fit are generally better than worst fit."

### ❓ Most asked questions
**Q1. What is fragmentation in memory?** *(Unstop, Basic Q10; GeeksforGeeks Q24)*
Free memory that is wasted because it can't be used. Two types: internal (inside an allocated block) and external (free memory scattered in small non-contiguous holes).

**Q2. What is the difference between internal and external fragmentation?** *(placementpreparation.io Q27; GeeksforGeeks Q82)*
Internal: allocated block bigger than needed, waste inside it; fixed partitions, paging. External: enough total free memory but not contiguous; variable partitions, segmentation; fixed by compaction or paging.

**Q3. What is compaction?** *(GeeksforGeeks Q84 "Define Compaction.")*
Moving processes together so all free memory forms one contiguous block. Removes external fragmentation; needs execution-time (dynamic) relocation; costs CPU time.

**Q4. What are first fit, best fit and worst fit?**
First hole big enough; smallest hole big enough; largest hole. First fit is the fastest; first and best are better than worst in speed and storage use.

**Q5. Fixed vs variable partitioning?**
Fixed: partitions made at boot, one process each, internal fragmentation, limits on process size and count. Variable: blocks cut to the exact size at run time, no internal fragmentation, but external fragmentation.

**Q6. What is contiguous memory allocation?**
Each process gets one continuous block of physical memory, described by one base and one limit.

### 🔁 Follow-up questions interviewers may ask
- **Is best fit always the best?** → No. It leaves tiny useless holes and must search the whole list. In some job sequences first fit does better (ISRO 2018 / GATE 1995).
- **Does compaction remove internal fragmentation?** → No, only external.
- **Can we always compact?** → Only if relocation is done at execution time (dynamic relocation); otherwise process addresses would break.
- **Does paging remove all fragmentation?** → It removes external fragmentation; internal fragmentation remains in the last page of a process.
- **Which partitioning has which fragmentation?** → Fixed → internal (mainly); variable → external.
- **What is a hole?** → A block of free memory between allocated blocks.
- **What is the 50-percent rule?** → With first fit, for N allocated blocks about 0.5 N more are lost to fragmentation, so up to one third of memory may be unusable.

### ⚠️ Common mistakes
- Swapping the two: "internal = scattered free memory". ❌ Scattered free holes = **external**.
- "Best fit never fragments memory." ❌ GATE 1991: false. It creates tiny holes.
- "Compaction fixes internal fragmentation." ❌ It fixes **external**.
- "Paging has no fragmentation at all." ❌ It still has **internal** fragmentation.
- In numericals, letting two processes share one **fixed** partition, or forgetting that in **variable** mode the leftover becomes a new hole. Read the question.
- Processing the jobs out of order. Always place them **in the given order**.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CSE 2015 (Set 2):** six partitions 200, 400, 600, 500, 300, 250 KB; processes 357, 210, 468, 491 KB; best fit (fixed partitions) → **200 KB and 300 KB** are not allotted.
- **GATE CSE 2026 (Set 2):** variable partitioning, holes 20, 4, 25, 18, 7, 9, 15, 12 KB; best fit for P1 = 16 KB, P2 = 9 KB → holes smaller than 8 KB = **3** (4, 2 and 7 KB).
- **GATE CSE 2020:** no hole fits exactly → "**The hole created by best fit is never larger than the hole created by first fit**" is TRUE ("worst fit always larger than first fit" is false: they can be equal).
- **GATE CSE 1996:** 1000 KB, variable partitions, no compaction, two partitions of 200 and 260 KB. Free = 540 KB in at most 3 holes. If spread equally, each hole is 180 → the smallest request that **could** be denied = **181 KB**. *Method: n partitions → at most n + 1 holes; smallest denied = (free ÷ (n + 1), rounded up) + 1.*
- **GATE CSE 1994:** free blocks 150 and 350 (between used blocks); requests 300, 25, 125, 50 → **first fit but not best fit** works.
- **ISRO CS 2018** (same as GATE CSE 1995, subjective there): 1000 K; jobs 200, 350, 300 arrive; job 1 finishes; jobs 120, 150, 80 arrive → **first fit** performs better (best fit can't place the 80 K job: only 50 K and 30 K holes are left).
- **GATE CSE 1991 (True/False):** best fit ensures memory is never fragmented → **False**.
- **IBPS SO IT Officer Mains 2025 (memory-based paper, Adda247):** "External fragmentation is commonly associated with which memory allocation technique?" → **Contiguous memory allocation**.
- **NIC Scientist B 2020:** "Contiguous memory allocation having variable size partition suffers from:" → **External Fragmentation** (Testbook notes this question was later dropped and marks were given to all).
- **50-percent rule:** N allocated → 0.5 N lost → **1/3** may be unusable.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/26-contiguous-allocation-fragmentation/) | One block per process, fixed partitions with internal fragmentation, holes and external fragmentation, first/best/worst fit, the full numerical, the parking analogy, compaction and the 50-percent rule. |
| [Gate Smashers: L-5.2 Memory management Techniques, Contiguous and non-Contiguous (YouTube)](https://www.youtube.com/watch?v=FrTttJLN7Kw) | Board lecture: contiguous vs non-contiguous techniques. (Video checked: YouTube confirms this title and channel.) |
| [Gate Smashers: L-5.3 Internal Fragmentation, Fixed size Partitioning (YouTube)](https://www.youtube.com/watch?v=bK-VhQA512c) | Fixed partitions and internal fragmentation. (Video checked: YouTube confirms this title and channel.) |
| [Gate Smashers: L-5.5 First Fit, Next Fit, Best Fit, Worst fit Memory Allocation (YouTube)](https://www.youtube.com/watch?v=N3rG_1CEQkQ) | The four placement rules with an example. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: variable partitioning external fragmentation compaction](https://www.youtube.com/results?search_query=variable+partitioning+external+fragmentation+compaction+operating+system) | This is a **search link**, not one checked video. Pick a short one from a known channel. |
| [GeeksforGeeks: Partition Allocation Methods](https://www.geeksforgeeks.org/operating-systems/partition-allocation-methods-in-memory-management/) | Text: first, best, worst, next fit with an example. |
| [GeeksforGeeks: Internal vs External Fragmentation](https://www.geeksforgeeks.org/operating-systems/difference-between-internal-and-external-fragmentation/) | Text + comparison table. |
| [OSTEP: Free-Space Management (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf) | Free textbook chapter: best/worst/first/next fit on a free list (the 10, 30, 20 example). Optional. |

---

## 10. Quick revision
1. **Contiguous allocation** = one continuous block per process (one base + one limit).
2. **Fixed partitioning** → one process per partition → **internal** fragmentation (waste inside), size and count limits. **Variable partitioning** → exact size → **external** fragmentation (free but scattered holes).
3. **First fit** = first hole big enough (fastest); **best fit** = smallest hole big enough (tiny leftovers); **worst fit** = largest hole; **next fit** = first fit starting from the last position. First and best are better than worst.
4. **Numericals:** check fixed vs variable, place processes **in order**, a process with no big-enough hole **waits**.
5. **Compaction** fixes external fragmentation, needs execution-time relocation, is costly. **50-percent rule:** 1/3 may be unusable. **Paging** (Lesson 27) avoids external fragmentation.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Next: Lesson 27: Paging, Page Table, TLB** → how splitting a process into pages removes external fragmentation.
