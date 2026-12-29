<!-- Folder: Lesson 31 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is thrashing, and the vicious cycle that causes it | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#what) |
| 2. The classic graph: CPU utilization vs degree of multiprogramming | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#graph) |
| 3. Locality and the working-set model | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#workingset) |
| 4. Worked numerical: GATE 1992 working set (window 4) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#numerical) |
| 5. Page-fault frequency, local replacement and the full fix list | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#fixes) |
| 📋 **Question bank: 54 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/#practice) |

📄 Text versions: [questions.md](questions.md) (all 54 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** working set at time t = the distinct pages used in the last Δ references; in working-set numericals a reference faults if its page is not in the working set just before it; D = Σ WSS, and D > m means at least one process thrashes. The CPU utilization graph is the textbook shape, not measured data. All numbers were checked with a small script (working-set simulator, LRU/FIFO, sums) and by hand.

---

# Lesson 31: Thrashing 🟡 IMPORTANT

## 0. In one line
**Thrashing** is when the system spends **more time paging** (moving pages between RAM and the disk) **than executing** processes. It happens when processes get **fewer frames than they are actively using**, so page faults never stop. The fix: give each process its **working set**, or run **fewer processes**.

> **Quick recall (Lessons 29–30, 3 lines):** With **virtual memory**, a process keeps only some of its **pages** in RAM **frames** (demand paging). If it needs a page that is not in RAM, that is a **page fault**: the OS reads the page from the disk, and the process **waits** (Waiting state, Lesson 8). If no frame is free, a **page replacement** algorithm (FIFO, LRU, Optimal) picks a victim page. **Page fault rate** = page faults ÷ references.
>
> **Three words from earlier lessons:** **degree of multiprogramming** = how many processes are in memory at the same time (Lesson 9). **Swapping** = moving a whole process from RAM to the swap space on the disk and back later; the **medium-term scheduler** does it, and a swapped-out process is **suspended** (Lesson 9). **CPU utilization** = the percentage of time the CPU is busy (Lesson 13).
>
> **Today's question:** what happens when we put *too many* processes in memory, so nobody has enough frames?

---

## 1. What is it? 🔴

### Simple definition
**Thrashing** = a situation where the system is so busy **paging** (bringing pages in from the disk and throwing pages out) that it gets almost **no real work** done.

What the sources say:
- UIC course notes (based on the Silberschatz textbook): "A process that is spending more time paging than executing is said to be thrashing."
- GeeksforGeeks (interview Q6): "Thrashing is a condition in which the operating system spends more time handling page faults than executing processes."
- OSTEP (a free OS textbook): when the memory demands of the running processes exceed physical memory, "the system will constantly be paging, a condition sometimes referred to as thrashing".

### How you recognise it
| Symptom | During thrashing |
|---|---|
| CPU utilization | **Low**: the CPU sits idle, because processes are waiting |
| Page fault rate | **Very high** |
| Disk (paging) I/O | **Very high**: the disk is busy all the time |
| Processes | Mostly in the **Waiting (blocked)** state, waiting for pages |
| What the user sees | Everything becomes very slow or seems frozen |

**The core idea:** the computer is *very busy*, but busy with the wrong thing: moving pages, not running programs.

---

## 2. Why do we need to understand it? 🟡

- Virtual memory lets us run more programs than RAM can hold. That is great, **until** the programs together need more frames than RAM has. Then performance doesn't drop a little; it **collapses**.
- It explains a confusing situation: **the CPU is idle, but the system is extremely slow.** A wrong reaction ("CPU is free, let's run more!") makes it worse.
- In interviews, thrashing is the usual **follow-up to virtual memory and page faults** (Unstop lists "What is thrashing, and what causes it to occur?" among its advanced questions).

---

## 3. How does it work?

### 3.1 The cause: a vicious cycle 🔴
```
  1. Too many processes in RAM (high degree of multiprogramming)
        ↓
  2. Each process gets too few frames (fewer than it is actively using)
        ↓
  3. Page faults again and again (each new page throws out a page needed soon)
        ↓
  4. Processes wait for the disk → nobody is ready to run
        ↓
  5. CPU utilization drops
        ↓
  6. Early scheduler: "CPU is idle, admit MORE processes!"  ──→ back to 1 (worse)
```
- Step 6 is the trap. UIC notes: early schedulers controlled multiprogramming using CPU utilization, "adding in more processes when CPU utilization was low". When processes were really waiting for pages, utilization fell further, the scheduler added even more, and "Eventually the system would essentially grind to a halt."
- **To break the loop:** UIC notes: "To prevent thrashing we must provide processes with as many frames as they really need 'right now'". If memory cannot give that to everyone, **run fewer processes**.

### 3.2 The classic graph 🔴 (draw this in interviews)
```
CPU
utilization
   ▲                 peak (best point)
   │              .-'''-.
   │           .-'       '.
   │        .-'            \      ← THRASHING
   │      .'                \       (sharp fall)
   │    .'                   '.
   │  .'                       '--.____
   │.'
   └──────────────────────────────────────▶
          degree of multiprogramming (processes in RAM)
```
1. **Rising part:** more processes → when one waits for I/O, another uses the CPU → CPU busier. (Tutorialspoint: "Initially, when the degree of multiprogramming increases, the utilization of CPU and other resources also increases.")
2. **Peak:** the best degree of multiprogramming for that machine and that much RAM.
3. **Sharp fall = thrashing:** past the peak, each process has too few frames, page faults explode, CPU utilization collapses.
4. **Cure = move left:** **decrease** the degree of multiprogramming. The **medium-term scheduler** (Lesson 9) suspends a process by **swapping it out**, which frees its frames.

(The curve is the textbook *shape*; it has no real numbers.)

### 3.3 Locality of reference: why too few frames hurt 🟡
- GeeksforGeeks (Q88): "Locality of Reference is the tendency of a program to repeatedly access the same memory locations". The group of pages a program is using right now (one loop, one function and its data) is its **current locality**.
- UIC notes: a process uses one locality heavily, then moves to another. If it has enough frames for its **current locality**, it faults mostly when it **changes** locality.
- If it has **fewer frames than its locality**, every new page throws out a page needed again soon → **thrashing**.

**Example (checked with a script):** a loop uses pages 1, 2, 3, 4, 1, 2, 3, 4, … (locality = 4 pages), with LRU replacement.

| Frames given | First 8 references | 12 references | Fault rate (12 refs) |
|---|---|---|---|
| 4 frames (= locality) | 4 faults, then only hits | 4 faults | 4 ÷ 12 ≈ 33.3%, and falling as the loop continues |
| 3 frames (< locality) | **8 faults** | **12 faults** | **100%**: every reference faults |

With 3 frames, LRU always throws out exactly the page needed next. 🎯 GATE 1991 (True/False): "The LRU page-replacement policy may cause thrashing for some type of programs." → **True**.

### 3.4 The working-set model 🟡 🎯
The OS needs to know: *how many frames does each process need right now?* The **working-set model** answers that.

| Term | Meaning |
|---|---|
| **Working-set window Δ** (delta) | How far the OS looks back: the last Δ page references |
| **Working set** | The set of distinct pages used in the last Δ references |
| **WSSᵢ** (working set size) | How many pages are in process i's working set |
| **D = Σ WSSᵢ** | Total demand for frames: the sum of all processes' working set sizes |
| **m** | Total number of frames available in RAM |

**The rule:**
- UIC notes: "If D exceeds the total number of available frames, then at least one process is thrashing". So if **D > m**, the OS **suspends a process** (swaps it out) and gives its frames to the others.
- UIC notes: "If D is significantly less than the currently available frames, then additional processes can be launched."
- The model is based on the **principle of locality** (Testbook MCQ; GATE 1990 match: working set ↔ principle of locality).

**Choosing Δ:** too small → misses pages of the current locality; too large → also keeps pages no longer in use.

**Example 1 (Testbook):** reference string 1, 2, 3, 1, 4, 2, 3, 5; window 4. The last 4 references are 4, 2, 3, 5 → working set = **{2, 3, 4, 5}**, WSS = 4.

**Example 2 (effect of Δ):** references at t = 1…12: `1 2 3 1 2 3 7 8 7 8 7 8`. The current locality at t = 12 is {7, 8}.

| Δ | References in the window | Working set at t = 12 | Comment |
|---|---|---|---|
| 1 | 8 | {8} | Too small: misses page 7 |
| 4 | 7 8 7 8 | {7, 8} | Just right |
| 8 | 2 3 7 8 7 8 7 8 | {2, 3, 7, 8} | Too large: keeps old pages 2, 3 |

**Example 3 (D vs m):** three processes with WSS 4, 5 and 3; RAM has m = 10 frames.
```
D = 4 + 5 + 3 = 12  >  m = 10   → at least one process thrashes
Suspend P2 (WSS 5):  D = 4 + 3 = 7  ≤  10   → no thrashing
(If m were 15: D = 12 ≤ 15 → fine, 3 frames spare for a new small process)
```
🎯 Read once: keeping an exact working set is costly; UIC notes describe an approximation using a timer interrupt and reference bits.

### 3.5 Worked numerical: GATE CSE 1992 (5 marks) 🎯
> "Let the page reference and the working set window be c c d b c e c e a d and 4, respectively. The initial working set at time t = 0 contains the pages {a, d, e}, where a was referenced at time t = 0, d was referenced at time t = −1, and e was referenced at time t = −2. Determine the total number of page faults and the average number of page frames used by computing the working set at each reference."

**Rule:** memory holds exactly the working set (pages used in the last 4 references). A reference is a **page fault** if its page is **not** in the working set just before it.

| t | Page | Window (t−3 … t) | Working set after | Size | Result |
|---|---|---|---|---|---|
| 1 | c | e d a c | {a, c, d, e} | 4 | **fault** (c not in {a, d, e}) |
| 2 | c | d a c c | {a, c, d} | 3 | hit |
| 3 | d | a c c d | {a, c, d} | 3 | hit |
| 4 | b | c c d b | {b, c, d} | 3 | **fault** |
| 5 | c | c d b c | {b, c, d} | 3 | hit |
| 6 | e | d b c e | {b, c, d, e} | 4 | **fault** |
| 7 | c | b c e c | {b, c, e} | 3 | hit |
| 8 | e | c e c e | {c, e} | 2 | hit |
| 9 | a | e c e a | {a, c, e} | 3 | **fault** |
| 10 | d | c e a d | {a, c, d, e} | 4 | **fault** |

```
Page faults: t = 1, 4, 6, 9, 10              → 5
Average frames = (4+3+3+3+3+4+3+2+3+4) ÷ 10 = 32 ÷ 10 = 3.2
```
Checked with a small working-set simulator and by hand. GATE Overflow's best answer (80 votes) gives the same **5 faults and 3.2 frames**. One answer site (examside) shows "4" and "4" with no working; we did not follow it, because the table above gives 5 and 3.2.

### 3.6 Page-fault frequency (PFF) control 🟡
A more direct method: watch each process's **page-fault rate**. UIC notes: "If the page-fault rate exceeds a certain upper bound then that process needs more frames, and if it is below a given lower bound, then it can afford to give up some of its frames to other processes."
```
 page-fault rate
      ▲
      │   too many faults → GIVE more frames
 ─────┼───────────────────────── upper bound
      │   OK zone → leave it alone
 ─────┼───────────────────────── lower bound
      │   very few faults → TAKE some frames away
```
If a process needs more frames but **none are free**, the OS **suspends** (swaps out) a process and shares its frames (GeeksforGeeks).

### 3.7 Local vs global page replacement 🟡
- **Global replacement:** the victim page can belong to **any** process. A thrashing process can **steal** frames from others, so they start thrashing too.
- **Local replacement:** a process replaces only **its own** pages. UIC notes: "Local page replacement policies can prevent one thrashing process from taking pages away from other processes, but it still tends to clog up the I/O queue".
- UIC notes: "Global page replacement is overall more efficient, and is the more commonly used approach."

### 3.8 All the fixes 🔴
| Fix | How it helps |
|---|---|
| **Reduce the degree of multiprogramming**: suspend / swap out a process (medium-term scheduler, Lesson 9) | Fewer processes share the frames, so each gets enough. OSTEP calls not running some processes **admission control**: "it is sometimes better to do less work well than to try to do everything at once poorly". |
| **Working-set model** | Keep each process's working set in RAM; if D > m, suspend a process |
| **Page-fault frequency** | Keep each process's fault rate between an upper and a lower bound |
| **Local page replacement** | Stops one thrashing process from stealing others' frames (limits the spread; does not cure it) |
| **Add more RAM** | More frames → fewer page faults (GATE 2005) |
| Better page replacement (e.g. LRU instead of FIFO) | Listed by some prep sites. It can lower faults a little, but if frames are fewer than the locality, even LRU faults on every reference (Section 3.3). Not a real cure. |

⚠️ The wrong move: **admitting more processes because the CPU looks idle.**

---

## 4. Real-world example 🟡

**A laptop with little RAM and many browser tabs and apps open** (a simple picture, not an exact model of any one OS):
```
 Few tabs open           Many tabs + apps open
 ─────────────           ─────────────────────
 Working sets fit        Working sets don't fit (D > m)
 Few page faults         Page fault after page fault
 Fast, smooth            Very slow, disk busy all the time
```
- Wikipedia: the situation "can continue indefinitely until the user closes some running applications".
- **Closing tabs and apps** = lowering the degree of multiprogramming. **Adding RAM** = more frames.

---

## 5. Practical relevance: why a software engineer cares
- **Production incident** (igmguru scenario question): "Your e-commerce application slows down heavily during peak traffic and monitoring shows very high page fault rates". The answer there: this is thrashing; check working set sizes, reduce the degree of multiprogramming (fewer processes / concurrent jobs), add RAM or tune replacement, and reduce the application's memory use.
- **Linux `vmstat`** (man7.org: "Report virtual memory statistics") shows `si` ("Amount of memory swapped in from disk") and `so` ("Amount of memory swapped to disk"), plus `wa` ("Time spent waiting for IO"). If `si`/`so` stay high and `wa` is high while the CPU does little real work, the machine is paging heavily. (More Linux in Lesson 35.)
- **Linux out-of-memory killer:** OSTEP: "some versions of Linux run an out-of-memory killer when memory is oversubscribed"; it "chooses a memory-intensive process and kills it". It works, but it may kill something important.
- **Your own code:** Wikipedia notes thrashing may happen when a program "randomly accesses huge data structures": its working set is large. Good locality (working through data in order, small loops) means fewer page faults.

---

## 6. Important differences

### 6.1 Local vs global page replacement 🟡
| Point | Local replacement | Global replacement |
|---|---|---|
| Victim page comes from | Only the faulting process's own frames | Any process's frames |
| Frames per process | Fixed while it runs | Can grow or shrink |
| Thrashing | Stays inside one process (but still clogs the disk queue) | Can spread to other processes |
| Use | More predictable per-process performance | More efficient overall; the more common approach (UIC notes) |

### 6.2 Working-set model vs page-fault frequency 🟡
| Point | Working-set model | Page-fault frequency (PFF) |
|---|---|---|
| What it watches | Pages used in the last Δ references | Each process's page-fault rate |
| Decision | If D = Σ WSS > m → suspend a process | Rate > upper bound → add frames; rate < lower bound → remove frames |
| Cost | Tracking the window is costly (approximated with reference bits) | More direct: the fault rate is easy to measure (UIC notes) |
| Both | Testbook MCQ: both techniques can keep the system thrashing-free | |

### 6.3 Thrashing vs deadlock vs starvation 🔴 (MCQ trap)
| Point | Thrashing | Deadlock (Lesson 22) | Starvation (Lesson 15) |
|---|---|---|---|
| What happens | Processes spend most of their time waiting for pages | Processes wait for each other forever | One process waits a very long time while others keep going |
| Cause | Too few frames for the active pages | The 4 conditions, e.g. Circular wait | Unfair scheduling, e.g. low priority |
| System busy? | Yes: the disk is busy paging, the CPU is idle | The stuck processes do nothing | Yes, with other work |
| Fix | Fewer processes / more frames | Prevention, avoidance, detection | Aging |

---

## 7. Interview preparation 🎯

### ✅ Interview definition (say it like this)
> "Thrashing is a situation in a virtual-memory system where the operating system spends more time paging, that is, moving pages between RAM and the disk, than actually executing processes. It happens when processes don't have enough frames for the pages they are actively using, so page faults happen again and again."

### 🗣️ 30-second answer (what causes it and how to fix it)
> "Thrashing happens when the degree of multiprogramming is too high. Each process gets fewer frames than its current locality, so it page-faults continuously and spends most of its time waiting for the disk. CPU utilization drops, and an old-style scheduler that sees the idle CPU admits even more processes, which makes it worse. If you plot CPU utilization against the degree of multiprogramming, it rises, reaches a peak and then falls sharply: that fall is thrashing. To fix it, we reduce the degree of multiprogramming by suspending or swapping out processes, use the working-set model so each process keeps its working set in memory, or use page-fault frequency control with upper and lower bounds. Local page replacement limits it to one process, and adding RAM also helps."

### ❓ Most asked questions + short answers
1. **What is thrashing?** (GeeksforGeeks Q6; IndiaBix Q4) → The OS spends more time handling page faults (paging) than executing processes. CPU utilization drops, the disk is busy all the time.
2. **What is thrashing, and what causes it to occur?** (Unstop, Advanced) → Too many processes for the frames → each gets fewer frames than its working set → continuous faults → waiting → CPU idle → old scheduler adds more → worse.
3. **How does thrashing affect system performance?** (placementpreparation.io Q28) → Throughput collapses: CPU mostly idle, processes mostly waiting, disk saturated, very slow response.
4. **How can thrashing be minimized?** (igmguru) → Reduce the degree of multiprogramming (suspend / swap out), working-set model, page-fault frequency, local replacement (limits spread), more RAM.
5. **What is the working-set model?** → Working set = distinct pages used in the last Δ references. Keep it in memory. If D = Σ WSS > m, suspend a process; if D is well below m, start more.
6. **What is locality of reference and why does it matter?** (GeeksforGeeks Q80, Q88) → A program reuses the same small group of pages for a while. If its frames hold that group, faults are rare; if not, it thrashes.
7. **Explain the CPU utilization vs degree of multiprogramming graph.** → Rises, peaks, then falls sharply = thrashing. Fix: move left (fewer processes).

### 🔁 Follow-up questions
- **How is swapping related to thrashing?** (Unstop Intermediate: "Explain swapping in memory management.") → Swapping moves whole processes between RAM and disk. Unstop warns too much swapping can cause thrashing. But a planned swap-out (medium-term scheduler) is also the cure: fewer processes, more frames each.
- **What is page-fault frequency control?** → Keep each fault rate between bounds: above upper → more frames; below lower → fewer frames; none free → suspend a process.
- **Local or global replacement: which stops the spread?** → Local. It still clogs the disk queue. Global is more common (more efficient overall).
- **Will FIFO → LRU stop thrashing?** → Not really: with fewer frames than the locality, even LRU faults on every reference (GATE 1991).
- **The CPU is idle. Why not add processes?** → It is idle because of paging, not lack of work. More processes = fewer frames each = more faults.
- **In which state does a thrashing process spend most of its time?** (ISRO SDSC 2024) → Blocked (Waiting), waiting for pages from the disk.

### ⚠️ Common mistakes
- "Thrashing means the CPU is overloaded." ❌ The **CPU is mostly idle**; the **disk** is overloaded with paging.
- "Fix thrashing by increasing the degree of multiprogramming." ❌ **Decrease** it.
- Mixing up thrashing and deadlock: in thrashing processes still run, slowly; in deadlock they wait for each other forever.
- "A faster CPU fixes thrashing." ❌ The bottleneck is frames and disk I/O (Testbook MCQ).
- Working-set numericals: a page is a hit only if it was in the working set **just before** the reference.
- "Local replacement cures thrashing." ❌ It only stops the spread.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CSE 1997:** "Thrashing" (A) reduces page I/O (B) decreases the degree of multiprogramming (C) implies excessive page I/O (D) improves the system performance → **(C)**.
- **GATE CSE 1997:** "Locality of reference implies that the page reference being made by a process" → **is likely to be to one of the pages used in the last few page references**.
- **GATE CSE 1995:** "The principle of locality justifies the use of" → **Cache Memory**.
- **GATE CSE 1991 (True/False):** "The LRU page-replacement policy may cause thrashing for some type of programs." → **True**.
- **GATE CSE 1992 (5 marks):** working set, window 4, c c d b c e c e a d → **5 page faults, 3.2 frames on average** (Section 3.5).
- **GATE CSE 2005:** "Increasing the RAM of a computer typically improves performance because" → **Fewer page faults occur**.
- **GATE CSE 1990 (match):** Working set ↔ **Principle of locality** (also Critical region ↔ Mutual exclusion, Wait/Signal ↔ Hoare's monitor, Deadlock ↔ Circular wait).
- **IBPS SO IT Officer Mains 2023 (memory-based paper, Adda247):** the condition where the system spends more time swapping data between RAM and the hard drive than executing tasks → **Thrashing** (other options: deadlock, starvation, fragmentation, bottleneck).
- **ISRO SDSC 2024 (Scientific Assistant):** a process with low memory allocation and a high page fault rate spends a lot of time in the → **Blocked state**.
- **ISRO 2013:** "Which of the following are the likely causes of thrashing?" The answer accepted on GATE Overflow is "Page size was very small" (very small pages → many more pages per locality → more faults). Some commenters argued for "too many users"; textbooks give too many processes for the frames as the main cause.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/31-thrashing/) | The vicious cycle, the CPU utilization graph, locality and working sets, the GATE 1992 numerical step by step, page-fault frequency, local vs global replacement, all the fixes. |
| [Gate Smashers: L-5.16: What is Thrashing \| Operating System (YouTube)](https://www.youtube.com/watch?v=IyWaK8pbN6A) | Short lecture on thrashing and the CPU utilization vs degree of multiprogramming graph. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: working set model thrashing](https://www.youtube.com/results?search_query=working+set+model+thrashing+operating+system) | This is a **search link**, not one specific video. Pick a short one from a known channel. |
| [GeeksforGeeks: Techniques to handle Thrashing](https://www.geeksforgeeks.org/operating-systems/techniques-to-handle-thrashing/) | Text: causes, locality model, working-set model (D = Σ WSS vs m), page-fault frequency. |
| [UIC course notes: Virtual Memory (based on Silberschatz)](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html) | Sections 9.5–9.6: local vs global, cause of thrashing, locality, working set, page-fault frequency. |
| [OSTEP: Beyond Physical Memory: Policies (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf) | Section 22.11 Thrashing: admission control and the Linux out-of-memory killer. Optional. |

---

## 10. Quick revision
1. **Thrashing** = more time **paging** than **executing**. Symptoms: CPU utilization low, page faults and disk I/O very high.
2. **Cause:** too many processes → too few frames each (fewer than the locality) → faults → waiting → CPU idle → old scheduler adds more → worse.
3. **Graph:** CPU utilization rises with the degree of multiprogramming, peaks, then **falls sharply** = thrashing. Fix = move left.
4. **Working set** = pages used in the last Δ references; **D = Σ WSS**; if **D > m**, suspend a process. **PFF**: above the upper bound → more frames; below the lower bound → fewer.
5. **Fixes:** reduce the degree of multiprogramming (suspend / swap out: medium-term scheduler), working set, PFF, local replacement (limits spread), more RAM.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Next: Lesson 32: File Systems & Allocation Methods** (Module 7 starts: files, directories, and how a file's blocks are placed on the disk).
