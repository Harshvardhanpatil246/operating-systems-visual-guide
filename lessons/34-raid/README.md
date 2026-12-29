<!-- Folder: Lesson 34 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. From one disk to an array of disks | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#what) |
| 2. Striping (RAID 0) and mirroring (RAID 1), and why RAID is not a backup | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks) |
| 3. Parity with exclusive OR: lose one disk, rebuild it | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity) |
| 4. RAID 4, 5, 6 and 10: where the parity and copies go | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels) |
| 5. Worked numerical: usable space of 4 disks of 2 TB | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical) |
| 📋 **Question bank: 54 questions** (interview, numerical, MCQ, govt-exam PYQs) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#practice) |

📄 Text versions: [questions.md](questions.md) (all 54 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** N = number of disks, B = size of one disk. RAID 0 = N × B, RAID 1 = B (the same copy on every disk; the classic 2-disk mirror keeps 50%), RAID 5 = (N − 1) × B, RAID 6 = (N − 2) × B, RAID 10 = (N ÷ 2) × B. Sources disagree on RAID 3 (byte-level in Wikipedia/GfG, bit-interleaved in Silberschatz) and on how to count RAID 1 with more than 2 disks; both are explained. All capacities and XOR parity blocks were checked with a small script and by hand.

---

# Lesson 34: RAID Levels 🟢 AWARENESS (but common in govt IT exam MCQs)

> **Quick recall (Lessons 32, 33 and 5):** A file is stored on the disk as fixed-size **blocks**, and the file system (FAT, inode) remembers which blocks belong to which file (Lesson 32). A hard disk has platters, tracks and sectors, and every request pays **seek time + rotational latency**, which is why the OS orders requests with disk scheduling (Lesson 33). A disk can also be split into **partitions** such as C: and D: (Lesson 5).
>
> **Today's question:** what if that one disk **dies**, or is **too slow**, or **too small**? Answer: use several disks together as one. That is **RAID**.

---

## 0. In one line
**RAID** (Redundant Array of Independent Disks) combines **several physical disks into one logical disk**, using **striping** (for speed), **mirroring** or **parity** (for safety), or a mix. Each mix is called a **RAID level**: the five to know are **0, 1, 5, 6 and 10**.

---

## 1. What is it? 🔴 (for this lesson)

### 1.1 The name
| | |
|---|---|
| **R**edundant | stores **extra** information (copies or check data) so data survives a disk failure |
| **A**rray | a group of disks working together |
| **I**ndependent **D**isks | today's meaning. In the **original 1988 paper** by Patterson, Gibson and Katz (UC Berkeley), "A Case for Redundant Arrays of **Inexpensive** Disks (RAID)", the I stood for **Inexpensive**. The RAID Advisory Board later changed it to **Independent** (Wikipedia). |

**Exam tip:** if an MCQ asks "RAID stands for", pick **Redundant Array of Independent Disks** (OSSC BSSO 2022 key). Older books may use the original word, "Inexpensive": know both.

### 1.2 The core idea
- Several real disks are grouped into an **array**.
- The OS and its file system see **one big logical disk** (OSTEP, a free OS textbook: "Externally, a RAID looks like a disk").
- A **RAID controller** (a hardware card) or **software inside the OS** decides which real disk each block goes to.

```
      Bank server (OS + file system)
                 │   "write block 7"
        ┌────────┴─────────┐
        │ RAID controller  │  or OS software (e.g. Linux md)
        └──┬─────┬─────┬───┘
         Disk1 Disk2 Disk3 Disk4     ← the OS sees ONE disk
```

### 1.3 Words you need first
| Word | Meaning |
|---|---|
| **Redundancy** | Storing extra information (a copy, or check data) so that lost data can be recovered |
| **Fault tolerance** | How many disks can fail **without losing data** |
| **Striping** | Splitting data into blocks and spreading them **across** disks (A1 on disk 1, A2 on disk 2, …), so disks work in parallel |
| **Stripe** | One "row" of blocks across all the disks (A1, A2, A3 + its parity) |
| **Mirroring** | Writing an **identical copy** of the data to another disk. Also called **shadowing** |
| **Parity** | Extra **check data** computed with **XOR** (exclusive OR) from the data blocks. If **one** data block is lost, it can be recomputed |
| **Rebuild** | After a failed disk is replaced, recreating its data on the new disk from the copies or the parity |
| **Usable capacity** | The space left for your data after copies or parity are taken out |

---

## 2. Why do we need it? 🟡

With **one disk**:

| Problem | How RAID helps |
|---|---|
| The disk fails → **all** data gone. It is a **single point of failure** (one part whose failure stops everything) | **Mirroring** or **parity** lets the system survive a disk failure |
| One disk does requests one by one, each paying seek time + rotational latency (Lesson 33) → **slow** | **Striping** lets many disks work **in parallel** |
| One disk can only hold so much | Many disks look like **one big disk** |

These are RAID's three goals: **performance, reliability, capacity** (OSTEP judges every RAID level on these three axes).

---

## 3. How does it work?

### 3.1 Striping = RAID 0 🔴
```
File = A1 A2 A3 A4
   Disk 1     Disk 2
  [ A1 ]     [ A2 ]
  [ A3 ]     [ A4 ]
```
- Blocks take turns across the disks. Both disks work at the same time → **fastest** reads and writes, **all** the space usable.
- **No redundancy**: if **any** disk fails, every file loses part of its blocks → **all data lost**.
- More disks = **higher** chance that one of them fails, so RAID 0 gets **less** reliable as it grows (Wikipedia).
- OSTEP: RAID 0 "is actually not a RAID level at all, in that there is no redundancy."

### 3.2 Mirroring = RAID 1 🔴
```
   Disk 1     Disk 2
  [ A1 ]     [ A1 ]
  [ A2 ]     [ A2 ]     ← exact copy
  [ A3 ]     [ A3 ]
```
- Every write goes to **both** disks. One disk fails → the other still has everything.
- Reads can come from **either** copy (can be faster). Writes are **not** faster: every copy must be written (Wikipedia, Corsair).
- Cost: **half** the space holds copies (for the classic 2-disk mirror).

### 3.3 Parity with XOR 🔴 (the idea behind RAID 3, 4, 5, 6)
**XOR rule** (bit by bit): count the 1s in each position. **Even** number of 1s → **0**, **odd** → **1** (so same bits → 0, different bits → 1). (OSTEP and GeeksforGeeks use this rule.)

**Example:** three data disks hold 4-bit blocks.
| Position | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Disk 1 | 1 | 0 | 1 | 1 |
| Disk 2 | 0 | 1 | 1 | 0 |
| Disk 3 | 1 | 1 | 0 | 0 |
| Number of 1s | 2 | 2 | 2 | 1 |
| **Parity = XOR** | **0** | **0** | **0** | **1** |

So the parity disk stores **0001**.

**Disk 2 fails.** Rebuild it by XOR-ing everything that survived:
```
Disk 2 = Disk 1 XOR Disk 3 XOR Parity
       = 1011   XOR 1100   XOR 0001
       = 0111   XOR 0001           (1011 XOR 1100 = 0111)
       = 0110   ✔ exactly the lost block
```
- **Good:** only **one** extra disk of check data, however many data disks you have.
- **Limit:** only **one** disk may fail. Two lost blocks in the same stripe cannot be recovered with one parity.
- **Cost:** every write must also update the parity. For a small write in RAID 4/5 that means **4 disk operations**: read old data, read old parity, write new data, write new parity (OSTEP; Western Digital calls it the "write penalty").

### 3.4 RAID 4 vs RAID 5: where does the parity live? 🔴
```
RAID 4 (dedicated parity disk)        RAID 5 (distributed parity)
 Dk1  Dk2  Dk3  Dk4                     Dk1  Dk2  Dk3  Dk4     (Dk = disk)
 A1   A2   A3   Ap                      A1   A2   A3   Ap
 B1   B2   B3   Bp                      B1   B2   Bp   B3
 C1   C2   C3   Cp                      C1   Cp   C2   C3
 D1   D2   D3   Dp  ← every write        Dp   D1   D2   D3  ← parity rotates,
                      hits disk 4                             load is shared
```
- **RAID 4:** block-level striping + **one dedicated parity disk**. Every write must update that disk → **bottleneck** (OSTEP calls it the "small-write problem").
- **RAID 5:** block-level striping + **distributed parity** (the parity block moves to a different disk in each stripe). Minimum **3 disks**. Usable space **(N − 1) disks**. Survives **1** disk failure.
- When one disk fails, RAID 5 keeps working (more slowly) while the new disk is rebuilt. If a **second** disk fails before the rebuild finishes, the data is lost. Rebuilding reads every surviving disk, which takes hours on big disks (Western Digital: a four-drive RAID 5 of 10 TB disks "can take 12 to 48+ hours").

### 3.5 RAID 6 🔴
- Like RAID 5, but **two** different parity blocks (**P** and **Q**) per stripe, both distributed. Minimum **4 disks**. Usable **(N − 2) disks**. Survives **any 2** disk failures.
- Writes are slower than RAID 5 (two parity blocks to update; the Q block needs heavier maths, often Reed–Solomon codes, Wikipedia).
- Why use it? Big disks take a long time to rebuild, so the chance of a second failure during a rebuild matters. Wikipedia: "The larger the drive capacities and the larger the array size, the more important it becomes to choose RAID 6 instead of RAID 5."

### 3.6 RAID 10 (RAID 1+0) 🔴
```
   Mirror pair 1        Mirror pair 2
  Disk 1   Disk 2      Disk 3   Disk 4
   A1       A1          A2       A2
   A3       A3          A4       A4      ← mirror in pairs, then stripe across the pairs
```
- **First mirror, then stripe**: a "stripe of mirrors". Minimum **4 disks**. Usable **half**.
- No parity → **fast reads and fast writes**.
- Survives **1** failure for sure, and up to **one per mirror pair** (disk 1 + disk 3 is fine). If **both disks of one pair** fail, data is lost.
- 🟡 **RAID 01 (0+1)** is the opposite: first stripe, then mirror the whole stripe set ("mirror of stripes"). Same space, but RAID 10 survives multiple failures better (UIC notes based on Silberschatz; Wikipedia).

### 3.7 RAID 2, 3, 4 in one line each 🟢 / 🎯 (only for MCQs)
| Level | One line | Textbook name (Silberschatz, used in UGC NET MCQs) |
|---|---|---|
| **RAID 2** | Bit-level striping + extra disks holding **Hamming-code** error-correcting bits. **Not used today** (Wikipedia: "the only original RAID level that is no longer used in practice") | **Memory-style ECC** (error-correcting code) organization |
| **RAID 3** | Very fine striping (**bytes** in Wikipedia/GfG, **bits** in Silberschatz) + **one dedicated parity disk**. Every disk joins every request → good for big sequential transfers, slow for many small ones. Rarely used | **Bit-interleaved parity** organization |
| **RAID 4** | **Block-level** striping + **one dedicated parity disk** (bottleneck for writes; a single read can be served by one disk) | **Block-interleaved parity** organization |
| (RAID 5) | Block striping + distributed parity | **Block-interleaved distributed parity** |
| (RAID 6) | Two distributed parities | **P + Q redundancy** scheme |

⚠️ **Sources disagree on RAID 3:** Wikipedia and GeeksforGeeks say **byte-level** striping; the Silberschatz-based UIC notes and UGC NET keys say **bit-interleaved**. Both mean "very small pieces + one dedicated parity disk". In an MCQ, match the words used in the options.

---

## 4. Real-world example 🟡
- **Bank database server:** many small reads and writes, and a disk failure must not stop transactions → **RAID 10** (Western Digital recommends RAID 10 for databases, VM hosts (servers running virtual machines, Lesson 36) and email servers).
- **Family photo storage box at home (a NAS, network-attached storage: a small box of disks on your home network) or a company file server:** mostly reads, space matters → **RAID 5** or **RAID 6** (Western Digital: RAID 5 for read-heavy work like media servers and file sharing; Corsair: RAID 5 is "particularly useful in NAS devices").
- **Temporary data you can re-create, where only speed matters** → **RAID 0** (Wikipedia: RAID 0 is "typically implemented having speed as the intended goal").
- **Two disks, important data, simple setup** → **RAID 1**.
- And in **every** case: keep a **separate backup** (section 6.3).

---

## 5. Practical relevance: where a software engineer meets RAID
- **Servers and data centers** commonly use RAID to improve reliability and reduce downtime (Unstop).
- **Software RAID is built into operating systems** (Wikipedia): Linux's **md** driver (managed with the **mdadm** tool) supports RAID 0, 1, 4, 5, 6 and nested levels; Windows supports RAID 0, 1 and 5 with "dynamic disks" (Logical Disk Manager) and has a RAID-like feature called **Storage Spaces** (since Windows 8 / Windows Server 2012); macOS natively supports RAID 0, 1 and 1+0.
- As a developer you mostly see RAID as "the server's disk": know that a **RAID 5/6 rebuild slows the whole array**, and that **RAID does not replace backups** of your database.

---

## 6. Important differences

### 6.1 The comparison table 🔴 (N = number of disks, B = size of one disk)
| Level | How it works | Min disks | Usable space | Survives | Reads | Writes | Typical use |
|---|---|---|---|---|---|---|---|
| **RAID 0** | Striping only | 2 | **N × B** (100%) | **0** failures | Fastest | Fastest | Speed only; data you can re-create |
| **RAID 1** | Mirroring (every disk holds the same copy) | 2 | **B** (one disk; classic 2-disk mirror = 50%) | N − 1 (1 for a pair) | Good (either copy) | About one disk's speed | Reliability over space; simple 2-disk setups |
| **RAID 5** | Block striping + distributed parity | 3 | **(N − 1) × B** | **1** | Good | Slower (parity "write penalty") | File servers, NAS (network-attached storage) boxes, read-heavy storage |
| **RAID 6** | Block striping + double distributed parity | 4 | **(N − 2) × B** | **any 2** | Good | Slower than RAID 5 | Large arrays of big disks, archives |
| **RAID 10** | Mirror pairs, then striping | 4 | **(N ÷ 2) × B** (50%) | 1 for sure, up to 1 per pair | Fast | Fast (no parity) | Databases, virtual machines (VMs), write-heavy apps |

- If disks have **different sizes**, each disk counts as the **smallest** one (Wikipedia: RAID 0 with 120 GB + 320 GB gives 120 × 2 = 240 GB; a RAID 1 array "can only be as big as the smallest member disk").
- ⚠️ **RAID 1 capacity, read carefully:** Wikipedia's RAID 1 puts the **same copy on every disk** → usable = **one disk**, whatever N is. Some books (OSTEP) write RAID 1 capacity as **(N × B) ÷ 2**, meaning "two copies of every block spread over N disks", which is really the **RAID 10** layout. MCQs that say "RAID 1 = 50% efficiency" mean the classic **2-disk** mirror.

### 6.2 Hardware RAID vs software RAID 🟢
| Hardware RAID | Software RAID |
|---|---|
| A dedicated **RAID controller card** does the work; set up in the card's BIOS before the OS boots | The **OS** does the work with the main CPU and RAM (Linux md/mdadm, Windows dynamic disks; Storage Spaces is RAID-like) |
| Faster, more features, costs more; tied to the card's vendor (Wikipedia: "vendor lock-in") | Cheap or free and flexible; uses some CPU |

(🎯 In between is "firmware" or "fake RAID" on many motherboards, such as Intel Rapid Storage Technology: the firmware starts it at boot, then an OS driver takes over.)

### 6.3 RAID vs backup 🔴 (RAID is NOT a backup)
> **Ransomware** = malicious software that encrypts (scrambles) your files and demands money to unlock them.

| RAID | Backup |
|---|---|
| Protects against a **disk failing** | Protects against **losing data for any reason** |
| All copies live **in the same machine**, updated **at the same moment** | A **separate** copy, ideally with **old versions**, somewhere else |
| A deleted file, a ransomware-encrypted file or a bad software write is **copied to every disk** | You can restore yesterday's version |
| Fire or theft destroys all disks together | Off-site copy survives |

- Western Digital: "RAID is not a backup … neither protects against ransomware, accidental deletion, or corruption."
- Wikipedia: RAID does not protect against "user error, software malfunction, or malware infection … it cannot replace a backup plan."
- QNAP: RAID "cannot replace a recoverable backup stored at an independent destination." **3-2-1 rule:** at least **3** copies of the data, on **2** types of storage media, **1** copy off-site.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "RAID, Redundant Array of Independent Disks, is a storage technique that combines several physical disks into one logical disk that the operating system sees as a single drive. Depending on the RAID level, it uses striping for speed, mirroring or parity for fault tolerance, or both."

### 🗣️ 30-second answer
> "RAID stands for Redundant Array of Independent Disks; originally the I meant Inexpensive. It combines several disks into one logical unit to improve performance, reliability or capacity. It uses three techniques: striping spreads blocks across disks so they work in parallel, mirroring keeps an exact copy, and parity stores XOR check data so a lost disk can be rebuilt. RAID 0 is striping only: fastest and all space usable, but one failure loses everything. RAID 1 is mirroring: it survives a disk failure but uses half the space. RAID 5 stripes with distributed parity, needs at least three disks, gives up one disk of space and survives one failure. RAID 6 has double parity, needs four disks and survives two. RAID 10 mirrors disks in pairs and stripes across them: fast and safe but half the space, so it is common for databases. And RAID is not a backup, because a deletion or ransomware is copied to every disk."

### ❓ Most asked questions
**Q1. How does a RAID system work in an OS?** *(Unstop, Advanced Q7)*
It groups several physical disks into one logical unit. A controller or the OS decides where each block goes: RAID 0 stripes for speed, RAID 1 mirrors for safety, RAID 5 and 6 add parity for safety with less wasted space. Servers and data centers use it for reliability and less downtime.

**Q2. What is RAID, and what are its different levels?** *(placementpreparation.io freshers list, Q35)* / **Enumerate the different RAID levels.** *(GeeksforGeeks, Q19)*
0 = striping, no fault tolerance; 1 = mirroring; 2 = bit-level striping + Hamming code; 3 = byte-level striping + dedicated parity disk; 4 = block-level striping + dedicated parity disk; 5 = block-level striping + distributed parity; 6 = like 5 with double distributed parity; plus the nested RAID 10.

**Q3. RAID 0 vs RAID 1?**
RAID 0: striping, fastest, 100% space, survives no failure. RAID 1: mirroring, survives a disk failure, 50% space (2 disks), reads can be faster, writes are not.

**Q4. RAID 5 vs RAID 6?**
Both stripe blocks with distributed parity. RAID 5: one parity, min 3 disks, N − 1 usable, survives 1. RAID 6: two parities (P and Q), min 4 disks, N − 2 usable, survives 2, slower writes.

**Q5. RAID 5 vs RAID 10: which for a database?**
RAID 10: no parity, so faster writes and faster, safer rebuilds, but only 50% space. RAID 5: more space (N − 1) but a write penalty. For a busy database, RAID 10 (Western Digital).

**Q6. What is parity and how does it rebuild data?**
Parity = XOR of the data blocks of a stripe. If one block is lost, XOR of all the remaining blocks plus parity gives it back. Works for one lost block per parity.

**Q7. Is RAID a backup?**
No. RAID handles a disk failure. Deletion, ransomware, corruption or fire hit all disks together. Keep separate backups (3-2-1 rule).

### 🔁 Follow-up questions
- **Minimum disks?** → RAID 0: 2, RAID 1: 2, RAID 5: 3, RAID 6: 4, RAID 10: 4.
- **Why is RAID 0 "not really RAID"?** → It has no redundancy (OSTEP).
- **Why does RAID 5 spread the parity instead of using one parity disk?** → A single parity disk (RAID 4) is hit by every write and becomes a bottleneck.
- **What happens when a RAID 5 disk fails?** → The array keeps working (slower) using parity; replace the disk quickly and rebuild. A second failure before the rebuild finishes loses data.
- **RAID 10 vs RAID 01?** → 10 = stripe of mirrors, 01 = mirror of stripes. Same space; RAID 10 survives multiple failures better.
- **Hardware vs software RAID?** → A dedicated controller card vs the OS doing the work with the main CPU (Linux md/mdadm, Windows dynamic disks).

### ⚠️ Common mistakes
- Saying "RAID 0 gives redundancy". ❌ It has none; one failure loses everything.
- Saying "RAID is a backup". ❌ Deletion and ransomware are copied to every disk.
- Mixing up RAID 4 and RAID 5. RAID 4 = **one dedicated** parity disk; RAID 5 = **distributed** parity.
- Saying "RAID 5 survives two failures". ❌ One. RAID 6 survives two.
- Usable space of RAID 5 as N × B. ❌ It is **(N − 1) × B**. RAID 6 is **(N − 2) × B**.
- Thinking RAID 10 survives "any two" failures. ❌ Not if both are in the same mirror pair.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 1999 (Q2.18) = ISRO 2008 (Q46):** "Raid configurations of the disks are used to provide" → **(A) & (B)**: fault-tolerance and high speed (not high data density).
- **ISRO CS 2017:** characteristic of RAID 5 → **Distributed parity**.
- **ISRO CS 2007 (Q56):** "Which of the following RAID level provides the highest Data Transfer Rate (Read/Write)" with options RAID 1, 3, 4, 5 → keyed **RAID 1** (no parity to compute on writes; reads from either copy; RAID 0 was not an option).
- **UGC NET CS 2023, 2025 (match the following):** RAID 1 = disk mirroring; RAID 2 = memory-style ECC / error-correcting parity; RAID 3 = bit-interleaved parity; RAID 4 = block-interleaved parity; RAID 5 = block-interleaved distributed parity; RAID 6 = P + Q redundancy.
- **DFCCIL 2021:** large stripes, read records from any single drive, overlapped reads → **RAID 4**.
- **UPPCL AE 2016:** RAID combines **redundancy and data striping** (both).
- **OSSC BSSO 2022:** RAID stands for **Redundant Array of Independent Disks**.
- **Capacity facts:** 5 disks → RAID 5 keeps **80%**, RAID 6 keeps **60%** (Testbook).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/) | One disk vs an array, blocks being striped and mirrored, a deleted file copied to both disks, XOR parity rebuilding a failed disk, RAID 4/5/6/10 layouts with disks failing, and the 4 × 2 TB capacity numerical. |
| [PowerCert Animated Videos: What is RAID 0, 1, 5, & 10? (YouTube)](https://www.youtube.com/watch?v=U-OCdTeZLac) | Short animated explainer of the four common levels. (Video checked: YouTube confirms this title and channel.) |
| [SpaceRex: RAID Levels Explained RAID 0,1,5,6,10 (YouTube)](https://www.youtube.com/watch?v=4J7iSumiJNk) | Practical comparison including RAID 6 and which one to pick. Optional. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: RAID levels in operating system](https://www.youtube.com/results?search_query=RAID+levels+in+operating+system) | This is a **search link**, not one specific video (useful for Hindi explanations). |
| [GeeksforGeeks: RAID (Redundant Arrays of Independent Disks)](https://www.geeksforgeeks.org/system-design/raid-redundant-arrays-of-independent-disks/) | Text: every level with capacity formulas and the XOR parity idea. |
| [Wikipedia: Standard RAID levels](https://en.wikipedia.org/wiki/Standard_RAID_levels) | Layout diagrams for RAID 0–6 and the comparison table (minimum drives, space efficiency, fault tolerance). |
| [OSTEP: RAID chapter (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-raid.pdf) | Free textbook chapter: capacity, reliability and performance of RAID 0, 1, 4, 5; XOR parity and the small-write problem. Optional. |

---

## 10. Quick revision
1. **RAID = Redundant Array of Independent (originally Inexpensive) Disks**: many disks, one logical disk for the OS.
2. Three tools: **striping** (speed), **mirroring** (copy), **parity** (XOR check data: rebuild any **one** lost block).
3. **RAID 0** striping, 0 failures, N × B · **RAID 1** mirror, B · **RAID 5** distributed parity, min 3, (N − 1) × B, survives 1 · **RAID 6** double parity, min 4, (N − 2) × B, survives 2 · **RAID 10** mirror pairs + stripe, min 4, half, fast.
4. RAID 2 = Hamming code, RAID 3 = bit/byte striping + dedicated parity, RAID 4 = block striping + dedicated parity (bottleneck).
5. **RAID is not a backup**: deletion and ransomware hit every disk. Keep 3-2-1 backups.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

---

Next: **Lesson 35: Linux Basics for Interviews** (commands, permissions, `ps`, `top`, `kill`).
