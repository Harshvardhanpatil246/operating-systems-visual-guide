<!-- Folder: Lesson 28 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why segmentation? Paging cuts blindly, a programmer sees parts | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#why) |
| 2. The segment table and address translation | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#translate) |
| 3. Worked numerical: translate logical addresses with a segment table | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#numerical) |
| 4. Protection, sharing, and the segmentation fault in real life | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#protection) |
| 5. External fragmentation in segmentation (and no internal fragmentation) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#fragmentation) |
| 6. Segmentation with paging (segmented paging) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#segpaging) |
| 7. Paging vs segmentation: the most asked question | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#differences) |
| 📋 **Question bank: 65 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every numerical uses the rule "a logical address (s, d) is valid only if d < limit (offsets 0 to limit − 1); then physical = base + d; otherwise trap" (as in OSTEP and GeeksforGeeks). Address length = log₂(number of segments) + log₂(maximum segment size). All numbers were checked with a small Node script and by hand.

---

# Lesson 28: Segmentation, Paging vs Segmentation 🔴 MUST LEARN

**Module 6: Memory Management**

> **Quick recall (Lessons 25–27, 3 lines):** The CPU makes **logical (virtual) addresses**; the **MMU** (memory management unit) turns them into **physical addresses** in RAM. With one **base (relocation) register** and one **limit register**, the whole process sits in **one block**: the MMU checks *logical address < limit*, then adds the base (Lesson 25). One block per process causes **external fragmentation** (Lesson 26). **Paging** (Lesson 27) cuts the process into **fixed-size pages** that go into any free **frames**, using a **page table** and an address **(page number p, offset d)**: no external fragmentation, but some **internal fragmentation** in the last page.
>
> **Today's question:** paging cuts a program into equal pieces without looking at what is inside. Can memory be divided the way a **programmer** sees a program instead: code, data, stack, heap? Yes: **segmentation**.

## 0. In one line
**Segmentation** divides a process into **variable-size logical parts called segments** (code, global data, stack, heap…). A logical address is **(segment number s, offset d)**. A per-process **segment table** stores a **base** and a **limit** for every segment: if **d < limit**, physical address = **base + d**; otherwise the hardware **traps** to the OS (the program gets a "segmentation fault").

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning |
|---|---|
| **Segment** | One **logical part** of a program, of **any size**: the code, the global data, the stack, the heap, or even one function or one array |
| **Logical unit** | A part that has a **meaning** for the programmer ("this is my stack"), not just "the next 4 KB" |
| **Offset (d)** | How far **inside** the segment the byte is. Offset 0 = the first byte of the segment |
| **Segment table** | A small table the OS keeps **for each process**. One row per segment: **base** and **limit** |
| **Base** | The **starting physical address** of the segment in RAM |
| **Limit** | The **length (size)** of the segment. Valid offsets are **0 to limit − 1** |
| **Trap** | The hardware stops the instruction and hands control to the OS, because something illegal happened. (Lesson 6 calls an error-caused jump an **exception**; textbooks and segmentation questions usually say **"trap"**: same idea) |

### 1.1 Segmentation 🔴
**Segmentation** is a memory-management technique in which a process is divided into **variable-sized segments**, each one a **logical part** of the program.
- placementpreparation.io (freshers list, Q22): segmentation "divides the process's memory into variable-sized segments, each representing different logical parts like code, data, and stack".
- GeeksforGeeks: segments "can be stored in non-contiguous physical memory locations".

> 🔑 **Inside**, one segment is **one contiguous block** of RAM. **Different** segments can be in **different places**. So the process as a whole is **not** contiguous.

### 1.2 Logical address = (s, d) 🔴
```
 Logical address in segmentation:   ( s , d )
                                      │   └── offset: which byte inside that segment
                                      └────── segment number: which segment (0, 1, 2 …)
```
Compare paging (Lesson 27): **(p, d)** = page number + offset.

---

## 2. Why do we need it? 🟡

1. **It matches how programmers think.** You think of a program as **parts**: `main()` and functions (code), global variables (data), the stack, the heap (Lesson 7 memory layout). Paging cuts the program into **equal** pieces wherever the size runs out, so one page can hold the **end of the code and the start of the data**.
2. **One base–limit pair wastes memory.** With a single base and limit for the whole process (Lesson 25), the **unused gap between the heap and the stack** must also sit in RAM. OSTEP (a free OS textbook) calls segmentation "**generalized base/bounds**": *"why not have a base and bounds pair per logical segment of the address space?"* Then only the parts that are really used take RAM.
3. **Protection and sharing per part.** Code can be marked **read-only** and **shared** between processes; data and stack stay private and writable (section 3.4).

> **Bounds** is OSTEP's word for **limit**. Same thing.

---

## 3. How does it work?

### 3.1 The segment table 🔴
Example process with 4 segments (our running example; every number was checked with a script):

| Segment s | Holds | Base | Limit (length) | Occupies physical addresses |
|---|---|---|---|---|
| 0 | Code (`main()`, functions) | 2000 | 1200 | 2000 – 3199 |
| 1 | Global data | 5000 | 300 | 5000 – 5299 |
| 2 | Stack | 7400 | 600 | 7400 – 7999 |
| 3 | Heap | 3500 | 800 | 3500 – 4299 |

- Last valid physical address of a segment = **base + limit − 1**.
- The segments are **not** next to each other and **not** in order. That is fine.
- 🔴 **Limit = length, not the end address.**

### 3.2 Address translation step by step 🔴
```
 CPU ──(s, d)──▶  MMU
                   │ 1. use s to pick row s of the segment table → base, limit
                   │ 2. is d < limit ?
                   │        ├── YES → physical address = base + d → go to RAM
                   │        └── NO  → TRAP to the OS (illegal address)
                   ▼                    → the OS usually ends the program:
                  RAM                     "segmentation fault"
```
OSTEP writes the hardware check like this: *"if (Offset >= Bounds[Segment]) RaiseException(PROTECTION_FAULT) else PhysAddr = Base[Segment] + Offset"*. GeeksforGeeks: if the offset is invalid, "a segmentation fault or protection exception occurs"; if valid, "Physical Address = Base Address + d".

### 3.3 Worked numerical 🔴 (rule 14: solved fully)
Use the table in 3.1. Rule: **check d < limit first, then add the base.**

| Logical (s, d) | Row s: base, limit | Check d < limit | Result |
|---|---|---|---|
| (0, 450) | 2000, 1200 | 450 < 1200 ✔ | 2000 + 450 = **2450** |
| (2, 120) | 7400, 600 | 120 < 600 ✔ | 7400 + 120 = **7520** |
| (1, 350) | 5000, 300 | 350 < 300 ✖ | **Trap** (segment 1 is only 300 bytes long) |
| (3, 799) | 3500, 800 | 799 < 800 ✔ | 3500 + 799 = **4299** (the last byte of the heap) |
| (3, 800) | 3500, 800 | 800 < 800 ✖ | **Trap** ⚠️ d = limit is already outside |

**Exam trick:** offsets run from **0 to limit − 1**. So **d = limit → trap**.

**Exam example (ISRO Scientist CS 2014, Testbook):** segment 2 has base 1527 and limit 498. Logical address (2, 1000)? → 1000 < 498 ✖ → **"A trap is generated"**. The wrong option "2527" is just 1527 + 1000, the answer you get if you forget the limit check.

### 3.4 Protection and sharing 🟡
**Protection bits.** Each segment-table row can also hold bits such as **read / write / execute**. OSTEP's example table marks **Code: Read-Execute**, **Heap: Read-Write**, **Stack: Read-Write**. If a process tries to **write to a read-only segment**, *"the hardware should raise an exception"* (OSTEP) → trap.

**Sharing.** Two users open the same text editor (Lesson 7: one program, many processes). Each process has its **own** segment table, but both **code** rows can point to the **same base**: one copy of the code in RAM.
```
 P1's segment table              RAM                    P2's segment table
 code  base 2000  R-X  ──────▶ ┌──────────────┐ ◀──────  code  base 2000  R-X
 data  base 5000  RW  ───▶     │ editor CODE  │          data  base 6000  RW ───▶ (P2's own data)
                               │ (one copy)   │
                               └──────────────┘
```
- It is safe because the code is **read-only**: nobody can change it.
- Data and stack stay **private** to each process.
- OSTEP: *"By setting a code segment to read-only, the same code can be shared across multiple processes"*, and *"code sharing is common and still in use in systems today"*.

### 3.5 Fragmentation in segmentation 🔴
**External fragmentation: YES.** Segments have **different sizes**. As processes start and finish, RAM fills with **free holes of odd sizes** (Lesson 26). A new segment needs **one contiguous hole** that is big enough.
```
 RAM:  | OS | A 500 | free 300 | B 400 | free 700 | C 400 | free 500 |     (KB)
 Free in total = 300 + 700 + 500 = 1500 KB, but the biggest hole is 700 KB
 A new 1000 KB segment CANNOT be loaded  →  external fragmentation
```
- OSTEP: *"physical memory quickly becomes full of little holes of free space, making it difficult to allocate new segments"*.
- **Fix 1: compaction.** Move the segments together so the holes join into one 1500 KB hole; then the 1000 KB segment fits (500 KB left). OSTEP: *"compaction is expensive"*, because copying segments takes a lot of memory work and CPU time.
- **Fix 2: smarter placement** (first fit, best fit: Lesson 26). It reduces the problem but OSTEP says *"external fragmentation will still exist"*.

**Internal fragmentation: NO.** Each segment gets **exactly** the size it needs (GeeksforGeeks: "Memory is allocated according to the actual size of segments"). Compare paging: a 10 KB part with 4 KB pages needs 3 pages = 12 KB, so 2 KB is wasted **inside** the last page.

### 3.6 Segmentation with paging (segmented paging) 🎯 (short)
**Idea:** keep segments (the programmer's view, protection, sharing) but cut **each segment into pages**, so a segment no longer needs one big hole.
- Each segment-table row now points to **that segment's page table** (not to the segment itself).
- Logical address = **(s, p, d)**: segment, page inside the segment, offset inside the page.
- Translation: **s → segment table → page table of segment s → p → frame number → frame × page size + d.**

**Example (page size 1 KB = 1024 bytes):** byte 2100 of segment 1 (segment 1 is 3000 bytes long, so 2100 < 3000 ✔).
| Step | Work |
|---|---|
| Split the offset | 2100 = 2 × 1024 + 52 → **p = 2, d = 52** |
| Segment table row 1 | → page table of segment 1 |
| Page table of segment 1, page 2 | → **frame 5** |
| Physical address | 5 × 1024 + 52 = **5172** |

- History (one line): **Multics** (an early OS from the 1960s) combined paging and segmentation (OSTEP), and Intel's 32-bit **x86** (the processor family in most PCs; from the 80386 on) supports **segmentation with paging** (UIC notes on Silberschatz; Wikipedia). On **64-bit x86**, segmentation is mostly switched off and memory is managed by **paging** (Wikipedia: x86-64 "does not use segmentation in long mode").
- Testbook MCQ: in segmented paging, **paging is applied on the segments** (not segmentation on pages).

---

## 4. Real-world example 🔴

**The "Segmentation fault" in C.**
```c
#include <stdio.h>
int main(void) {
    int *p = NULL;   // p points to address 0, which is not a valid address for this process
    *p = 5;          // write there → invalid memory reference
    printf("after\n");
}
```
- The program crashes. The shell prints **`Segmentation fault`**. (This exact program was compiled and run for this lesson: Git Bash printed "Segmentation fault".)
- On Linux, the kernel sends the signal **SIGSEGV**: man7.org lists it as "**Invalid memory reference**", signal number **11**, default action: end the process and dump core (save a memory image for debugging).
- On Windows the same mistake is an **access violation** (Wikipedia: `STATUS_ACCESS_VIOLATION`).
- **Common causes** (Wikipedia): dereferencing a NULL pointer, using a pointer after `free`, a buffer overflow, a **stack overflow** (deep recursion, Lesson 7), writing to read-only memory.

**Is Linux using segmentation then? Mostly no.** The name is **historical**. OSTEP: *"Humorously, the term persists, even on machines with no support for segmentation at all."* Wikipedia: "On systems using only paging, an invalid page fault generally leads to a segmentation fault." On 64-bit x86, the check is done by **paging**, but the error keeps its old name.

---

## 5. Practical relevance: why a software engineer cares
- **Debugging C/C++:** "Segmentation fault" = your program touched memory it may not touch (NULL pointer, freed pointer, array far out of bounds, too-deep recursion). It is **your bug**, not an OS bug.
- **Read-only code:** code is mapped read-only, so a bad pointer cannot silently rewrite your instructions.
- **Shared code saves RAM:** many processes of the same program, or the same library, can share one read-only copy of the code (OSTEP: "still in use in systems today").
- **Interviews:** "paging vs segmentation" is the question here. Know the table in section 6 cold.

---

## 6. Important differences 🔴 (the most asked question of this lesson)

### 6.1 Paging vs segmentation
| Point | Paging | Segmentation |
|---|---|---|
| Unit | **Page**: **fixed** size | **Segment**: **variable** size |
| Size decided by | The **hardware** (one page size for the system) | The **program's structure** (compiler / programmer) |
| How the program is cut | Blindly, every page-size bytes | By **meaning**: code, data, stack, heap, functions |
| Visible to the programmer? | **No** (invisible) | **Yes** |
| Logical address | **(p, d)**: page number + offset | **(s, d)**: segment number + offset |
| Table | **Page table**: page → frame number | **Segment table**: **base + limit** per segment |
| Check on every access | Page number must be valid; the offset always fits inside a page | **d < limit**, else trap |
| Fragmentation | **Internal** (last page), **no external** | **External**, **no internal** |
| Finding space | Any free frame works | Needs a **hole big enough**; may need compaction |
| Protection and sharing | Per page | Per segment: more natural (GeeksforGeeks' table rates both as easier with segmentation) |
| Speed (per GeeksforGeeks' table) | Faster | Slower |

> **Honest note on "speed":** GeeksforGeeks' table says paging is faster and segmentation slower, without a reason. OSTEP says the segmentation address arithmetic itself is "fast". Where segmentation really costs more is **managing free memory**: searching for a big enough hole and compacting. Say that if asked "why".

### 6.2 Segmentation vs segmented paging
| Point | Pure segmentation | Segmented paging |
|---|---|---|
| Segment table row points to | The segment in RAM (base) | The segment's **page table** |
| Logical address | (s, d) | (s, p, d) |
| Segment needs one contiguous hole? | **Yes** → external fragmentation | **No**, its pages go in any free frames |
| Internal fragmentation | No | Yes, in the last page of each segment |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Segmentation is a memory-management technique where a process is divided into variable-sized segments that match its logical parts, like code, data, stack and heap. A logical address is a pair: segment number and offset. Each process has a segment table with a base and a limit for every segment. The MMU checks that the offset is less than the limit and adds the base to get the physical address; otherwise it traps to the OS."

### 🗣️ 30-second answer: "Paging vs segmentation?"
> "Both are non-contiguous memory-management techniques, but they cut memory differently. Paging divides a process into fixed-size pages that go into equal-size frames; the size is set by the hardware and is invisible to the programmer. The address is page number plus offset, translated through a page table. It has no external fragmentation but some internal fragmentation in the last page. Segmentation divides a process into variable-size logical segments such as code, data and stack, so it matches the programmer's view. The address is segment number plus offset; the segment table gives a base and a limit, and an offset beyond the limit traps. It has no internal fragmentation but suffers from external fragmentation. Protection and sharing are more natural per segment. Many systems combined both as segmented paging, and today's 64-bit systems rely mainly on paging."

### ❓ Most asked questions
**Q1. What is segmentation in memory management?** (placementpreparation.io, Q22)
Dividing a process into variable-sized logical segments (code, data, stack, heap), each stored contiguously but anywhere in RAM, translated with a segment table of base and limit.

**Q2. Explain paging and segmentation.** (placementpreparation.io Capgemini page)
Paging: fixed-size pages → frames via a page table, address (p, d), internal fragmentation only. Segmentation: variable-size logical segments, address (s, d), segment table with base and limit, external fragmentation only.

**Q3. What is the difference between paging and segmentation?** (placementpreparation.io Q24; GeeksforGeeks Q86)
Use the table in 6.1: fixed vs variable size, hardware vs program decides, invisible vs visible, (p, d) vs (s, d), internal vs external fragmentation.

**Q4. What is a segment table? What is in each entry?**
A per-process table with one row per segment: base (start in RAM), limit (length), and often protection bits (read/write/execute).

**Q5. How is a logical address translated in segmentation?**
Take s → row s → check d < limit → physical = base + d; else trap.

**Q6. Which fragmentation does segmentation suffer from, and why?**
External: variable-size segments leave odd-size holes; no internal, because each segment gets exactly its size.

**Q7. What is segmentation with paging?**
Each segment is divided into pages; the segment table points to a page table per segment; address (s, p, d). Removes external fragmentation of segments and keeps the logical view.

### 🔁 Follow-up questions interviewers may ask
- **What if the offset is equal to the limit?** → Trap. Valid offsets are 0 to limit − 1.
- **Is a segment stored contiguously?** → Yes, each segment is one block; different segments can be anywhere.
- **Who decides the segments?** → The compiler, from the program's structure (ISRO 2023 PYQ: the **compiler** assigns segment numbers to code and data segments).
- **Can two processes share a segment?** → Yes: both segment tables point to the same base; the shared segment is read-only code.
- **Why did systems move to paging?** → Paging avoids external fragmentation: any free frame fits. 64-bit x86 hardly uses segmentation.
- **Does "segmentation fault" mean Linux uses segmentation?** → No, the name is historical (OSTEP); the invalid access is caught by paging hardware and the kernel sends SIGSEGV.
- **What does a context switch do with the segment table?** → The new process's segment table must be used; OSTEP: the segment registers "must be saved and restored".

### ⚠️ Common mistakes
- "Segmentation has internal fragmentation." ❌ It has **external**. Paging has **internal**.
- "Paging has external fragmentation." ❌ No external in paging.
- Adding base + d **without** checking the limit. Always check first.
- Treating **limit as the end address**. ❌ Limit = **length**; the end address is base + limit − 1.
- Saying d = limit is valid. ❌ It traps.
- "A segment is just a page with another name." ❌ Pages are fixed and blind; segments are variable and logical.
- "Segmentation fault means the OS is using segmentation." ❌ Historical name.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 1995 (Q1.7):** "In a paged segmented scheme of memory management, the segment table itself must have a page table because" → **(A) the segment table is often too large to fit in one page** (GATE Overflow answer key A; examside explanation A).
- **GATE CS 1999 (5 marks, part a):** segmented paging, virtual address space 2^16 bytes, 8 equal segments, 2-byte page-table entries; minimum page size so that a segment's page table fits in one page → **128 bytes** (examside). Working: segment = 2^16 / 8 = 2^13 bytes; with page size 2^k, the page table = 2^(13−k) × 2 = 2^(14−k) bytes ≤ 2^k → k ≥ 7 → 2^7 = 128.
- **ISRO Scientist CS 2014:** segment 2 (base 1527, limit 498), offset 1000 → **a trap is generated** (Testbook).
- **ISRO 2015 (Q31):** 32 segments, each 1 KB → logical address = 5 + 10 = **15 bits** (GATE Overflow, answer C). Formula: **bits = log₂(number of segments) + log₂(maximum segment size)**.
- **ISRO Scientist CS 2023:** who assigns segment numbers to code and data segments? → **Compiler** (Testbook).
- **NIELIT 2017 (Dec), Scientific Assistant A:** "Non-contiguous memory allocation splits program into blocks of memory called ____ that can be loaded in non-adjacent holes in main memory." → **Segments** (GATE Overflow, answer D).
- **Testbook MCQs:** "Which … suffers from External fragmentation?" → **Segmentation**. "____ is an extension of the ideas suggested by the use of relocation limit registers…" → **Segmentation**. In segmented paging, the NOT-true statement is "**Segmentation is applied on Paging**".

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/28-segmentation/) | Paging cut vs the programmer's view, the segment table and the limit check, a full worked numerical, protection and sharing, the segmentation fault, external fragmentation and compaction, segmented paging, and paging vs segmentation. |
| [Gate Smashers: L-5.17 Segmentation Vs Paging, Segmentation Working (YouTube, Hindi)](https://www.youtube.com/watch?v=dz9Tk6KCMlQ) | Board lecture on how segmentation works and how it differs from paging. (Title and channel checked on YouTube.) |
| [5 Minutes Engineering: Segmentation (Detailed Explanation) (YouTube, Hindi)](https://www.youtube.com/watch?v=Nng4G6JKGQo) | Segment table and translation explained step by step. (Title and channel checked on YouTube.) |
| [YouTube search: "segmentation vs paging operating system"](https://www.youtube.com/results?search_query=segmentation+vs+paging+operating+system) | ⚠️ This is a **search link**, not one checked video. |
| [GeeksforGeeks: Segmentation in Operating System](https://www.geeksforgeeks.org/operating-systems/segmentation-in-operating-system/) | Definition, segment table (base, limit), translation, advantages and disadvantages. |
| [GeeksforGeeks: Difference between Paging and Segmentation](https://www.geeksforgeeks.org/operating-systems/difference-between-paging-and-segmentation/) | The full comparison table. |
| [OSTEP: Segmentation chapter (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf) | Free textbook chapter: base/bounds per segment, the limit check, protection bits, sharing, external fragmentation. Optional. |
| [Wikipedia: Segmentation fault](https://en.wikipedia.org/wiki/Segmentation_fault) | What a segfault is today, SIGSEGV, common causes in C. |

---

## 10. Quick revision
1. **Segmentation** = process divided into **variable-size logical segments** (code, data, stack, heap). Each segment is contiguous; segments can be anywhere.
2. Logical address **(s, d)**. **Segment table** per process: **base + limit** (+ protection bits).
3. **If d < limit → physical = base + d; else trap** ("segmentation fault"). Offsets run 0 to limit − 1.
4. **External fragmentation yes, internal no** (paging is the opposite). Fixes: compaction (slow), first/best fit, or **segmented paging** (s → page table → frame).
5. **Paging vs segmentation:** fixed vs variable, hardware vs program decides, invisible vs visible, (p, d) vs (s, d), page table vs segment table. "Segmentation fault" today is a historical name; 64-bit x86 uses paging.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Next: Lesson 29: Virtual Memory, Demand Paging, Page Fault.**
