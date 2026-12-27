<!-- Folder: Lesson 8 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The 5 states of a process | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what) |
| 2. The state diagram: every transition and its cause | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions) |
| 3. Ready queue vs waiting (device) queues | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues) |
| 4. What is inside a PCB | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb) |
| 5. Where the PCB is kept (kernel memory, process table) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where) |
| 6. Real-world example: a video player and a Chrome tab | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#example) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 8: Process States and PCB 🔴 MUST LEARN

## 0. In one line
A process is always in **one of 5 states**: **New → Ready → Running → Waiting → Terminated**. The OS keeps one record for every process, called the **PCB (Process Control Block)**, that stores everything about it.

---

## 1. What is it?

### Quick recall from Lesson 7
- A **program** is a file sitting on the disk (passive). A **process** is that program **while it runs** (active), loaded in RAM with its own memory (code, data, heap, stack).
- One program can give many processes: two Chrome windows = two processes.

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **State** | The current condition of a process: what it is doing right now | "Running on the CPU", "waiting for the disk" |
| **I/O** | Input/Output: reading from or writing to a device (disk, keyboard, network) | Loading a file, waiting for a key press |
| **Queue** | A line where items wait their turn. First in, first out | People in a ticket line |
| **Scheduler** | The part of the OS that **picks which ready process gets the CPU next** (full lesson: Lesson 9) | "Spotify, your turn now" |
| **Dispatch** | Actually **giving the CPU** to the process the scheduler picked | Like a referee waving a player onto the field |
| **Interrupt** (Lesson 6) | A signal that makes the CPU stop and let the OS run. The **timer interrupt** fires when a process's time slice is over | "Time up, Chrome!" |
| **Program counter** (Lesson 6) | A CPU register that holds the address of the **next instruction** to run | "Next: line 44" |
| **Registers** (Lesson 6) | Tiny, very fast storage boxes inside the CPU | Hold the values the CPU is working on |
| **Kernel** (Lesson 3) | The core of the OS, running in protected kernel mode | The part that manages processes |
| **Data structure** | An organised way to store data in memory | A table, a list, a record |

### 1.1 Process states 🔴
A process does not just "run" from start to end. It **starts**, **waits for its turn**, **runs a bit**, **waits for the disk or the keyboard**, runs again… and finally **ends**.
The OS gives a name to each of these conditions. These names are the **process states**.

### The 5 states (the 5-state model)
| State | Meaning in one line | Everyday picture |
|---|---|---|
| **New** | The process is **being created** (OS is setting it up) | Filling the admission form |
| **Ready** | It is in RAM and **can run**, but is **waiting for the CPU** | Sitting in the waiting room, ready to be called |
| **Running** | The CPU is **executing its instructions right now** | Inside the doctor's cabin |
| **Waiting** (also called **Blocked**) | It **cannot continue** until some event happens (I/O finishes, key press, data arrives) | Sent for a blood test; must wait for the report |
| **Terminated** (also called **Exit**) | It has **finished** (or was killed). The OS cleans it up | Left the hospital |

> ⚠️ **Naming note:** books use slightly different names. New = **Created/Start**; Waiting = **Blocked**; Terminated = **Exit**. Some books show only 2 states (Running / Not running) or add more (suspended states, see section 8). **For interviews, the 5-state model is the standard answer.**

### 1.2 PCB (Process Control Block) 🔴
The **PCB** is a **data structure inside the OS kernel** that stores **all the information about one process**.
- The OS creates a PCB **when the process is created** and deletes it **when the process ends**.
- **One process = one PCB.** Think of it as the process's **ID card + file** that the OS keeps.
- Other names: **process descriptor**; in Linux it is a structure called **`task_struct`**.

---

## 2. Why do we need it? 🔴

**Why states?** In Lesson 1 you saw that many apps share one CPU by taking turns.
- A single CPU core can run **only one process at a time**. The others must wait somewhere.
- Some processes **can't use the CPU even if they get it** (they are waiting for the disk or for you to type). Giving them the CPU would waste it.
- So the OS must know, for every process: *can it run now, is it running, or is it stuck waiting?* That is exactly what the **state** tells it.

**Why a PCB?** When the OS takes the CPU away from Chrome (time slice over), Chrome must later continue **exactly where it stopped**.
- So the OS must **save** where Chrome was: the program counter, the register values, its open files, its memory details…
- That saved information needs a home → **the PCB**.
- Without the PCB, a paused process would lose its place, and multitasking would be impossible.

| Without states / PCB | With states / PCB |
|---|---|
| OS doesn't know who can run next | OS picks only from **Ready** processes |
| CPU wasted on processes waiting for I/O | Waiting processes are kept aside until their I/O is done |
| A paused process forgets where it was | PCB saves its program counter and registers, so it **resumes exactly** |
| No list of what each process owns | PCB lists its memory, open files and devices |

---

## 3. How does it work?

### 3.1 The state diagram 🔴 (draw this in interviews)
```
                 admitted              exit
   ┌───────┐  ────────────▶  ┌───────┐   dispatch    ┌─────────┐  ──────▶  ┌────────────┐
   │  NEW  │                 │ READY │ ────────────▶ │ RUNNING │           │ TERMINATED │
   └───────┘                 └───────┘ ◀──────────── └─────────┘           └────────────┘
                                 ▲      interrupt         │
                                 │   (time slice over)    │
                   I/O or event  │                        │  I/O or event wait
                   completed     │      ┌─────────┐       │  (e.g. read a file)
                                 └───── │ WAITING │ ◀─────┘
                                        └─────────┘
```

### 3.2 Every transition and its cause 🔴
| # | Transition | When does it happen? | Example |
|---|---|---|---|
| 1 | **New → Ready** | The OS finishes creating the process and **admits** it (it is loaded in RAM) | You double-click Chrome; setup done |
| 2 | **Ready → Running** | The **scheduler picks** it and the OS **dispatches** it onto the CPU | Chrome's turn on the CPU |
| 3 | **Running → Ready** | An **interrupt**: its **time slice is over** (timer interrupt), or a **higher-priority** process needs the CPU. It was taken off the CPU without finishing (**preempted**) | Spotify's turn now; Chrome waits in line |
| 4 | **Running → Waiting** | The process asks for **I/O** or waits for an **event** (file read, key press, network data) | Chrome waits for a web page to download |
| 5 | **Waiting → Ready** | The I/O or event is **completed** | Page data arrived. Chrome goes back to the **Ready** line |
| 6 | **Running → Terminated** | The process **finishes** its work (exit), or is **killed** | You close Chrome |

> **Preemption** = the OS **takes the CPU away** from a running process before it finishes, to give someone else a turn.

### 3.3 The 4 rules interviewers test 🔴
1. **Waiting → Ready, never Waiting → Running.** After the I/O is done, the process must **join the ready line again** and wait for its turn.
2. **Ready → Waiting is impossible.** To ask for I/O, a process must be **running** (it has to execute the "read file" instruction).
3. **On one CPU core, only one process is Running at a time.** Many can be Ready or Waiting. (With 4 cores, up to 4 can run.)
4. **New and Terminated happen only once** in a process's life. Ready, Running and Waiting can repeat many times.

### 3.4 Ready queue vs Waiting (device) queue 🟡
The OS keeps processes that are waiting in **queues** (lines).
```
 READY QUEUE (waiting for the CPU)       ┌─────┐
   [P2] → [P3] → [P4]  ───────────────▶  │ CPU │  running: P1
                                         └─────┘
 DISK QUEUE (waiting for the disk)       💽 disk
   [P5] → [P6]
 KEYBOARD / NETWORK QUEUE                ⌨️ 🌐
   [P7]
```
| Ready queue | Waiting (device) queue |
|---|---|
| Processes in the **Ready** state | Processes in the **Waiting** state |
| Waiting for the **CPU** | Waiting for a **device / event** (disk, keyboard, network) |
| **One** ready queue (in the simple model) | Usually **one queue per device** |
| Leaves when the **scheduler dispatches** it | Leaves when its **I/O completes** → goes to the ready queue |

💡 The queues don't hold the whole process. They hold **PCBs**, linked one after another. Moving a process "into a queue" = moving its PCB into that list.

### 3.5 What is inside a PCB? 🔴
```
 ┌─────────── PCB of Chrome ───────────┐
 │ Process ID (PID)     : 4120         │  unique number of the process
 │ Process state        : Running      │  New / Ready / Running / Waiting / Terminated
 │ Program counter      : next instr.  │  where to continue
 │ CPU registers        : saved values │  the CPU's work-in-progress
 │ Scheduling info      : priority 5   │  priority, queue pointers
 │ Memory info          : its RAM area │  where its code, data, stack are (page tables, limits)
 │ I/O info / open files: tab1.html…   │  files and devices it is using
 │ Accounting info      : CPU time 2 s │  how much CPU time it has used, time limits
 └─────────────────────────────────────┘
```
| Field | What it stores | Why the OS needs it |
|---|---|---|
| **Process ID (PID)** | A unique number for the process (some books add parent's PID, user ID) | To identify the process ("kill process 4120") |
| **Process state** | New / Ready / Running / Waiting / Terminated | To know what to do with it |
| **Program counter** | Address of the next instruction | To resume exactly where it stopped |
| **CPU registers** | Saved register values | Same: restore the CPU's work-in-progress |
| **CPU scheduling info** | Priority, pointers to scheduling queues | To decide when it runs |
| **Memory-management info** | Where its memory is in RAM (e.g. base/limit values or page tables: memory lessons, Module 6) | To protect and locate its memory |
| **I/O status info** | Open files, devices allocated to it | To know which resources to free at the end |
| **Accounting info** | CPU time used, time limits | For statistics and limits |

**Memory trick:** *"I Saw People Running So Many Indian Apps"* → **I**D, **S**tate, **P**rogram counter, **R**egisters, **S**cheduling, **M**emory, **I**/O, **A**ccounting.

### 3.6 Where is the PCB kept? 🟡
- In **kernel memory**: a protected area that normal programs **cannot read or change**. (If Chrome could edit its own PCB, it could give itself top priority or another app's memory.)
- The kernel keeps all PCBs in the **process table**: one entry for each process, found by its PID.
- When the process ends, its PCB is removed. (A finished child process, one created by another process called its parent, whose PCB entry stays until the parent collects its exit status (the result code it returned) is called a **zombie**: Lesson 11.)

### 3.7 PCB and switching (just a preview) 🟡
When the OS switches the CPU from Chrome to Spotify, it **saves Chrome's program counter and registers into Chrome's PCB**, then **loads Spotify's values from Spotify's PCB**. This is called a **context switch**.
**The PCB is what makes switching possible.** Full details: **Lesson 9**.

---

## 4. Real-world example: a video player and Chrome on your laptop 🔴
```
 You open the video player      → NEW        (OS creates the process and its PCB)
 Setup done, loaded in RAM      → READY      (joins the ready queue)
 Scheduler picks it             → RUNNING    (decodes video frames)
 Needs the next part of the
 movie file from the disk       → WAITING    (in the disk queue; CPU is given to Chrome)
 Chrome tab                     → RUNNING    (runs the web page's code meanwhile)
 Disk read finishes             → player: WAITING → READY
 Chrome's time slice is over    → Chrome: RUNNING → READY  (timer interrupt)
 Player dispatched again        → RUNNING
 You close the player           → TERMINATED (PCB removed)
```
At every moment, **one** of them (per CPU core) is Running; the other is Ready or Waiting. It happens so fast that both look like they run together.

More everyday cases:
- **MS Word** spends most of its time in **Waiting**: it is waiting for your next key press.
- **A file download** in Chrome keeps going Running ↔ Waiting as network data arrives.

---

## 5. Practical relevance: why a software engineer cares
- **Linux `ps` and `top`** show each process's state in the `STAT` column: **R** = running or runnable (in the run queue), **S** = sleeping, waiting for an event, **D** = uninterruptible sleep (usually I/O), **T** = stopped, **Z** = zombie. You will see these on company servers.
- An app "**Not Responding**" can mean it is **stuck waiting** (for the disk or the network), not using the CPU.
- **Blocking I/O** in your code (reading a big file, calling an API) puts your process in **Waiting**. That is one reason servers use threads (Lesson 10) or async code: so the CPU can run something else meanwhile.
- **Kill a process** using its **PID** (`kill 4120` on Linux, `taskkill /PID 4120` on Windows, or Task Manager's PID column). The PID comes from the PCB.

---

## 6. Important differences

### 6.1 Ready vs Waiting (Blocked) 🔴
| Ready | Waiting / Blocked |
|---|---|
| **Can run**, just needs the CPU | **Cannot run** even if given the CPU |
| Waiting for the **CPU** | Waiting for **I/O or an event** |
| Sits in the **ready queue** | Sits in a **device / event queue** |
| Goes to **Running** when dispatched | Goes to **Ready** when the event completes |

### 6.2 Process vs PCB 🟡
| Process | PCB |
|---|---|
| The **running program** itself: code, data, heap, stack | The OS's **record about** that process |
| Lives in **user memory** | Lives in **kernel memory** (protected) |
| What does the work | What the OS uses to manage, pause and resume it |

### 6.3 PCB vs Process table 🟡
| PCB | Process table |
|---|---|
| Information about **one** process | The kernel's list of **all** processes' PCBs |
| Like one student's ID card | Like the college register of all students |

---

## 7. Interview preparation 🎯

### ✅ Interview definitions: say them like this
> **Process states:** "During its life, a process moves through five states: New, when it is being created; Ready, when it is waiting for the CPU; Running, when its instructions are being executed; Waiting or Blocked, when it is waiting for an I/O or event; and Terminated, when it has finished."
>
> **PCB:** "A Process Control Block is a data structure maintained by the operating system for every process. It stores the process ID, process state, program counter, CPU registers, scheduling information, memory-management information, I/O status and accounting information. The OS uses it to manage the process and to save and restore its state during a context switch."

### 🗣️ 30-second answer: "Explain process states and PCB"
> "A process goes through five states. When it is being created, it is New. Once the OS admits it into memory, it becomes Ready and waits in the ready queue. When the scheduler dispatches it, it is Running. If its time slice ends, an interrupt sends it back to Ready. If it needs I/O, like reading a file, it moves to Waiting, and when the I/O completes it goes back to Ready, not directly to Running. When it finishes, it is Terminated. To track all this, the OS keeps a Process Control Block for each process, with its PID, state, program counter, registers, priority, memory details, open files and CPU usage. When the OS switches processes, it saves the old one's state into its PCB and loads the next one's, so the process can resume exactly where it stopped."

### ❓ Most asked questions
**Q1. What are the different states of a process?**
New, Ready, Running, Waiting (Blocked), Terminated.

**Q2. What is a PCB? What does it contain?**
A kernel data structure, one per process, storing PID, state, program counter, CPU registers, scheduling info, memory info, I/O/open files and accounting info.

**Q3. What is the purpose of a PCB?**
To let the OS identify, track and manage each process, and to save/restore its state so it can be paused and resumed correctly (context switching).

**Q4. What is a process table?**
The kernel's table of all processes; each entry is (or points to) a process's PCB, found by PID.

**Q5. Difference between Ready and Waiting state?**
Ready = can run, waiting only for the CPU (ready queue). Waiting = cannot run until an I/O/event completes (device queue).

**Q6. When does a process go from Running to Ready?**
When it is preempted: its time slice ends (timer interrupt) or a higher-priority process needs the CPU.

**Q7. After I/O completes, does the process go straight to Running?**
No. Waiting → **Ready**. It runs again only when the scheduler dispatches it.

### 🔁 Follow-up questions interviewers may ask
- **Which transition is not possible?** → Ready → Waiting (and Waiting → Running directly).
- **How many processes can be in Running at once?** → One per CPU core.
- **Is there a limit on Ready processes?** → No fixed rule in the model; it depends on memory and the OS.
- **Where is the PCB stored? Can a user program change it?** → In protected kernel memory; no.
- **What is the PCB called in Linux?** → `task_struct`.
- **What happens to the PCB when a process terminates?** → The OS frees its resources and removes the PCB (after the parent collects the exit status; until then it's a zombie, Lesson 11).
- **What is stored in the ready queue: processes or PCBs?** → PCBs (linked together).

### ⚠️ Common mistakes
- Saying **Waiting → Running**. ❌ It always goes **Waiting → Ready** first.
- Mixing up **Ready** and **Waiting**: both "wait", but Ready waits for the **CPU**, Waiting waits for **I/O/event**.
- Saying the time-slice-over case goes to **Waiting**. ❌ It goes to **Ready** (the process can still run).
- Saying "many processes run at the same time on one core". ❌ Only one is Running; switching makes it look parallel.
- Forgetting the **program counter** and **registers** in the PCB list. These are what make resuming possible.
- Saying the PCB is in the process's own memory. ❌ It is in **kernel** memory.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **Suspended states** (7-state model): when RAM is full, the OS can **swap** a process out to the disk.
  - **Suspend-Ready** (ready, suspended) = ready to run, but swapped out to the disk. Brought back to RAM → **Ready**.
  - **Suspend-Blocked** (blocked, suspended) = waiting for an event **and** swapped out. If the event completes while it is still on disk → **Suspend-Ready**.
  - The OS part that swaps processes in and out is the **medium-term scheduler** (name only; Lesson 9).
- With **n CPUs**, at most **n** processes are Running. Ready and Waiting have no fixed limit in the model.
- **Degree of multiprogramming** = the number of processes held in memory (ready to run) at once.
- A **zombie** is a terminated process whose PCB entry still sits in the process table until its parent reads its exit status (Lesson 11).
- Typical MCQ: "Which transition is **not** possible?" → **Ready → Blocked** / **Blocked → Running**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/) | The 5 states, the state diagram with a process moving through every transition, ready vs device queues, the PCB fields, where the PCB lives, and a video-player example, with narration. |
| [Process State: Neso Academy (YouTube)](https://www.youtube.com/watch?v=jZ_6PXoaoxo) | Board-style English video on the process states and the state diagram. (Title and channel checked on YouTube.) |
| [Process Control Block: Neso Academy (YouTube)](https://www.youtube.com/watch?v=4s2MKuVYKV8) | Board-style English video on what the PCB stores. (Title and channel checked on YouTube.) |
| [L-1.5: Process States in Operating System: Gate Smashers (YouTube, Hindi)](https://www.youtube.com/watch?v=2dJdHMpCLIg) | Hindi explanation of the process states, including the suspended states. The second half covers the schedulers, which is Lesson 9. (Title and channel checked on YouTube.) |
| [GeeksforGeeks: States of a Process](https://www.geeksforgeeks.org/operating-systems/states-of-a-process-in-operating-systems/) | Text + diagrams: 2-state, 5-state and 7-state models with every transition. |
| [GeeksforGeeks: Process Table and PCB](https://www.geeksforgeeks.org/operating-systems/process-table-and-process-control-block-pcb/) | Text: what the process table and the PCB store. |
| [TutorialsPoint: Processes](https://www.tutorialspoint.com/operating_system/os_processes.htm) | Short text with diagrams of the process life cycle and the PCB fields. |

---

## 10. Quick revision
1. **5 states:** New → Ready → Running → Waiting (Blocked) → Terminated.
2. **Running → Ready** = interrupt / time slice over (preempted). **Running → Waiting** = asked for I/O or event. **Waiting → Ready** = I/O done (never straight to Running).
3. **Ready** waits for the **CPU** (ready queue); **Waiting** waits for **I/O** (device queue). One Running process per CPU core.
4. **PCB** = the OS's record for each process: **PID, state, program counter, registers, scheduling, memory, I/O, accounting**. Kept in **kernel memory**, all PCBs in the **process table**.
5. The PCB saves where a process stopped, so the OS can **switch and resume** processes (context switch: Lesson 9).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
