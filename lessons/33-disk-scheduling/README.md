<!-- Folder: Lesson 33 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Inside a hard disk: platter, surface, track, sector, cylinder, head, arm | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#structure) |
| 2. Disk access time = seek time + rotational latency + transfer time | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time) |
| 3. FCFS: serve the requests in arrival order (640) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#fcfs) |
| 4. SSTF: always go to the nearest request (236) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf) |
| 5. SCAN (elevator) and LOOK (331 and 299) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look) |
| 6. C-SCAN and C-LOOK: one direction only (382 and 322) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook) |
| 7. All six algorithms on the same queue | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#differences) |
| 📋 **Question bank: 65 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** one classic request queue is used for every algorithm (cylinders 0–199, head 53, requests 98, 183, 37, 122, 14, 124, 65, 67). For SCAN, C-SCAN, LOOK and C-LOOK the head moves towards 199, and the C-SCAN / C-LOOK return jump is counted (GATE 2016's accepted answer counts it); totals without the jump are also given. Average rotational latency = half a rotation. All numbers were checked with a small disk-scheduling simulator and by hand.

---

# Lesson 33: Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK) 🟡 IMPORTANT (🎯 numericals)

## 0. In one line
Many disk requests wait in a queue, and the OS picks the **order** in which to serve them so that the disk's read/write head **moves as little as possible**. Less head movement = less **seek time** (the time the head spends moving) = a faster disk.

> **Quick recall (Lessons 6, 8, 14, 32):** The disk is an **I/O device**, much slower than the CPU; when it finishes a read it raises an **interrupt** (Lesson 6). A process waiting for the disk is in the **Waiting** state (Lesson 8). **FCFS** serves in arrival order (fair, no starvation) and **SJF** runs the shortest job first (fast on average, but long jobs can **starve**) (Lesson 14). A file's blocks are stored on the disk using **contiguous**, **linked** or **indexed** allocation (Lesson 32).
>
> **Today's question:** many processes ask the disk for data at the same time. In which order should the disk serve them?

---

## 1. What is it?

### 1.1 Inside a hard disk: the words you need first 🟡

```
   TOP VIEW of one surface

        .-~~~~~~~~~-.
      /   .-~~~~~-.   \      ← tracks (rings, one inside another)
     |   /  .---.  \   |
     |  |  ( ● )  |▒|  |     ▒ = a sector (a piece of one track)
     |   \  '---'  /   |     ● = spindle (the axle the platter spins on)
      \   '-~~~~~-'   /
        '-~~~~~~~~~-'

   SIDE VIEW (3 platters = 6 surfaces = 6 heads)

                 spindle
                    │                        arm assembly
                    │            ●───────────┤   head for the top surface
   ═════════════════╪═════════════════════   │   platter 1
                    │            ●───────────┤   head for the bottom surface
                    │            ●───────────┤
   ═════════════════╪═════════════════════   │   platter 2
                    │            ●───────────┤
                    │            ●───────────┤
   ═════════════════╪═════════════════════   │   platter 3
                    │            ●───────────┤
                                 ↑
              all heads sit over the same track number = one CYLINDER
```

| Word | Meaning |
|---|---|
| **Platter** | A round, flat, spinning plate that stores data. All platters spin together on one **spindle** (the central axle). Typical speeds are **7,200 to 15,000 RPM** (rotations per minute) (OSTEP, a free OS textbook). |
| **Surface** | One side of a platter. Each platter has **2 surfaces** (OSTEP). |
| **Track** | One ring on a surface. UIC course notes (based on the Silberschatz textbook): surfaces are "divided into a number of concentric rings called tracks". |
| **Sector** | A piece of a track: the smallest unit the disk reads/writes, "traditionally containing 512 bytes" (UIC). |
| **Read/write head** | Reads and writes data. **One head per surface** (OSTEP). |
| **Arm** | Holds a head. All arms are joined in "a common arm assembly which moves all heads simultaneously" (UIC). |
| **Cylinder** | "The collection of all tracks that are the same distance from the edge of the platter" (UIC). Track 40 of every surface = cylinder 40. **Number of cylinders = tracks per surface.** |

- A sector is found by **(cylinder, head = surface, sector number)**.
- **Capacity = surfaces × tracks per surface × sectors per track × bytes per sector.**
- In scheduling numericals, **cylinder** and **track** are used the same way: head movement = cylinders (or tracks) crossed.

### 1.2 Disk access time 🔴

Every request goes through **three steps**:

```
 ① SEEK                       ② ROTATIONAL LATENCY               ③ TRANSFER
 arm moves the head    →      wait until the wanted sector  →   read/write the data
 to the right cylinder        spins under the head               as it passes the head
```

| Part | Definition | How to find it |
|---|---|---|
| **Seek time** | Time to move the head to the right cylinder. UIC: "the time required to move the heads from one cylinder to another". GeeksforGeeks (interview Q97): "usually the largest component of disk access time". | Given (average seek), or cylinders moved × time per cylinder |
| **Rotational latency** | UIC: "the amount of time required for the desired sector to rotate around and come under the read-write head". It can be anything from 0 to one full rotation. | **Average = half a rotation** |
| **Transfer time** | Time to actually read/write the data. | Data size ÷ transfer rate, or (sectors read ÷ sectors per track) × one rotation |

```
One rotation (ms)          = 60,000 ÷ RPM          (60 seconds × 1000 ms)
Average rotational latency = ½ × one rotation       (worst case = 1 full rotation)
Disk access time           = seek time + rotational latency + transfer time  (+ controller time, if given)
```
(**Controller time** = extra time added by the disk's controller electronics. Add it only when a question gives it.)

| RPM | One rotation | Average rotational latency |
|---|---|---|
| 6,000 | 10 ms | 5 ms |
| 7,200 | 8.33 ms | 4.17 ms |
| 10,000 | 6 ms | 3 ms |
| 15,000 | 4 ms | 2 ms |

(UIC: 7200 rpm = "120 revolutions per second".)

### 1.3 Disk scheduling 🔴
**Disk scheduling** = the OS deciding the **order** in which the pending disk requests in the **disk queue** are served, to reduce total **head movement** (and so seek time). Wikipedia: "I/O scheduling is sometimes called disk scheduling."

---

## 2. Why do we need it? 🟡

- Many processes (Chrome, a database, a backup job) send disk requests at the same time. They wait in the **disk queue**.
- Each request is for some cylinder. If we serve them in a bad order, the head **swings back and forth** across the disk, and every swing costs seek time.
- Seek is mechanical and slow, so the OS **reorders** the requests to cut head movement.
- It is the same idea as CPU scheduling (Lesson 14), but the "cost" of a job is the **distance the head moves**. OSTEP: the disk scheduler "will try to follow the principle of SJF (shortest job first)".
- **It only helps when more than one request is waiting.** UIC: "With very low loads all algorithms are equal, since there will normally only be one request to process at a time." (🎯 GATE 2004 tests this: answer 0% improvement.)

---

## 3. How does it work?

### How to solve ANY disk-scheduling numerical (5 steps) 🔴
1. Write down: **head position**, the queue **in arrival order**, the **disk range** (0 to last cylinder), and for the SCAN family, the **direction**.
2. Find the **service order** with the algorithm's rule. For the SCAN family, sort the requests and split them into "above the head" and "below the head".
3. Add any **end cylinder** the head touches (0 or the last cylinder) to the path.
4. **Head movement** = sum of |next − current| over all moves.
5. If time is asked: **time = cylinders moved × time per cylinder**.

**Shortcut** (when the head changes direction only once): total = |turning point − start| + |turning point − last cylinder served|.

### The ONE queue used for every algorithm in this lesson
> Cylinders **0–199**, head at **53**, requests in arrival order: **98, 183, 37, 122, 14, 124, 65, 67**.
> This is the classic textbook example (UIC notes: SSTF needs 236, "down from 640 required" for FCFS). For SCAN, C-SCAN, LOOK and C-LOOK the head is **moving towards 199** (larger numbers), and the C-SCAN / C-LOOK **return jump is counted**.

---

### 3.1 FCFS (First Come First Served) 🔴
**Rule:** serve in arrival order (a FIFO queue, like FCFS CPU scheduling in Lesson 14).

| Move | From → To | Cylinders |
|---|---|---|
| 1 | 53 → 98 | 45 |
| 2 | 98 → 183 | 85 |
| 3 | 183 → 37 | 146 |
| 4 | 37 → 122 | 85 |
| 5 | 122 → 14 | 108 |
| 6 | 14 → 124 | 110 |
| 7 | 124 → 65 | 59 |
| 8 | 65 → 67 | 2 |
| | **Total** | **640** |

```
FCFS (total 640)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 98             ─────────►   +45
183                      ─────────────────►   +85
 37         ◄──────────────────────────────   +146
122         ──────────────────►   +85
 14     ◄──────────────────────   +108
124     ──────────────────────►   +110
 65               ◄────────────   +59
 67               ●   +2
```
- ✅ Simple, fair, **no starvation**. ❌ Ignores where the head is: UIC points at "the wild swing from cylinder 122 to 14 and then back to 124".

### 3.2 SSTF (Shortest Seek Time First) 🔴
**Rule:** from where the head is now, go to the **nearest** pending request (either direction).

| Head at | Nearest pending request (distance) | Moved |
|---|---|---|
| 53 | 65 (12) · 37 is 16 away | 12 |
| 65 | 67 (2) | 2 |
| 67 | 37 (30) · 98 is 31 away | 30 |
| 37 | 14 (23) | 23 |
| 14 | 98 (84): nothing left below | 84 |
| 98 | 122 (24) | 24 |
| 122 | 124 (2) | 2 |
| 124 | 183 (59) | 59 |
| | **Total** (order 65, 67, 37, 14, 98, 122, 124, 183) | **236** |

```
SSTF (total 236)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 65             ──►   +12
 67               ●   +2
 37         ◄──────   +30
 14     ◄────   +23
 98     ─────────────────►   +84
122                      ─────►   +24
124                           ●   +2
183                           ────────────►   +59
```
- ✅ Much less movement than FCFS (236 vs 640), high **throughput** (requests served per second). (🎯 GATE 1999: "nearest cylinder next" gives the best throughput.)
- ❌ **Starvation:** UIC: SSTF "may lead to starvation if a constant stream of requests arrives for the same general area of the disk". Same problem as SJF (Lesson 14).
- ❌ **Not optimal:** UIC: the distance "could be reduced still further to 208 by starting with 37 and then 14 first". SSTF is greedy.
- **Tie** (two requests equally near)? Follow the question. If it gives no rule, this course **keeps the current direction**.

### 3.3 SCAN (the elevator algorithm) 🔴
**Rule:** move in the current direction, serving every request on the way, **all the way to the end of the disk**; then reverse and serve the rest.

Path (moving up): 53 → 65 → 67 → 98 → 122 → 124 → 183 → **199** → 37 → 14

```
SCAN, moving up (total 331)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 65             ──►   +12
 67               ●   +2
 98               ───────►   +31
122                      ─────►   +24
124                           ●   +2
183                           ────────────►   +59
199                                       ───►   +16
 37         ◄─────────────────────────────────   +162
 14     ◄────   +23
```
**Total = (199 − 53) + (199 − 14) = 146 + 185 = 331.**

- No starvation: every request is reached within a sweep. OSTEP: "In disks, it just prevents starvation."
- ⚠️ **Direction matters:** if the head were moving towards 0 first: 53 → 37 → 14 → **0** → 65 → … → 183 = 53 + 183 = **236** (the Silberschatz-style figure; Gordon College course notes give the same 236).

### 3.4 C-SCAN (Circular SCAN) 🔴
**Rule:** serve in **one direction only**. At the end, jump back to the other end **without serving anything**, then continue in the same direction.

Path: 53 → … → 183 → 199 ⇢ **0** → 14 → 37

```
C-SCAN, moving up (total 382 with the jump)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 65             ──►   +12
 67               ●   +2
 98               ───────►   +31
122                      ─────►   +24
124                           ●   +2
183                           ────────────►   +59
199                                       ───►   +16
  0  ◄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄   (jump 199)
 14  ───►   +14
 37     ────►   +23
```
**Total = 146 + 199 (jump) + 37 = 382.** Without the jump: 146 + 37 = 183.

> 🔴 **Return-jump convention (questions differ):** GATE 2016's accepted answer (346, a C-LOOK question) **counts** the jump; GeeksforGeeks' worked examples and Testbook's C-SCAN solution (193) also count it. ✅ **This course: count the return jump unless the question says otherwise**, and write your convention in one line in descriptive answers.

- **Why circular?** OSTEP: C-SCAN "is a bit more fair to inner and outer tracks, as pure back-and-forth SCAN favors the middle tracks". UIC: it treats "all requests in a circular queue fashion". → **More uniform waiting time.**

### 3.5 LOOK 🔴
**Rule:** like SCAN, but turn around at the **last request** in that direction, not at the disk end. UIC: LOOK improves SCAN "by looking ahead at the queue of pending requests, and not moving the heads any farther towards the end of the disk than is necessary".

Path: 53 → 65 → 67 → 98 → 122 → 124 → **183** → 37 → 14

```
LOOK, moving up (total 299)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 65             ──►   +12
 67               ●   +2
 98               ───────►   +31
122                      ─────►   +24
124                           ●   +2
183                           ────────────►   +59
 37         ◄──────────────────────────────   +146
 14     ◄────   +23
```
**Total = (183 − 53) + (183 − 14) = 130 + 169 = 299.** (Moving towards 0 first: 208, Gordon College notes.)

For the same direction, LOOK never moves more than SCAN (checked on 2,000 random queues with our simulator).

### 3.6 C-LOOK 🟡
**Rule:** like C-SCAN, but go only to the **last request**, then jump to the **lowest pending request** (not to cylinder 0).

Path: 53 → … → 183 ⇢ **14** → 37

```
C-LOOK, moving up (total 322 with the jump)
cyl  0         50        100       150      199
     |----+----|----+----|----+----|----+----|
 53             ●  start
 65             ──►   +12
 67               ●   +2
 98               ───────►   +31
122                      ─────►   +24
124                           ●   +2
183                           ────────────►   +59
 14     ◄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄   (jump 169)
 37     ────►   +23
```
**Total = 130 + 169 (jump) + 23 = 322.** Without the jump: 153.

---

### 3.7 More solved numericals 🔴

**Solved 1: access time (worked example).** Average seek 4 ms, 6000 RPM, read 4 KB at 40 MB/s (take 1 MB = 1000 KB here).
```
Step 1: seek                         = 4 ms (given)
Step 2: one rotation = 60,000 ÷ 6000 = 10 ms  → average latency = 10 ÷ 2 = 5 ms
Step 3: transfer = 4 KB ÷ 40,000 KB/s = 0.0001 s = 0.1 ms
Step 4: access time = 4 + 5 + 0.1    = 9.1 ms
```
Real disk (OSTEP): a 15,000 RPM drive with 4 ms average seek reads a random 4 KB block in about 4 ms + 2 ms + 30 microseconds ≈ **6 ms**. Seek and rotation dominate; the transfer is tiny.

**Solved 2 (🎯 GATE 2011):** 100 libraries, each one random disk access; seek 10 ms; 6000 RPM; transfer ignored.
```
6000 RPM → one rotation = 10 ms → average latency = 5 ms
Per access = 10 + 5 = 15 ms  →  100 × 15 = 1500 ms = 1.5 s     (options 0.50, 1.50, 1.25, 1.00 s)
```

**Solved 3 (🎯 GATE 2015 Set 1):** seek 4 ms, 10,000 RPM, 600 sectors per track; a file of 2000 sectors; every sector needs a seek; average latency = half a rotation.
```
One rotation = 60,000 ÷ 10,000 = 6 ms → average latency = 3 ms
Transfer of one sector = 6 ms ÷ 600 = 0.01 ms
Per sector = 4 + 3 + 0.01 = 7.01 ms  →  2000 × 7.01 = 14,020 ms
```

**Solved 4 (🎯 GATE 2009, time from movement):** 100 cylinders, head 50, requests 4, 34, 10, 7, 19, 73, 2, 15, 6, 20; SSTF; 1 ms per cylinder.
```
SSTF: 50 → 34 → 20 → 19 → 15 → 10 → 7 → 6 → 4 → 2 → 73
Moves: 16 + 14 + 1 + 4 + 5 + 3 + 1 + 2 + 2 + 71 = 119 cylinders → 119 × 1 ms = 119 ms
```

**Solved 5 (🎯 GATE 1995, FCFS vs SSTF):** tracks 0–99, head 55, queue 10, 70, 75, 23, 65.

| Algorithm | Path | Moves | Total |
|---|---|---|---|
| FCFS | 55 → 10 → 70 → 75 → 23 → 65 | 45 + 60 + 5 + 52 + 42 | **204** |
| SSTF | 55 → 65 → 70 → 75 → 23 → 10 | 10 + 5 + 5 + 52 + 13 | **85** |

**Solved 6 (🎯 GATE 2007, capacity):** 16 surfaces, 128 tracks per surface, 256 sectors per track, 512 bytes per sector.
```
Capacity = 2^4 × 2^7 × 2^8 × 2^9 = 2^28 bytes = 256 MB
Sectors  = 2^4 × 2^7 × 2^8 = 2^19  → 19 bits to name one sector       (answer: 256 Mbytes, 19 bits)
```

> All numbers in this lesson were checked with a small disk-scheduling simulator (all six algorithms, both directions, return jump on/off) and by hand.

### 3.8 Read the question: conventions that change the answer 🔴

| Check | What to do |
|---|---|
| **Direction** | Use the given direction. If only the previous request is given, the head moves **from it towards the current cylinder** (GATE IT 2004: previous 90, now 120 → moving up; Testbook: "just finished a request at track 125, and currently serving a request at track 143" → moving up). |
| **SCAN vs LOOK** | SCAN goes to the disk end (GATE 2001's elevator answer, 33.6 ms, goes to track 99 and back). LOOK turns at the last request. ⚠️ GATE 2015 Set 1's wording is disputed (section 8). |
| **Return jump** | C-SCAN / C-LOOK: count it unless told otherwise (GATE 2016: 346). |
| **Last cylinder** | "Cylinders 0 to 199" or "200 cylinders" → end = 199. "201 cylinders, numbered 0 to 200" → end = 200. |
| **Request at the head's cylinder** | Served first with 0 movement, and it still counts as a serviced request (GATE 2014: cylinder 100 is served first). |
| **SSTF tie** | Follow the question; if no rule is given, keep the current direction (this course). |

---

## 4. Real-world example 🟡
**A lift (elevator) in an office building = SCAN.**
- People press floors in random order: those are the requests.
- The lift goes up, stopping at every requested floor, then comes down. Wikipedia: like a lift that "continues to travel in its current direction (up or down) until empty".
- OSTEP's example: a lift going down from floor 10 to 1 does not go up to floor 4 just because 4 is "closer". If it always went to the nearest call (that is SSTF), someone on the top floor could wait forever.
- A lift that only picks people up while going **up**, then rushes back to the ground floor empty, would be **C-SCAN**.

---

## 5. Practical relevance: where it matters for a software engineer
- **Random vs sequential I/O:** each random read on a hard disk pays a seek and a rotation (≈ 6–13 ms on OSTEP's example drives), while the transfer is microseconds. OSTEP's tip: "When at all possible, transfer data to and from disks in a sequential manner." That is why log files and databases prefer **sequential writes**, and why **contiguous allocation** (Lesson 32) reads fast.
- **SSDs** 🟢: an SSD (solid state drive) has **no moving head**. Wikipedia: "solid state memory devices have a constant seek time independent of location". UIC: with SSDs, "certain problems such as the scheduling of disk accesses simply do not apply". So these algorithms matter mainly for spinning **hard disks (HDD)**.
- **Who schedules today?** 🟢 OSTEP: modern disks have "sophisticated internal schedulers themselves"; the OS usually picks "what it thinks the best few requests are (say 16)" and the disk orders them. Linux offers I/O schedulers named `mq-deadline`, `bfq`, `kyber` and `none` (Wikipedia: I/O scheduling). Name awareness only.

---

## 6. Important differences

### 6.1 All six algorithms 🔴 (same classic queue, head 53, moving up, return jumps counted)

| Algorithm | Rule | Total | Starvation? | Notes / when used |
|---|---|---|---|---|
| **FCFS** | Arrival order | 640 | No | Fair, simple; wild swings. Fine for very light load. |
| **SSTF** | Nearest request next | 236 | **Yes** (far requests) | Least movement here; best throughput; not always optimal (208 possible). |
| **SCAN** (elevator) | Sweep to the disk end, reverse | 331 | No | Middle cylinders are served more often than the edges. |
| **C-SCAN** | One direction to the end, jump to the start | 382 (183 without jump) | No | More uniform waiting time. |
| **LOOK** | Like SCAN, turn at the last request | 299 | No | Saves the empty trip to the end. |
| **C-LOOK** | Like C-SCAN, turn at the last request, jump to the lowest request | 322 (153 without jump) | No | Uniform waiting, less movement than C-SCAN. |

**Which to choose?** UIC notes: "For slightly larger loads, SSTF offers better performance than FCFS, but may lead to starvation when loads become heavy enough. For busier systems, SCAN and LOOK algorithms eliminate starvation problems."

### 6.2 CPU scheduling (Lesson 14) vs disk scheduling 🟡

| | CPU scheduling (Lesson 14) | Disk scheduling (this lesson) |
|---|---|---|
| What waits | Processes in the ready queue | I/O requests in the disk queue |
| "Cost" of a job | Burst time | Distance the head must move (seek) |
| Arrival order | FCFS: no starvation, convoy effect | FCFS: no starvation, wild swings |
| Shortest first | SJF: lowest average waiting time, long jobs can starve | SSTF: low movement, far requests can starve |
| What we measure | Waiting / turnaround time | Total head movement (cylinders) or seek time |

### 6.3 SCAN vs C-SCAN vs LOOK vs C-LOOK 🔴

| | Serves in | Turns / jumps at |
|---|---|---|
| SCAN | Both directions | The **disk end** (0 or last cylinder) |
| LOOK | Both directions | The **last request** |
| C-SCAN | One direction | Goes to the disk end, **jumps to the other end** |
| C-LOOK | One direction | Goes to the last request, **jumps to the farthest request on the other side** |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Disk scheduling is how the operating system decides the order in which pending disk I/O requests are served. The goal is to reduce the total movement of the disk head, which reduces seek time and increases throughput. Common algorithms are FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK."

### 🗣️ 30-second answer
> "On a hard disk, every request pays a seek, which is moving the arm to the right cylinder, then rotational latency, waiting for the sector to spin under the head, and then the transfer. Seek is usually the biggest part, so when many requests are waiting, the OS reorders them to cut head movement. FCFS serves them in arrival order: fair, but the head swings a lot. SSTF always picks the nearest request: very little movement, but far requests can starve. SCAN, the elevator algorithm, sweeps from one end to the other and back, so nobody starves. C-SCAN serves in one direction only and jumps back, which gives more uniform waiting. LOOK and C-LOOK are the same but turn at the last request instead of the disk end. On SSDs there is no moving head, so these algorithms matter much less."

### ❓ Most asked questions
**Q1. Explain the concept of disk scheduling. Why is it important?** *(Unstop, Advanced Q13; placementpreparation.io Q33)*
The OS decides the order of pending disk requests to reduce head movement (seek time), which improves throughput and response time.

**Q2. What are common disk scheduling algorithms, and how do they work?** *(placementpreparation.io Q34)*
FCFS (arrival order), SSTF (nearest next), SCAN (sweep to the end and back), C-SCAN (one direction, jump back), LOOK / C-LOOK (turn at the last request).

**Q3. What is seek time?** *(GeeksforGeeks Q97)*
Time to move the head to the track/cylinder holding the data. Usually the largest part of disk access time.

**Q4. What is rotational latency?** *(GeeksforGeeks Q96)*
Time waiting for the wanted sector to rotate under the head. Average = half a rotation = 30,000 ÷ RPM ms.

**Q5. What is disk access time?**
Seek time + rotational latency + transfer time (+ controller time if given).

**Q6. Which algorithm can cause starvation, and why?**
SSTF: new requests near the head keep getting picked, so far requests may wait forever.

**Q7. Why is SCAN called the elevator algorithm?**
It moves like a lift: one direction, serving every request on the way, reversing only at the end.

**Q8. SCAN vs C-SCAN vs LOOK?**
SCAN: both directions, to the disk end. C-SCAN: one direction, jump back (uniform waiting). LOOK: turn at the last request (less movement).

### 🔁 Follow-up questions interviewers may ask
- **Does SSTF always give the minimum movement?** → No, it is greedy: 236 vs 208 possible in the classic example (UIC).
- **Which gives the best throughput?** → Nearest cylinder next (SSTF) (GATE 1999), at the cost of starvation.
- **Only one process runs and it waits for each I/O. Does FCFS → SSTF help?** → No, 0% (GATE 2004): the queue never has more than one request.
- **Do these algorithms help an SSD?** → Much less: no moving head, the same seek time everywhere.
- **Average latency from RPM?** → One rotation = 60,000 ÷ RPM ms; average = half.
- **Is the C-SCAN return trip counted?** → Questions differ; GATE 2016 and GeeksforGeeks count it. State your convention.

### ⚠️ Common mistakes
- Using a **full** rotation instead of **half** for average rotational latency.
- SCAN: forgetting the trip to the end. LOOK: adding it by mistake.
- C-SCAN / C-LOOK: counting or ignoring the return jump without reading the question.
- Starting SCAN in the wrong direction.
- Saying "SSTF is optimal" or "SSTF has no starvation". ❌ Both are wrong.
- Saying "FCFS can starve requests". ❌ It cannot.
- 60 ÷ RPM gives **seconds**; 60,000 ÷ RPM gives **milliseconds**.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2016 (Set 1):** C-LOOK, head 63 moving up, requests 47, 38, 121, 191, 87, 11, 92, 10 → 128 + 181 + 37 = **346** (jump counted).
- **GATE CS 2014 (Set 1):** SSTF, arm at 100, requests 30, 85, 90, 100, 105, 110, 135, 145 → 90 is served after **3** requests (100, 105, 110).
- **GATE CS 2020:** SSTF from 100 on (P,155), (Q,85), (R,110), (S,30), (T,115) → order R, T, Q, S, P. FALSE statement: "Q is serviced after S, but before T".
- **GATE CS 2015 (Set 1):** 100 tracks, head 50, requests 45, 20, 90, 10, 50, 60, 80, 25, 70; "additional distance" of SSTF compared with SCAN moving towards 100. SSTF = 130. Accepted answer **10**. ⚠️ The wording is disputed: examside reverses SCAN at the last request 90 (120 → SSTF moves 10 *more*); GATE Overflow's best answer takes SCAN to track 100 (140 → SSTF moves 10 *less*). Both readings give 10.
- **GATE CS 2009:** SSTF, 1 ms per cylinder → **119 ms**. **GATE CS 1995:** FCFS 204 vs SSTF 85. **GATE CS 1989:** 6 ms per cylinder → FCFS **876 ms**, closest-cylinder-next **360 ms**.
- **GATE CS 2001:** elevator from track 25 moving up, requests 32, 7, 45, 5, 10, 0.2 ms per track → 74 + 94 = 168 tracks = **33.6 ms** (goes to track 99).
- **GATE IT 2004:** previous request 90, now 120; SSTF and FCFS change direction **3 and 4** times. **GATE CS 2018:** SSTF with power per 100 cylinders and per reversal → 200 cylinders, 3 reversals → **85 mW**.
- **Access time:** GATE 2011 → **1.5 s**; GATE 2015 Set 1 → **14,020 ms**; GATE 2015 Set 2 (seek = 2 × latency, controller = 10 × disk transfer) → **6.11 ms**; GATE 2024 Set 2 (3000 random sectors, 6000 RPM, 5 ms seek, 500 sectors/track) → **30.06 s**; GATE 2026 Set 1 (15,000 RPM, 1 ms per track, 10 random sectors on each of tracks 5, 12, 7) → **77.3 ms**.
- **Concepts:** GATE 2004: single sequential process → FCFS to SSTF = **0%** gain. GATE 1999: best throughput = **nearest cylinder next**. GATE 1997: disk scheduling ↔ **SCAN** (batch ↔ FIFO, time sharing ↔ round robin, interrupt processing ↔ LIFO). GATE 2008: seek time is not linear in distance because of **arm starting and stopping inertia**. GATE 2007: capacity **256 MB, 19 bits**.
- **Govt exams (IBPS SO IT, RBI, NABARD, SEBI):** I checked one IBPS SO IT Officer Mains memory-based paper (2023 cycle, held 28 January 2024, Adda247 PDF): it had **no** disk-scheduling question. Expect at most one-liners: "elevator algorithm = SCAN", "access time = seek + latency + transfer", "which algorithm can starve = SSTF".

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/) | Disk parts, the three parts of access time with a spinning platter, a head-movement chart drawn move by move for all six algorithms, the comparison bar chart. |
| [Gate Smashers: L-6.3 Disk Scheduling Algorithm (YouTube)](https://www.youtube.com/watch?v=9uoa_p8q47Y) | Intro to the algorithms. The channel teaches in Hindi mixed with English. (Video checked: YouTube confirms this title and channel.) |
| [Gate Smashers: L-6.2 Disk Access Time with Example (YouTube)](https://www.youtube.com/watch?v=udZi6uiR8bM) | Seek, rotational and transfer time with an example. (Video checked: YouTube confirms this title and channel.) |
| [Sudhakar Atchala: Disk Scheduling Algorithms One-Shot (YouTube)](https://www.youtube.com/watch?v=xnDXeSEeac4) | FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK with examples in one video. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: disk scheduling algorithms](https://www.youtube.com/results?search_query=disk+scheduling+algorithms+fcfs+sstf+scan+cscan+look) | This is a **search link**, not a checked video. |
| [GeeksforGeeks: Disk Scheduling Algorithms](https://www.geeksforgeeks.org/operating-systems/disk-scheduling-algorithms/) | All six with worked examples (head 50; they count the return jump). |
| [UIC course notes: Mass-Storage Structure](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/10_MassStorage.html) | Disk structure, the classic 53 / 98, 183… example, how to choose an algorithm. |
| [OSTEP: Hard Disk Drives (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf) | Free textbook chapter: I/O time maths, SSTF, elevator, C-SCAN. Optional. |

---

## 10. Quick revision
1. **Disk parts:** platter (2 surfaces) → tracks (rings) → sectors (often 512 bytes). Same track on all surfaces = **cylinder**. One head per surface; all heads move together.
2. **Access time = seek + rotational latency + transfer.** One rotation = 60,000 ÷ RPM ms; **average latency = half** of that.
3. **Disk scheduling** = order the pending requests to cut total head movement (seek).
4. Classic queue (head 53): **FCFS 640 · SSTF 236 · SCAN 331 · C-SCAN 382 · LOOK 299 · C-LOOK 322** (moving up, return jumps counted).
5. **SSTF starves** far requests; **SCAN = elevator**; C-versions serve one direction (uniform wait); LOOK-versions turn at the last request. Always read the **direction** and the **return-jump** rule.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

**Next:** Lesson 34: RAID Levels (how several disks are combined for speed and safety).
