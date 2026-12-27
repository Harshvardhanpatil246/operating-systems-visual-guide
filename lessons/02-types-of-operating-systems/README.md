<!-- Folder: Lesson 2 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Batch OS: jobs run one by one | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#batch) |
| 2. Multiprogramming: never let the CPU sit idle | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#multiprogramming) |
| 3. Multitasking / time-sharing: fixed time slices | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#multitasking) |
| 4. Multiprocessing: two or more CPUs | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#multiprocessing) |
| 5. Network OS vs distributed OS | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#distributed) |
| 6. Real-time OS: hard vs soft | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#realtime) |
| 7. Real-world example: which OS type is working? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#example) |
| 📋 **Question bank: 64 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/#practice) |

📄 Text versions: [questions.md](questions.md) (all 64 questions, no answers) · [practice.md](practice.md)

---

# Lesson 2: Types of Operating Systems 🔴 MUST LEARN

## 0. In one line
Operating systems are grouped into **types** by **how they share the CPU and who they serve**: batch, multiprogramming, multitasking (time-sharing), multiprocessing, distributed, network, real-time, and mobile/embedded.

---

## 1. What is it? 🔴

### A few words you need first
| Word | Meaning | Example |
|---|---|---|
| **Job** | A program + its input data, given to the computer to run | "Calculate salary for 5,000 employees" |
| **I/O wait** | Time a program spends waiting for a slow device (disk, printer, network, keyboard). The CPU is much faster than these devices | Waiting for a file to load from disk |
| **CPU idle** | The CPU has nothing to run, so it does nothing. Wasted power | CPU waits while a job reads from disk |
| **CPU utilisation** | How much of the time the CPU is actually busy doing work | 90% busy = good use of the CPU |
| **Response time** | Time from your action (a click, a key press) until the system **first reacts** | You type a letter → it appears on screen |
| **Throughput** | How many jobs/tasks are finished per unit of time | 100 jobs per hour |
| **Deadline** | The latest time by which a task **must** finish | The airbag must open before the passenger hits the steering wheel |

> **Time slice** (from Lesson 1) = a tiny, fixed amount of CPU time (a few milliseconds) given to one program before the OS switches to the next. Also called a **quantum**.

### The types at a glance
```
                      TYPES OF OPERATING SYSTEMS
   ┌───────────────┬───────────────┬───────────────┬───────────────┐
   Batch     Multiprogramming  Multitasking   Multiprocessing
 (one job      (many jobs in   / Time-sharing  (2 or more CPUs,
  at a time,    RAM, switch    (time slices,    real parallel
  no user)      on I/O wait)   quick response)  work)

   Distributed        Network          Real-time           Mobile / Embedded
 (many computers   (a server shares  (must meet         (phones; small
  look like ONE)    files/printers)   deadlines)          devices inside machines)
```

**Important:** these are **not** separate boxes. One OS can be several types at once. Windows on your quad-core laptop is **multiprogramming + multitasking + multiprocessing** at the same time.

---

## 2. Why do we need different types? 🟡

Different computers have different goals:

| Need | Best type |
|---|---|
| Run big, repeated jobs with no one watching (salary, reports) | **Batch** |
| Never let the CPU sit idle | **Multiprogramming** |
| Many apps/users, each must feel a quick response | **Multitasking / time-sharing** |
| More speed and reliability using several CPUs | **Multiprocessing** |
| Many computers working together as one | **Distributed** |
| Share files, printers and users in an office | **Network OS** |
| Answer within a strict time limit (car airbag, factory robot) | **Real-time** |
| Phones and small devices: touch, battery, sensors | **Mobile / Embedded** |

Each type also **fixed a problem of the one before it**: batch wasted CPU time → multiprogramming kept the CPU busy → but users had to wait → multitasking gave quick response.

---

## 3. How does each type work?

### 3.1 Batch operating system 🟡
- **WHAT:** Users do **not** interact with the computer. They give their **jobs** to an **operator**. The operator groups **similar jobs** into a **batch**, and the OS runs them **one after another**.
- **HOW:**
```
 Users → Operator → [Job1][Job2][Job3]  (batch queue) → CPU runs Job1 fully → then Job2 → then Job3
```
- **Problem:** when Job 1 waits for slow I/O, the **CPU sits idle**. No interaction: you submit and wait for the output. Hard to give priority to an urgent job.
- **Example today:** "batch jobs" such as monthly payroll or end-of-day reports that run at night with no one watching. GeeksforGeeks lists insurance-claim processing and stock-market reports.

### 3.2 Multiprogramming operating system 🔴
- **WHAT:** **Several programs are kept in RAM at the same time.** When the running program has to **wait for I/O**, the OS switches the CPU to **another program** in RAM.
- **Goal:** **maximise CPU utilisation** (keep the CPU busy).
- **HOW:**
```
 RAM: [Job A] [Job B] [Job C]

 CPU timeline:  | A runs | B runs | C runs | A runs | ...
                  ↑ A waits for disk → CPU switches to B (no idle time)
```
- The switch happens **only when the running job waits (or finishes)**. There is **no time limit**: a job that never does I/O can keep the CPU for a long time.
- **Single CPU.** Not true parallelism.
- **Degree of multiprogramming** 🎯 = the number of programs in memory at one time.

### 3.3 Multitasking / Time-sharing operating system 🔴
- **WHAT:** A **logical extension of multiprogramming**. Every task gets a fixed **time slice**. When the slice ends, the OS **takes the CPU away** (even if the task is not waiting for anything) and gives it to the next task, in a circle.
- **Goal:** **minimise response time** (every user/app feels the system is quick).
- **HOW:** (the scene from Lesson 1)
```
 Time →  | Chrome | Spotify | VS Code | Chrome | Spotify | VS Code | ...
           few ms    few ms    few ms
```
- **Multitasking** usually means one user running many apps (your laptop). **Time-sharing** is the same idea with **many users** sharing one computer through terminals (a screen + keyboard connected to that computer). Most interview answers treat them as the same.
- **Preemptive vs cooperative multitasking** 🟡: in **preemptive** multitasking the OS can forcibly take the CPU away (this is what Windows, Linux and macOS do today). In **cooperative** multitasking each program must give up the CPU by itself; one bad program can freeze everything.
- **Context switch (first look):** saving where the current task stopped and loading the next task, so it can continue later. Full lesson: Lesson 9.
- **Examples:** Windows, Linux, macOS, Unix.

### 3.4 Multiprocessing operating system 🔴
- **WHAT:** The computer has **two or more CPUs** (processors) that share the memory, and the OS runs different tasks on them **at the same instant** = **true parallelism**.
- **Core** = a complete CPU inside one processor chip. A quad-core laptop has 4 cores, so it is a multiprocessing system.
- **Benefits:** more **throughput** (more work done per second) and better **reliability** (if one CPU fails, the others can keep the system running).
- **Examples:** Windows, Linux, macOS on any multi-core machine.
- 🎯 **Symmetric vs Asymmetric multiprocessing** (GATE only):
  - **Symmetric (SMP):** all CPUs are **equal**; each one runs OS tasks and user tasks; they share memory.
  - **Asymmetric (AMP):** one **master** CPU controls and schedules the others (**subordinate** CPUs). Simpler, but the master is a single point of failure and a bottleneck.

### 3.5 Distributed operating system 🟡
- **WHAT:** Many **independent computers**, each with its **own CPU and memory**, are joined by a network, and the OS makes them **look like one single computer** to the user.
- **HOW:** you give one big task → the OS splits it and runs the parts on different computers → you get one answer. You do not know (or care) which computer did the work.
- **Benefits:** resource sharing, faster work, and if one computer fails the rest can continue.
- **Also called loosely coupled** 🎯 (computers do not share memory; they talk over the network). Multiprocessing systems are called **tightly coupled** (CPUs share memory).
- **Examples:** mostly research systems (GeeksforGeeks lists LOCUS, Amoeba). You don't need to memorise them.

### 3.6 Network operating system 🟡
- **WHAT:** An OS that runs on a **server** and lets computers on a network **share files, printers, users and security settings**.
- Every computer keeps **its own OS**, and users **know** that the files are on another machine (the server).
- **Examples:** Windows Server, Linux, Unix, Novell NetWare.
- **Downside:** servers cost money, and everything depends on the central server.

### 3.7 Real-time operating system (RTOS) 🔴
- **WHAT:** An OS where the result must be **correct AND on time**. Every task has a **deadline**. The OS is built for **predictable timing**, not for average speed.
- **Hard real-time** 🔴: missing a deadline = **system failure** (can be dangerous). Every deadline must be met.
  Examples: **car airbag control**, air traffic control, industrial control systems, weapon systems.
- **Soft real-time** 🔴: deadlines matter, but **missing one now and then is acceptable**; quality just drops a little.
  Examples: **video streaming**, online gaming, multimedia.
- 🎯 Hard real-time systems usually **avoid virtual memory** (a memory technique you will learn in Lesson 29) and keep little or no secondary storage, because those add unpredictable delays.
- **Example of a real RTOS:** FreeRTOS ("real-time operating system for microcontrollers", from its official site; a microcontroller is a tiny computer chip inside a device).

### 3.8 Mobile and embedded operating systems 🟢
- **Mobile OS:** runs on smartphones and tablets; manages the touch screen, battery, camera, sensors and apps. Examples: **Android** (built on the Linux kernel), **iOS**.
- **Embedded OS:** a small OS **inside a device** that does one fixed job (washing machine, smart TV, router, car systems). Many embedded devices use an **RTOS**.

---

## 4. Real-world example: which OS type is working? 🔴

| Situation | OS type | Why |
|---|---|---|
| A company calculates salaries every month, overnight, with no one watching | **Batch** | Big repeated job, no interaction |
| You code in VS Code while Spotify plays and Chrome is open | **Multitasking** | Time slices, quick response |
| Your laptop has 8 cores running many apps truly in parallel | **Multiprocessing** | Many CPUs (cores) |
| Office PCs open files and print through a central server | **Network OS** | Server shares resources |
| A car crash sensor tells the airbag to open | **Hard real-time** | A late airbag = failure |
| YouTube/Netflix video playback | **Soft real-time** | A late frame = small glitch only |
| WhatsApp on your Android phone | **Mobile OS** | Phone, touch, battery |

---

## 5. Practical relevance: why a software engineer cares
- Every laptop and server you will use is **multitasking + multiprocessing**. That is why **multithreading** in Java/Python can speed up programs on multi-core CPUs (Lesson 10).
- **Batch jobs** are still everywhere at work: nightly data loads, report generation, scheduled scripts.
- Company backends (cloud, microservices) work on **many computers together**: the same idea as distributed systems.
- Embedded/IoT and automotive jobs use **RTOS** concepts: deadlines and priorities.

---

## 6. Important differences

### 6.1 Multiprogramming vs Multitasking vs Multiprocessing 🔴 (very common)
| Point | Multiprogramming | Multitasking (time-sharing) | Multiprocessing |
|---|---|---|---|
| Basic idea | Many programs in RAM; switch when one waits for I/O | Many tasks share the CPU using time slices | 2 or more CPUs run tasks at the same time |
| Number of CPUs | 1 | 1 (can be more) | 2 or more |
| When does the CPU switch? | When the running program waits for I/O or finishes | When the time slice ends | Each CPU has its own task (switching also happens on each CPU) |
| Main goal | **Maximise CPU utilisation** | **Minimise response time** | **More throughput + reliability** |
| Real parallelism? | No (looks parallel) | No (looks parallel) | **Yes** |
| Interactive? | Not designed for it | Yes | Yes |

> **Multithreading** (one line): one program split into smaller parts called threads that can run concurrently. Full lesson: Lesson 10.

### 6.2 Hard vs Soft real-time 🔴
| Hard real-time | Soft real-time |
|---|---|
| Missing a deadline = system failure | Missing a deadline sometimes is OK; quality drops |
| Timing is guaranteed | Critical tasks get priority, no strict guarantee |
| Car airbag, air traffic control, industrial control | Video streaming, online games, multimedia |

### 6.3 Network OS vs Distributed OS 🟡
| Network OS | Distributed OS |
|---|---|
| Each computer has its own OS | One OS manages all the computers together |
| User **knows** which machine has the file | User sees **one single system** |
| Main use: share files and printers via a server | Main use: split work across machines |
| Windows Server, Linux, Novell NetWare | Research systems (LOCUS, Amoeba) |

### 6.4 Batch vs Time-sharing 🟡
| Batch | Time-sharing |
|---|---|
| No user interaction | Interactive |
| Goal: maximise processor use | Goal: minimise response time |
| Jobs run one after another | Each task gets time slices |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Operating systems can be classified by how they manage the CPU and users: batch, multiprogramming, multitasking or time-sharing, multiprocessing, distributed, network, real-time, and mobile or embedded operating systems."

### 🗣️ 30-second answer
> "The main types are batch, multiprogramming, multitasking, multiprocessing, distributed, network and real-time. In a batch OS, similar jobs are grouped and run one by one without user interaction. Multiprogramming keeps several programs in memory and switches the CPU when one waits for I/O, to keep the CPU busy. Multitasking, or time-sharing, gives each task a small time slice so every user gets a quick response. Multiprocessing uses two or more CPUs for true parallel execution. A distributed OS makes many computers look like one system, and a network OS lets a server share files and printers. A real-time OS must meet deadlines: hard real-time, like airbag control, can never miss one, while soft real-time, like video streaming, can tolerate small delays."

### ❓ Most asked questions
**Q1. What are the different types of operating systems?**
Batch, multiprogramming, multitasking/time-sharing, multiprocessing, distributed, network, real-time, mobile/embedded.

**Q2. What is the objective of multiprogramming?**
To keep the CPU busy (maximise CPU utilisation): when one program waits for I/O, the CPU runs another program from memory.

**Q3. What is a time-sharing system?**
An OS where many users or tasks share one CPU, each getting a small time slice in turn, so everyone gets a quick response.

**Q4. Difference between multiprogramming and multitasking?**
Multiprogramming switches only when a program waits for I/O (goal: CPU utilisation). Multitasking switches when the time slice ends (goal: quick response time). Multitasking is a logical extension of multiprogramming.

**Q5. Difference between multitasking and multiprocessing?**
Multitasking = many tasks share one CPU by fast switching (looks parallel). Multiprocessing = two or more CPUs running tasks at the same time (truly parallel).

**Q6. What is a real-time OS? Hard vs soft?**
An OS that must give correct results within a deadline. Hard: missing a deadline is failure (airbag). Soft: occasional misses are tolerated (video streaming).

**Q7. What are the advantages of a multiprocessor system?**
More throughput (more work done per second) and better reliability (one CPU failing does not stop the whole system).

**Q8. Cooperative vs preemptive multitasking?**
Cooperative: each program gives up the CPU by itself. Preemptive: the OS can take the CPU away at any time (modern OSes).

### 🔁 Follow-up questions interviewers may ask
- **Is Windows multitasking or multiprocessing?** → Both. It is multitasking, and on a multi-core CPU it is also multiprocessing.
- **Is Android a real-time OS?** → No, it is a mobile (general-purpose) OS. RTOS examples: FreeRTOS.
- **Which type is your laptop's OS?** → Multiprogramming + multitasking + multiprocessing (a general-purpose OS).
- **Can a single-core CPU do multiprocessing?** → No. It can do multitasking (switching), but multiprocessing needs 2+ CPUs/cores.
- **What problem of batch OS did multiprogramming solve?** → CPU idle time during I/O.

### ⚠️ Common mistakes
- Saying "multiprogramming and multiprocessing are the same". ❌ Multiprogramming = many programs on **one** CPU; multiprocessing = **many CPUs**.
- Saying "multitasking means tasks run at the exact same time". ❌ On one CPU it is fast switching.
- Saying "real-time means very fast". ❌ It means **predictable, on time** (meets deadlines).
- Mixing up hard and soft real-time examples: video streaming is **soft**, airbag is **hard**.
- Thinking an OS can be only one type. ❌ Modern OSes combine several types.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **Symmetric multiprocessing (SMP):** all CPUs equal, share memory, each runs OS tasks. **Asymmetric (AMP):** one master CPU controls the others.
- **Tightly coupled** = CPUs share memory (multiprocessor). **Loosely coupled** = separate computers with their own memory, connected by a network (distributed).
- **Degree of multiprogramming** = number of processes in memory at a time.
- **Batch goal:** maximise processor use. **Time-sharing goal:** minimise response time.
- Hard real-time systems usually avoid virtual memory (it adds unpredictable delay).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/02-types-of-operating-systems/) | Step-by-step animations: batch queue, multiprogramming switching, time slices, multiple CPUs, distributed vs network, hard vs soft real-time. |
| [Gate Smashers L-1.2: Batch Operating System (YouTube, Hindi)](https://www.youtube.com/watch?v=povNcHSasgs) | Batch OS explained on a whiteboard with its drawbacks. (Video checked: YouTube confirms this title and channel.) |
| [Gate Smashers L-1.3: Multiprogramming and Multitasking (YouTube, Hindi)](https://www.youtube.com/watch?v=3MqyDWDpZoI) | Multiprogramming vs multitasking with real-life examples. (Video checked: YouTube confirms this title and channel.) |
| [GeeksforGeeks: Types of Operating Systems](https://www.geeksforgeeks.org/operating-systems/types-of-operating-systems/) | Text + diagrams for each type with examples. |
| [TutorialsPoint: Types of Operating System](https://www.tutorialspoint.com/operating_system/os_types.htm) | Short text: batch, time-sharing, distributed, network, real-time (hard/soft). |

---

## 10. Quick revision
1. **Batch:** jobs grouped, run one by one, no interaction → CPU idle during I/O.
2. **Multiprogramming:** many programs in RAM, switch on I/O wait → **maximise CPU use**.
3. **Multitasking / time-sharing:** time slices → **minimise response time**. **Multiprocessing:** 2+ CPUs → **true parallelism**.
4. **Distributed** = many computers look like one; **Network OS** = a server shares files/printers, each PC keeps its own OS.
5. **Real-time** = must meet deadlines. **Hard** (airbag) never misses; **soft** (video streaming) can miss a little.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
