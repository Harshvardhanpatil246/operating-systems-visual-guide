<!-- Folder: Lesson 12 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why IPC? Every process has its own memory | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what) |
| 2. Model 1: Shared memory | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared) |
| 3. Model 2: Message passing | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message) |
| 4. Pipe: how the shell runs `ls \| grep txt` | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe) |
| 5. Signals: Ctrl+C sends SIGINT | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals) |
| 6. Direct vs indirect, blocking vs non-blocking | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes) |
| 7. Real world: Chrome's processes talk through IPC | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example) |
| 📋 **Question bank: 65 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** IPC mechanisms table has no animation of its own (section 4 on the page). The producer–consumer problem is only a teaser here; synchronization is taught in Module 4 (Lessons 18–20).

---

# Lesson 12: Inter-Process Communication (IPC) 🟡 IMPORTANT

## 0. In one line
**Inter-Process Communication (IPC)** is the set of ways the OS gives processes to **exchange data and coordinate** with each other, because each process has its **own separate memory** and cannot read another one's memory directly.

> **Quick recall (Lessons 4, 7, 10, 11):** every **process** gets its **own memory** (its address space), and one process cannot touch another one's memory (Lesson 7). **Threads** of one process share memory, but **separate processes do not** (Lesson 10). After **`fork()`**, the parent and child have **separate copies** of memory, so a change in one is not seen by the other (Lesson 11). A **system call** is a program's request to the kernel (Lesson 4); `pipe` was one of the "communication" system calls there.

---

## 1. What is it? 🔴

**IPC (Inter-Process Communication)** = mechanisms provided by the operating system that let **processes send data to each other and synchronize** (coordinate) their work.

Two words you will see:
- **Independent process:** does not share data with any other process. It needs no IPC.
- **Cooperating process:** can affect, or be affected by, other processes (it shares data with them). Cooperating processes **need IPC**.

```
  Process A (own memory)        Process B (own memory)
  ┌──────────────┐   ✖ cannot   ┌──────────────┐
  │  data: "hi"  │ ──────────── │              │
  └──────┬───────┘   read it    └──────▲───────┘
         │                             │
         └──────►  OS / kernel  ───────┘
                IPC: a safe "channel"
```

---

## 2. Why do we need it? 🔴

Because of **memory protection**: the OS keeps every process inside its own memory (Lesson 7). That is great for safety (one crash does not damage others), but now processes **cannot simply share a variable**. Yet many jobs need several processes to work together:

| Real example | Who talks to whom |
|---|---|
| **Shell pipeline** `ls \| grep txt` | `ls` (lists files) sends its output to `grep` (filters lines containing "txt"). Two separate processes. |
| **Web browser (Chrome)** | Chromium's design document says Chrome uses **multiple processes**: a main **browser process** (runs the window, tabs bar, etc.) and **renderer processes** that handle web pages. They talk through IPC. |
| **Client and server** | Your app (client) asks a database server or a web server (another process, on the same machine or another machine) for data. |
| **Ctrl+C in a terminal** | The OS sends a small notification (a **signal**) to the running program to tell it to stop. |

Reasons to allow cooperation (textbook list): **information sharing**, **speed** (split one big job across processes), **modularity** (build a system as separate parts), and **convenience** (a user runs many apps that work together).

---

## 3. How does it work?

### 3.1 The two models of IPC 🔴 (most asked)

All IPC methods fall into two basic models.

#### Model 1: Shared memory
```
  Process A                         Process B
  ┌──────────┐                     ┌──────────┐
  │          │──── write ──┐ ┌──── │          │
  └──────────┘             ▼ │read └──────────┘
                    ┌─────────────────┐
                    │  SHARED REGION  │   ← one memory area that BOTH can use
                    └─────────────────┘
           Kernel is used only to SET UP the region (system call)
```
1. One process asks the OS (a system call) to **create a shared memory region**.
2. The other process **attaches** the same region to its own memory.
3. Now both **read and write it directly**, like a normal variable. **No kernel** is involved in each read/write → **very fast**.
4. ⚠️ **Problem:** if both write at the same time, data can get mixed up. So the processes must **synchronize** (take turns), usually with **semaphores** or **mutex locks** (Module 4). The Linux manual page says: "Typically, processes must synchronize their access to a shared memory object, using, for example, POSIX semaphores." (**POSIX** = a common standard for Unix-like systems such as Linux.)

#### Model 2: Message passing
```
  Process A                 Kernel                 Process B
  ┌──────────┐  send(msg)  ┌───────────┐ receive() ┌──────────┐
  │          │ ──────────► │ [msg][msg]│ ────────► │          │
  └──────────┘             └───────────┘           └──────────┘
          every message goes THROUGH the kernel (a system call each time)
```
1. The processes share **no memory**. They use two operations: **`send(message)`** and **`receive(message)`**.
2. Each send/receive is a **system call**. The kernel **copies** the message from A into its own buffer, then into B.
3. **Slower** (kernel involved in every message), but **safer and easier**: the kernel handles the order and the waiting, so the programmer does not have to manage shared data.
4. Works even between processes on **different computers** (over a network), where shared memory is impossible.

#### Comparison 🔴
| Point | Shared memory | Message passing |
|---|---|---|
| How data moves | Both read/write **one common memory area** | Messages are **sent and received** through the kernel |
| Kernel involvement | Only to **set up** the region | In **every** send and receive (system call) |
| Speed | **Faster** (no copy, no system call per access) | **Slower** (system call + copy for each message) |
| Synchronization | **Programmer must do it** (semaphore/mutex) | Mostly handled by the kernel (sender/receiver wait as needed) |
| Best for | **Large data**, same computer | **Small messages**, also **across computers** |
| Ease of programming | Harder (risk of conflicts) | Easier, safer |
| Examples | POSIX shared memory (`shm_open`), `shmget` | Pipes, message queues, sockets |

> **One-liner:** shared memory = **fast but you must synchronize**; message passing = **slower but simpler and works over a network**.

---

### 3.2 Common IPC mechanisms (one line each) 🔴
| Mechanism | What it is (one line) | Real example |
|---|---|---|
| **Pipe** (anonymous pipe) | A **one-way** channel inside the kernel: one process writes, the other reads. Used between **related** processes (parent–child). | `ls \| grep txt` in the shell |
| **Named pipe (FIFO)** | A pipe that has a **name in the file system**, so **unrelated** processes can open it by name. FIFO = First In, First Out. | Created with `mkfifo mypipe`; one program writes, another reads |
| **Message queue** | A list of messages kept by the kernel. Processes add and take messages; they do not need to run at the same moment. | A logging service collecting messages from many programs |
| **Shared memory** | One memory area that several processes attach and use together. **Fastest IPC**; needs synchronization. | Two processes sharing a large image or video buffer |
| **Socket** | An endpoint for communication, used for **client–server**, over a network **or on the same machine**. (Sockets are from the CN course: IP address + port.) | Your browser talking to a web server; an app talking to a database on `localhost` |
| **Signal** | A **small notification** (just a number, no real data) that the kernel delivers to a process, to tell it something happened. | **Ctrl+C** sends **SIGINT**; `kill` sends **SIGTERM** |

🟢 **Semaphore:** some lists (for example GeeksforGeeks) also count the **semaphore** as an IPC mechanism. It does not carry data; it is a **synchronization tool** used to make processes take turns (Module 4, Lessons 18–20).

---

### 3.3 Pipes in detail 🟡
**Pipe** = a one-way data channel. The Linux manual page: "pipe() creates a pipe, a unidirectional data channel that can be used for interprocess communication."

- `pipe(fd)` gives **two ends**: `fd[0]` = **read end**, `fd[1]` = **write end**.
- Usual pattern: the parent calls `pipe()`, then `fork()` (Lesson 11). Both now have both ends. One **writes**, the other **reads**, and each closes the end it does not use.
- **Waiting is automatic:** reading an **empty** pipe **blocks** (waits) until data arrives; writing to a **full** pipe blocks until the reader takes some data (man page pipe(7)).
- **Two-way talk needs two pipes** (one for each direction).

```
 How the shell runs   ls | grep txt
 ┌──────────┐  stdout   ┌──────────────┐  stdin   ┌──────────────┐
 │  ls      │ ────────► │  PIPE (kernel│ ───────► │  grep txt    │
 │ process  │   write   │   buffer)    │   read   │  process     │
 └──────────┘           └──────────────┘          └──────────────┘
   Both processes run at the same time. Data flows only left → right.
```
**stdout** = a program's normal output; **stdin** = a program's normal input. The shell connects the stdout of `ls` to the **write end** and the stdin of `grep` to the **read end**.

**Pipe vs named pipe (FIFO):**
| Anonymous pipe | Named pipe (FIFO) |
|---|---|
| No name; exists only while the processes use it | Has a **name in the file system** (e.g. `/tmp/mypipe`) |
| Only **related** processes (parent–child, created by fork) | **Unrelated** processes can use it |
| Created with `pipe()` or `\|` in the shell | Created with `mkfifo` |
| One-way | One-way (the man page says both "provide a unidirectional interprocess communication channel") |

---

### 3.4 Signals 🟡 (connects to Lesson 11)
**Signal** = a small software notification sent to a process to tell it that an event happened. It carries **no data** except which signal it is.

| You do this | Signal | Default effect |
|---|---|---|
| Press **Ctrl+C** in the terminal | **SIGINT** ("Interrupt from keyboard") | Process ends |
| Run `kill 1234` (no signal named) | **SIGTERM** (termination signal) | Process ends; it **can catch it** and clean up first |
| Run `kill -9 1234` | **SIGKILL** (signal number 9) | Process ends at once; **cannot be caught or ignored** |
| A child process ends | **SIGCHLD** (Lesson 11) | Ignored by default; a parent can use it to call `wait()` |

(Sources: Linux manual pages termios(3): the Ctrl-C interrupt character "Send a SIGINT signal"; signal(7): "The signals SIGKILL and SIGSTOP cannot be caught, blocked, or ignored"; kill(1): "If no signal is specified, the TERM signal is sent.")

A program can set up a **signal handler** (its own function that runs when a signal arrives), e.g. to save work before exiting on Ctrl+C.

---

### 3.5 Direct vs indirect communication 🟡 (message passing)
| Direct | Indirect |
|---|---|
| The sender **names the receiver** process: `send(P2, msg)`, `receive(P1, msg)` | Messages go to a **mailbox** (also called a **port**), a box that holds messages: `send(A, msg)`, `receive(A, msg)` |
| A link connects **exactly one pair** of processes | Many processes can share one mailbox |
| If a process name changes, the code must change | More flexible: processes only need to know the mailbox |

A **message queue** works like a mailbox (indirect). (Standard textbook material: Silberschatz, *Operating System Concepts*, Ch. 3.)

### 3.6 Blocking (synchronous) vs non-blocking (asynchronous) 🟡
| | **Blocking = synchronous** | **Non-blocking = asynchronous** |
|---|---|---|
| **send** | The sender **waits** until the message is received | The sender sends and **continues** immediately |
| **receive** | The receiver **waits** until a message arrives | The receiver gets a message **or nothing (null)** and continues |

- Real example: reading from an **empty pipe** is a **blocking receive** (it waits).
- 🎯 When **both** send and receive are blocking, it is called a **rendezvous** (the two processes "meet").
- Everyday analogy: a **phone call** is synchronous (both must be there); **WhatsApp text** is asynchronous (you send and carry on).

---

### 3.7 Teaser: the producer–consumer problem 🟡 (full topic in Module 4)
The classic IPC example:
- A **producer** process makes items (e.g. `ls` producing lines of text).
- A **consumer** process uses them (e.g. `grep` reading those lines).
- Between them is a **buffer** (a temporary storage area) of limited size.

```
 Producer ──put──► [ item | item | item |  _  |  _ ] ──take──► Consumer
                     buffer of size 5
 Buffer FULL  → producer must wait      Buffer EMPTY → consumer must wait
```
- With a **pipe** (message passing), the **kernel** does this waiting for you (write blocks when full, read blocks when empty).
- With **shared memory**, the **programmer** must make the two processes wait and take turns. That is **synchronization**: semaphores and mutex locks, taught in **Module 4 (Lessons 18–20)**. Don't learn those now; just remember the problem.

---

## 4. Real-world example 🟡

**`ls | grep txt` in a Linux terminal:**
1. The shell creates a **pipe**.
2. It **forks** two children (Lesson 11): one runs `ls`, the other runs `grep txt`.
3. `ls`'s output goes into the pipe's write end; `grep` reads from the read end.
4. Both run at the same time; if `grep` is slow, the pipe fills and `ls` waits. If the pipe is empty, `grep` waits.
5. You see only the lines containing "txt".

**Chrome:** the browser process and each renderer process are separate processes (so a crash in one page does not kill the whole browser). They exchange messages through IPC (Chromium docs: "The browser and the renderers communicate using Mojo or Chromium's legacy IPC system").

**Your Spring Boot / Node app and MySQL on the same laptop:** two processes talking through a **socket** (`localhost:3306`). Same socket idea as CN, just on one machine. (Linux also has **Unix domain sockets**, "used to communicate between processes on the same machine efficiently", man page unix(7).)

---

## 5. Practical relevance: why a software engineer cares
- **Shell scripting / DevOps:** pipes (`cat log.txt | grep ERROR | wc -l`) are used every day.
- **Backend services** talk to each other and to databases through **sockets** (HTTP, database connections).
- **Graceful shutdown:** `docker stop` sends **SIGTERM** to the main process in a container first, and **SIGKILL** after a grace period (Docker docs). A good server catches SIGTERM and finishes its work before exiting.
- **Python** `multiprocessing` gives two channels, `Queue` and `Pipe`, to send data between processes, because processes don't share memory (unlike threads, Lesson 10). (Note: Python's `Pipe()` is two-way by default; an OS pipe is one-way.)

---

## 6. Important differences

### 6.1 Shared memory vs message passing 🔴
See the table in section 3.1. Short version: **shared memory = faster, needs synchronization, same machine; message passing = slower, kernel handles it, works over a network.**

### 6.2 Pipe vs named pipe (FIFO) 🟡
See the table in section 3.3: **no name + related processes** vs **name in file system + unrelated processes**.

### 6.3 Communication: threads vs processes 🟡 (recall Lesson 10)
| Threads (same process) | Processes |
|---|---|
| Share memory automatically → talk directly | Own memory each → need **IPC** |
| Fast, but need synchronization | Slower, but isolated and safer |

### 6.4 Signal vs message 🟢
| Signal | Message (pipe / queue / socket) |
|---|---|
| Only a notification ("event X happened") | Carries real **data** |
| E.g. Ctrl+C → SIGINT | E.g. `ls` output sent to `grep` |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Inter-process communication, or IPC, is the set of mechanisms an operating system provides so that processes, which each have their own separate memory, can exchange data and synchronize with each other. There are two basic models: shared memory and message passing."

### 🗣️ 30-second answer
> "Every process has its own address space, so one process can't read another's memory. IPC solves this. There are two models. In shared memory, the OS sets up a region that both processes can read and write directly; it's the fastest method, but the processes must synchronize, for example with semaphores. In message passing, processes send and receive messages through the kernel; it's slower because each message is a system call, but it's simpler and works across machines. Common mechanisms are pipes, named pipes, message queues, shared memory, sockets and signals. For example, ls pipe grep uses a pipe, a browser talks to a server using sockets, and Ctrl+C sends the SIGINT signal."

### ❓ Most asked questions
**Q1. What is IPC?**
Mechanisms provided by the OS that let processes exchange data and synchronize, because each process has its own separate memory.

**Q2. What are the different IPC mechanisms?**
Pipes, named pipes (FIFOs), message queues, shared memory, sockets and signals (some lists also include semaphores, which are for synchronization).

**Q3. Shared memory vs message passing?**
Shared memory: common memory region, kernel only sets it up, fastest, programmer must synchronize. Message passing: send/receive through the kernel, a system call per message, slower but simpler and works across computers.

**Q4. Which IPC mechanism is the fastest? Why?**
Shared memory, because after setup the processes read and write the memory directly, with no system call or copying for each access.

**Q5. What is a pipe?**
A one-way communication channel between processes (usually parent and child). One end writes, the other reads. The shell's `|` uses it.

**Q6. Difference between a pipe and a named pipe?**
A pipe has no name and works only between related processes. A named pipe (FIFO) has a name in the file system, so unrelated processes can use it.

**Q7. What is a signal? Give an example.**
A small notification from the kernel to a process about an event. Ctrl+C sends SIGINT; `kill -9` sends SIGKILL, which cannot be caught.

**Q8. Why do processes need IPC when threads don't?**
Threads of one process share the same memory. Processes have separate memory, so they need OS-provided IPC to exchange data.

### 🔁 Follow-up questions interviewers may ask
- **Is a pipe one-way or two-way?** → One-way. For two-way communication, use two pipes (or a socket).
- **Why does shared memory need synchronization?** → Both processes can write at the same time and corrupt the data. Semaphores/mutexes make them take turns.
- **Can shared memory be used between two computers?** → No (not directly). Use message passing, e.g. sockets.
- **Can sockets be used on the same machine?** → Yes, e.g. `localhost`, or Unix domain sockets.
- **What happens when a process reads from an empty pipe?** → It blocks (waits) until data is written.
- **What is the producer–consumer problem?** → A producer puts items in a limited buffer and a consumer takes them; the producer must wait when it is full and the consumer when it is empty. Solved with synchronization (Module 4).
- **Can SIGKILL be caught?** → No. SIGKILL and SIGSTOP cannot be caught, blocked or ignored.

### ⚠️ Common mistakes
- Saying "message passing is faster than shared memory". ❌ **Shared memory is faster**; message passing has kernel overhead.
- Saying "shared memory needs no synchronization". ❌ It **does** need it; that's its main drawback.
- Saying "a pipe is two-way". ❌ A pipe is **one-way**.
- Saying "anonymous pipes work between any two processes". ❌ Only **related** processes; use a **named pipe** for unrelated ones.
- Thinking "sockets are only for the network". ❌ They also work **on the same machine**.
- Thinking "Ctrl+C kills the process directly". ❌ It sends **SIGINT**; the program can catch it.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **IPC is listed in the official GATE CS syllabus** (Operating System section, next to processes, threads, concurrency and synchronization). No GATE previous-year question purely on IPC mechanisms was found in this research; most GATE questions are on synchronization (Module 4).
- **Direct communication:** a link is set up automatically between exactly **one pair** of processes. **Indirect:** through **mailboxes/ports**; a link can be shared by more than two processes.
- **Blocking send + blocking receive = rendezvous.**
- 🎯 **Buffering** (textbook): the message queue in a link can have **zero capacity** (sender must wait for the receiver: rendezvous), **bounded capacity** (sender waits only when the queue is full), or **unbounded capacity** (sender never waits).
- **POSIX message queues** deliver messages **highest priority first** (man page mq_overview(7)).
- **Linux pipe capacity:** since Linux 2.6.35 the default is **16 pages** (man page pipe(7)).
- **Signals that cannot be caught or ignored:** **SIGKILL** and **SIGSTOP**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/) | The "memory wall" between processes, shared memory vs message passing side by side, `ls \| grep` through a pipe, Ctrl+C sending a signal, and Chrome's browser and renderer processes. |
| [Neso Academy: Interprocess Communication (YouTube)](https://www.youtube.com/watch?v=dJuYKfR8vec) | English lecture: independent vs cooperating processes, why processes cooperate, and the two models (shared memory and message passing). (Checked: YouTube confirms title and channel.) |
| [YouTube search: pipes in operating system (search link)](https://www.youtube.com/results?search_query=pipes+inter+process+communication+operating+system) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [GeeksforGeeks: Inter Process Communication (IPC)](https://www.geeksforgeeks.org/operating-systems/inter-process-communication-ipc/) | Text: the two models with diagrams, and examples (ATM, chat). |
| [GeeksforGeeks: Methods in Inter process Communication](https://www.geeksforgeeks.org/operating-systems/methods-in-interprocess-communication/) | Text: pipes, message queues, shared memory, sockets, semaphores, signals. |
| [Wikipedia: Inter-process communication](https://en.wikipedia.org/wiki/Inter-process_communication) | A table of all IPC approaches with one-line descriptions. |
| [Linux manual page: pipe(7)](https://man7.org/linux/man-pages/man7/pipe.7.html) | Official Linux facts on pipes and FIFOs (blocking, capacity). Optional; deeper than interviews need. |

---

## 10. Quick revision
1. **IPC** = OS-provided ways for processes (each with its **own memory**) to **exchange data and synchronize**.
2. **Two models:** **shared memory** (fastest, kernel only sets up, **needs synchronization**) and **message passing** (send/receive through the kernel, slower, simpler, works over a network).
3. **Mechanisms:** pipe (one-way, related processes, `|`), named pipe/FIFO (has a name, unrelated processes), message queue, shared memory, socket (client–server, network or same machine), signal (notification, e.g. **Ctrl+C → SIGINT**).
4. **Direct** (name the process) vs **indirect** (mailbox/port); **blocking = synchronous** (wait) vs **non-blocking = asynchronous** (continue).
5. **Producer–consumer** = the classic IPC problem; its solution (synchronization: semaphores, mutex) comes in **Module 4**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
