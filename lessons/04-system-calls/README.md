<!-- Folder: Lesson 4 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is a system call? (the app knocks on the kernel's door) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#what) |
| 2. Why do we need system calls? (one checked gate) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why) |
| 3. How a system call works, step by step | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how) |
| 4. The 5 types of system calls | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types) |
| 5. API (library function) vs system call: printf and Python open() | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api) |
| 6. Real-world example: system calls behind a 3-line Python script | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example) |
| 7. System call vs normal function call (timeline) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#differences) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 4: System Calls 🔴 MUST LEARN

## 0. In one line
A system call is **a program's request to the kernel: "please do this protected job for me"** (read a file, create a process, print to the screen).

> **Quick recall from Lesson 3 (2 lines):** the **kernel** is the core of the OS that controls the hardware. Apps run in **user mode** (limited power, no direct hardware access); the kernel runs in **kernel mode** (full power).

---

## 1. What is it? 🔴

### Simple definition
A **system call** is the way a program **asks the kernel for a service** that the program is not allowed to do by itself.

Examples of such services:
- open, read, write or close a **file**
- create or end a **process** (a running program, Lesson 1)
- talk to a **device** (screen, keyboard, printer)
- get information, like the **time** or the program's own process number

```
   USER MODE      ┌──────────────────────┐
  (limited power) │  Your program        │   wants to read a file
                  └──────────┬───────────┘
                             │  SYSTEM CALL  ("kernel, please read this file")
   ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┼ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   ← the only door
                             ▼
   KERNEL MODE    ┌──────────────────────┐
  (full power)    │  Kernel              │   checks the request, does the work
                  └──────────┬───────────┘
                             ▼
                  ┌──────────────────────┐
                  │  Hardware (disk)     │
                  └──────────────────────┘
```

### The core idea
A system call is the **only official door** from a user program into the kernel. The program **cannot** walk in; it can only **knock and ask**.

Think of a **bank**: you can't walk into the vault (hardware). You fill a slip at the counter (system call), the cashier (kernel) checks it, does the job, and hands you the result.

---

## 2. Why do we need it? 🔴

| Without system calls (apps touch hardware directly) | With system calls |
|---|---|
| A buggy or harmful app could read another app's memory (your bank app's password!) or wipe the disk | The kernel **checks every request**. "Not allowed" → **permission denied** |
| Every app would need its own code for every disk, printer and screen model | Apps just ask; the **kernel and drivers** handle the hardware |
| Two apps could use the same device at the same time and clash | The kernel **controls sharing** of every device |

So system calls give:
1. **Protection**: user programs stay in user mode; only the kernel touches hardware, and only after checking.
2. **Convenience**: a simple, fixed set of requests (open, read, write…) instead of hardware details.

> In one sentence: **user programs can't touch hardware (user mode), so system calls are the controlled way to get kernel services.**

---

## 3. How does it work? 🔴

### 3.1 The steps of a system call 🔴

#### Two words you need first
| Word | Meaning |
|---|---|
| **Register** | A tiny, super-fast storage box **inside the CPU**. Used to pass the request details to the kernel. |
| **Trap** (software interrupt) | A special CPU instruction that **stops the program and jumps into the kernel**, switching the CPU to kernel mode. (An **interrupt** = a signal that makes the CPU pause its current work and run OS code. Full lesson: Lesson 6.) |

#### The steps (example: your C program reads a file)
```
 USER MODE
 ① Program calls a library function           read(file, place, 100 bytes) ← normal function call
 ② Library puts the system call NUMBER
    + details (which file, where, how many bytes) into CPU registers
 ③ Library runs the TRAP instruction  ─────────────┐
 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ mode switch: user → kernel ─ ┼ ─ ─ ─ ─ ─
 KERNEL MODE                                        ▼
 ④ Kernel looks up the number in the SYSTEM CALL TABLE → finds the right kernel code
 ⑤ Kernel CHECKS the request (valid? allowed?) and DOES the work (reads the disk)
 ⑥ Kernel puts the result in a register, switches back ──┐
 ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ mode switch: kernel → user ─ ─ ─ ─ ┼ ─ ─ ─
 USER MODE                                               ▼
    Program continues from the next line, with the result
```

**Remember the short version:** *program → library → trap → kernel mode → kernel does the work → back to user mode.*

### 3.2 It costs time 🟡
Each system call needs **two mode switches** (user → kernel → user) plus checks. So a system call is **slower than a normal function call**.
That is why libraries try to make **fewer** system calls. Example: C's `printf` usually collects text in a buffer (a temporary holding area in memory) and writes it out in bigger pieces, not one character at a time.

> 🟡 **Mode switch ≠ context switch.** A system call switches the **mode** (user ↔ kernel) of the same program. A **context switch** means the CPU moves to a *different* process (Lesson 9). It happens during a system call only if the program has to wait (for example, for the disk).

---

### 3.3 Types of system calls 🔴 (very common question)

| # | Type | What it does | Unix / Linux examples | Windows examples |
|---|---|---|---|---|
| 1 | **Process control** | Create, run, end, wait for processes | `fork`, `exec`, `exit`, `wait` | `CreateProcess`, `ExitProcess`, `WaitForSingleObject` |
| 2 | **File management** | Create, open, read, write, close files | `open`, `read`, `write`, `close` | `CreateFile`, `ReadFile`, `WriteFile`, `CloseHandle` |
| 3 | **Device management** | Request/release a device, read/write it, control it | `ioctl`, `read`, `write` | `SetConsoleMode`, `ReadConsole`, `WriteConsole` |
| 4 | **Information maintenance** | Get/set system data: time, date, process info | `getpid`, `alarm`, `sleep` | `GetCurrentProcessId`, `SetTimer`, `Sleep` |
| 5 | **Communication** | Let processes talk: pipes, shared memory, network | `pipe`, `shmget`, `mmap` | `CreatePipe`, `CreateFileMapping`, `MapViewOfFile` |

- `fork` = makes a copy of the running process (full lesson: Lesson 11). `exec` = replaces the process's program with a new program. `wait` = parent waits for a child process to finish.
- `ioctl` = a "device control" call that sends special commands to a device.
- `getpid` = "give me my process ID" (the number the OS gave this process).
- **Pipe** = a one-way channel: one process writes into it, another reads from it. **Shared memory** = a memory area that two processes can both use.
- 🟢 Some books (and Wikipedia) add a **6th type: protection**, e.g. getting/setting file permissions (`chmod` in Unix).
- The Windows names above are **Windows API functions**; Windows does not give one Unix-style call for each (for example, there is no `fork`: `CreateProcess` does the job of `fork` + `exec` together).

**Memory trick: "P-F-D-I-C"** → **P**rocess, **F**ile, **D**evice, **I**nformation, **C**ommunication.

---

### 3.4 API / library function vs system call 🔴

- **API (Application Programming Interface)** = a set of ready-made functions you call in your code. Examples: the **C standard library** (`printf`, `fopen`), **Python** built-ins (`open`, `print`), the **Windows API**.
- Programmers almost **never** write raw system calls. They call API/library functions, and **the library makes the system call** for them.

| You write | Library / API function | System call it makes (Linux) |
|---|---|---|
| `printf("Hi")` in C | `printf` (C library) | `write` |
| `fopen("a.txt", "r")` in C | `fopen` (C library) | `open` |
| `open("notes.txt")` in Python | Python's `open` | `open` (🎯 modern Linux actually uses `openat`, a newer form of `open`) |
| `print(text)` in Python | Python's `print` | `write` |

**Why use the library and not the system call directly?**
- **Easier**: no registers, numbers or traps to deal with.
- **Portable**: the same `printf` code works on Linux, Windows and macOS; the library makes the right system call for each OS.
- One library function can make **zero, one or many** system calls (e.g. `strlen` makes none; `printf` may make none until its buffer is flushed).

---

## 4. Real-world example: a 3-line Python script 🔴

```python
with open("notes.txt") as f:    # open the file
    text = f.read()             # read it
print(text)                     # show it
```

| Line | What Python asks the kernel | System call |
|---|---|---|
| `open(...)` | "Open notes.txt for reading" → kernel checks the file exists and you may read it, then returns a **file descriptor** (a small number, like a token, that names this open file) | `open` |
| `f.read()` | "Give me the file's contents" → kernel reads from the disk and copies the data to the program | `read` |
| end of `with` block | "I'm done with this file" → kernel frees the token | `close` |
| `print(text)` | "Show this text on the screen" | `write` |

So even this tiny script makes **at least 4 system calls**: open → read → close → write. (In reality Python makes a few more helper calls.)
On Linux, the tool **`strace`** lists every system call a program makes, e.g. `strace python3 script.py`.

---

## 5. Practical relevance: why a software engineer cares

- **Every** file read, network request, print and new thread in Java/Python/C++ ends up as system calls.
- **Performance:** system calls are costly, so reading a file in big chunks (buffering) is faster than reading byte by byte. This is why Java has `BufferedReader`.
- **Errors** like "Permission denied", "No such file or directory" or "Too many open files" are the kernel **refusing a system call**. In C, a failed system call usually returns **-1** and sets `errno` (the error code).
- **Debugging on Linux servers:** `strace` shows which file or network call a program is stuck on.
- **Containers and security tools** (Lesson 36) work by watching or limiting system calls.

---

## 6. Important differences

### 6.1 System call vs normal function call 🔴
| Normal function call | System call |
|---|---|
| Jumps to other code **in your own program/library** | Jumps **into the kernel** |
| Stays in **user mode** | Switches **user → kernel → user** mode |
| Uses a normal call instruction | Uses a special **trap** instruction |
| **Fast**, cheap | **Slower** (mode switch + checks) |
| Cannot touch hardware or protected data | Kernel can do protected work (disk, devices, processes) |
| Example: your own `add(a, b)`, `strlen` | `read`, `write`, `fork`, `open` |

### 6.2 API (library function) vs system call 🔴
| API / library function | System call |
|---|---|
| What **you** call in your code | What the **library** calls to enter the kernel |
| Runs in **user mode** | Runs the kernel code in **kernel mode** |
| Easy and portable across OSes | Different for each OS (Linux `fork` vs Windows `CreateProcess`) |
| Example: `printf`, Python `open()` | Example: `write`, `open` |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "A system call is the programmatic way a program requests a service from the operating system kernel, such as file access, process creation or device I/O. It is the interface between a user program and the OS, and it switches the CPU from user mode to kernel mode."

### 🗣️ 30-second answer
> "User programs run in user mode, so they cannot directly access hardware or other programs' memory. When a program needs something like reading a file, it makes a system call. Usually it calls a library function, like printf or read, which puts the system call number and arguments in registers and executes a trap instruction. The CPU switches to kernel mode, the kernel checks the request, does the work and returns the result, and the CPU switches back to user mode. System calls are grouped into process control, file management, device management, information maintenance and communication, for example fork, open, read, write and pipe. They give protection, but they are slower than normal function calls because of the mode switch."

### ❓ Most asked questions
**Q1. What is a system call?**
A program's request to the kernel for a service it cannot do itself (file, process, device work). It switches the CPU from user mode to kernel mode.

**Q2. What is the role of system calls in an operating system?**
They are the interface between user programs and the OS. They let programs safely use services like file operations, memory allocation and process management, while the kernel keeps control and protection.

**Q3. Why can't a user program access hardware directly?**
It runs in user mode, where hardware access is blocked for protection. Only the kernel (kernel mode) can do it, so the program must use a system call.

**Q4. How does a system call work?**
Library function → system call number + arguments in registers → trap → kernel mode → kernel looks up the system call table, checks and does the work → result returned → back to user mode.

**Q5. What are the types of system calls? Give examples.**
Process control (fork, exec, exit, wait), file management (open, read, write, close), device management (ioctl), information maintenance (getpid, alarm, sleep), communication (pipe, shmget, mmap).

**Q6. Difference between a system call and a function call?**
A function call stays in user mode and is fast; a system call traps into the kernel, switches mode and is slower, but can do protected work.

**Q7. Is printf a system call?**
No. `printf` is a C library function. It formats the text and then uses the `write` system call to output it.

### 🔁 Follow-up questions interviewers may ask
- **What is a trap?** → A software interrupt: a special instruction that switches the CPU to kernel mode and jumps to the kernel's fixed entry point.
- **Which system call creates a process in Unix? In Windows?** → `fork` (then `exec` to load a new program); Windows uses `CreateProcess`.
- **Why are system calls slow?** → Two mode switches, saving the program's state, and checking the request.
- **What happens if a system call fails?** → The kernel returns an error (in C usually -1 with an error code in `errno`), e.g. "Permission denied".
- **What is an API? How is it related to system calls?** → A set of ready-made functions (C library, Windows API). API functions make the system calls for you.
- **Can a program make zero system calls?** → A program that only computes in memory can run for a while without one, but starting, printing results and ending all need system calls.

### ⚠️ Common mistakes
- Saying "printf / Python open() is a system call". ❌ They are **library functions** that **make** system calls.
- Saying "a system call is just a normal function call". ❌ It **traps into the kernel** and switches mode.
- Forgetting the **mode switch** (user → kernel → user) when explaining how it works.
- Mixing up the types: `getpid` is **information maintenance**, `pipe` is **communication**, `fork` is **process control**.
- Saying "every system call causes a context switch". ❌ It always causes a **mode switch**; a context switch happens only if the process has to wait.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **System calls are the first item in the GATE CS OS syllabus.**
- A system call is a **software interrupt (trap)**, started on purpose by the program. A **hardware interrupt** comes from a device (keyboard, disk, timer).
- Each system call has a **number**; the kernel uses it as an index into the **system call table**.
- **Passing parameters to the kernel**, three textbook ways: (1) in **registers**; (2) in a **block (table) in memory**, with the block's address put in a register; (3) pushed on the **stack**. Linux on x86-64 uses registers (up to 6 arguments) and the `syscall` instruction (older 32-bit x86 used `int 0x80`).
- Textbook names vs real Linux calls: `exec` is a family of library functions; the real Linux system call is **`execve`**. `wait` is a library function built on **`wait4` / `waitid`**. (Exams use the textbook names; that's fine.)
- `fork` returns **twice**: 0 in the child and the child's process ID in the parent. Numericals on "how many processes after n forks" (answer 2ⁿ) are in **Lesson 11**.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/) | Every concept above as a step-by-step animation with narration. |
| [Neso Academy: System Calls (YouTube)](https://www.youtube.com/watch?v=lhToWeuWWfw) | Clear English lecture with diagrams: user mode, kernel mode, and a file-copy example showing how many system calls a simple task needs. (Checked: YouTube confirms title and channel.) |
| [Neso Academy: Types of System Calls (YouTube)](https://www.youtube.com/watch?v=EavqupVh8ls) | The five types with examples. (Checked: YouTube confirms title and channel.) |
| [Gate Smashers: L-1.7 System Calls in Operating System and its types (YouTube, Hindi)](https://www.youtube.com/watch?v=tWPa-rZiGM8) | Short Hindi explanation of system calls and their types, exam-oriented. (Checked: YouTube confirms title and channel.) |
| [GeeksforGeeks: Introduction of System Call](https://www.geeksforgeeks.org/operating-systems/introduction-of-system-call/) | Text + diagram of the user mode → kernel mode → user mode flow, with types and examples. |
| [OSTEP chapter: Limited Direct Execution (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf) | Free textbook chapter on traps and user/kernel mode. Optional; deeper than interviews need. |

---

## 10. Quick revision
1. **System call = a program's request to the kernel** for a protected service (file, process, device, info, communication).
2. **Why:** user programs run in **user mode** and can't touch hardware → protection + convenience.
3. **How:** library function → number + arguments in registers → **trap** → **kernel mode** → kernel checks and does the work → back to **user mode**.
4. **5 types (P-F-D-I-C):** Process control (fork, exec, exit, wait), File (open, read, write, close), Device (ioctl), Information (getpid), Communication (pipe).
5. **printf / Python open() are library (API) functions**, not system calls; they **make** system calls (write, open). System calls are **slower** than function calls because of the mode switch.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
