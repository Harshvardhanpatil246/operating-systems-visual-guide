<!-- Folder: Lesson 10 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is a thread? (a path of execution inside a process) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what) |
| 2. Why threads? (keeping MS Word smooth) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#why) |
| 3. What threads share and what each thread owns | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share) |
| 4. Process vs thread (separate flats vs flatmates) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare) |
| 5. Concurrency vs parallelism | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency) |
| 6. User-level vs kernel-level threads and the 3 models | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types) |
| 7. Real-world example: a bank web server | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#example) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 10: Threads, Process vs Thread, Multithreading 🔴 MUST LEARN

## 0. In one line
A **thread** is the **smallest unit of execution inside a process**. All threads of a process **share its memory** (code, data, heap, open files), but each thread has its **own thread ID, program counter, registers and stack**.

---

## Quick recap from Lessons 7–9
- **Process** = a program in execution. It has its own memory, and the OS keeps its details in a **PCB** (Process Control Block).
- **Context switch** = the OS saves the state of the running process in its PCB and loads the state of the next one. It is useful but it costs time.

Today's question: *what actually runs inside a process?* Answer: one or more **threads**.

---

## 1. What is a thread? 🔴

### Two words first
| Word | Meaning |
|---|---|
| **Program counter (PC)** | A small CPU register that holds the address of the **next instruction** to run. |
| **Stack** | A memory area that stores **local variables and function calls** (which function called which). |

### Simple definition
A **thread** is **one path of execution inside a process**: the CPU follows its instructions one by one.
- It is the **smallest unit** that the OS can schedule on the CPU.
- It is also called a **lightweight process**, because it is much cheaper to create and switch than a full process.
- **Every process has at least one thread**, called the **main thread**.

```
 Single-threaded process            Multithreaded process
 ┌──────────────────────┐           ┌──────────────────────────────┐
 │ code │ data │ files  │           │ code │ data │ heap │ files   │  ← shared
 │──────────────────────│           │──────────────────────────────│
 │ registers │ stack    │           │ Thread 1 │ Thread 2 │ Thread 3│
 │                      │           │ regs     │ regs     │ regs    │  ← own
 │   🧵 one thread       │           │ stack    │ stack    │ stack   │
 └──────────────────────┘           └──────────────────────────────┘
```

**Single-threaded** = the process does one thing at a time. **Multithreaded** = the process has many threads doing different jobs.

---

## 2. Why do we need threads? 🔴

**Problem:** imagine MS Word with only **one** thread. You press Save on a big file. Until saving finishes, the window **freezes**, and your typing waits.

**Fix with threads:**
```
 MS Word (ONE process)
   🧵 Thread 1 → reads your typing and shows it on screen
   🧵 Thread 2 → checks spelling in the background
   🧵 Thread 3 → auto-saves every few minutes
```
Typing stays smooth, because the other jobs run in other threads.

**Why not just start 3 separate processes?** Each process gets its **own separate memory**, so each would need its own copy of the document, and they would have to send data to each other through **IPC** (Inter-Process Communication: OS-provided ways for processes to exchange data, Lesson 12). That is heavy and slow. Threads **share the same memory**, so they all see the same document directly.

Another everyday case: a **web server** (say, a bank website) gets requests from many customers at once. Each request can be handled by a separate thread, so customers don't wait in one long line (section 8).

---

## 3. How does it work? What threads share and what they own 🔴

This is the **centre of the lesson**. Learn this table.

| Shared by all threads of a process | Own copy for each thread |
|---|---|
| **Code** (the program's instructions) | **Thread ID** (its unique number) |
| **Data** (global variables) | **Program counter** (which instruction it runs next) |
| **Heap** (memory taken while running, e.g. `new` in Java) | **Registers** (the CPU's small working slots) |
| **Open files** and other OS resources | **Stack** (its own local variables and function calls) |

**Why does each thread need its own PC, registers and stack?** Because each thread is doing **different work**. Thread 1 may be on line 10 inside `type()`, Thread 2 on line 50 inside `spellCheck()`. Each must remember **where it is** and **its own local variables**.

**Memory trick:** *"Code, data, heap, files = the house (shared). ID, PC, registers, stack = each person's own bag."*

> ⚠️ **Teaser for Module 4:** because data is shared, two threads can change the **same variable at the same time** and give a wrong result. This is called a **race condition** (Lesson 18). Shared data = danger, unless we control access (locks, semaphores: Module 4).

> 🎯 Like a process has a PCB, each thread has a small record with its own details, called a **TCB** (Thread Control Block).

---

## 4. Process vs Thread 🔴 (very common question)

**Analogy:** processes are **separate flats**; threads are **flatmates in one flat**. Flats are private and safe from each other. Flatmates share the kitchen and fridge, so sharing is easy, but one person causing a fire affects everyone in that flat.

| Point | Process | Thread |
|---|---|---|
| What it is | A program in execution | A path of execution **inside** a process |
| Memory | **Own separate** memory (its own *address space* = the range of memory it may use) | **Shares** the memory of its process |
| Weight | Heavyweight | Lightweight |
| Creation / ending time | Slower (OS must set up new memory, PCB) | Faster |
| Context switch | Slower | Faster (same memory, less to switch) |
| Communication | Needs **IPC** (slower) | Directly through **shared memory** (fast) |
| Crash isolation | One process crashing **does not** affect other processes | One thread doing an illegal operation (e.g. a bad memory access) **can crash the whole process**, killing all its threads |
| Example | Two separate apps: Spotify and VS Code | Typing thread and spell-check thread inside Word |

**Real example (verified):** Google Chrome runs web pages in **separate processes**, not just separate threads. The Chromium design document says the reason is **stability and security**: if the process showing one page crashes, only that tab shows a "sad tab" page; the rest of the browser keeps working. This is the process-vs-thread trade-off in real life.

---

## 5. Benefits of multithreading 🔴

**Multithreading** = one process running **many threads** at the same time.

| Benefit | Meaning | Example |
|---|---|---|
| **Responsiveness** | The app keeps responding while one thread does a long task | Word stays usable while saving |
| **Resource sharing** | Threads share memory and files automatically, no IPC needed | All Word threads see the same document |
| **Economy** | Creating and switching threads is cheaper than processes | A server starts a thread per request quickly |
| **Use of multiple cores** (scalability) | A *core* is one independent processing unit inside the CPU. Different threads can run on different CPU cores at the same instant | A video editor using all 8 cores |

**Multithreading vs multitasking (🟡):** multitasking = the OS runs **many processes** (Chrome, Spotify, VS Code). Multithreading = **one process** runs **many threads**.

---

## 6. Concurrency vs Parallelism 🟡

| Concurrency | Parallelism |
|---|---|
| Many tasks make progress in the **same period** by **taking turns** | Many tasks run at the **exact same instant** |
| Possible on **one core** (fast switching) | Needs **multiple cores / processors** |
| Goal: responsiveness, good use of the CPU | Goal: finish work faster (speed / throughput) |
| One cook switching between two dishes | Two cooks, each cooking one dish |

```
Concurrency (1 core):   Core 1 | T1 | T2 | T1 | T2 | T1 | T2 |
Parallelism (2 cores):  Core 1 | T1 | T1 | T1 | T1 | T1 | T1 |
                        Core 2 | T2 | T2 | T2 | T2 | T2 | T2 |
```
Multithreading gives **concurrency on one core** and **real parallelism on many cores**.

---

## 7. Types of threads 🟡

### 7.1 User-level vs Kernel-level threads
- **User-level threads** are managed by a **thread library** inside the program (user space). The kernel does not even know they exist.
- **Kernel-level threads** are managed and scheduled **directly by the OS kernel**.

| Point | User-level threads | Kernel-level threads |
|---|---|---|
| Managed by | Thread library in user space | OS kernel |
| Kernel knows about them? | No | Yes |
| Create / switch speed | Very fast (no kernel involvement) | Slower (needs the kernel, user ↔ kernel mode switch) |
| If one thread makes a blocking call (e.g. waits for disk I/O) | **The whole process blocks** | Only that thread waits; others keep running |
| Use multiple cores? | No (kernel sees one thread) | Yes, true parallelism |

### 7.2 Multithreading models 🎯 (short)
How user threads are mapped onto kernel threads:

| Model | Idea | Key point |
|---|---|---|
| **Many-to-one** | Many user threads → **one** kernel thread | Fast, but one blocking call blocks all; no multi-core use |
| **One-to-one** | Each user thread → its **own** kernel thread | True parallelism; more overhead. Used by Linux, Windows, macOS |
| **Many-to-many** | Many user threads → a **smaller or equal number** of kernel threads | Balance of both; more complex to build |

```
 Many-to-one        One-to-one         Many-to-many
 U  U  U            U   U   U          U  U  U  U
  \ | /             |   |   |           \ | \ /
   K                K   K   K             K   K
```

---

## 8. Real-world example: a bank web server 🔴

```
 Client 1 ──request──►┐
 Client 2 ──request──►├─► WEB SERVER PROCESS
 Client 3 ──request──►┘     👂 main thread accepts each request
                            🧵 worker 1 serves client 1
                            🧵 worker 2 serves client 2
                            🧵 worker 3 serves client 3
                            📂 all share the same code, data and open files
```
- **With one thread:** client 2 and client 3 wait until client 1 is fully served.
- **With many threads:** all three are served together. New threads are cheap, because they share the server's memory.
- 🟢 Real servers often keep a ready group of threads called a **thread pool**, so they don't create a new thread for every request.

---

## 9. Practical relevance: why a software engineer cares

- **Java:** two classic ways to create a thread: **extend `Thread`** or **implement `Runnable`** (and pass it to a `Thread`). Then call **`start()`**. Implementing `Runnable` is usually preferred because a Java class can extend only one class.
  ```java
  Runnable task = () -> System.out.println("Hi from " + Thread.currentThread().getName());
  Thread t = new Thread(task);
  t.start();   // start() creates a new thread; calling run() directly would NOT
  ```
- **Python:** the `threading` module.
  ```python
  import threading
  t = threading.Thread(target=print, args=("Hi from a thread",))
  t.start()
  t.join()     # wait for the thread to finish
  ```
- **Android / UI apps:** long work (network, database) is done on a background thread so the screen (main thread) does not freeze.
- **Bugs you will meet at work:** race conditions, deadlocks (Modules 4 and 5) all come from threads sharing data.

---

## 10. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A thread is the smallest unit of execution within a process. Threads of the same process share its code, data, heap and open files, but each thread has its own thread ID, program counter, registers and stack. That is why a thread is called a lightweight process."

### 🗣️ 30-second answer (process vs thread)
> "A process is a program in execution with its own separate memory. A thread is a path of execution inside a process. A process can have many threads, and they all share the process's memory and resources, while each thread keeps its own program counter, registers and stack. So threads are lightweight: they are faster to create and switch, and they communicate directly through shared memory, while processes need IPC. The trade-off is isolation: if one process crashes, other processes are safe, but a crashing thread can bring down its whole process. For example, in MS Word one thread handles typing while another does spell-check and another auto-saves."

### ❓ Most asked questions
**Q1. What is a thread?**
The smallest unit of execution inside a process; it shares the process's resources and has its own PC, registers and stack.

**Q2. What is the difference between a process and a thread?**
Process: own memory, heavy, slow to create/switch, needs IPC, isolated. Thread: shares memory, light, fast, communicates through shared memory, a crash can affect the whole process.

**Q3. What do threads of the same process share? What is private to each?**
Shared: code, data (globals), heap, open files. Private: thread ID, program counter, registers, stack.

**Q4. What is multithreading? What are its benefits?**
One process running many threads. Benefits: responsiveness, resource sharing, economy, use of multiple cores.

**Q5. What are the types of threads?**
User-level threads (managed by a library, kernel unaware) and kernel-level threads (managed by the OS kernel).

**Q6. Why is a thread called a lightweight process?**
It uses the process's existing memory and resources, so creating and switching it is much cheaper.

**Q7. Concurrency vs parallelism?**
Concurrency = tasks take turns and overlap in time (possible on one core). Parallelism = tasks run at the same instant on different cores.

### 🔁 Follow-up questions interviewers may ask
- **Why does each thread need its own stack?** → Each runs different functions with different local variables; one shared stack would mix them up.
- **If one thread crashes, what happens?** → It can crash the whole process, since all threads share the same memory.
- **Is thread switching faster than process switching? Why?** → Yes; threads share the same memory, so the OS does not have to switch the address space.
- **Multithreading vs multitasking?** → Multithreading = many threads in one process; multitasking = many processes.
- **Java: `start()` vs `run()`?** → `start()` creates a new thread that then calls `run()`; calling `run()` directly just runs it in the current thread.
- **Why does Chrome use processes instead of only threads for tabs?** → Isolation: one crashed page should not take down the whole browser.

### ⚠️ Common mistakes
- Saying "threads have separate memory". ❌ They **share** the process's memory; only the stack, registers, PC and ID are their own.
- Saying "threads share the stack". ❌ Each thread has its **own stack**.
- Saying "a thread crash never affects others". ❌ It can crash the **whole process**.
- Mixing up **concurrency** (taking turns) and **parallelism** (truly at the same instant).
- Saying "every Chrome tab is a thread". ❌ Chrome mainly uses **separate processes** for web pages, for stability and security.

---

## 11. GATE / Govt exam corner 🎯 (read once)
- **Not shared** between threads of one process: **stack, registers, program counter**. **Shared:** code (text), data, heap, open files, address space. Classic MCQ.
- **User-level thread + blocking system call → entire process blocks** (the kernel sees only one thread).
- **User-level thread switch** does not need the kernel (no mode switch), so it is faster than a kernel-level thread switch.
- **Many-to-one** cannot use multiple processors; **one-to-one** creates one kernel thread per user thread (more overhead).
- Each thread is described by a **TCB** (Thread Control Block); the threads share the process's PCB and address space.

---

## 12. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/) | Step-by-step animations: shared vs own, process vs thread, concurrency vs parallelism, user vs kernel threads, a web server. |
| [Neso Academy: Introduction to Threads (YouTube)](https://www.youtube.com/watch?v=LOfGJcVnvAk) | Lecture with diagrams of single- vs multithreaded processes and the benefits of threads. (Video checked: YouTube confirms this title and channel.) |
| [Neso Academy: Process Management (Processes and Threads) (YouTube)](https://www.youtube.com/watch?v=OrM7nZcxXZU) | Shows real processes and threads on a Windows machine. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: multithreading models many-to-one one-to-one many-to-many](https://www.youtube.com/results?search_query=multithreading+models+many+to+one+one+to+one+many+to+many) | This is a **search link**, not one specific video. Pick a short one with diagrams. |
| [GeeksforGeeks: Thread in Operating System](https://www.geeksforgeeks.org/operating-systems/thread-in-operating-system/) | Text + diagram: what threads share vs own, user vs kernel threads. |
| [Chromium: Multi-process Architecture](https://www.chromium.org/developers/design-documents/multi-process-architecture/) | Why Chrome uses separate processes (stability, security). Optional real-world reading. |

---

## 13. Quick revision
1. **Thread** = smallest unit of execution inside a process; a **lightweight process**. Every process has at least one (main) thread.
2. **Shared:** code, data, heap, open files. **Own:** thread ID, program counter, registers, stack.
3. **Process vs thread:** own memory vs shared memory; heavy vs light; IPC vs shared memory; isolated vs one crash can kill the process.
4. **Benefits:** responsiveness, resource sharing, economy, multi-core use.
5. **Concurrency** = taking turns (one core OK); **parallelism** = same instant (many cores). **User-level** (library, fast, one block blocks all) vs **kernel-level** (kernel-managed, true parallelism).

---

## 14. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
