<!-- Folder: Lesson 30 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why page replacement? RAM is full and a page fault happens | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#why) |
| 2. FIFO, frame by frame: 20 requests, 3 frames | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#fifo) |
| 3. Belady's anomaly: more frames, MORE faults (FIFO) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#belady) |
| 4. Optimal (OPT), frame by frame: look into the future | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#optimal) |
| 5. LRU, frame by frame: look into the past | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#lru) |
| 6. Compare: same string, three algorithms | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#compare) |
| 7. LRU in a real OS: reference bit, clock (second chance), dirty bit | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#approx) |
| 📋 **Question bank: 66 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/questions.html) |
| 🧪 Check your own answer (full FIFO / LRU / Optimal table for any reference string) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#checker) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/#practice) |

📄 Text versions: [questions.md](questions.md) (all 66 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** frames start empty and every miss is a page fault, including the first loads into empty frames (unless a question says pages are already loaded). FIFO removes the page loaded earliest, LRU the page used longest ago, Optimal the page needed farthest in the future (never used again = farthest; tie → the page loaded earliest, which does not change the fault count). Every frame table, animation and answer was checked with a small Node simulator and by hand. Textbook string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with 3 frames: FIFO 15, LRU 12, Optimal 9. Belady's string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with FIFO: 9 faults (3 frames) vs 10 (4 frames).

---

# Lesson 30: Page Replacement: FIFO, LRU, Optimal 🔴 MUST LEARN

## 0. In one line
When a **page fault** happens and **every frame is full**, the OS must throw out one page (the **victim**) to make room. **FIFO** throws out the page that came in **first**, **Optimal** throws out the page that will be needed **farthest in the future** (fewest faults, but it needs to know the future), and **LRU** throws out the page used **longest ago**. The goal of every algorithm: the **fewest page faults**.

> **Quick recall (Lesson 29, 3 lines):** with **virtual memory**, a process runs with only some of its **pages** in RAM (page = fixed-size block of the process; **frame** = same-size slot in RAM, Lesson 27). **Demand paging** loads a page only when it is first needed. If the CPU asks for a page whose page-table entry is marked **invalid** (valid–invalid bit), a **page fault** happens and the OS loads the page from disk. Faults are very slow (a disk read), so the **effective access time** grows quickly with the page fault rate p.
>
> **Today's question:** the OS must load the page, but **all frames are full**. Which page should it throw out?

---

## 1. What is it? 🔴

**Page replacement** = choosing which page in memory to remove (the **victim**) when a page fault occurs and **no frame is free**, so the needed page can take its frame. The rule that picks the victim is the **page replacement algorithm**.

GeeksforGeeks: a replacement algorithm is needed when "a page fault occurs and no free page frame is available".

### The words used in every numerical 🔴
| Term | Meaning |
|---|---|
| **Reference string** | The pages the process asks for, in order. Example: 7, 0, 1, 2, 0, 3, … |
| **Frames** (allocated to the process) | How many pages of this process can be in RAM at once (usually 3 or 4 in questions) |
| **Page hit** | The requested page is already in a frame. Nothing moves. |
| **Page fault** | The requested page is not in a frame, so it must be loaded |
| **Victim** | The page thrown out to make room |
| **Hit ratio** | hits ÷ total requests |
| **Page fault rate** | faults ÷ total requests (hits + faults = total) |

✅ **Counting rule used in this course:** the frames start **empty**, and loading a page into an empty frame **counts as a page fault**. GeeksforGeeks, Testbook and the GATE answers all count these. OSTEP (a free OS textbook) calls them **compulsory** or **cold-start** misses.
⚠️ If a question says some pages are **already in memory**, or says "excluding the initial loads", follow the question.

---

## 2. Why do we need it? 🟡

- A process usually has **more pages than frames**. Demand paging keeps only some pages in RAM, so sooner or later a fault happens when all frames are full.
- Every fault means a **slow disk read**. OSTEP's example assumes about **100 nanoseconds** for a memory access and about **10 milliseconds** for a disk access: a fault is about **100,000 times slower**.
- A **bad victim** (a page needed again soon) causes another fault right away. A **good victim** (a page not needed for a long time) saves faults.
- So the goal is simple: **choose the victim that keeps page faults lowest**.

---

## 3. How does it work?

### 3.0 What the OS does on a page fault when no frame is free 🟡
(Steps as in the UIC course notes, based on Silberschatz.)
1. Find the needed page on the disk.
2. Look for a free frame. **None?** Run the page replacement algorithm to choose a **victim**.
3. If the victim was **modified** (its **dirty bit** is 1), write it back to the disk first. A clean victim is just dropped.
4. Read the needed page into the freed frame. Update the page table (the victim's entry becomes invalid).
5. Restart the instruction that caused the fault.

```
 CPU asks for page 2
        │
   in a frame? ──yes──► PAGE HIT (fast)
        │ no
   PAGE FAULT
        │
   free frame? ──yes──► load page 2 there
        │ no
   choose VICTIM (FIFO / LRU / Optimal)
        │
   victim dirty? ──yes──► write it to disk first
        │
   load page 2 into the victim's frame → update page table → restart
```

### 3.1 How to solve ANY page replacement numerical (5 steps) 🔴
1. Draw a table: one **column per request**, one **row per frame**, plus a Hit/Fault row (and an "Out" row for the victim).
2. Go left to right. Page already in a frame → **H** (copy the column as it is).
3. Not in a frame → **F**. If a frame is empty, put the page there.
4. All frames full → choose the victim by the rule:
   - **FIFO** = the page loaded **earliest**
   - **LRU** = the page used **longest ago** (look back)
   - **Optimal** = the page whose next use is **farthest away**, or that is **never used again** (look ahead)
   The new page takes the victim's frame.
5. Count the F's. Fault rate = faults ÷ total; hit ratio = hits ÷ total. **Check: hits + faults = total.**

In the tables below, **bold** = the page loaded in that column; "Out" = the victim.

---

### 3.2 FIFO: First In First Out 🔴

**Rule:** keep the pages in a **queue** in the order they were loaded. When memory is full, the victim is the page at the front: the **oldest** one. A **hit does not change the queue**.

**Solved example** (the textbook string from Silberschatz): 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 with **3 frames**.

| Request | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 | 1 | 2 | 0 | 1 | 7 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | **7** | 7 | 7 | **2** | 2 | 2 | 2 | **4** | 4 | 4 | **0** | 0 | 0 | 0 | 0 | 0 | 0 | **7** | 7 | 7 |
| F2 |  | **0** | 0 | 0 | 0 | **3** | 3 | 3 | **2** | 2 | 2 | 2 | 2 | **1** | 1 | 1 | 1 | 1 | **0** | 0 |
| F3 |  |  | **1** | 1 | 1 | 1 | **0** | 0 | 0 | **3** | 3 | 3 | 3 | 3 | **2** | 2 | 2 | 2 | 2 | **1** |
| Hit/Fault | **F** | **F** | **F** | **F** | H | **F** | **F** | **F** | **F** | **F** | **F** | H | H | **F** | **F** | H | H | **F** | **F** | **F** |
| Out |  |  |  | 7 |  | 0 | 1 | 2 | 3 | 0 | 4 |  |  | 2 | 3 |  |  | 0 | 1 | 2 |

Step by step (key moments):
- Requests 1–3 (7, 0, 1): empty frames → **3 faults** (they count).
- Request 4 (page 2): memory full. Came in: 7 at 1, 0 at 2, 1 at 3 → oldest = **7 out**. Request 5 (0): **hit**.
- Request 6 (page 3): the oldest is now **0** → 0 out, even though we just used it. Request 7 is 0 again → fault (1 out). FIFO only knows **when** a page came in, not **how often** it is used.
- Requests 8–11 (4, 2, 3, 0): each one is a fault, each time the oldest goes out (2, 3, 0, 4).
- Requests 12–13 (3, 2): hits. Requests 14–15 (1, 2): faults (out 2, then 3). Requests 16–17 (0, 1): hits.
- Requests 18–20 (7, 0, 1): faults (out 0, 1, 2).

**Result: 15 page faults, 5 hits.** Fault rate = 15/20 = **0.75** (75%). Hit ratio = 5/20 = 0.25.

| ✅ Pros | ❌ Cons |
|---|---|
| Simplest: just a queue | Can throw out a heavily used page (it only looks at arrival order) |
| Very low overhead (nothing to update on a hit) | Usually the most faults of the three |
| | Suffers from **Belady's anomaly** (next) |

---

### 3.3 Belady's anomaly 🔴 (asked by name)

**Belady's anomaly** = for some reference strings, **increasing the number of frames increases the number of page faults**. GeeksforGeeks: "increasing the number of page frames can unexpectedly increase the number of page faults". It was found by László Bélády and colleagues in 1969 (OSTEP cites it as [BNS69]).

**Classic string:** 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 with FIFO.

**3 frames → 9 faults**

| Request | 1 | 2 | 3 | 4 | 1 | 2 | 5 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | **1** | 1 | 1 | **4** | 4 | 4 | **5** | 5 | 5 | 5 | 5 | 5 |
| F2 |  | **2** | 2 | 2 | **1** | 1 | 1 | 1 | 1 | **3** | 3 | 3 |
| F3 |  |  | **3** | 3 | 3 | **2** | 2 | 2 | 2 | 2 | **4** | 4 |
| Hit/Fault | **F** | **F** | **F** | **F** | **F** | **F** | **F** | H | H | **F** | **F** | H |
| Out |  |  |  | 1 | 2 | 3 | 4 |  |  | 1 | 2 |  |

**4 frames → 10 faults** (one frame more, one fault more!)

| Request | 1 | 2 | 3 | 4 | 1 | 2 | 5 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | **1** | 1 | 1 | 1 | 1 | 1 | **5** | 5 | 5 | 5 | **4** | 4 |
| F2 |  | **2** | 2 | 2 | 2 | 2 | 2 | **1** | 1 | 1 | 1 | **5** |
| F3 |  |  | **3** | 3 | 3 | 3 | 3 | 3 | **2** | 2 | 2 | 2 |
| F4 |  |  |  | **4** | 4 | 4 | 4 | 4 | 4 | **3** | 3 | 3 |
| Hit/Fault | **F** | **F** | **F** | **F** | H | H | **F** | **F** | **F** | **F** | **F** | **F** |
| Out |  |  |  |  |  |  | 1 | 2 | 3 | 4 | 5 | 1 |

**Why does it happen?** Look right after the 7th request (page 5):
- 3 frames hold **{1, 2, 5}**
- 4 frames hold **{2, 3, 4, 5}** → page **1 is missing from the bigger memory**!

So the next request for page 1 is a hit with 3 frames but a fault with 4. FIFO decides only by arrival order, so the bigger memory does not always contain what the smaller memory has.

- **Who suffers:** FIFO, and also **Second Chance** and **Random** (GeeksforGeeks; GATE 2017 says Random does).
- **Never:** LRU and Optimal, because they are **stack algorithms** (section 3.6).
- ⚠️ Not every string shows it. It means more frames **can** give more faults with FIFO; for most strings more frames still help.

---

### 3.4 Optimal (OPT): look into the future 🔴

**Rule:** replace the page that **will not be used for the longest time in the future**. For each page in memory, find its **next use** in the rest of the string; the farthest one is the victim. A page **never used again** is the best victim. Also called **OPT**, **MIN** or **Belady's algorithm** (OSTEP: Belady "originally called it MIN").

**Same string, 3 frames:**

| Request | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 | 1 | 2 | 0 | 1 | 7 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | **7** | 7 | 7 | **2** | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | **7** | 7 | 7 |
| F2 |  | **0** | 0 | 0 | 0 | 0 | 0 | **4** | 4 | 4 | **0** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| F3 |  |  | **1** | 1 | 1 | **3** | 3 | 3 | 3 | 3 | 3 | 3 | 3 | **1** | 1 | 1 | 1 | 1 | 1 | 1 |
| Hit/Fault | **F** | **F** | **F** | **F** | H | **F** | H | **F** | H | H | **F** | H | H | **F** | H | H | H | **F** | H | H |
| Out |  |  |  | 7 |  | 1 |  | 0 |  |  | 4 |  |  | 3 |  |  |  | 2 |  |  |

Key decisions:
- Request 4 (page 2): next use → 7 at 18, 0 at 5, 1 at 14 → **7** is farthest → out.
- Request 6 (page 3): next use → 2 at 9, 0 at 7, 1 at 14 → **1** out.
- Request 8 (page 4): next use → 2 at 9, 0 at 11, 3 at 10 → **0** out.
- Request 11 (page 0): **4 is never used again** → 4 out.
- Request 14 (page 1): **3 is never used again** → 3 out.
- Request 18 (page 7): **2 is never used again** → 2 out.

**Result: 9 page faults, 11 hits** (FIFO made 15). Hit ratio = **11/20**.

- **Lowest possible:** no algorithm can make fewer faults on any reference string (OSTEP: it "leads to the fewest number of misses overall").
- **Cannot be built:** the OS would need to know the future requests. UIC notes: "OPT cannot be implemented in practice, because it requires foretelling the future". So it is used as a **benchmark**: "how close does my algorithm get to optimal?"
- **Tie rule (this course):** if two or more pages are never used again, removing any of them gives the **same fault count**; we remove the one loaded earliest. Your table may show different frame contents, but the same total.

---

### 3.5 LRU: Least Recently Used, look into the past 🔴

**Rule:** replace the page that has **not been used for the longest time**. For each page in memory, find its **last use**; the oldest last use is the victim. Every **hit updates** that page's last use.

**Idea:** programs tend to reuse pages they used recently (**locality of reference**), so the recent past is a good guess for the near future. LRU is "Optimal looking backwards".

**Same string, 3 frames:**

| Request | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | 0 | 3 | 2 | 1 | 2 | 0 | 1 | 7 | 0 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F1 | **7** | 7 | 7 | **2** | 2 | 2 | 2 | **4** | 4 | 4 | **0** | 0 | 0 | **1** | 1 | 1 | 1 | 1 | 1 | 1 |
| F2 |  | **0** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | **3** | 3 | 3 | 3 | 3 | 3 | **0** | 0 | 0 | 0 | 0 |
| F3 |  |  | **1** | 1 | 1 | **3** | 3 | 3 | **2** | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | **7** | 7 | 7 |
| Hit/Fault | **F** | **F** | **F** | **F** | H | **F** | H | **F** | **F** | **F** | **F** | H | H | **F** | H | **F** | H | **F** | H | H |
| Out |  |  |  | 7 |  | 1 |  | 2 | 3 | 0 | 4 |  |  | 0 |  | 3 |  | 2 |  |  |

Key decisions:
- Request 4 (page 2): last used → 7 at 1, 0 at 2, 1 at 3 → **7** out.
- Request 6 (page 3): last used → 2 at 4, 0 at 5, 1 at 3 → **1** out. (FIFO threw out 0 here and faulted on the next request; LRU kept 0 → hit.)
- Requests 8–11 (4, 2, 3, 0): a bad stretch, all faults (out 2, 3, 0, 4). Looking back is only a guess.
- Request 14 (page 1): out 0. Request 16 (page 0): out 3. Request 18 (page 7): out 2.

**Result: 12 page faults, 8 hits.** Between FIFO (15) and Optimal (9). The UIC notes give the same three totals for this string: FIFO 15, Optimal 9, LRU 12.

⚠️ **Most common mistake:** using the **load time** instead of the **last-use time**. That turns LRU into FIFO.

---

### 3.6 Same string, three algorithms: compare 🔴

| String (3 frames, empty at start) | FIFO | LRU | Optimal | Source |
|---|---|---|---|---|
| 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1 | 15 | 12 | **9** | UIC notes / Silberschatz; Testbook |
| 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 | 9 | **10** ⚠️ | **7** | Testbook comprehension |
| 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 | 6 | **9** ⚠️ | **5** | GATE 2012 |

- **Optimal ≤ every other algorithm**, always. That is the only rule that never fails.
- **LRU is usually better than FIFO, but not always** (rows 2 and 3). Never write "LRU always gives fewer faults than FIFO".

**Stack algorithms 🎯 (why LRU and Optimal never show Belady's anomaly):** for a **stack algorithm**, the pages kept with N frames are always also kept with N + 1 frames (GeeksforGeeks: "Pages in memory with N frames will always be a subset of those with N+1 frames"). So every hit with N frames is also a hit with N + 1 frames, and more frames can **never** mean more faults. UIC notes: LRU and OPT "belong to a class of page-replacement algorithms called stack algorithms, which can never exhibit Belady's anomaly".
- Check on Belady's string after the 7th request: LRU keeps {1, 2, 5} with 3 frames and {1, 2, 4, 5} with 4 frames ✔ (inside). FIFO keeps {1, 2, 5} and {2, 3, 4, 5} ✖ (not inside).
- LRU on Belady's string: 10 faults (3 frames) → 8 (4 frames). Optimal: 7 → 6. Both go down.

---

### 3.7 LRU in a real OS: counters, stack, reference bit, clock 🟡 (🎯 details)

**Exact LRU, two textbook ways:**
- **Counters / time stamps:** every memory access stores the current time in that page's entry; the victim is the page with the smallest time.
- **Stack (doubly linked list):** every time a page is used, move it to the top; the page at the **bottom** is the LRU page.
- Both need work on **every memory access**, not just on faults. OSTEP: "the system has to do some accounting work on every memory reference". Too costly → real systems **approximate** LRU.

**Reference bit (use bit):** the hardware keeps one bit per page and sets it to **1** whenever the page is used; the OS clears it.

**Clock / Second Chance algorithm** 🎯 (UIC notes: "essentially a FIFO, except the reference bit is used to give pages a second chance"):
```
             [7 | R=1]  ◄── the hand starts here
   [5 | R=1]             [2 | R=0]          (pages in a circle, clockwise 7 → 2 → 9 → 5)
             [9 | R=1]

 Page 4 is needed and memory is full:
   hand at 7: R = 1 → clear it to 0, move on   (second chance)
   hand at 2: R = 0 → VICTIM → page 4 takes this frame (its R = 1)
```
- Bit 1 → clear it to 0 and move on. Bit 0 → that page is the victim.
- If every bit is 1, the hand goes all the way round clearing all bits, and then it acts like **FIFO**.
- ⚠️ Numerical versions of clock use different conventions (bit set on load or not, where the hand stops). If you ever get one, follow the question's rules.

### 3.8 Dirty (modify) bit 🟡
- Set to 1 when a page is **written** (changed) in RAM.
- Victim **clean** (0): the disk already has the same copy → just reuse the frame.
- Victim **dirty** (1): write it back to disk first → an extra slow disk write.
- So **only dirty pages are written back**. GATE 1997: the dirty bit "helps avoid unnecessary writes on a paging device". OSTEP: some systems prefer to evict clean pages over dirty ones.

### 3.9 Other algorithms (one line each) 🎯
| Algorithm | Victim |
|---|---|
| **LFU** (Least Frequently Used) | The page with the **lowest** use count (UIC notes) |
| **MFU** (Most Frequently Used) | The page with the **highest** use count (UIC notes) |
| **MRU** (Most Recently Used) | The page used most recently (appears as an MCQ option) |
| **Random** | Any page at random; can show Belady's anomaly (GATE 2017) |

---

## 4. Real-world example 🟡

**Study desk with room for 3 books.** The shelf is the disk; the books are pages. To bring a 4th book, one must go back:
- **FIFO:** put back the book you brought to the desk **first**.
- **LRU:** put back the book you have **not opened for the longest time**.
- **Optimal:** put back the book you **will not need for the longest time** from now. You would need to know your future study plan, which is why no real OS can do it.

---

## 5. Practical relevance: why a software engineer cares
- **Real operating systems use LRU approximations.** Linux divides its page cache into "active" and "inactive" LRU-ordered lists (Wikipedia), and the kernel documentation describes a "multi-gen LRU": "an alternative LRU implementation that optimizes page reclaim".
- **The LRU cache coding problem:** build a cache with fixed capacity where `get` and `put` both run in O(1). Use a **hash map** (key → node) plus a **doubly linked list** in recency order; evict from the tail (GeeksforGeeks LRU cache page). Same rule as LRU page replacement.
- **Anywhere a small fast store sits in front of a big slow store** (RAM in front of disk, a cache in front of a database), someone must decide what to evict. The same three ideas come back: oldest, least recent, needed latest.
- **More RAM usually helps**, because more frames → fewer page faults (a Testbook MCQ asks exactly this). Belady's anomaly is the rare FIFO exception. Too few frames can make a process fault all the time: that is **thrashing**, Lesson 31.

---

## 6. Important differences 🔴

| Point | FIFO | LRU | Optimal (OPT) |
|---|---|---|---|
| Victim | Page loaded **earliest** | Page used **longest ago** | Page needed **farthest in the future** (or never) |
| Looks at | Arrival order | The past | The future |
| Can a real OS run it? | Yes (a queue) | Yes, but costly → approximated (clock) | **No** (needs the future) |
| Page faults | Usually the most | Usually close to Optimal | **The minimum possible** |
| Belady's anomaly? | **Possible** | Never (stack algorithm) | Never (stack algorithm) |
| Our 20-request string, 3 frames | 15 | 12 | 9 |
| Used for | Simplicity | Real systems (as clock / LRU lists), caches | Benchmark for comparison |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Page replacement is what the OS does when a page fault occurs and no frame is free: it chooses a victim page in memory, writes it back to disk if it is dirty, and loads the needed page into that frame. The goal is the fewest page faults. FIFO replaces the oldest page, LRU replaces the page not used for the longest time, and Optimal replaces the page that will not be used for the longest time in the future."

### 🗣️ 30-second answer
> "When RAM is full and a process needs a page that is not in memory, the OS must evict a page. FIFO evicts the page that came in first; it is simple but can throw out a heavily used page, and it suffers from Belady's anomaly, where giving more frames can increase page faults, for example 9 faults with 3 frames but 10 with 4 frames. Optimal evicts the page needed farthest in the future; it gives the minimum faults but needs future knowledge, so it is only a benchmark. LRU evicts the least recently used page; it uses the past to predict the future, is usually close to optimal and has no Belady's anomaly, because it is a stack algorithm. Exact LRU is costly, so real systems approximate it with a reference bit, as in the clock or second-chance algorithm."

### ❓ Most asked questions
**Q1. What do you mean by page replacement?** (BosscoderAcademy interview list)
On a page fault with no free frame, the OS picks a victim page, writes it back if dirty, and loads the needed page into its frame. The algorithm that picks the victim should minimise page faults.

**Q2. What is Belady's anomaly?** (GeeksforGeeks interview list, Q98; BosscoderAcademy)
More frames can cause more page faults for some reference strings. Seen in FIFO (also Second Chance, Random), never in LRU or Optimal. Example: 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5 → 9 faults with 3 frames, 10 with 4.

**Q3. What is FIFO page replacement? Give an example.** (BosscoderAcademy)
Replace the oldest page (loaded first), using a queue. Example: 1, 3, 0, 3, 5, 6, 3 with 3 frames → 6 faults (GeeksforGeeks example: 1, 3, 0 fault; 3 hit; 5 replaces 1; 6 replaces 3; 3 replaces 0).

**Q4. Why is LRU better than FIFO?** (BosscoderAcademy)
LRU considers how recently a page was used, so it keeps pages in active use; FIFO may evict a page used all the time. Usually fewer faults (15 vs 12 on the textbook string), but **not always**: on Belady's string with 3 frames FIFO makes 9 and LRU 10.

**Q5. Why does Optimal page replacement not find use in any OS?** (BosscoderAcademy)
It needs to know future page requests, which the OS cannot know. It is used as a benchmark: the minimum possible faults.

**Q6. What is the clock (second chance) algorithm?** (BosscoderAcademy)
FIFO plus a reference bit. Bit 1 → clear it and skip the page (second chance); bit 0 → replace it. A cheap LRU approximation.

**Q7. Which page replacement algorithm do modern operating systems use?** (BosscoderAcademy)
LRU approximations: clock / second chance (BosscoderAcademy says it is often used), and in Linux, active and inactive LRU lists plus the newer multi-gen LRU.

### 🔁 Follow-up questions interviewers may ask
- **How would you implement LRU?** → Counters / time stamps (evict the smallest), or a stack / doubly linked list (move to top on use, evict the bottom). In software: hash map + doubly linked list gives O(1) get and put.
- **What is a stack algorithm?** → One where the pages kept with N frames are always a subset of the pages kept with N + 1 frames. LRU and Optimal are stack algorithms, so they never show Belady's anomaly.
- **Does adding RAM always reduce page faults?** → Usually. Not always for FIFO (Belady's anomaly). For LRU and Optimal, more frames never increase faults.
- **What is the dirty bit?** → Set when a page is modified. Only dirty victims are written back; clean victims are just dropped, saving a disk write.
- **Do the first loads count as faults?** → Yes, by the standard convention (compulsory misses), unless the question says pages are already loaded.
- **LRU vs LFU?** → LRU looks at **when** a page was last used; LFU looks at **how many times** it was used and removes the lowest count.

### ⚠️ Common mistakes
- Not counting the first loads into empty frames as faults (unless the question says so). ❌
- In FIFO, changing the queue order on a hit. ❌ A hit changes nothing in FIFO.
- In LRU, using the load time instead of the last-use time (that is FIFO). ❌
- In Optimal, looking backwards, or forgetting that "never used again" is the farthest. ❌
- Saying LRU or Optimal suffer from Belady's anomaly, or that more frames *always* reduce faults. ❌
- Saying "LRU always beats FIFO". ❌ Only Optimal always wins.
- Computing hit ratio as hits ÷ number of distinct pages. ❌ It is hits ÷ **total requests**.

---

## 8. GATE / Govt exam corner 🎯 (read once)
PYQs below were opened on examside (answer shown in each explanation), Testbook or GATE Overflow, and re-checked with our own simulator and by hand.
- **Which policy can show Belady's anomaly?** FIFO: GATE CS 1992, 2009 (also ISRO 2016), 2016 Set 2. GATE 2001: increasing frames with FIFO will "sometimes increase" faults. GATE 2007: "FIFO sometimes increases the fault rate" (P) and "some programs do not exhibit locality" (Q) are both true, but Q is **not** the reason for P. GATE 2017: Random suffers, LRU does not.
- **GATE CS 2002:** Optimal selects the page that "will not be used for the longest time in the future".
- **GATE CS 1997:** the dirty bit "helps avoid unnecessary writes on a paging device".
- **GATE CS 2007:** 3 frames, 1, 2, 1, 3, 7, 4, 5, 6, 3, 1 → Optimal **7** faults; LRU makes **2** more (9).
- **GATE CS 2010:** FIFO, 4 frames, 100 distinct pages then the same 100 in reverse → **196** (100 + 96).
- **GATE CS 2012:** 3 frames, 1, 2, 3, 2, 4, 1, 3, 2, 4, 1 → OPTIMAL (5) < FIFO (6) < LRU (9).
- **GATE CS 2014 Set 1:** 3 frames, Optimal, 1, 2, 3, 4, 2, 1, 5, 3, 2, 4, 6 → **7**. **Set 3:** 3 frames, LRU, 4, 7, 6, 1, 7, 6, 1, 2, 7, 2 → **6**.
- **GATE CS 2015 Set 1:** 5 frames, 3, 8, 2, 3, 9, 1, 6, 3, 8, 9, 3, 6, 2, 1, 3 → FIFO and LRU **both 9**.
- **GATE CS 2022:** 4 frames, LRU, 7, 2, 7, 3, 2, 5, 3, 4, 6, 7, 7, 1, 5, 6, 1 → fault rate 9/15 = **0.6**.
- **ISRO CSE 2025:** 3 frames, Optimal, 6, 0, 5, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 5, 2 → **8**. **UGC NET CSE June 2026:** Optimal hit ratio on the textbook string with 3 frames → **11/20**.
- Harder GATE variants (not needed for placements): LIFO vs Optimal (2016 Set 1), MRU matching Optimal for a cyclic pattern (2014 Set 2), LRU on a 2-D array walked column-wise (2023), a "modified optimal" that sees only 4 requests ahead (2025 Set 1).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/30-page-replacement/) | Frame tables building column by column for FIFO, Optimal and LRU (hits green, faults red, victims shown), Belady's anomaly 9 vs 10, the clock algorithm, and a box to check your own answers. |
| [Gate Smashers: L-5.22: Page Replacement Introduction \| FIFO Page Replacement algorithm (YouTube, Hindi)](https://www.youtube.com/watch?v=8rcUs5RutX0) | What page replacement is, then a FIFO numerical frame by frame. (Checked: YouTube confirms title and channel.) |
| [Gate Smashers: L-5.25: Least Recently Used Page Replacement Algorithm (YouTube, Hindi)](https://www.youtube.com/watch?v=dYIoWkCvd6A) | An LRU numerical solved step by step. (Checked: YouTube confirms title and channel.) |
| [YouTube search: Optimal page replacement and Belady's anomaly (search link)](https://www.youtube.com/results?search_query=optimal+page+replacement+algorithm+belady%27s+anomaly) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [GeeksforGeeks: Belady's Anomaly](https://www.geeksforgeeks.org/operating-systems/beladys-anomaly-in-page-replacement-algorithms/) | Text: the 9 vs 10 example and the stack property. |
| [GeeksforGeeks: Page Replacement Algorithms](https://www.geeksforgeeks.org/operating-systems/page-replacement-algorithms-in-operating-systems/) | Text: FIFO, Optimal, LRU with small examples. (Its LRU example text is mixed up; use our tables for LRU.) |
| [UIC course notes: Virtual Memory](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/9_VirtualMemory.html) | Silberschatz-based notes: the textbook string, LRU counters and stack, second chance, LFU/MFU. Optional. |
| [OSTEP: Beyond Physical Memory: Policies (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf) | Free textbook chapter: optimal, FIFO, random, LRU, Belady's anomaly, clock, dirty pages. Optional. |

---

## 10. Quick revision
1. Page fault + **no free frame** → choose a **victim**; write it back only if **dirty**; load the needed page. Goal: **fewest faults**. First loads into empty frames **count**.
2. **FIFO** = oldest page out (queue; a hit changes nothing). Textbook string, 3 frames: **15** faults.
3. **Belady's anomaly** = more frames → more faults, in **FIFO** (also Second Chance, Random). 1,2,3,4,1,2,5,1,2,3,4,5: **9** (3 frames) vs **10** (4 frames).
4. **Optimal** = page needed farthest in the future out: the **minimum** (**9**), but needs the future → **benchmark**. **LRU** = page used longest ago out (**12**): usually close to Optimal, **not always** better than FIFO.
5. LRU and Optimal are **stack algorithms** → no Belady's anomaly. Real OS: LRU approximations with a **reference bit** (clock / second chance). LFU = lowest count, MFU = highest count.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

---

Next: **Lesson 31: Thrashing** (what happens when a process has too few frames and spends more time handling page faults than running).
