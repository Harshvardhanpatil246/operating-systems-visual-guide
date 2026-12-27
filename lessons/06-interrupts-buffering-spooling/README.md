<!-- Folder: Lesson 6 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why interrupts? Polling vs interrupts | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what) |
| 2. How an interrupt is handled, step by step | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how) |
| 3. Types of interrupts: who caused it? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types) |
| 4. The timer interrupt: how the OS takes the CPU back | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer) |
| 5. Buffering: why YouTube keeps playing | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering) |
| 6. Spooling: the print queue | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling) |
| 7. Buffering vs spooling vs caching | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 6: Interrupts, Buffering and Spooling 🟡 IMPORTANT

## 0. In one line
An **interrupt** is a signal that makes the CPU pause and handle an event. **Buffering** smooths out speed differences using a small temporary memory area. **Spooling** puts jobs for a slow device (like a printer) in a queue on the disk.

---

## 1. What is it?

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **I/O device** | A device that puts data in or takes data out (I/O = Input/Output). Much **slower** than the CPU | Keyboard, disk, printer, network card |
| **Event** | Something that happens and needs attention | A key is pressed, a file finished loading, a network message arrived |
| **Register** | A tiny, very fast storage box **inside** the CPU | Holds the numbers the CPU is working on right now |
| **Program counter (PC)** | A special register that holds the address of the **next instruction** to run | "Next: instruction 44 of Chrome" |
| **State** (of a running program) | The program counter + all register values at one moment. Save it, and you can continue later exactly from there | Like a bookmark in a book |
| **Kernel mode** (Lesson 3) | The mode in which the OS's core code runs with full control of the hardware | Apps run in user mode |
| **System call** (Lesson 4) | A request from a program to the OS: "please do this for me" | `read()` a file, `printf` writing to screen |

### 1.1 Interrupt 🔴
An **interrupt** is a **signal** to the CPU that says: *"stop for a moment, an event needs your attention."*

The CPU **pauses** what it is doing, **runs a small piece of OS code** that handles the event, and then **goes back** to exactly where it stopped.

> **Interrupt Service Routine (ISR)** = also called the **interrupt handler**. The small piece of OS code that handles one type of interrupt (for example, the keyboard handler reads which key was pressed).

### 1.2 Buffer / Buffering 🟡
A **buffer** is a **small temporary memory area** (usually in RAM) that holds data **while it moves** from one place to another.
**Buffering** = using a buffer to **smooth out a speed difference** between the one who **produces** data and the one who **uses** it.

### 1.3 Spooling 🟡
**SPOOL = Simultaneous Peripheral Operations On-Line.**
> **Peripheral** = a device outside the CPU, like a printer.

**Spooling** = the OS puts **whole jobs** for a slow device into a **queue on the disk** (the *spool*). The device then takes the jobs one by one, at its own speed, while programs carry on with other work.

Classic example: the **print queue** (print spooler).

---

## 2. Why do we need it?

### 2.1 Why interrupts? The problem with polling 🔴
Devices are **much slower** than the CPU, and the CPU does not know **when** an event will happen (when you will press a key, when the disk will finish).

**Option 1: Polling.** The CPU keeps **asking** each device again and again: *"Any key? No. Disk done? No. Any key? No…"*
- Most answers are "no", so **CPU time is wasted** just checking.
- Like unlocking your phone every minute to check if a message came.

**Option 2: Interrupts.** The CPU does real work. The device **tells** the CPU when something happens.
- No time is wasted on asking.
- Like your phone **ringing** only when a message actually comes.

```
POLLING                               INTERRUPT
CPU: "Key?"   → Keyboard: "No"        CPU: working on Chrome… working… working…
CPU: "Disk?"  → Disk: "No"            Keyboard: ⚡ "Key pressed!"  → CPU handles it
CPU: "Key?"   → Keyboard: "No"        CPU: back to Chrome… working…
CPU: "Disk?"  → Disk: "No"            Disk: ⚡ "Read done!"        → CPU handles it
   (CPU busy asking, little real work)   (CPU disturbed only when needed)
```

### 2.2 Why buffering? 🟡
The **sender** and the **receiver** of data often work at **different speeds** (or in different-sized pieces).
- The Internet sends video in bursts, fast and slow, but the video player needs a **steady** flow.
- Without a buffer, the video would stop every time the network slowed for a second.

### 2.3 Why spooling? 🟡
A printer is **slow** and can print **only one document at a time**.
- Without spooling: the program that prints must **wait** until the printer finishes. Two programs printing together could even mix their pages.
- With spooling: each program hands its job to the spool on the disk **at full speed** and continues working. The printer prints the jobs **one by one, in order**.

---

## 3. How does it work?

### 3.1 How an interrupt is handled, step by step 🔴
```
 1. Device raises an interrupt        (keyboard: "a key was pressed!")
            │
 2. CPU finishes the CURRENT instruction   (it never stops half-way)
            │
 3. CPU SAVES the state               (program counter + registers)
            │
 4. CPU looks up the INTERRUPT VECTOR TABLE → finds the address of the right ISR
            │                          (and switches to kernel mode)
 5. CPU runs the ISR                   (reads the key, stores it for the app)
            │
 6. CPU RESTORES the saved state and RESUMES the program where it stopped
```

> **Interrupt vector table** = a table in memory that lists, for **each type of interrupt**, the **address of its handler (ISR)**. Like a phone directory: "keyboard interrupt → call this code; disk interrupt → call that code".

**Memory trick:** *Signal → Finish → Save → Look up → ISR → Restore.*

### 3.2 Types of interrupts 🔴
Group them by **who caused** the interrupt:

| Type | Caused by | Examples |
|---|---|---|
| **Hardware interrupt** | A **device** outside the CPU. Can come at **any moment** (asynchronous) | Key pressed, mouse moved, disk read finished, network data arrived, **timer** tick |
| **Software interrupt / trap** | A **program**, **on purpose**, to ask the OS for a service | A **system call** (Lesson 4): open/read a file, print to the screen |
| **Exception** | An **error or special condition** while running an instruction | Divide by zero, accessing memory that is not yours, **page fault** |

> **Page fault** (name only for now) = the program needs data that is not in RAM yet, so the OS loads it from the disk. Full lesson: Lesson 29 (virtual memory).

⚠️ **Honest note:** books use these names slightly differently. Some call every software-generated interrupt (system call **or** error) a **trap**; some put exceptions inside "software interrupts". For interviews, this simple rule is enough: **device → hardware interrupt; program asking the OS → software interrupt / trap; error → exception.**

### 3.3 The timer interrupt: what makes multitasking work 🟡
In Lesson 1 you learnt that the OS gives each app a **time slice** of a few milliseconds. But while Chrome is running, the **OS itself is not running**. So how does the OS get the CPU back?

- The OS sets a **hardware timer** to raise an **interrupt every few milliseconds**.
- When the timer fires, the CPU jumps to the OS's interrupt handler → **the OS is running again**.
- The OS's **scheduler** (the part that decides who runs next) saves Chrome's state and gives the CPU to the next app (Spotify).

```
Time →  | Chrome |⚡| Spotify |⚡| VS Code |⚡| Chrome |⚡| ...
             ⚡ = timer interrupt → OS takes control → switches app
```
Without the timer, a program stuck in an infinite loop could keep the CPU **forever**. (More in CPU scheduling, Module 3.)

### 3.4 DMA: one line 🎯
**DMA (Direct Memory Access)** = a special hardware controller copies a **big block** of data between a device and RAM **by itself**. The CPU only starts the transfer, does other work meanwhile, and gets **one interrupt when the whole block is done** (instead of being disturbed for every small piece).

### 3.5 How buffering works 🟡
```
 YouTube server ──(fast, slow, fast…)──▶ [ ▮ ▮ ▮ ▮ _ ]  BUFFER in RAM ──(steady)──▶ 📺 Video player
```
1. While the network is fast, extra data **fills** the buffer.
2. The player takes data from the buffer at a **steady** speed.
3. If the network slows, the player keeps playing from the buffer.
4. If the buffer becomes **empty**, you see the **"buffering…"** spinner.

**Types of buffers** (know the names):
| Type | How it works |
|---|---|
| **Single buffer** 🟡 | One buffer. The device fills it, then the program empties it, then again |
| **Double buffer** 🟡 | Two buffers. The device **fills one** while the program **reads the other**, then they **swap**. Also called **buffer swapping**. Less waiting |
| **Circular buffer** 🎯 | **More than two** buffers (slots) arranged in a **ring**. The writer moves to the next slot and wraps around to the start, but must **never overwrite data that has not been read yet** |

### 3.6 How spooling works 🟡
```
 📝 Word   ──┐
 🌐 Chrome ──┼──▶  SPOOL on DISK (queue)  [Job1][Job2][Job3]  ──▶ 🖨️ Printer (one by one)
 📊 Excel  ──┘     apps are free at once        first in, first out
```
1. Each app "prints" → the OS writes the job into the **spool** on the disk, very fast.
2. The app is free immediately and continues working.
3. The **print spooler** (an OS service) sends jobs to the printer **one at a time**, usually **first in, first out (FIFO)**.
4. Slow printing **overlaps** with other programs running on the CPU.

---

## 4. Real-world example: one minute on your laptop 🔴
You are watching a YouTube lecture, typing notes in Word, and you print your resume.

```
 You press a key in Word      → keyboard raises a HARDWARE INTERRUPT → ISR reads the key
                                → the letter appears in Word
 Every few milliseconds       → TIMER INTERRUPT → OS switches between Chrome, Word, Spotify
 YouTube video                → data fills a BUFFER in RAM → video plays smoothly even if Wi-Fi dips
 Word saves the file          → Word makes a SYSTEM CALL (software interrupt / trap) → OS writes to disk
 Disk finishes writing        → disk raises a HARDWARE INTERRUPT → OS tells Word "saved"
 You click Print              → job goes into the SPOOL (print queue) → Word is free at once
                                → printer prints it when its turn comes
```
On Windows you can see the print queue: click your printer in Settings → "Open print queue". That list **is** the spool.

---

## 5. Practical relevance: why a software engineer cares
- **Every key press, mouse click and network packet** reaches your program through interrupts. Your app does not keep checking the keyboard; it waits and the OS wakes it up.
- **Buffered I/O** in code: Java's `BufferedReader`, C's `printf` output and Python file writes collect data in a buffer and write it in bigger pieces, because many tiny writes are slow. That is why output sometimes appears only after a **flush**.
- **Video/audio streaming, downloads and network sockets** all use buffers.
- **Print servers and job queues** at offices use spooling. The same "put jobs in a queue, process one by one" idea appears in message queues you may use at work.
- **Infinite loop in your code?** The rest of the system still works because the **timer interrupt** lets the OS take the CPU back.

---

## 6. Important differences

### 6.1 Polling vs Interrupts 🔴
| Point | Polling | Interrupt |
|---|---|---|
| Who starts it | The **CPU keeps asking** the device | The **device tells** the CPU |
| How | A software loop checks the device's status ("ready") bit again and again | A hardware signal on an interrupt request line (a wire from the device to the CPU) |
| CPU time | **Wasted** on repeated checks | Used for real work; disturbed only when needed |
| When the device is serviced | Only when the CPU next checks | Soon after the event (any time) |
| Who services the device | The CPU, inside the checking loop | The interrupt handler (ISR) |
| Analogy | Checking your phone every minute | Phone rings when a message comes |

🎯 Follow-up: interrupts are not free (save state, look up, restore). When events come **extremely often**, interrupt handling itself becomes costly, so polling can sometimes be better. For normal devices (keyboard, disk, network) interrupts win.

### 6.2 Hardware interrupt vs Software interrupt (trap) 🟡
| Hardware interrupt | Software interrupt / trap |
|---|---|
| Caused by a **device** | Caused by a **program** (an instruction in it) |
| Can come at **any moment** (asynchronous) | Comes at a known point in the program (synchronous) |
| Key press, disk done, timer, network | System call (e.g. reading a file); some books also count errors like divide by zero |

### 6.3 Buffering vs Spooling vs Caching 🔴
> **Cache** = a small, fast memory that keeps a **copy** of often-used data so it can be reused quickly. Example: the browser cache keeps images of websites you visit often; the CPU cache keeps recently used data close to the CPU.

| Point | Buffering | Spooling | Caching |
|---|---|---|---|
| Main purpose | **Smooth a speed difference** between producer and consumer | **Queue whole jobs** for a slow, shared device | **Reuse** often-used data **faster** |
| Where the data sits | Small area in **RAM** | On the **disk** (secondary storage) | Fast memory (CPU cache, RAM); some caches (browser) on disk |
| What it holds | Data **passing through** (often the only copy, for a moment) | **Complete jobs** waiting their turn | A **copy** of data whose original is elsewhere |
| Overlap | I/O of a job overlaps with **the same job's** work | I/O of one job overlaps with **other jobs'** work | Not about overlap; about speed of access |
| Full form | None | Simultaneous Peripheral Operations On-Line | None |
| Example | YouTube video buffering, keyboard input waiting for Enter | Print queue | Browser cache, CPU cache |

**One line:** *buffer smooths, spool queues, cache reuses.* (Some books call a spool "a kind of buffer", one that is on disk and holds whole jobs.)

---

## 7. Interview preparation 🎯

### ✅ Interview definitions: say them like this
> **Interrupt:** "An interrupt is a signal from hardware or software that tells the CPU an event needs immediate attention. The CPU saves its current state, runs the matching interrupt service routine, and then resumes the interrupted program."
>
> **Buffering:** "Buffering means temporarily storing data in a memory area called a buffer while it moves between two devices or programs, to handle the difference in their speeds."
>
> **Spooling:** "Spooling stands for Simultaneous Peripheral Operations On-Line. The OS places jobs for a slow device, like a printer, in a queue on the disk, so programs don't wait and the device processes jobs one by one."

### 🗣️ 30-second answer: "What are interrupts? How are they handled?"
> "An interrupt is a signal to the CPU that some event needs attention, like a key press or a disk finishing a read. Without interrupts, the CPU would have to keep polling every device, which wastes CPU time. When an interrupt comes, the CPU finishes its current instruction, saves the program counter and registers, looks up the interrupt vector table to find the right interrupt service routine, runs it, and then restores the state and resumes the program. There are hardware interrupts from devices, software interrupts or traps from programs, for example system calls, and exceptions like divide by zero. The timer interrupt is especially important, because it lets the OS take back the CPU and switch between processes for multitasking."

### ❓ Most asked questions
**Q1. What is an interrupt?**
A signal from hardware or software that tells the CPU an event needs immediate attention; the CPU pauses, runs the handler (ISR), then resumes.

**Q2. What is the role of interrupts in an OS?**
They let devices and programs get the CPU's attention only when needed (no wasteful polling), they let programs ask the OS for services (system calls), they report errors (exceptions), and the timer interrupt lets the OS switch between processes.

**Q3. How is an interrupt handled? / What is an ISR?**
Finish current instruction → save state → look up the interrupt vector table → run the ISR → restore state and resume. The ISR (interrupt handler) is the OS code that handles one type of interrupt.

**Q4. Polling vs interrupts?**
Polling: the CPU keeps checking the device, wasting time. Interrupt: the device signals the CPU when it needs service.

**Q5. What is a trap?**
A software-generated interrupt, caused by a program, for example by a system call or by an error like divide by zero. It passes control from the program to the OS.

**Q6. What is a buffer? What is buffering?**
A temporary memory area that holds data while it is transferred. Buffering handles speed differences between producer and consumer (YouTube video buffering).

**Q7. What is spooling? Give an example.**
Simultaneous Peripheral Operations On-Line: jobs for a slow device are queued on the disk and processed one by one, e.g. the print spooler.

**Q8. Difference between buffering and spooling?**
Buffering uses a small area in RAM to smooth speed differences, usually for one job's data stream. Spooling uses the disk to queue whole jobs from many programs for a shared device. Buffering overlaps I/O with the same job's work; spooling overlaps I/O of one job with other jobs.

### 🔁 Follow-up questions interviewers may ask
- **Why does the CPU finish the current instruction first?** → So the program is at a clean point; it can then be saved and resumed correctly.
- **Why save the program counter?** → It tells the CPU where to continue after the interrupt.
- **How does the OS get the CPU back from a running program?** → The timer interrupt.
- **Is a system call an interrupt?** → Yes, it is done with a software interrupt / trap that switches to kernel mode.
- **Why is the spool on the disk and not in RAM?** → Print jobs can be big and many; the disk has lots of space, and jobs wait there until the printer is free.
- **Buffer vs cache?** → A buffer holds data passing through, to handle speed differences; a cache holds a copy of data for faster reuse.
- **What is DMA?** (🎯) → A controller copies a block between device and RAM without the CPU; the CPU gets one interrupt at the end.

### ⚠️ Common mistakes
- Saying "polling is better because it's simpler". ❌ For normal devices, polling **wastes CPU time**; interrupts are the usual way.
- Forgetting to say the CPU **saves the state** and **resumes** the program. That is the heart of the answer.
- Mixing **buffering** and **caching**. ❌ A buffer smooths a **speed gap**; a cache **reuses a copy**.
- Saying spooling is stored in RAM. ❌ The spool is on the **disk**.
- Saying "spooling = buffering". They are related, but spooling queues **whole jobs** for a **shared device**.
- Not knowing the SPOOL full form. Learn it: **Simultaneous Peripheral Operations On-Line.**

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **Maskable vs non-maskable interrupts:** a maskable interrupt can be **temporarily turned off (masked)** by the CPU; a **non-maskable interrupt (NMI)** cannot be ignored and is used for very serious events (like hardware failure).
- **Synchronous vs asynchronous:** exceptions and traps happen at a fixed instruction (synchronous); hardware interrupts can come at any time (asynchronous).
- **DMA modes:** in **burst mode** the DMA controller sends a whole block in one go while the CPU waits for the memory bus (the path between CPU and RAM); in **cycle stealing** it takes the bus for one word at a time.
- **Buffering overlaps the I/O of a job with its own computation; spooling overlaps the I/O of one job with the computation of other jobs.** (Common MCQ line.)
- **IBPS SO IT** syllabus lists "buffering and spooling": know the definitions, the printer example and the SPOOL full form.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/) | Polling vs interrupt, the 6 handling steps, types, timer interrupt, YouTube buffering, print spooling, and the comparison, step by step with narration. |
| [CPU Interrupts: Computerphile (YouTube)](https://www.youtube.com/watch?v=tGMSARJk7cA) | ~17-minute talk (Matt Godbolt) on how the CPU deals with the "outside world" (devices) using interrupts. (Video checked: YouTube confirms this title and channel. Goes a bit deeper into hardware than interviews need.) |
| [Basics of OS (Computer System Operation): Neso Academy (YouTube)](https://www.youtube.com/watch?v=VjPgYcQqqN0) | ~18-minute board-style video. Its description lists: structure of a computer system, device controllers, bootstrap program, and **interrupts and system calls**. Good revision of Lessons 4–6 together. (Title, channel and topic list checked on YouTube.) |
| [Spooling in Operating System: KnowledgeGATE (YouTube, Hindi)](https://www.youtube.com/watch?v=UQWV3DJ9Zj0) | ~15-minute Hindi explanation of spooling. (Title and channel checked on YouTube.) |
| [GeeksforGeeks: Interrupts](https://www.geeksforgeeks.org/operating-systems/interrupts/) | Text + diagram: interrupt handling steps, vector table, hardware vs software interrupts. |
| [GeeksforGeeks: Spooling vs Buffering](https://www.geeksforgeeks.org/operating-systems/difference-between-spooling-and-buffering/) | Comparison table with the printer and video-streaming examples. |
| [GeeksforGeeks: I/O Buffering and its techniques](https://www.geeksforgeeks.org/operating-systems/i-o-buffering-and-its-various-techniques/) | Single, double and circular buffers with diagrams. |

---

## 10. Quick revision
1. **Interrupt** = signal that makes the CPU pause, run the **ISR**, and resume. Better than **polling**, which wastes CPU time asking.
2. **Handling:** Signal → Finish instruction → Save state → Look up **interrupt vector table** → Run ISR → Restore & resume.
3. **Types:** hardware (devices, timer) · software / trap (system calls) · exceptions (divide by zero, page fault).
4. **Timer interrupt** lets the OS take back the CPU → multitasking with time slices.
5. **Buffer smooths** (RAM, speed gap) · **Spool queues** (disk, print jobs, Simultaneous Peripheral Operations On-Line) · **Cache reuses** (copy of data).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
