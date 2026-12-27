<!-- Folder: Lesson 9 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Context switch, step by step (save, pick, load, resume) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context) |
| 2. Context switching is pure overhead | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead) |
| 3. What triggers a context switch | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#triggers) |
| 4. The three schedulers | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers) |
| 5. CPU-bound vs I/O-bound: why a mix matters | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix) |
| 6. The dispatcher and dispatch latency | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher) |
| 7. Real-world example: VS Code, Spotify and Chrome on one core | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#example) |
| 📋 **Question bank: 63 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#practice) |

📄 Text versions: [questions.md](questions.md) (all 63 questions, no answers) · [practice.md](practice.md)

---

# Lesson 9: Context Switching, Schedulers and Dispatcher 🟡 IMPORTANT (context switching itself is 🔴)

## 0. In one line
A **context switch** is when the OS **saves the state of the running process** in its PCB and **loads the saved state of another process**, so the CPU can move between processes. **Schedulers** decide *which* process goes next; the **dispatcher** actually *hands the CPU* to it.

---

## 1. What is it?

### Quick recall from Lesson 8 (2 lines)
- A process moves through states: **New → Ready → Running → Waiting → Terminated**. Many processes can be *Ready*, but on one CPU core only **one** is *Running* at a time.
- Each process has a **PCB (Process Control Block)**: the OS's record of that process (process ID, state, program counter, registers, priority, memory info…).

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **Register** | A tiny, very fast storage box inside the CPU (Lesson 6) | Holds the numbers the CPU is working on right now |
| **Program counter (PC)** | The register that holds the address of the **next instruction** to run | "Next: instruction 105 of Chrome" |
| **Ready queue** | The waiting line of processes that are **ready to run** and only need the CPU | Spotify, Chrome, VS Code waiting for their turn |
| **Time slice** (time quantum) | The small amount of CPU time the OS gives a process before it may switch (Lesson 1) | A few milliseconds |
| **Overhead** | Time or work spent on management, not on the real job | Filling forms before the actual work starts |

### 1.1 Context 🔴
The **context** of a process = **its saved state**: the **program counter**, the **CPU registers**, and other information the OS needs to continue it later. The OS keeps it in the process's **PCB**.

Think of it like a **bookmark** in a book: page number + the line you were reading. With it, you can continue later from the exact same place.

### 1.2 Context switch 🔴
A **context switch** = the CPU **stops one process, saves its state (context) into its PCB, and loads the saved state of another process from that process's PCB**, so the other process can continue.

### 1.3 Schedulers 🟡
A **scheduler** is the part of the OS that **chooses** which process should move to the next step. There are three:
- **Long-term scheduler** (job scheduler): chooses which new processes are **admitted into memory** (New → Ready).
- **Short-term scheduler** (CPU scheduler): chooses which ready process **gets the CPU next** (Ready → Running).
- **Medium-term scheduler** (swapper): temporarily **swaps a process out** of RAM to the disk, and later **swaps it back in**.

### 1.4 Dispatcher 🟡
The **dispatcher** is the OS module that **gives the CPU to the process chosen by the short-term scheduler**. It does the actual hand-over: the context switch, switching to user mode, and jumping to the right place in the program.

---

## 2. Why do we need it?

### 2.1 Why context switching? 🔴
- In Lesson 1 you saw that one CPU core runs Chrome, Spotify and VS Code **in turns**, each for a tiny time slice.
- When the OS takes the CPU away from Chrome, Chrome is **not finished**. It must later continue **exactly** where it stopped, with the same register values.
- So before switching, the OS must **save** Chrome's state, and before Chrome runs again, the OS must **restore** it.
- Without context switching, there would be **no multitasking**: one program would have to finish completely before the next one could start.

### 2.2 Why schedulers? 🟡
- RAM is limited, so the OS cannot load **every** waiting job at once → the **long-term scheduler** decides how many and which ones come into memory.
- Many processes are ready, but the CPU can run only one per core → the **short-term scheduler** picks the next one, very often.
- Sometimes memory gets too full → the **medium-term scheduler** moves a process out to the disk for a while to make room.

### 2.3 Why a separate dispatcher? 🟡
Choosing (*"P2 should run next"*) and doing (*"actually stop P1 and start P2"*) are two different jobs. The scheduler **decides**; the dispatcher **does the low-level hand-over**. It runs on **every** switch, so it must be **very fast**.

---

## 3. How does it work?

### 3.1 Context switch, step by step 🔴
```
   P1 is RUNNING on the CPU
            │
 1. Something happens: timer interrupt / system call / I/O request
            │        (the OS takes control, in kernel mode)
 2. SAVE   → P1's program counter + registers are saved into PCB1
            │        (P1's state becomes Ready or Waiting)
 3. PICK   → the short-term scheduler chooses the next process: P2
            │
 4. LOAD   → P2's saved program counter + registers are loaded from PCB2
            │
 5. RESUME → P2 continues exactly where it had stopped earlier
```

```
   Process P1                 Operating System                  Process P2
   ──────────                 ────────────────                  ──────────
   running ──── interrupt ───▶ save state into PCB1
   (paused)                   load state from PCB2 ───────────▶ running
                                                                   │
   running ◀───────────────── load state from PCB1 ◀── interrupt ─┘
                              (after saving P2 into PCB2)          (paused)
```

**Memory trick:** *Save → Pick → Load → Resume.*

### 3.2 What triggers a context switch? 🔴
> **Preemptive** = the OS is allowed to take the CPU away from a running process before it finishes. (Details: Lesson 13.)

| Trigger | What happens | Example |
|---|---|---|
| **Timer interrupt** (time slice over) | The hardware timer fires; the OS takes the CPU back and gives it to the next process | Chrome used its few milliseconds; now Spotify's turn |
| **Process waits for I/O** | The running process asks for something slow (disk, keyboard, network) and cannot continue; it goes to *Waiting* | VS Code waits for your next key press |
| **Higher-priority process becomes ready** | In preemptive scheduling, the OS stops the current process for the more important one | A more important OS task becomes ready, so it runs first |
| **Process finishes** | It ends (*Terminated*), so the CPU goes to the next ready process | You close a program |

🟡 **Mode switch ≠ context switch** (recall Lesson 4): a system call switches the **mode** (user ↔ kernel) of the **same** process. A context switch moves the CPU to a **different** process. A system call causes a context switch only if the process must wait (for example, for the disk).

### 3.3 Context switching is pure overhead 🔴
While the OS is saving and loading states, **no user program is running**. The CPU does only bookkeeping. So:
- Context-switch time = **overhead** (no useful work for any program).
- **Too many switches** → a big share of CPU time is wasted on switching → the system gets slower.
- How long one switch takes depends on the **hardware** (for example, how many registers must be saved, memory speed) and on the OS. (No fixed number to memorise.)

```
Few switches:   | P1 ████████ |▒| P2 ████████ |▒| P3 ████████ |▒| ...
Too many:       | P1 ██ |▒| P2 ██ |▒| P3 ██ |▒| P1 ██ |▒| P2 ██ |▒| ...
                                      ▒ = context switch (wasted time)
```

**Why time slice size matters (one line):** a very small slice means too many switches (overhead); a very large slice makes programs wait long and feel slow to respond. (Full story: Round Robin, Lesson 16.)

### 3.4 The three schedulers 🔴
```
  Job pool on DISK          RAM                                  CPU
  (new programs)       ┌──────────────────────┐
   [J1][J2][J3] ──────▶│ READY QUEUE           │──────────────▶ RUNNING
        LONG-TERM      │  [P1][P2][P3][P4]     │   SHORT-TERM
     (New → Ready)     └──────────────────────┘ (Ready → Running)
                              ▲        │
                   swap in    │        │  swap out
                              │        ▼
                         SWAP SPACE on DISK  (suspended processes)
                              MEDIUM-TERM
```
1. **Long-term scheduler (job scheduler)** 🟡
   - Picks jobs from the **job pool** (programs waiting on the disk) and **loads them into memory** → they become *Ready*.
   - Controls the **degree of multiprogramming** = **how many processes are in memory** at the same time.
   - Runs **rarely** (every few seconds or minutes), so it can take time to choose well.
2. **Short-term scheduler (CPU scheduler)** 🔴
   - Picks **one process from the ready queue** and gives it the CPU (*Ready → Running*).
   - Runs **very often** (every few milliseconds), so it must be **very fast**.
   - It uses a **scheduling algorithm**: FCFS, SJF, Priority, Round Robin… (Module 3; only the names for now).
3. **Medium-term scheduler (swapper)** 🟡
   - When memory is short, it **swaps out** a process (often an inactive or low-priority one) from RAM to the disk. That process is now **suspended** (paused and not in RAM).
   - Later it **swaps it back in**, and the process continues where it stopped.
   - Swapping out **reduces** the degree of multiprogramming.

> **Swapping** = moving a whole process from RAM to a reserved area on the disk (the **swap space**), and back again later.

### 3.5 CPU-bound vs I/O-bound processes 🟡
- **CPU-bound process:** spends most of its time **computing**; it asks for I/O rarely. Example: video rendering, compiling a big project, a heavy calculation.
- **I/O-bound process:** spends most of its time **doing I/O** (waiting for disk, network, keyboard); it uses the CPU only in short bursts. Example: a text editor waiting for key presses, copying files.

**Why a good mix matters:**
- If **all** processes are I/O-bound → they are all waiting for devices → the ready queue is nearly empty → **CPU sits idle**.
- If **all** are CPU-bound → they all want the CPU → the **devices sit idle** and processes wait long for the CPU.
- A **mix** keeps **both** the CPU and the devices busy. Choosing a good mix is a job of the **long-term scheduler**.

### 3.6 The dispatcher 🟡
After the short-term scheduler chooses a process, the dispatcher does **three jobs**:
```
 1. Context switch          → save the old process's state, load the new one's (from its PCB)
 2. Switch to user mode     → the OS was running in kernel mode; the program must run in user mode
 3. Jump to the right place → go to the saved program counter, so the program continues where it stopped
```
**Dispatch latency** = the time the dispatcher takes to **stop one process and start another**. It is pure overhead, so it should be **as small as possible** (the dispatcher runs on every switch).

---

## 4. Real-world example: Spotify + VS Code + Chrome on one core 🔴
```
 VS Code is running. You stop typing → it waits for the keyboard (I/O)
        → CONTEXT SWITCH: save VS Code into its PCB, load Spotify
 Spotify decodes a bit of music. Its time slice ends → TIMER INTERRUPT
        → short-term scheduler picks Chrome → DISPATCHER switches to Chrome
 You press a key → keyboard interrupt → VS Code becomes READY again
        → soon the scheduler picks it → dispatcher loads VS Code's saved state
 VS Code continues exactly where it stopped. Your letter appears.
```
- **VS Code** (mostly waiting for your keys) is **I/O-bound**. A big **video export** would be **CPU-bound**.
- All this happens many times every second, so to you, everything runs "together".

**Analogy for scheduler vs dispatcher:** at a college fest, the **coordinator decides** which performer goes on stage next (scheduler). The **stage manager** notes where the current band stopped, sets up the mic for the next performer and says "go" (dispatcher).

---

## 5. Practical relevance: why a software engineer cares
- **Performance:** too many processes or threads on a server = too many context switches = CPU time wasted. This is one reason servers use **thread pools** instead of creating a new thread for every request (threads: Lesson 10).
- **Monitoring:** Linux tools like `vmstat` show a "cs" (context switches per second) column; a very high value can point to a performance problem. (Linux commands: Lesson 35.)
- **Responsiveness:** your app's UI feels smooth because the OS switches to it quickly when you click or type (it is I/O-bound and gets the CPU fast).
- **Interview link:** context switching is the base for **CPU scheduling** (Module 3) and for **threads** (Lesson 10: switching between threads of the same process is usually cheaper than between processes).

---

## 6. Important differences

### 6.1 Long-term vs Short-term vs Medium-term scheduler 🔴
| Point | Long-term | Short-term | Medium-term |
|---|---|---|---|
| Other name | **Job scheduler** | **CPU scheduler** | **Swapper** (process swapping scheduler) |
| What it does | Loads jobs from disk into memory | Picks a ready process and gives it the CPU | Swaps processes out of RAM to disk and back in |
| State change | **New → Ready** | **Ready → Running** | Suspends / resumes (swap out / swap in) |
| How often it runs | **Rarely** (seconds or minutes) | **Very often** (every few milliseconds) | **Occasionally** (when memory is low) |
| Speed | Can be slow (it runs rarely) | **Fastest** | Moderate |
| Degree of multiprogramming | **Controls** it | Little control | **Reduces** it (by swapping out) |

### 6.2 Scheduler vs Dispatcher 🔴
| Scheduler (short-term) | Dispatcher |
|---|---|
| **Decides** which process runs next | **Gives the CPU** to that process |
| Uses an algorithm (FCFS, SJF, Priority, Round Robin…) | No algorithm; just does the hand-over |
| There are 3 types (long, short, medium) | One module, no types |
| Its output: "run P2 next" | Its work: context switch → user mode → jump to the right place |
| | Its time cost is called **dispatch latency** |

### 6.3 Context switch vs Mode switch 🟡
| Context switch | Mode switch |
|---|---|
| CPU moves from **one process to another** | **Same process** moves between user mode and kernel mode |
| Saves one process's state into its PCB, loads another's | Happens on every system call or interrupt |
| More costly | Cheaper |
| Example: Chrome's time slice ends, Spotify runs | Notepad calls `write()` to save a file |

### 6.4 CPU-bound vs I/O-bound 🟡
| CPU-bound | I/O-bound |
|---|---|
| Mostly computing | Mostly waiting for I/O |
| Long CPU bursts, rare I/O | Short CPU bursts, frequent I/O |
| Video rendering, compiling | Text editor, file copy, web browsing |

> **CPU burst** = a stretch of time when a process uses the CPU without stopping for I/O. (More in Lesson 13.)

---

## 7. Interview preparation 🎯

### ✅ Interview definitions: say them like this
> **Context switching:** "Context switching is the process of saving the state of the currently running process in its PCB and loading the saved state of another process, so the CPU can switch between processes. It enables multitasking, but it is pure overhead because no useful work is done during the switch."
>
> **Dispatcher:** "The dispatcher is the OS module that gives control of the CPU to the process selected by the short-term scheduler. It performs the context switch, switches to user mode and jumps to the proper location in the program. The time it takes is called dispatch latency."

### 🗣️ 30-second answer: "What is context switching?"
> "Context switching is how the OS moves the CPU from one process to another. The context of a process is its state: the program counter, the CPU registers and other information, stored in its process control block. When a timer interrupt, a system call or an I/O request happens, the OS saves the current process's state into its PCB, the scheduler picks the next process, and the OS loads that process's state from its PCB, so it continues exactly where it stopped. This is what makes multitasking possible. But context switching is pure overhead, because the CPU does no useful work during the switch, so too many switches slow the system down."

### ❓ Most asked questions
**Q1. What is context switching?**
Saving the state of the running process into its PCB and loading the saved state of another process, so the CPU can switch between processes.

**Q2. What is saved during a context switch? Where?**
The program counter, CPU registers and other process information (state, memory info). It is saved in the process's PCB.

**Q3. Why is context switching called overhead?**
During the switch, the CPU does only saving and loading, not the work of any program. Too many switches waste CPU time.

**Q4. When does a context switch happen?**
Timer interrupt (time slice over), the process waits for I/O, a higher-priority process becomes ready (preemption), or the process finishes.

**Q5. What are the types of schedulers?**
Long-term (job scheduler, New → Ready, controls degree of multiprogramming), short-term (CPU scheduler, Ready → Running, runs very often), medium-term (swapper, swaps processes out of and into memory).

**Q6. What is the role of a dispatcher?**
It gives the CPU to the process chosen by the short-term scheduler: context switch, switch to user mode, jump to the right location in the program.

**Q7. What is dispatch latency?**
The time the dispatcher takes to stop one process and start another.

**Q8. Scheduler vs dispatcher?**
The scheduler decides which process runs next; the dispatcher actually hands the CPU to it.

### 🔁 Follow-up questions interviewers may ask
- **Which scheduler runs most often?** → The short-term (CPU) scheduler.
- **Which scheduler controls the degree of multiprogramming?** → The long-term scheduler. (The medium-term scheduler reduces it by swapping out.)
- **Is a system call a context switch?** → No. It is a mode switch in the same process. A context switch happens only if the process has to wait.
- **What happens if the time slice is very small?** → Too many context switches, so too much overhead.
- **Why should the dispatcher be fast?** → It runs on every process switch; its time (dispatch latency) is wasted time.
- **Why is a mix of CPU-bound and I/O-bound processes good?** → It keeps both the CPU and the I/O devices busy.
- **Is switching between threads cheaper than between processes?** → Usually yes, because threads of the same process share memory, so less has to change. (Lesson 10.)

### ⚠️ Common mistakes
- Saying the context is saved "in RAM somewhere" or "on the disk". ✅ Say: **in the process's PCB**.
- Saying context switching is "useful work". ❌ It is **pure overhead**.
- Mixing up the schedulers: **long-term = New → Ready**, **short-term = Ready → Running**. Don't swap them.
- Saying "the scheduler does the context switch". ❌ The scheduler **chooses**; the **dispatcher** switches.
- Calling every system call a context switch. ❌ That is a **mode switch**.
- Saying "smaller time slice is always better". ❌ Too small = too many switches.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **Degree of multiprogramming** = number of processes in memory. **Long-term** controls it; **medium-term** reduces it by swapping out.
- The long-term scheduler is **almost absent or minimal in time-sharing systems** (GfG's table); in such systems, new processes are usually put straight into memory.
- **Suspended states** (names only): a swapped-out process is in *Suspended Ready* or *Suspended Blocked (Waiting)*. Medium-term swap-in brings it back to Ready/Waiting.
- Only the **short-term** scheduler is invoked on every time slice, so it must be fast; the **long-term** one runs rarely and can spend more time choosing.
- Context-switch time depends on hardware support (number of registers, memory speed, special instructions); some processors have **multiple register sets**, which makes switching faster.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/) | Context switch step by step (save into PCB, load from PCB), overhead timeline, triggers, the three schedulers moving processes, CPU-bound vs I/O-bound mix, the dispatcher's three jobs, and a laptop example. |
| [Context Switch: Neso Academy (YouTube)](https://www.youtube.com/watch?v=vTgccrbYHYs) | ~10-minute board-style video: what context switching is, when it happens and its purpose. (Title, channel and topic list checked on YouTube.) |
| [L-1.5: Process States in Operating System, Schedulers (Long term, Short term, Medium term): Gate Smashers (YouTube, Hindi)](https://www.youtube.com/watch?v=2dJdHMpCLIg) | ~21-minute Hindi video: process states (Lesson 8 revision) plus the three schedulers. (Title and channel checked on YouTube.) |
| [GeeksforGeeks: Context Switching in Operating System](https://www.geeksforgeeks.org/operating-systems/context-switch-in-operating-system/) | Text + diagram: P0 and P1 switching through PCB0 and PCB1, triggers, overhead. |
| [TutorialsPoint: Process Scheduling Queues and Schedulers](https://www.tutorialspoint.com/operating_system/os_process_schedulers.htm) | Comparison table of the three schedulers (other names, frequency, speed, multiprogramming). |
| [GeeksforGeeks: Difference between Dispatcher and Scheduler](https://www.geeksforgeeks.org/operating-systems/difference-between-dispatcher-and-scheduler/) | Side-by-side table: who decides, who hands over the CPU. |

---

## 10. Quick revision
1. **Context** = saved state of a process (program counter + registers + more), kept in its **PCB**.
2. **Context switch** = Save (into PCB1) → Pick → Load (from PCB2) → Resume. Triggered by **timer interrupt, I/O wait, higher-priority process, process end**. It is **pure overhead**.
3. **Long-term** (job): New → Ready, controls degree of multiprogramming, runs rarely. **Short-term** (CPU): Ready → Running, runs very often. **Medium-term** (swapper): swap out / swap in.
4. **CPU-bound** (mostly computing) + **I/O-bound** (mostly waiting for I/O): a **mix** keeps the CPU and devices busy.
5. **Scheduler decides, dispatcher does**: context switch → user mode → jump to the right place. Its time = **dispatch latency**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
