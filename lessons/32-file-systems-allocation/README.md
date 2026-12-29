<!-- Folder: Lesson 32 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is a file system? Blocks, files and the record card | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what) |
| 2. Directory structures, hard links and soft links | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory) |
| 3. Allocation methods (1): contiguous and linked (FAT) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation) |
| 4. Allocation methods (2): indexed allocation, and all three compared | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#indexed) |
| 5. Unix inode: direct and indirect pointers, and the maximum file size | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode) |
| 6. Free-space management: bit vector, linked list, grouping, counting | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#freespace) |
| 7. Journaling: surviving a power cut in the middle of a write | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling) |
| 📋 **Question bank: 65 questions** (interview, numerical, MCQ, GATE, IBPS SO) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** units in every numerical: K = 2^10, M = 2^20, G = 2^30, T = 2^40 unless a question says otherwise. Inode maximum file size = (direct + n + n² + n³) × block size, with n = block size ÷ pointer size. Bit vectors use 1 = free, 0 = allocated (Silberschatz); OSTEP uses the opposite, and the lesson says so. All numbers were checked with a small Node script and by hand.

---

# Lesson 32: File Systems & Allocation Methods 🟡 IMPORTANT (allocation methods + journaling: 🔴 MUST LEARN)

## 0. In one line
A **file system** is the part of the OS that **stores, names and finds files** on a disk. For every file it keeps a record card, the **file control block** (in Unix: the **inode**), it arranges names in **directories**, and it decides **which disk blocks** a file gets: **contiguous**, **linked** or **indexed** allocation. Modern file systems also keep a **journal** so they survive a crash.

> **Quick recall (3 lines):** Lesson 4: programs never touch the disk directly; they ask the kernel with **system calls** like `open`, `read`, `write`, `close`. Lesson 5: a disk is split into **partitions** (C:, D:), and the **MBR / GPT** partition table says where each one starts. Module 6 was about **RAM**, which is fast but forgets everything when the power goes off.
>
> **Today's question:** inside one partition, when you save `resume.pdf`, **where do its bytes go, and how does the OS find them again tomorrow?**

---

## 1. What is it?

### 1.1 First, the disk: blocks 🔴
- A **disk** (HDD or SSD) is **secondary storage**: slower than RAM, but **non-volatile** (it keeps data when the power is off).
- The OS does not read a disk byte by byte. It sees a partition as a long row of **numbered blocks**, fixed-size pieces (block sizes "may range from 512 bytes to 4K or larger", UIC course notes based on Silberschatz). Windows calls a block a **cluster**. The OS always reads or writes **a whole block**.

```
 One partition = a row of numbered blocks (say 4 KB each)
 ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┐
 │ 0 │ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ … │
 └───┴───┴───┴───┴───┴───┴───┴───┴───┴───┘
```

### 1.2 File and file system 🔴
- A **file** is a **named collection of related data** kept on secondary storage: `resume.pdf`, `song.mp3`, `Main.java`. For the OS it is simply "a linear array of bytes" (OSTEP, a free OS textbook).
- A **file system** is the part of the OS that organises, stores and finds files. Unstop: "A file system allows you to store and find data on your hard disk drives, flash memory cards, and other storage media. Examples of file systems are NTFS, FAT32 and ext4."
- Its jobs: **naming** (directories), **record keeping** (attributes), **allocation** (which blocks), **free-space tracking**, **protection** (who may read or write) and **crash safety** (journaling).

### 1.3 File attributes 🟡
**Attributes** (also called **metadata** = "data about the data") are the details the OS keeps about each file (Silberschatz list, via the UIC notes):

| Attribute | Example for `resume.pdf` |
|---|---|
| **Name** | `resume.pdf` (the only one meant for humans) |
| **Identifier** | a unique number inside the file system, e.g. **inode number 23** |
| **Type** | PDF (Windows uses the extension `.pdf`, `.exe`, `.txt`) |
| **Location** | which disk blocks hold the data |
| **Size** | 10 KB |
| **Protection** | who can read, write, execute (e.g. Linux `rw-r--r--`) |
| **Time and date** | created, last modified, last accessed |
| **Owner (user ID)** | `asha` |

### 1.4 File control block (FCB) and inode 🟡
- The **file control block (FCB)** is the per-file record that holds these attributes **plus where the file's blocks are**. When you create a file, the OS creates a new FCB; when you open it, the OS copies the FCB into memory (UIC notes).
- **Unix / Linux** call it an **inode**, short for **index node** (OSTEP). Windows **NTFS** keeps the same kind of record in its **Master File Table (MFT)** (UIC notes; Wikipedia).
- man7.org: "Each file has an inode containing metadata about the file". Its list: file type and mode (permissions), owner, group, **size**, **timestamps**, **link count** and blocks used. The inode also holds the **pointers** to the data blocks (OSTEP; section 3.4).
- ⚠️ **The file name is NOT in the inode.** A **directory** stores pairs of (name, inode number) (OSTEP). That is why one file can have two names (hard links, section 3.2).

### 1.5 File operations = system calls 🔴 (Lesson 4)
GeeksforGeeks lists: Create, Open, Read, Write, Append, Rename, Delete, Truncate, Close.

| Operation | What it does | Linux system call |
|---|---|---|
| **Create** | make a new FCB and a directory entry | `open` with `O_CREAT` (or `creat`) |
| **Open** | find the file, check permission, copy its FCB into memory, return a **file descriptor** (a small number, like a token) | `open` |
| **Read / Write** | copy bytes from / to the file at the current position | `read` / `write` |
| **Seek (reposition)** | move the current position, e.g. jump to byte 5000 | `lseek` |
| **Close** | "I am done": free the descriptor | `close` |
| **Delete** | remove the directory entry; free the blocks when no name is left | `unlink` |
| **Truncate** | keep the file, but cut its size (often to 0) | `truncate` |

Windows calls the descriptor a **file handle** (UIC notes).

---

## 2. Why do we need it? 🟡
Without a file system, the disk is just billions of numbered bytes. You would have to remember "my resume starts at block 81,245 and is 3 blocks long". The file system gives you:
- **Names and folders** instead of block numbers.
- **Fast finding** of a file's blocks, and **sharing** of one disk by thousands of files.
- **Free-space tracking**, so new files get unused blocks.
- **Protection**: who may read or change a file.
- **Crash safety**: after a power cut, the disk is still in a consistent state (journaling, section 3.6).

---

## 3. How does it work?

### 3.1 Access methods: how a program reads a file 🟡

| Method | One-line idea | Example |
|---|---|---|
| **Sequential** | Read the records one after another, from the start ("read next") | Reading a log file line by line; playing a song from the beginning |
| **Direct (random)** | Jump straight to record n ("read n") | A database reading customer record 5000; Java `RandomAccessFile.seek()` |
| **Indexed** | First look up the key in an **index**, then jump to that place | A book's index: "semaphore → page 219"; finding a student by roll number |

GeeksforGeeks: direct access "allows data to be read or written directly at any location". UIC notes: an indexed method is built on top of direct access; sequential access is easy to imitate on a direct-access file, but not the other way round.

### 3.2 Directory structures 🟡
A **directory** (folder) is a special file that holds a list of entries: **file name → that file's FCB / inode** (placementpreparation.io: "A directory is a special file that contains references to other files or directories").

```
1) SINGLE-LEVEL            2) TWO-LEVEL                       3) TREE (what we use today)
   [ root ]                   [ master directory ]                     /
  /  |  |  \                   /              \                 ┌──────┴──────┐
 a  b  c  notes            [asha]           [ravi]            home            bin
                           /    \           /    \           /    \            |
                       notes   cv.pdf   notes    a.c      asha     ravi        ls
                                                            |        |
                                                       resume.pdf  notes.txt

4) ACYCLIC GRAPH = a tree + links: ravi's folder ALSO points to asha's resume.pdf (one file, two parents, no cycles)
```

| Structure | Idea | Good | Problem |
|---|---|---|---|
| **Single-level** | One directory for everyone | Very simple | Every name must be unique: two users can't both have `notes.txt` |
| **Two-level** | A master directory with one directory per user | Same name allowed for different users | No sub-folders, hard to share |
| **Tree** | Folders inside folders; **paths** | Grouping; absolute path `/home/asha/resume.pdf` or relative path `resume.pdf` (from the current directory) | Sharing one file between two folders is not possible |
| **Acyclic graph** | Tree + **links**, so a file or folder can appear in two places | Sharing (a team project folder) | Must stop **cycles**; deleting is trickier |

🟢 A **general graph** allows cycles; then a search can loop forever, so systems avoid it (UIC notes).

**Hard link vs soft (symbolic) link** 🟡 (asked: placementpreparation.io)
- **Hard link** = **another name (directory entry) for the same inode**. man7: "a reference to the same inode number". The inode counts its names (**link count**); the data is freed only when the count reaches 0.
- **Soft / symbolic link** = **a small separate file that stores the path** of the target. man7: "a special type of file whose contents are a string that is the pathname of another file". If the target is deleted, the soft link **breaks** ("dangling").
- man7: hard links "may not refer to directories" and "may not refer to files on different filesystems"; symbolic links "may refer to directories and may cross filesystem boundaries".
- Linux: `ln target name` makes a hard link, `ln -s target name` a soft link; `ls -i` shows inode numbers ("print the index number of each file").

### 3.3 Allocation methods: which blocks does a file get? 🔴 (MOST ASKED)
Silberschatz (UIC notes): "There are three major methods of storing files on disks: contiguous, linked, and indexed."

First, two words (also used in Lesson 26 for memory):
- **External fragmentation** = there is enough free space **in total**, but it is split into small gaps, so a big request does not fit in one piece.
- **Internal fragmentation** = space wasted **inside** an allocated block. Example: an 18 KB file with 4 KB blocks needs 5 blocks (20 KB), so **2 KB** of the last block is wasted. This happens in **all three** methods.

#### (a) Contiguous allocation
Each file gets **one run of neighbouring blocks**. The directory stores **(start, length)**.

```
Block:  0  1 [2  3  4][5  6  7  8] 9 10 11 [12 13 14 15]
               A (2,3)    B (5,4)              C (12,4)        free: 0, 1, 9, 10, 11
```
- ✅ **Fast**: reading in order needs almost no disk-arm movement. **Direct access is easy**: block i of a file = start + i. B's block 2 (counting from 0) = 5 + 2 = **7**, one read.
- ❌ **External fragmentation**: above, 5 blocks are free, but the biggest gap is 3, so a new 4-block file **cannot fit**. Fix: **compaction** (defragmentation), which moves files together, but it is slow.
- ❌ **Growth problem**: A cannot grow, because block 5 belongs to B. Then the whole file must be moved, or space must be reserved early (over-estimating wastes space, under-estimating forces a move) (UIC notes).

#### (b) Linked allocation
Each block holds the data **plus a pointer to the next block**. The directory stores the **first (and last) block**.
```
D:  9 ──► 0 ──► 11 ──► 1 ──► end        (any free blocks, anywhere)
```
- ✅ **No external fragmentation**: any free block can be used. The file **grows easily**.
- ❌ **Slow random access**: to reach D's 4th block you must first read blocks 9, 0 and 11. UIC: "only efficient for sequential access files".
- ❌ **Pointer overhead** (a 512-byte block may carry only 508 bytes of data, UIC notes) and **reliability**: one damaged pointer loses the rest of the file.

**FAT (File Allocation Table): a linked variant** 🔴
- Take all the "next" pointers **out of the blocks** and keep them in **one table** at the start of the disk, with **one entry per block**. Microsoft: each entry "either indicates that this is the last cluster of the file, or points to the next cluster".
```
FAT[9] = 0    FAT[0] = 11    FAT[11] = 1    FAT[1] = end        directory: D starts at 9
```
- The table can be **cached in RAM**, so jumping to block 4 of a file needs no extra disk reads: "greatly improving random access speeds" (UIC). Used by **MS-DOS** and still by **FAT32** pen drives.

#### (c) Indexed allocation
Each file gets one extra block, the **index block**, that lists **all** its block numbers. The directory stores the **index block number**.
```
Directory: E → index block 10          Index block 10 = [ 4, 13, 1, 7 ]
                                        entry:            #0 #1 #2 #3
```
- ✅ **Direct access**: E's block #2 → read the index block, entry 2 = block 1 → read block 1. **2 reads** (1 if the index block is already in memory).
- ✅ **No external fragmentation**; the file grows until the index block is full.
- ❌ **Overhead**: a whole index block even for a 1-block file. GeeksforGeeks: "The pointer overhead for indexed allocation is greater than linked allocation."
- ❌ **Size limit of one index block**: a 4 KB block with 4-byte block numbers holds 4096 ÷ 4 = **1024** numbers, so the file can be at most 1024 × 4 KB = **4 MB**. Bigger files need **linked index blocks**, a **multi-level index**, or the **combined scheme** of the Unix inode (next section).

**How many disk reads to reach the 10th block?** (directory entry / FCB already in memory)

| Contiguous | Linked | FAT (table cached in RAM) | Indexed |
|---|---|---|---|
| **1** (address = start + 9) | **10** (follow 9 pointers) | **1** (walk the table in RAM, read the block) | **2** (index block + data), or 1 if the index block is cached |

### 3.4 The Unix inode: direct + indirect pointers 🔴 for GATE, 🟡 for interviews
The inode uses the **combined scheme**: the **first 12 or so** block pointers are inside the inode, then a **single**, a **double** and a **triple indirect** pointer (UIC notes). (OSTEP's figure of a Linux ext2 inode shows "a set of disk pointers (15 total)".)

```
            INODE
 ┌──────────────────────┐
 │ mode, owner, size,   │
 │ times, link count    │
 ├──────────────────────┤
 │ 12 direct  ──────────┼──► data                                    12 × 4 KB        = 48 KB
 │ single indirect ─────┼──► [index] ──► data                         1024 × 4 KB      = 4 MB
 │ double indirect ─────┼──► [index] ──► [index] ──► data             1024² × 4 KB     = 4 GB
 │ triple indirect ─────┼──► [index] ──► [index] ──► [index] ──► data 1024³ × 4 KB     = 4 TB
 └──────────────────────┘
```
- **Direct pointer** → points straight to a data block.
- **Indirect pointer** → points to an **index block** that is full of pointers (OSTEP: it "points to a block that contains more pointers").
- **Why this odd shape?** "most files are small" (OSTEP), so small files are reached in one step, while huge files are still possible.
- 🟢 Newer Linux **ext4** uses **extents** (a start block + a length) instead of one pointer per block (OSTEP; Wikipedia: "Extents replace the traditional block mapping scheme used by ext2 and ext3").

**The formula (memorise it):**
> pointers per block **n = block size ÷ pointer size**
>
> **Max file size = (direct + n + n² + n³) × block size** (drop the terms the inode does not have)
>
> Unless a question says otherwise: **K = 2¹⁰, M = 2²⁰, G = 2³⁰, T = 2⁴⁰** (GATE 2026 even writes "1 K = 2^10 and 1 G = 2^30").

**Solved example 1 (standard):** 12 direct, 1 single, 1 double, 1 triple; block 4 KB; pointer 4 bytes.

| Step | Work | Result |
|---|---|---|
| 1. Pointers per block | 4096 ÷ 4 | n = **1024** |
| 2. Direct | 12 × 4 KB | 48 KB |
| 3. Single indirect | 1024 × 4 KB | 4 MB |
| 4. Double indirect | 1024² × 4 KB = 1,048,576 × 4 KB | 4 GB |
| 5. Triple indirect | 1024³ × 4 KB | 4 TB |
| 6. Total | 48 KB + 4 MB + 4 GB + 4 TB = 4,402,345,721,856 bytes | **≈ 4 TB** (the biggest term dominates) |

**Solved example 2 (GATE CS 2019):** 12 direct, one single-indirect, one double-indirect; 4 kB blocks; 32-bit addresses; answer in GB, 1 decimal place.
```
Step 1: 32 bits = 4 bytes → n = 4096 ÷ 4 = 1024
Step 2: (12 + 1024 + 1024²) × 4096 = 49,152 + 4,194,304 + 4,294,967,296 = 4,299,210,752 bytes
Step 3: ÷ 2³⁰ = 4.004 → 4.0 GB          (accepted answer: 4)
```
Trap: if you divide by 10⁹ you get 4.3, which is not the key. GATE uses binary units here.

**Solved example 3 (GATE CS 2004):** 10 direct + single + double + triple; 1 KB blocks; 32-bit addresses.
```
n = 1024 ÷ 4 = 256
(10 + 256 + 256² + 256³) × 1024 = 17,247,250,432 bytes ≈ 2²⁴ × 2¹⁰ = 2³⁴ bytes  → option (C) 2^34 bytes
```

**Solved example 4 (GATE CS 2012):** 8 direct, 1 indirect, 1 doubly indirect; 128-byte blocks; 8-byte addresses.
```
n = 128 ÷ 8 = 16
(8 + 16 + 16²) × 128 = (8 + 16 + 256) × 128 = 280 × 128 = 35,840 bytes = 35 KB  → option (B)
```
(The 300 GB disk size is a distractor: the inode structure is the limit.)

> Every number in this lesson was checked with a small script and by hand.

### 3.5 Free-space management: which blocks are free? 🟡 (grouping, counting: 🎯)
Before giving blocks to a new file, the OS must know which blocks are free.

| Method | Idea (one line) |
|---|---|
| **Bit vector (bitmap)** | One bit per block. Silberschatz: **1 = free, 0 = allocated**. Fast to find a free block or a run of free blocks. |
| **Linked list** | Keep a pointer to the first free block; each free block points to the next free one. No extra table, but walking the list is slow (rarely needed). |
| **Grouping** 🎯 | The first free block stores the numbers of the next n free blocks; the last of those stores the next group. One read finds many free blocks. (GATE 2026 calls its version "the linked list approach": each list block holds 511 block numbers + a next pointer.) |
| **Counting** 🎯 | Store pairs **(first free block, how many free in a row)**. Short when free blocks come in long runs. |

**Bitmap example (16 blocks; files use blocks 0, 1, 6, 7, 14, 15):**
```
Block:  0 1 2 3   4 5 6 7   8 9 10 11   12 13 14 15
Bit:    0 0 1 1   1 1 0 0   1 1  1  1    1  1  0  0      → 0011 1100 1111 1100
Free blocks: 2, 3, 4, 5, 8, 9, 10, 11, 12, 13 (10 free).  First free block = position of the first 1 = 2.
Counting method: (2, 4) and (8, 6).
```
⚠️ **Sources disagree on the bit meaning.** Silberschatz (UIC notes) and Testbook use 1 = free; OSTEP uses 0 = free, 1 = in use. ✅ This course uses **1 = free** unless the question says otherwise.

**Bitmap size numerical:** 32 GB disk, 4 KB blocks.
```
Blocks = 2³⁵ ÷ 2¹² = 2²³ = 8,388,608   → bitmap = 2²³ bits = 2²⁰ bytes = 1 MB
```

### 3.6 Journaling 🔴 (asked by Unstop, Cognizant GenC)
**The problem.** One small action, like adding a block to a file, needs **several separate disk writes**: the inode, the bitmap and the data block (OSTEP's example). Power can fail **between any two** of them. If only the inode is written, the inode points to a block that the bitmap still calls free: the two disagree. OSTEP calls this a **file-system inconsistency**.

**The old fix.** After a crash, a checker (**fsck** on Unix/Linux, **CHKDSK** on Windows) scans the **whole disk** to repair it. On a large disk this "may take many minutes or hours" (OSTEP).

**Journaling = write-ahead logging.** OSTEP: "before overwriting the structures in place, first write down a little note (somewhere else on the disk, in a well-known location) describing what you are about to do." That note area is the **journal (log)**.
```
1. Journal write   → write the transaction (begin + all the changes) into the journal
2. Journal commit  → write the commit record: now the transaction is safe
3. Checkpoint      → write the changes to their real places on disk
4. Free            → mark that journal space as reusable
```
**Recovery after a crash** (OSTEP):
- Crash **after commit** → on reboot, read the journal and **replay (redo)** the committed transaction.
- Crash **before commit** → **skip** it: the real structures were never touched, so they are still consistent.
- Only the small journal is read, **no whole-disk scan**.

**Benefits (the interview answer):** the file system stays **consistent** after crashes, **recovery is fast** (read only the journal, not the whole disk), and data is more **reliable**. Unstop: "Journaling ensures file system integrity by recording changes in a log before applying them."

**Cost:** extra writes. So most systems journal **only the metadata** (inode, bitmap, directory), not the file data: OSTEP says NTFS and XFS "use some form of metadata journaling". Linux ext3 offers **data**, **ordered** and **unordered** journaling modes (OSTEP); for ext4, "data=ordered" is "the default on most Linux distributions" (Wikipedia). Ordered mode is a form of metadata journaling (OSTEP).

**Who uses it:** "Linux ext3 and ext4, reiserfs, IBM's JFS, SGI's XFS, and Windows NTFS" (OSTEP). Microsoft: NTFS keeps "a log of transactions" so recovery only rolls back "to the last commit point". The idea came from **databases** (write-ahead logging).

---

## 4. Real-world example 🟡
- **A library.** Books = files. The catalogue card (title, shelf, pages, date) = the **FCB / inode**. Sections and shelves = **directories**. Shelf space = **blocks**.
  - **Contiguous** = a whole series must sit side by side on one shelf (fast to read, but a new 10-volume series may not fit anywhere).
  - **Linked** = a treasure hunt: each book has a note saying where the next volume is.
  - **Indexed** = a list card at the front: "volume 1 is on shelf 4, volume 2 on shelf 13, …".
- **Saving a Word file during a power cut.** With journaling, when the PC restarts, the file system replays or skips the half-done change from its journal, so the disk is consistent again quickly, without a whole-disk scan.
- **Copying a 5 GB movie to a FAT32 pen drive fails**, because one FAT32 file can be at most **4 GB minus 1 byte**. Fix: format the drive as **exFAT** (or NTFS).

---

## 5. Practical relevance: where you meet this as a software engineer
- **Formatting a USB drive:** FAT32 (works almost everywhere, 4 GB file limit), exFAT (flash drives, big files, "the official file system of SDXC cards", Wikipedia), NTFS (Windows internal drives: permissions, journaling).
- **Linux servers:** ext4 is "the default file system for many Linux distributions including Debian and Ubuntu" (Wikipedia). `ls -i` shows inode numbers, `ln` / `ln -s` make hard / soft links. Example of a soft link in practice: a link named `current` that points to the folder of the newest release.
- **Reading files in code:** a log processor reads **sequentially**; a database or `RandomAccessFile.seek()` / Python `f.seek()` uses **direct access**.
- **Databases** use the same idea as journaling: OSTEP says journaling was borrowed from database **write-ahead logging**.
- **Errors you will see:** "No such file or directory", "Permission denied", "File too large": the file system refusing a request (Lesson 4).

---

## 6. Important differences

### 6.1 Contiguous vs linked vs indexed 🔴 (the most asked comparison)

| Point | **Contiguous** | **Linked** (FAT = variant) | **Indexed** |
|---|---|---|---|
| How blocks are placed | One run of neighbouring blocks | Anywhere; each block points to the next | Anywhere; an index block lists them all |
| Directory stores | start + length | first (and last) block | index block number |
| Sequential access | Fast | Fast enough | Fast |
| **Direct (random) access** | **Fast** (start + i) | **Slow** (follow the chain) | **Fast** (look up the index) |
| **External fragmentation** | **Yes** | **No** | **No** |
| Internal fragmentation | In the last block (all methods) | Same | Same |
| File growth | Hard (next blocks may be taken) | Easy | Easy (until the index is full) |
| Space overhead | None | A pointer in every block | A whole index block per file |
| Reads to reach the 10th block | 1 | 10 | 2 |
| Where you see the idea | Extents in ext4 (each extent is a contiguous run: start + length) | FAT / FAT32 | Unix inode (multi-level index) |

🎯 GATE 2017: if **no external fragmentation** is allowed → **linked and indexed only**.

### 6.2 Hard link vs soft (symbolic) link 🟡

| Point | Hard link | Soft (symbolic) link |
|---|---|---|
| What it is | Another directory entry for the **same inode** | A small file that stores the **path** of the target |
| Own inode? | No: same inode number as the original | Yes: its own inode |
| Original file deleted | Still works (data freed only when link count = 0) | **Breaks** (dangling link) |
| Across file systems | **No** | Yes |
| Can point to a directory | **No** | Yes |
| Linux command | `ln target name` | `ln -s target name` |

### 6.3 Common file systems (awareness) 🟢 / 🎯 Govt
Only facts checked on Microsoft Learn / Wikipedia pages are written here.

| File system | Where you meet it | Journaling? | Max size of ONE file | Remember |
|---|---|---|---|---|
| **FAT32** | Old Windows; USB drives and memory cards (most compatible) | No | **4 GB minus 1 byte** (2³² − 1 bytes, Wikipedia; Microsoft's table rounds to 4 GiB) | Linked allocation through the FAT; no file permissions |
| **exFAT** | Microsoft, 2006; "optimized for flash memory such as USB flash drives and SD cards" | No ("not journaled") | Very large | Official file system of SDXC cards |
| **NTFS** | Default file system of the Windows NT family (all modern Windows) | **Yes** (metadata journaling, `$LogFile`) | Very large | Permissions (ACLs), encryption, compression, hard + soft links, MFT |
| **ext4** | Linux (default on Debian, Ubuntu and many others) | **Yes** | 16 TiB with 4 KiB blocks | Uses extents |
| **APFS** | Apple: macOS, iOS; "optimized for solid-state drive storage" | Not a classic journal: it writes changed metadata to new places instead of overwriting (Wikipedia) | Very large | Macs with flash storage were converted to APFS from macOS 10.13 (Wikipedia) |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A file system is the part of the operating system that organises, stores, retrieves and protects files on a storage device. It keeps each file's metadata, like name, size, owner, permissions, timestamps and block locations, in a file control block, called an inode in Unix. It organises names in directories, decides which disk blocks each file gets, and tracks free space. Examples are NTFS on Windows, ext4 on Linux and FAT32 on pen drives."

### 🗣️ 30-second answer (allocation methods)
> "There are three main allocation methods. In contiguous allocation, a file gets consecutive blocks and the directory stores the start and length. It is fast and supports direct access, but suffers from external fragmentation and files are hard to grow. In linked allocation, each block points to the next one, so any free block can be used and there is no external fragmentation, but random access is slow and each block loses space to a pointer. FAT is a variant that keeps all these pointers in one table. In indexed allocation, each file has an index block that lists all its blocks, so it supports direct access without external fragmentation, at the cost of the index block. Unix inodes use a combined scheme with direct, single, double and triple indirect pointers."

### 🗣️ 30-second answer (journaling, asked by Cognizant GenC)
> "Journaling means the file system first writes the changes it is about to make into a log, called the journal, commits them, and only then writes them to their real places on disk. If the system crashes, on reboot it replays committed transactions from the journal and ignores uncommitted ones. So the file system stays consistent and recovery is fast, because only the journal is read instead of scanning the whole disk with fsck or CHKDSK. Most systems journal only metadata to save writes. ext4 and NTFS are journaling file systems."

### ❓ Most asked questions
**Q1. What is a file system in an OS?** *(Unstop, Basic; also GeeksforGeeks Q91)*
The OS component that stores, organises, finds and protects files on storage media. Examples: NTFS, FAT32, ext4.

**Q2. What are the benefits of journaling in file systems?** *(Unstop, Advanced; Cognizant GenC page: "Explain the concept of journaling in file systems and its benefits.")*
Changes are written to a log before being applied, so after a crash the file system replays or discards them: consistency, fast recovery, reliability.

**Q3. What are inodes, and what information do they store?** *(placementpreparation.io)*
An inode is the Unix file control block: type and permissions, owner, group, size, timestamps, link count and pointers to the data blocks. Not the name.

**Q4. What is the difference between hard links and soft links?** *(placementpreparation.io)*
Hard link = another name for the same inode, survives deletion of the original, same file system only. Soft link = a file holding the path, breaks if the target is deleted, can cross file systems and point to directories.

**Q5. What is the difference between a file and a directory?** *(placementpreparation.io)*
A file holds data. A directory is a special file whose content is a list of names pointing to other files or directories.

**Q6. Explain the file allocation methods.** *(GeeksforGeeks "File Allocation Methods"; Testbook MCQs; GATE)*
Contiguous, linked, indexed: see the 30-second answer and table 6.1.

**Q7. What is a File Allocation Table (FAT)?** *(GeeksforGeeks Q95)*
A table at the start of the disk with one entry per block; each entry holds the next block of the file or an end marker. It is linked allocation with the links moved into one table.

**Q8. Define bit vector.** *(GeeksforGeeks Q94)*
A free-space method where each disk block is represented by one bit (1 = free, 0 = allocated in the Silberschatz convention).

**Q9. Name the operations on a file.** *(GeeksforGeeks Q93)* Create, open, read, write, append, rename, delete, truncate, close (plus seek).

**Q10. What is the direct access method?** *(GeeksforGeeks Q28)* Reading or writing any record directly by its number, without reading the ones before it.

### 🔁 Follow-up questions interviewers may ask
- **Is FAT linked or indexed?** → Linked: the next-block links are just stored in one table instead of inside the blocks.
- **Why is random access slow in linked allocation?** → To reach block k you must read the k − 1 blocks before it to find the pointers.
- **Why can't contiguous files grow easily?** → The block right after the file may already belong to another file; then the whole file must move.
- **Where is the file name stored?** → In the directory entry, not in the inode.
- **What happens to a hard link when the original is deleted?** → Nothing: the data stays until the link count becomes 0.
- **Why do most file systems journal only metadata?** → Journaling data too means writing every data block twice; metadata journaling keeps the structure consistent with fewer writes.
- **Larger block size: good or bad?** → Better throughput (fewer, bigger reads) but more internal fragmentation (GATE 2003).
- **Does ext4 use the triple-indirect scheme?** → ext2/ext3 do; ext4 uses extents (start + length).

### ⚠️ Common mistakes
- "The inode stores the file name." ❌ The directory does. (Some websites write this wrongly.)
- "Linked allocation has no fragmentation at all." ❌ No **external** fragmentation; the last block still has **internal** fragmentation.
- "Indexed allocation has no overhead." ❌ It needs a whole index block per file.
- Mixing up **FAT** (a table inside a FAT file system) with **MBR/GPT** (the partition table of the whole disk, Lesson 5).
- In inode numericals: forgetting to divide block size by pointer size, using 10⁹ instead of 2³⁰, or adding the triple-indirect term when the question has none.
- Assuming 1 = free in every bitmap question. Read the question: OSTEP uses 0 = free.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2004:** i-node, 10 direct + single + double + triple, 1 KB blocks, 32-bit addresses → about **2³⁴ bytes**.
- **GATE CS 2019:** 12 direct + single + double, 4 kB blocks, 32-bit addresses → **4.0 GB**.
- **GATE CS 2012:** 8 direct + 1 indirect + 1 doubly indirect, 128 B blocks, 8 B addresses → **35 KB** (not "dependent on the size of the disk").
- **GATE CS 2014 (Set 2):** FAT with 4-byte entries, 100 × 10⁶ byte disk, 10³ byte blocks → FAT takes 0.4 × 10⁶ bytes, so the max file = **99.6** (× 10⁶ bytes).
- **GATE CS 2017 (Set 2):** no external fragmentation allowed → **linked and indexed only**.
- **GATE CS 2008:** data blocks of a very large Unix file → **an extension of indexed allocation**.
- **GATE CS 2003:** larger block size → **better throughput, poorer space utilisation**.
- **GATE CS 2002:** max file size in index allocation depends on **block size, number of index blocks and address size**.
- **GATE CS 2022:** insert a block between the 50th and 51st block of a 100-block file: contiguous = 50 reads + 50 writes + 1 write = 101; linked = 50 reads + 2 writes = 52 → **153**.
- **GATE CS 2026 (Set 2):** free-block list, 16 GB disk, 2 KB blocks, 32-bit block numbers, 4-byte next pointer → each list block holds (2048 − 4) ÷ 4 = 511 numbers; 2²³ ÷ 511 rounded up = **16417**.
- **GATE CS 1993:** the root directory of a disk should be placed **at a fixed location on the disk**.
- **IBPS SO IT Officer Mains 2024 (held 14 Dec 2024; memory-based paper by Adda247):** "Which of the following is NOT a valid file system format?" NTFS, exFAT, FAT32, **FAT84**, ReFS → **FAT84** (ReFS, the Resilient File System, is a real Microsoft file system).
- **IBPS SO IT Officer Mains 2022 (held 29 Jan 2023; memory-based paper by Adda247):** partitioning styles in Windows → **MBR and GPT** (NTFS/FAT32 are file systems, not partition styles: Lesson 5).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/) | Blocks and the inode record card, directory trees and links, contiguous / linked / FAT / indexed on one disk, the inode numerical step by step, the bitmap, journaling during a power cut. |
| [Gate Smashers: L-7.1 File System in Operating System (YouTube)](https://www.youtube.com/watch?v=0LtuQhNFFe0) | Overview of file systems in Windows, Linux, Unix, Android. Hindi with English terms. (Video checked: YouTube confirms this title and channel.) |
| [Gate Smashers: L-7.3 Allocation Methods (YouTube)](https://www.youtube.com/watch?v=J6wVO4pvUCw) | Contiguous vs non-contiguous allocation. Hindi. (Video checked.) |
| [Gate Smashers: L-7.6 Indexed File Allocation (YouTube)](https://www.youtube.com/watch?v=S6lLRz7SQUw) | Index block, direct access, overhead. Hindi. (Video checked.) |
| [Udacity: Inode Structure (YouTube)](https://www.youtube.com/watch?v=tMVj22EWg6A) | English, short: direct and indirect pointers in an inode. (Video checked.) |
| [You Suck at Programming: what is an inode? (hardlinks, symlinks) (YouTube)](https://www.youtube.com/watch?v=ScDv02ff8oc) | English, hands-on Linux terminal demo of inodes, hard links and symlinks. Optional. (Video checked.) |
| [YouTube search: journaling file system explained](https://www.youtube.com/results?search_query=journaling+file+system+explained) | This is a **search link**, not one checked video. Pick a short one from a known channel. |
| [GeeksforGeeks: File Allocation Methods](https://www.geeksforgeeks.org/operating-systems/file-allocation-methods/) | Text + diagrams: contiguous, linked, indexed, multilevel index. (⚠️ It says the inode stores the file name; that part is wrong, see section 1.4.) |
| [OSTEP: File System Implementation (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf) · [OSTEP: Crash Consistency: FSCK and Journaling (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf) | Free textbook chapters: inodes, multi-level index, bitmaps, FAT; journaling step by step. Optional, deeper. |

---

## 10. Quick revision
1. **File** = named data; **file system** = the OS part that stores, names, finds and protects files (NTFS, ext4, FAT32). The disk is a row of **blocks**.
2. **FCB / inode** = the file's record card: type, permissions, owner, size, timestamps, link count, block pointers. **Not the name**: that is in the **directory**.
3. **Allocation:** contiguous (fast, direct access, **external fragmentation**, hard to grow) · linked (no external fragmentation, **slow random access**, pointer per block; **FAT** = links in one table) · indexed (direct access, no external fragmentation, **index block overhead**).
4. **Inode max file size = (direct + n + n² + n³) × block size**, n = block size ÷ pointer size. 12 direct + 3 indirect, 4 KB, 4 B → 48 KB + 4 MB + 4 GB + 4 TB.
5. **Free space:** bitmap (1 bit per block), linked list, grouping, counting. **Journaling** = write the change to a log, commit, then apply → after a crash, replay or skip → consistent and fast recovery (ext4, NTFS).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Next: Lesson 33: Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK).** Today we decided **which blocks** a file gets. Next we see **in what order** the disk arm should visit the blocks that many processes ask for.
