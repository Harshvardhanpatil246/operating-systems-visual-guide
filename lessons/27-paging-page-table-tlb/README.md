<!-- Folder: Lesson 27 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why paging: cut the process into pages, put them in any free frames | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#why) |
| 2. Address translation: page number, offset, frame (GATE 2024 numbers) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#translation) |
| 3. The bit view: the lowest n bits are the offset (OSTEP example) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#binary) |
| 4. Bit calculations: pages, frames, page table size (worked example) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#bits) |
| 5. Where the page table lives, and how the TLB saves a memory access | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#tlb) |
| 6. Effective memory access time (EMAT): formula and GATE 2014 | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#emat) |
| 7. Page tables too big? Multilevel, inverted and hashed page tables | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#multilevel) |
| 📋 **Question bank: 65 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** memory is byte-addressable and 1 KB = 1024 bytes. Physical address = frame × page size + offset. EMAT uses **h × (t + m) + (1 − h) × (t + 2m)** (TLB time counted) unless a question says to ignore the TLB time; the other convention is explained too. Every numerical (translations, bit counts, page-table sizes, internal fragmentation, EMAT) was checked with a small Node script and by hand.

---

# Lesson 27: Paging, Page Table, TLB 🔴 MUST LEARN

## 0. In one line
**Paging** cuts a process into **fixed-size pieces called pages** and RAM into **pieces of the same size called frames**. Any page can go into **any free frame**, and a **page table** remembers "page → frame". A small, fast cache called the **TLB** keeps the most recent "page → frame" entries so that translation stays fast.

> **Quick recall (Lessons 25–26, 3 lines):** The CPU works with **logical (virtual) addresses**; the **MMU** (Memory Management Unit, a hardware part of the CPU) turns each one into a **physical address** in RAM. With **contiguous allocation** each process needs **one continuous block** of RAM, which causes **external fragmentation**: there is enough free memory in total, but it is split into small scattered holes, so a big process does not fit. **Internal fragmentation** = space wasted *inside* a block given to a process.
>
> **Today's question:** can we stop needing one continuous block? Yes: **paging**.

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning |
|---|---|
| **Page** | A fixed-size piece of a process's **logical** memory. Page 0, page 1, page 2… |
| **Frame** (page frame) | A fixed-size piece of **physical** memory (RAM). Frame 0, frame 1, frame 2… |
| **Page size** | Size of one page. **Page size = frame size**, always. It is a power of 2 (1 KB, 2 KB, 4 KB…). |
| **Page table** | A table the OS keeps **for each process**: entry number *p* holds the **frame number** where page *p* is stored. |
| **Page number (p)** | Which page an address is in. |
| **Offset (d)** | How far inside that page (0 to page size − 1). Also called *displacement*. |
| **Byte-addressable** | Every byte has its own address. All numericals here assume this. |
| **1 KB, 1 MB, 1 GB** | In OS questions: 1 KB = 2¹⁰ = 1024 bytes, 1 MB = 2²⁰ bytes, 1 GB = 2³⁰ bytes. |

### Simple definition
**Paging** is a memory-management scheme that lets the physical memory of a process be **non-contiguous** (not in one piece):
1. Divide the process's **logical memory** into **pages**.
2. Divide **RAM** into **frames** of the **same size**.
3. Load each page into **any free frame**.
4. Record "page → frame" in the process's **page table**.

Unstop puts it like this: "Paging is a memory management scheme that eliminates the need for contiguous allocation of physical memory."

```
 Process P (logical)      Page table of P        RAM (physical)
 ┌────────┐               ┌──────┬───────┐       frame 0 │ OS            │
 │ page 0 │               │ page │ frame │       frame 1 │ other process │
 │ page 1 │   ───────►    ├──────┼───────┤  ──►  frame 2 │ P: page 3     │
 │ page 2 │               │  0   │   3   │       frame 3 │ P: page 0     │
 │ page 3 │               │  1   │   7   │       frame 4 │ other process │
 └────────┘               │  2   │   5   │       frame 5 │ P: page 2     │
                          │  3   │   2   │       frame 6 │ other process │
                          └──────┴───────┘       frame 7 │ P: page 1     │

   P's pages sit in frames 3, 7, 5, 2: scattered, and that is fine.
```
(This mapping, page 0 → frame 3, 1 → 7, 2 → 5, 3 → 2, is the example used in the free OSTEP textbook.)

---

## 2. Why do we need it? 🔴

| Problem with contiguous allocation (Lesson 26) | How paging solves it |
|---|---|
| A process needs **one continuous block** | Pages can sit in **any** frames, scattered anywhere |
| **External fragmentation**: free memory exists but in small holes | Every free frame is usable → **no external fragmentation** |
| **Compaction** (moving processes to join holes) is slow | Not needed |
| Finding "the right-sized hole" is complex | OS just keeps a **list of free frames** and picks any |

UIC course notes (based on the Silberschatz textbook): "There is no external fragmentation with paging."

⚠️ But paging still has **internal fragmentation** (section 3.8) and it needs **extra memory for page tables**. GATE 2021 asked exactly this: "Paging helps solve the issue of external fragmentation" ✔ and "Paging incurs memory overheads" ✔.

---

## 3. How does it work? 🔴

### 3.1 Address translation: page number + offset
Every logical address is split into two parts:

```
 logical address  =  [ page number p | offset d ]
 p = address ÷ page size   (whole part)
 d = address mod page size (remainder)

 MMU: frame f = page_table[p]
 physical address = f × page size + d        ← the offset d does NOT change
```

**Solved example 1 (GATE CS 2024, decimal):** page size 2 KB = 2048 bytes. Pages 0, 1, 2, 3 are in frames 1, 3, 2, 0. Find the physical address of logical address 2500.

| Step | Work | Result |
|---|---|---|
| 1. Page number | p = 2500 ÷ 2048 (whole part) | **p = 1** |
| 2. Offset | d = 2500 − 1 × 2048 | **d = 452** |
| 3. Page table | page 1 → frame **3** | f = 3 |
| 4. Physical address | 3 × 2048 + 452 = 6144 + 452 | **6596** ✅ |

### 3.2 The bit view (how the hardware really does it) 🟡
If the page size is **2ⁿ bytes**, then the **lowest n bits** of the address are the **offset** and the **remaining high bits** are the **page number**. UIC notes: "if the logical address size is 2^m and the page size is 2^n, then the high-order m-n bits of a logical address designate the page number and the remaining n bits represent the offset."

**Solved example 2 (OSTEP, binary):** address space 64 bytes → 6-bit addresses. Page size 16 = 2⁴ → n = 4 offset bits, 2 page bits. Page 1 is in frame 7.

```
 logical 21  =  01 | 0101        p = 01 = 1,  d = 0101 = 5
 page table: page 1 → frame 7 = 111
 physical    = 111 | 0101  = 1110101 = 117      (check: 7 × 16 + 5 = 117 ✔)
```
The MMU just **replaces the page bits with the frame bits** and copies the offset bits.

**Hex shortcut 🟡:** with **4 KB** pages, the offset is 12 bits = the **last 3 hex digits**. Logical 0x12345 → p = 0x12 (18), d = 0x345 (837). If page 0x12 is in frame 0x7 → physical **0x7345** (= 29509).

### 3.3 Bit calculations: the formulas 🔴 (numericals)
| You want | Formula |
|---|---|
| Offset bits | log₂(page size) |
| Page-number bits | logical address bits − offset bits |
| Number of pages | 2^(page-number bits) = logical address space ÷ page size |
| Page-table entries | = number of pages (one entry per page) |
| Page-table size | entries × entry size |
| Number of frames | physical memory ÷ page size → frame-number bits = log₂(frames) |
| Physical address bits | frame-number bits + offset bits = log₂(physical memory) |

**Solved example 3 (Testbook comprehension question):** 32-bit logical address, page size 4 KB, physical memory 512 MB, each page-table entry 4 bytes.

| Step | Work | Result |
|---|---|---|
| Offset bits | 4 KB = 2¹² | **12** |
| Page-number bits | 32 − 12 | **20** |
| Number of pages = entries | 2²⁰ | **1,048,576** (about 1 million) |
| Page-table size | 2²⁰ × 4 B = 2²² B | **4 MB** |
| Frames | 512 MB ÷ 4 KB = 2²⁹ ÷ 2¹² | **2¹⁷ = 131,072** |
| Frame-number bits | log₂(2¹⁷) | **17** |
| Physical address bits | 17 + 12 | **29** (512 MB = 2²⁹ ✔) |

This is also **GATE CS 2015**: 32-bit logical address, 4 KB pages, 4-byte entries → page table = **4 MB**.

**Solved example 4 (GATE CS 2016):** 40-bit virtual address, page size 16 KB, one-level page table, entry = 48 bits.

| Step | Work | Result |
|---|---|---|
| Offset bits | 16 KB = 2¹⁴ | 14 |
| Entries | 2⁴⁰ ÷ 2¹⁴ | 2²⁶ |
| Entry size | 48 bits ÷ 8 | 6 bytes |
| Page-table size | 2²⁶ × 6 B = 6 × 2⁶ × 2²⁰ B | **384 MB** |

**Solved example 5 (GATE CS 2001):** 64 MB physical memory, 32-bit virtual address, 4 KB pages. Approximate page-table size?
- Entries = 2³² ÷ 2¹² = 2²⁰.
- Frames = 2²⁶ ÷ 2¹² = 2¹⁴ → the frame number needs 14 bits → an entry fits in about **2 bytes** (16 bits, with a couple of control bits).
- Size ≈ 2²⁰ × 2 B = **2 MB**.

⚠️ The **number of entries** depends only on the **logical** side (pages). The **physical** memory only decides **how big each entry** must be (frame-number bits). GATE 2025 gave a 20-bit physical address just to distract: entries = 2³² ÷ 2¹¹ = **2²¹**.

### 3.4 Where does the page table live? 🔴
- A page table can be **huge** (4 MB in example 3), so it is kept in **main memory**.
- A CPU register, the **page-table base register (PTBR)**, holds **where** the current process's page table starts.
- Each process has **its own** page table. The pointer to it is part of the **memory-management info in the PCB** (Lesson 8). On a **context switch** (Lesson 9) the OS loads the next process's value into the PTBR.

**The problem: two memory accesses.** UIC notes: "every memory access now requires two memory accesses": one to read the page-table entry (to get the frame number), one to read the actual data. Memory would feel **twice as slow**.

### 3.5 TLB (Translation Lookaside Buffer) 🔴
The fix is a **TLB**: a **small, very fast cache inside the MMU** that stores **recent page → frame entries**. OSTEP: a TLB is "part of the chip's memory-management unit (MMU), and is simply a hardware cache of popular virtual-to-physical address translations." OSTEP also says a typical TLB "might have 32, 64, or 128 entries", and all entries are searched **at the same time** (in parallel).

```
 CPU gives page p
      │
      ▼
 ┌─────────┐  hit  → frame f at once ──────────────────────────► read data (1 memory access)
 │   TLB   │
 └─────────┘  miss → read page table in RAM (1 access) → put "p → f" into the TLB
                     → read data (2nd access)
```
- **TLB hit** = the entry is in the TLB. **TLB miss** = it is not.
- **Hit ratio (h)** = fraction of accesses that hit. OSTEP: hit rate = "the number of hits divided by the total number of accesses".
- It works because programs show **locality**: they keep using the same few pages for a while.
- **Context switch:** the TLB holds the old process's entries. Either the TLB is **flushed** (emptied), or each entry carries an **ASID** (address-space identifier) saying which process owns it. UIC: "Without this feature the TLB has to be flushed clean with every process switch."
- If the TLB is full, an old entry is replaced (UIC: strategies "range from least-recently used, LRU to random").

### 3.6 Effective memory access time (EMAT) 🔴 (numericals)
Symbols: **h** = TLB hit ratio, **t** = TLB search time, **m** = one main-memory access time.

```
 TLB hit : t + m              (find frame in TLB, then read data)
 TLB miss: t + m + m = t + 2m (search TLB, read page table, read data)

 EMAT = h × (t + m) + (1 − h) × (t + 2m)          ← convention used in this course
 Shortcut (same thing): EMAT = t + m + (1 − h) × m
 Without any TLB: every access = 2m
```

⚠️ **Questions differ: read them carefully.**
- **Convention A (TLB time counted):** the formula above. Used in GATE 2014, the Testbook TLB questions and the Silberschatz 8th edition example.
- **Convention B (TLB time ignored):** EMAT = h × m + (1 − h) × 2m. The UIC notes say the Silberschatz **9th edition "ignores the 20 nanoseconds required to search the TLB"**.
- ✅ This course: **if a TLB time is given, add it** (convention A), unless the question says to ignore it.

**Solved example 6 (GATE CS 2014):** TLB search 10 ms, memory access 80 ms, hit ratio 0.6.

| Step | Work | Result |
|---|---|---|
| Hit time | 10 + 80 | 90 ms |
| Miss time | 10 + 80 + 80 | 170 ms |
| EMAT | 0.6 × 90 + 0.4 × 170 = 54 + 68 | **122 ms** ✅ |
| Shortcut check | 10 + 80 + 0.4 × 80 | 122 ✔ |
| Without TLB | 2 × 80 | 160 ms (the TLB saves 38 ms per access) |

**Solved example 7 (UIC notes, both conventions):** memory 100 ns, TLB 20 ns, hit ratio 80%.
- Convention A (8th edition): 0.80 × 120 + 0.20 × 220 = **140 ns**.
- Convention B (9th edition, TLB time ignored): 0.80 × 100 + 0.20 × 200 = **120 ns**.

**Multilevel tables:** with a **2-level** page table a miss costs **t + 3m** (one access per level + the data). In general a k-level table costs t + (k + 1)m on a miss.

### 3.7 Protection and sharing (one line each) 🟡
- Each page-table entry also has a **valid–invalid bit** (is this page part of the process?) and **protection bits** (read / write). A bad access **traps to the OS**. Details in Lesson 29.
- **Shared pages:** two page tables can point to the **same frame**, e.g. one copy of read-only (reentrant) code such as a text editor or a shared library used by many processes (UIC notes, section 8.5.4).

### 3.8 Internal fragmentation in paging 🔴
Memory is given in **whole pages**, so the **last page** is usually only partly used.

**Solved example 8:** process size 10,000 bytes, page size 4 KB = 4096 bytes.

| Step | Work | Result |
|---|---|---|
| Pages needed | 10,000 ÷ 4096 = 2.44 → round **up** | **3 pages** |
| Memory given | 3 × 4096 | 12,288 bytes |
| Internal fragmentation | 12,288 − 10,000 | **2,288 bytes** (all in the last page) |

- On average the waste is **half a page per process** (UIC: "the last page will only be half full").
- **Page-size trade-off:** smaller pages → **less** internal fragmentation but a **bigger** page table; larger pages → smaller page table but **more** internal fragmentation (Wikipedia: "A system with a smaller page size uses more pages, requiring a page table that occupies more space.").

### 3.9 Page tables that are too big: multilevel, inverted, hashed 🎯
**Why:** a one-level table for a 32-bit address space with 4 KB pages is 4 MB **per process**. OSTEP: with 100 processes, "the OS would need 400MB of memory just for all those address translations!" And a one-level table must be one continuous block.

**Two-level (hierarchical) paging = "page the page table":**
```
 32-bit logical address:   [ outer index: 10 bits | inner index: 10 bits | offset: 12 bits ]
 outer table (1024 entries × 4 B = 4 KB = exactly 1 page)
      → points to one inner table (also 1 page)
           → gives the frame number
```
- Inner tables are created **only for parts of the address space the process uses**, so a small process needs only a few pages of page table instead of 4 MB.
- Cost: a TLB miss now needs **3 memory accesses** (outer, inner, data). GATE 2009: a multilevel table is preferred because "it helps to reduce the size of page table", **not** because it is faster.

**Inverted page table (one line):** **one** table for the **whole system** with **one entry per frame** (which process, which page). GfG: it "stores one entry for each physical frame in the system instead of each virtual page." Saves memory; searching is slow, so a hash is used to speed it up; sharing pages becomes hard.

**Hashed page table (one line):** hash the page number to find a bucket, then follow a chain of entries. Used for very large, sparse address spaces (for example 64-bit). GfG: "It uses a hash function to quickly locate page table entries."

---

## 4. Real-world example 🔴
**A locker room.** Your 4 bags (pages) don't need 4 lockers side by side: each goes into any free locker (frame). The guard writes "bag 0 → locker 3, bag 1 → locker 7 …" in a register (page table). To find "bag 1, item 5" (page 1, offset 5), the guard looks up locker 7 and picks item 5. Looking at the big register every time is slow, so the guard also keeps a **sticky note** of the last few lockers used (TLB). Usually the answer is on the sticky note (hit); sometimes he must open the register (miss).

**On your laptop:** Chrome, VS Code and Spotify can each use the **same** logical address, but each process has its **own page table**, so the same logical address lands in **different frames**. That is how processes are kept apart. UIC: "Processes are blocked from accessing anyone else's memory because all of their memory requests are mapped through their page table."

---

## 5. Practical relevance: why a software engineer cares
- **Every modern OS uses paging** (Windows, Linux, macOS, Android). Your program's addresses are logical; the OS and MMU map them.
- **Page size on Linux:** run `getconf PAGESIZE` (Wikipedia: it "will return the page size in bytes"). On x86 the smallest page is **4 KiB**; x86-64 also supports large pages of **2 MiB** and **1 GiB** (Wikipedia). Larger pages let the same TLB cover more memory, which means fewer TLB misses.
- **Accessing memory you don't own** (a bad pointer in C) hits an invalid page → the hardware traps to the OS → the OS usually kills the process (OSTEP). On Linux you see "Segmentation fault".
- **Performance:** code that touches memory in order (arrays) gets many TLB hits (locality); jumping randomly over a huge area causes TLB misses.
- **Shared libraries** are loaded once and shared through page tables, which saves RAM.

---

## 6. Important differences

### 6.1 Page vs frame 🔴
| Page | Frame |
|---|---|
| Piece of **logical** memory (of a process) | Piece of **physical** memory (RAM) |
| Numbered per process (page 0, 1, 2…) | Numbered for the whole RAM |
| Size = page size | **Same** size |

### 6.2 Contiguous allocation vs paging 🔴
| | Contiguous (Lesson 26) | Paging |
|---|---|---|
| Process in RAM | One continuous block | Pages in any frames |
| External fragmentation | **Yes** | **No** |
| Internal fragmentation | With fixed partitions | **Yes, last page only** |
| Hardware | Base + limit registers | Page table + MMU (+ TLB) |
| Extra memory | Very little | Page tables |

### 6.3 Page table vs TLB 🔴
| Page table | TLB |
|---|---|
| In **main memory** | **Inside the MMU** (hardware) |
| **All** pages of a process | Only a **few recent** entries |
| One per process | Used by whichever process is running (flushed, or entries tagged with ASIDs, on a context switch) |
| Slower (a memory access) | Very fast (searched in parallel) |

**TLB vs CPU cache:** the CPU cache stores **data**; the TLB stores **translations** (page → frame).

### 6.4 Page table types 🎯
| Single-level | Multilevel | Inverted |
|---|---|---|
| One entry per page | Outer table → inner tables | One entry per **frame** |
| One per process | One per process | **One for the whole system** |
| Can be huge (4 MB) | Only used parts are allocated | Smallest |
| Miss: 2 memory accesses | Miss: (levels + 1) accesses | Slow search (hash helps) |

**Paging vs segmentation:** paging uses **fixed-size** pages; segmentation uses **variable-size** logical parts (code, stack…). Full comparison in **Lesson 28**.

---

## 7. Interview preparation

### ✅ Interview definition (say it like this)
> "Paging is a memory-management scheme where the logical memory of a process is divided into fixed-size blocks called pages, and physical memory is divided into blocks of the same size called frames. Pages are loaded into any free frames, and a page table for each process maps page numbers to frame numbers. This removes external fragmentation, because a process no longer needs one continuous block of memory."

### 🗣️ 30-second answer
> "In paging, the OS splits a process into equal-size pages and RAM into frames of the same size, and puts each page into any free frame. Every logical address the CPU generates has two parts: a page number and an offset. The MMU looks up the page number in the process's page table to get the frame number, and the physical address is the frame number times the page size plus the offset. Because the page table is in main memory, each access would need two memory reads, so the MMU has a TLB, a small fast cache of recent page-to-frame entries. On a TLB hit the frame number comes at once; on a miss it is read from the page table and added to the TLB. Paging has no external fragmentation, but the last page can have some internal fragmentation."

### ❓ Most asked questions
**Q1. Explain the concept of paging.** (Unstop; placementpreparation.io; GfG "basic function of paging"; Capgemini page lists "Explain paging and segmentation.")
Fixed-size pages and frames, any page in any free frame, page table maps page → frame, removes external fragmentation.

**Q2. How does a page table work?** (Cognizant GenC page)
One per process, kept in memory (start address in the PTBR). Index = page number, entry = frame number (+ valid bit, protection bits). The MMU reads entry p and builds frame × page size + offset.

**Q3. What is a TLB and why is it needed?**
A small, fast hardware cache of recent page → frame entries inside the MMU. Without it, every access needs two memory accesses.

**Q4. How is a logical address translated into a physical address?**
p = address ÷ page size, d = remainder; f = page_table[p]; physical = f × page size + d.

**Q5. Does paging have fragmentation?**
No external fragmentation. Internal fragmentation in the last page, on average half a page per process.

**Q6. What is an inverted page table? How is it different?** (GfG Q83)
One system-wide table with one entry per frame instead of one table per process with one entry per page.

**Q7. Why multilevel paging?**
To avoid one huge, continuous page table; only the used parts are kept. It saves memory, it is not faster.

### 🔁 Follow-up questions
- **Where is the page table stored?** In main memory; the PTBR points to it; its address is part of the PCB's memory info.
- **What does a page-table entry contain?** Essential: the **frame number** (GATE 2009). Also valid–invalid bit, protection bits, and bits such as dirty / referenced (Lessons 29–30).
- **Why is the page size a power of 2?** So the address can be split at a bit position: the low bits are the offset and the high bits are the page number (UIC notes: powers of two allow "addresses to be split at a certain number of bits").
- **What happens to the TLB on a context switch?** Flushed, or entries tagged with ASIDs.
- **Small pages or large pages?** Small: less internal fragmentation, bigger page table. Large: smaller table, fewer TLB misses, more internal fragmentation.
- **Can two processes share a frame?** Yes, shared pages (read-only code, shared libraries).

### ⚠️ Common mistakes
- "Paging removes all fragmentation." ❌ It removes **external** only; internal stays in the last page.
- "Page size and frame size can differ." ❌ They are **always equal**.
- "The page table stores page numbers." ❌ It is **indexed by** the page number and stores the **frame number**.
- Forgetting the TLB search time on a miss: miss = **t + 2m**, not 2m (unless told to ignore t).
- Using 1 KB = 1000 bytes. ❌ Use **1024**.
- "Number of page-table entries depends on RAM size." ❌ It depends on the **number of pages** (logical side).
- "The TLB is the CPU cache." ❌ The TLB stores **translations**, the cache stores **data**.
- "Multilevel paging makes memory access faster." ❌ It **saves memory**; a TLB miss costs **more**.

---

## 8. GATE / Govt exam corner 🎯
- **GATE CS 2015 (Set 1):** 32-bit logical address, 4 KB page, 4-byte entries → page table = **4 MB**.
- **GATE CS 2016 (Set 1):** 40-bit virtual address, 16 KB page, 48-bit entries → **384 MB**.
- **GATE CS 2001:** 64 MB physical, 32-bit virtual, 4 KB page → approximately **2 MB**.
- **GATE CS 2025 (Set 1):** 32-bit logical, 20-bit physical, 2048-byte page → maximum entries **2²¹**.
- **GATE CS 2024 (Set 1):** 2 KB pages, pages 0–3 in frames 1, 3, 2, 0, virtual address 2500 → physical **6596**.
- **GATE CS 2014 (Set 3):** TLB 10 ms, memory 80 ms, hit ratio 0.6 → EMAT **122 ms**.
- **GATE CS 2009:** essential content of a page-table entry → **page frame number**. Multilevel page table preferred because it **reduces the size of the page table**.
- **GATE CS 2003:** 32-bit virtual, 1 KB page → one-level table impractical because of **large memory overhead** (2²² entries).
- **GATE CS 2021 (Set 1):** true about paging → "helps solve external fragmentation" and "incurs memory overheads".
- **GATE CS 2025 (Set 2):** two-level paging, 2³² bytes, 4096-byte pages, 8-byte inner entries → outer index **b = 11** bits (inner table = 4096 ÷ 8 = 2⁹ entries → 9 bits; 32 − 12 − 9 = 11).
- **GATE CS 2015 (Set 2):** 8 KB pages, 32-bit physical, entry = valid + dirty + 3 permission bits + frame, maximum table 24 MB → virtual address **36 bits** (entry = 19 + 5 = 24 bits = 3 B; 24 MB ÷ 3 B = 2²³ entries; 23 + 13 = 36).
- **Govt MCQ style (IBPS SO IT):** "Which memory cache stores recent translations of virtual memory to physical addresses?" → **TLB**. "External fragmentation is commonly associated with…" → **contiguous memory allocation** (not paging), from the IBPS SO IT Mains 2025 memory-based paper.
- GATE also asks **TLB tag bits** (2006, 2015). That needs cache set-associativity from Computer Organisation, so it is not covered here.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| ▶️ [Our animated lesson](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/27-paging-page-table-tlb/) | 7 voiced scenes: why paging, address translation, the bit view, bit calculations, TLB, EMAT numericals, multilevel tables. |
| [Gate Smashers: L-5.9 What is Paging (YouTube)](https://www.youtube.com/watch?v=6c-mOFZwP_8) | Lecture on what paging is. Video checked: YouTube confirms this title and channel. |
| [Gate Smashers: L-5.13 2-Level Paging (YouTube)](https://www.youtube.com/watch?v=PiEq1CoP0ds) | Multilevel (2-level) paging. Optional, mainly for GATE. Video checked: YouTube confirms this title and channel. |
| [David Black-Schaffer: Virtual Memory: 11 TLB Example (YouTube)](https://www.youtube.com/watch?v=95QpHJX55bM) | A worked TLB example (going by its title). Video checked: YouTube confirms this title and channel. |
| [YouTube search: TLB effective memory access time numerical](https://www.youtube.com/results?search_query=TLB+effective+memory+access+time+numerical) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [OSTEP: Paging: Introduction (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) and [OSTEP: TLBs (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf) | Free textbook chapters with the 64-byte example used here. Optional. |
| [UIC course notes: Main Memory](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/8_MainMemory.html) | Paging, TLB, both EMAT conventions, two-level, hashed and inverted tables. |
| [GeeksforGeeks: Paging](https://www.geeksforgeeks.org/operating-systems/paging-in-operating-system/) · [TLB in Paging](https://www.geeksforgeeks.org/operating-systems/translation-lookaside-buffer-tlb-in-paging/) | Short text explanations with diagrams. |

---

## 10. Quick revision
1. **Paging** = process → fixed-size **pages**, RAM → same-size **frames**, any page in any free frame. **No external fragmentation**; internal only in the **last page** (on average half a page).
2. **Logical address = (p, d)**: p = address ÷ page size, d = remainder. **Physical = frame × page size + d.** In bits: lowest log₂(page size) bits = offset.
3. **Entries = number of pages = 2^(logical bits − offset bits). Table size = entries × entry size.** Frames = RAM ÷ page size.
4. Page table is in **memory** (PTBR points to it) → 2 accesses. **TLB** = small fast cache of page → frame. Hit: t + m. Miss: t + 2m.
5. **EMAT = h(t + m) + (1 − h)(t + 2m)** (some questions ignore t: h·m + (1 − h)·2m). **Multilevel** tables save memory (miss = t + (k + 1)m); **inverted** = one entry per frame; **hashed** = hash the page number.

---

## 11. Practice
👉 Go to [practice.md](practice.md). Try every question yourself first.

**Next: Lesson 28: Segmentation, Paging vs Segmentation.**
