<!-- Folder: Lesson 1 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is an operating system? (the middle layer) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#what) |
| 2. Why do we need an OS? (life without a manager) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#why) |
| 3. The 6 main functions of an OS | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#functions) |
| 4. How many apps run on one CPU (time slices) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#multitasking) |
| 5. Real-world example: double-clicking Chrome | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#example) |
| 6. System software vs application software | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#differences) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 1: Introduction to Operating Systems 🔴 MUST LEARN

## 0. In one line
An operating system (OS) is **the main software that manages the computer's hardware and lets your apps use it easily and safely.**

---

## 1. What is it? 🔴

### Five words you need first
| Word | Meaning | Example |
|---|---|---|
| **Hardware** | The physical parts of a computer you can touch | CPU, RAM, hard disk, keyboard, screen, printer |
| **Software** | Programs (sets of instructions) that tell hardware what to do | Chrome, WhatsApp, Windows |
| **CPU** | The "brain". It runs instructions, one after another, very fast | Intel i5, AMD Ryzen, Apple M-series |
| **RAM (main memory)** | Fast, temporary working space. A program must be in RAM to run. Cleared when power goes off | 8 GB RAM |
| **Disk (storage)** | Slow but permanent storage. Files stay here even after power off | SSD, hard disk, pen drive |

### Simple definition
An **operating system** is **system software** that:
1. **manages all the hardware** (CPU, RAM, disk, devices), and
2. **gives apps and users an easy way to use that hardware.**

It sits **between** you (and your apps) and the hardware:

```
        👤  User
         │
   ┌─────────────────────────────┐
   │  Application software       │  Chrome, VS Code, Spotify, WhatsApp
   └─────────────────────────────┘
         │   "please save this file" / "give me memory"
   ┌─────────────────────────────┐
   │  OPERATING SYSTEM           │  Windows, Linux, macOS, Android, iOS
   └─────────────────────────────┘
         │   controls the devices
   ┌─────────────────────────────┐
   │  Hardware                   │  CPU, RAM, disk, keyboard, screen
   └─────────────────────────────┘
```

### The core idea
Apps **never talk to the hardware directly**. They ask the OS, and the OS does the work for them.

Think of the OS as the **manager of a restaurant**: customers (apps) don't walk into the kitchen (hardware). They place orders; the manager decides who gets served first, which table they get, and keeps everyone safe.

---

## 2. Why do we need it? 🔴

Imagine a computer **without an OS**:

| Problem without an OS | How the OS solves it |
|---|---|
| Every app would need its own code to control the disk, screen, keyboard, printer, Wi-Fi… for **every** model of hardware | OS does it once, with **device drivers**. Apps just ask the OS |
| Chrome and Spotify both want the CPU at the same time. Who goes first? | OS **schedules** the CPU: gives each app small turns |
| A buggy app could overwrite another app's memory | OS gives each app its **own memory area** and protects it |
| Files would be just raw bits on a disk | OS organises them into **files and folders** with names |
| Anyone could read anyone's files | OS handles **passwords, users and permissions** |
| You would need to type machine instructions | OS gives a **user interface**: desktop, icons, terminal |

> **Device driver** = a small program that tells the OS how to talk to one specific device (a printer, a graphics card). That's why you "install the printer driver".

**In short, the OS has two big jobs:**
1. **Resource manager** – share the hardware (CPU, memory, disk, devices) fairly and efficiently between many apps.
2. **Convenience / easy interface** – hide the messy hardware details and give apps and users a simple way to use the computer.

---

## 3. How does it work? The main functions of an OS 🔴

This is one of the most asked questions. Learn these **6 functions**:

```
                     ┌──────────────────────┐
                     │   OPERATING SYSTEM   │
                     └──────────┬───────────┘
   ┌───────────┬────────────┬───┴────────┬─────────────┬──────────────┐
 Process     Memory        File        Device       Security      User
 management  management    management  (I/O) mgmt   & protection  interface
```

| # | Function | What the OS does | Everyday example |
|---|---|---|---|
| 1 | **Process management** | Creates and ends programs that are running, and decides which one gets the CPU and for how long (**CPU scheduling**) | Chrome, Spotify and VS Code all "running together" |
| 2 | **Memory management** | Gives RAM to programs when they start, takes it back when they close, stops one program from touching another's memory | Closing tabs frees RAM |
| 3 | **File management** | Creates, reads, writes, deletes files and folders; keeps track of where each file is on disk | Saving `resume.pdf` in Documents |
| 4 | **Device (I/O) management** | Controls input/output devices through drivers; handles queues (e.g. many print jobs) | Printing, using a webcam, a USB drive |
| 5 | **Security & protection** | Login/passwords, user accounts, file permissions, keeps apps isolated | Windows login, "Allow camera access?" pop-up |
| 6 | **User interface** | Gives a way to talk to the computer: **GUI** (icons, windows, touch) or **CLI** (typed commands) | Windows desktop, Android home screen, Linux terminal |

> **Process (first look)** = a program that is **currently running**. Chrome stored on disk is a *program*; Chrome open on your screen is a *process*. (Full lesson: Lesson 7.)
>
> **I/O** = Input/Output: anything that goes in (keyboard, mouse, mic) or comes out (screen, printer, speaker).

Extra functions sometimes listed (know the names): **storage management**, **error detection** (e.g. "disk not found"), **accounting** (tracking who used how much), **networking** (Wi-Fi, connecting to the Internet).

### How multitasking actually works (the "illusion") 🟡
A simple CPU core can run **only one instruction stream at a time**. So how do Chrome, Spotify and VS Code run "together"?

```
Time →   | Chrome | Spotify | VS Code | Chrome | Spotify | VS Code | ...
           few ms    few ms    few ms
```
The OS gives each process a **tiny time slice** (a few milliseconds) and switches very fast. It looks simultaneous to you. (This is **CPU scheduling**: Module 3.)

---

## 4. Real-world example: you double-click Chrome 🔴

```
 You double-click Chrome
        │
 1. OS (file management) finds chrome.exe on the DISK
        │
 2. OS (memory management) loads it into RAM
        │
 3. OS (process management) creates a PROCESS and gives it CPU time
        │
 4. OS (device management) draws the window on the SCREEN via the display driver
        │
 5. You type a URL → keyboard → OS → passes the keys to Chrome
        │
 6. You download a file → Chrome asks the OS → OS writes it to the disk
```

Chrome never touched the disk, RAM, screen or keyboard directly. **The OS did all of it.**

Same idea on your phone: when WhatsApp asks for the camera, **Android** (the OS) shows "Allow WhatsApp to take pictures?". That's the OS doing **security + device management**.

---

## 5. Practical relevance: why a software engineer cares

- Every program you write runs **on top of an OS**. `open()` a file in Python or `new FileReader()` in Java → your code asks the OS to read the disk.
- **"Out of memory"**, **app freezing**, **high CPU usage** → memory management and CPU scheduling problems.
- **Servers** in companies mostly run **Linux**. You will use Linux commands at work (Lesson 35).
- **Multithreading, deadlocks, race conditions** in Java/C++/Python are OS concepts (Modules 2, 4, 5).
- **Docker containers and virtual machines** depend on OS features (Lesson 36).

---

## 6. Important differences

### 6.1 System software vs Application software 🔴
| System software | Application software |
|---|---|
| Runs and manages the computer itself | Does a specific task for the user |
| Works close to the hardware | Runs on top of the OS |
| Starts when the computer starts | You open it when you need it |
| Examples: **OS**, device drivers, firmware (BIOS) | Examples: Chrome, MS Word, WhatsApp, games |

**The OS is system software.** Without it, application software cannot run.

### 6.2 Common operating systems 🟡
| OS | Where it is used |
|---|---|
| **Windows** | Most desktops and laptops |
| **macOS** | Apple laptops and desktops |
| **Linux** (Ubuntu, Red Hat, etc.) | Servers, cloud, developers. Free and open source |
| **Android** | Most smartphones (built on the Linux kernel) |
| **iOS** | iPhones |

### 6.3 OS vs Kernel (first look) 🟡
- **Kernel** = the **core part** of the OS. It stays in RAM all the time and directly controls the CPU, memory and devices.
- **OS** = kernel **+** other system programs (user interface, file explorer, utilities).
- Full lesson: **Lesson 3**.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "An operating system is system software that manages the computer's hardware resources (CPU, memory, storage and I/O devices) and provides common services to application programs. It acts as an intermediary between the user and the hardware."

### 🗣️ 30-second answer
> "An operating system is the main system software of a computer, like Windows, Linux or Android. It sits between the user's applications and the hardware. Apps don't control the hardware directly; they ask the OS. The OS has two main jobs: it manages resources, meaning it shares the CPU, memory, disk and devices between programs, and it gives a convenient interface to users and apps. Its main functions are process management, memory management, file management, device management, security, and providing a user interface. For example, when I open Chrome, the OS loads it from disk into RAM, creates a process, gives it CPU time and draws its window on the screen."

### ❓ Most asked questions
**Q1. What is an operating system?**
System software that manages hardware resources and provides services to programs; an intermediary between user and hardware.

**Q2. What are the main functions of an OS?**
Process management, memory management, file management, device (I/O) management, security and protection, user interface. (Also: storage management, error detection, accounting.)

**Q3. Why do we need an OS? / What happens without one?**
Every app would have to control hardware itself, apps would fight over the CPU and memory, there would be no protection, no file system and no easy interface.

**Q4. Give examples of operating systems.**
Windows, macOS, Linux (Ubuntu), Android, iOS, Unix.

**Q5. What is the difference between system software and application software?**
System software (OS, drivers) runs the computer; application software (Chrome, Word) does a user task and runs on top of the OS.

**Q6. What is a kernel? (first look)**
The core part of the OS that stays in memory and directly manages the CPU, memory and devices.

**Q7. What is the role of a GUI?**
A Graphical User Interface lets users work with windows, icons and menus (or touch) instead of typing commands, which makes the computer easier to use.

### 🔁 Follow-up questions interviewers may ask
- **Is the OS hardware or software?** → Software (system software).
- **Can a computer run without an OS?** → Hardware can run a single special program (like early computers or some tiny embedded devices), but a normal computer cannot run multiple apps safely and easily without an OS.
- **How can many apps run at once on one CPU?** → The OS gives each one a small time slice and switches quickly (CPU scheduling).
- **What is a device driver?** → A small program that lets the OS talk to a specific hardware device.
- **Is Android an OS? What is it based on?** → Yes; it is built on the Linux kernel.

### ⚠️ Common mistakes
- Saying "Chrome / MS Office is an OS". ❌ They are **application** software.
- Saying "kernel and OS are the same". ❌ The kernel is the **core part** of the OS.
- Forgetting **security** and **user interface** when listing functions.
- Saying "the CPU runs many programs at the same exact time" for a single core. ❌ It switches very fast (time slices).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- Two classic views of the OS: **resource allocator** (manages and shares resources) and **control program** (controls execution of programs to prevent errors and misuse).
- **Goals of an OS:** primary goal = **convenience** (easy to use); secondary goal = **efficiency** (use hardware well).
- OS is also called an **extended machine / virtual machine** view: it hides hardware complexity and gives a simpler "machine" to programs.
- **Firmware** (e.g. BIOS) = software stored permanently in a chip (ROM/flash) on the motherboard. It starts the computer and loads the OS (Lesson 5).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/01-introduction-to-operating-systems/) | Step-by-step animations of everything above, with narration. |
| [Crash Course Computer Science #18: Operating Systems (YouTube)](https://www.youtube.com/watch?v=26QPDBe-NB8) | ~13-min animated video: why OSes were created, multitasking, memory protection. Also on [PBS](https://www.pbs.org/video/operating-systems-crash-course-computer-science-18-wwc9c2). (Video checked: YouTube confirms this title and channel. It has more history than you need.) |
| [GeeksforGeeks: Introduction to Operating System](https://www.geeksforgeeks.org/operating-systems/introduction-of-operating-system-set-1/) | Text + diagrams: OS between user and hardware, functions, kernel, shell, CLI vs GUI. |
| [TutorialsPoint: Operating System Overview](https://www.tutorialspoint.com/operating_system/os_overview.htm) | Short text: definition and functions of an OS, with a quiz link. |
| [OSTEP (free OS textbook)](https://pages.cs.wisc.edu/~remzi/OSTEP/) | Free book chapters (text). Optional; deeper than interviews need. |

---

## 10. Quick revision
1. **OS = system software** that manages hardware and gives apps an easy interface. It sits **between apps and hardware**.
2. **Two big jobs:** resource manager + convenience.
3. **6 functions:** Process, Memory, File, Device (I/O), Security, User interface.
4. Apps **never touch hardware directly**; they ask the OS (drivers do the device talking).
5. Many apps "at once" on one CPU = **fast switching with time slices**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
