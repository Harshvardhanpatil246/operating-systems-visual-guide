<!-- Folder: Lesson 7 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Program vs process: from disk to RAM | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what) |
| 2. One program, many processes | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#many) |
| 3. What does a process have? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents) |
| 4. Process memory layout: text, data, heap, stack | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout) |
| 5. Stack and heap in action | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow) |
| 6. Stack overflow: infinite recursion | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow) |
| 7. Real-world example: processes in Task Manager | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 7: Program vs Process, Process Memory Layout 🔴 MUST LEARN

**Module 2: Processes & Threads** starts here.

## 0. In one line
A **program** is a file of instructions sitting on the disk (passive). A **process** is that program **while it is running** in memory (active). Every process gets its own memory, split into four parts: **text (code), data, heap and stack.**

---

## 1. What is it?

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **Instruction** | One small order the CPU can carry out | "add these two numbers", "jump to line 10" |
| **Executable file** | A file that holds a program's instructions in machine language, ready to run | `chrome.exe`, `notepad.exe` on Windows; `/usr/bin/python3` on Linux |
| **Register** (from Lesson 6) | A tiny, very fast storage box **inside** the CPU | Holds the numbers the CPU is working on right now |
| **Program counter (PC)** (from Lesson 6) | A special register that holds the address of the **next instruction** to run | "Next: instruction 44" |
| **Variable** | A named box in memory that holds a value in your code | `int count = 5;` |
| **Function call** | Your code jumps into a function, runs it, then comes back | `main()` calls `add(2, 3)` |

### 1.1 Program 🔴
A **program** is a **set of instructions** stored in a file on the **disk**.
- It just **sits there**. It does nothing by itself. It uses **no CPU** and **no RAM** (only disk space).
- That is why it is called a **passive** entity.
- Example: `chrome.exe` lying in `C:\Program Files\...` while Chrome is closed.

### 1.2 Process 🔴
A **process** is a **program in execution**: the program after it has been **loaded into RAM** and is **running**.
- It **uses resources**: CPU time, memory, open files.
- It **changes** every moment (the next instruction, the values of variables).
- That is why it is called an **active** entity.
- Example: Chrome **open on your screen** right now.

> You saw this first in **Lesson 1**: *Chrome on disk = program; Chrome open on screen = process.* Now we go deeper.

**Simple analogy:** a **recipe** written in a cookbook is the **program**. The act of **cooking** it in the kitchen (using the stove, the pans, the ingredients) is the **process**. One recipe can be cooked by three cooks at the same time, in three kitchens.

---

## 2. Why do we need it? (Why separate "program" and "process"?) 🔴

1. **One program, many runs.** You can open the same program many times. The OS must keep each run **separate**: its own memory, its own progress, its own files. So the OS needs a unit for "one run": the **process**.
2. **Protection.** If one run crashes, the others must keep working. Each process has its **own memory**, so one cannot damage another (Lesson 1: memory protection).
3. **Sharing the CPU.** The OS gives the CPU to processes in turns (time slices, Lesson 1). To pause one and continue it later, it must remember **where each process stopped**: its program counter and registers.

So the **process** is the unit the OS **creates, schedules, protects and ends**. "Process management" (Lesson 1, function #1) means managing these.

---

## 3. How does it work?

### 3.1 From program to process 🔴
```
   DISK                                   RAM
 ┌────────────┐   you double-click      ┌───────────────────────┐
 │ chrome.exe │ ──────────────────────▶ │ Chrome PROCESS        │
 │ (program)  │  OS loads it into RAM,  │ PID 4812              │
 │ passive    │  gives it an ID and     │ own memory, CPU state │
 └────────────┘  CPU time               │ active                │
                                        └───────────────────────┘
```
1. You start the program (double-click, or type a command).
2. The OS makes a **system call** to create a process (Lesson 4: `fork` + `exec` on Linux, `CreateProcess` on Windows).
3. The OS **loads** the program's code from the disk into **RAM**.
4. The OS gives the process a **unique number (PID)** and its **own memory area**.
5. The CPU starts running its instructions. The program is now a **process**.
6. When you close it, the process **ends** and its memory is freed. The **program file stays on the disk.**

### 3.2 One program → many processes 🔴
```
                    ┌──▶ Process PID 2101  (terminal 1: python3 bot.py)
 python3 (program) ─┼──▶ Process PID 2155  (terminal 2: python3 bot.py)
   one file on disk └──▶ Process PID 2190  (terminal 3: python3 bot.py)
```
- Same **code**, but each process has its **own data**, its **own memory** and its **own PID**.
- Close one, the others keep running.
- **Chrome goes further:** even one Chrome window uses **several processes** (one main "browser" process plus separate processes for tabs and sites). That's why Task Manager shows many Chrome entries.

### 3.3 What a process has 🔴
| Part | What it is | Simple meaning |
|---|---|---|
| **PID (Process ID)** | A unique number the OS gives each process | Like a roll number. Used to find, watch or kill the process |
| **Its own memory (address space)** | The memory area that only this process can use | Holds its code, data, heap and stack (section 3.4) |
| **CPU state** | The **program counter** + the other **registers** | "Where am I, and what was I working on?" Saved when the process is paused, restored when it continues |
| **Open files and other resources** | Files, network connections it is using | Word has `resume.docx` open |
| **State** | New, ready, running, waiting, finished | Full lesson: **Lesson 8** |

> **Address space** = the range of memory addresses a process is allowed to use. Each process has its own.
>
> 🔜 **Preview only:** the OS keeps all this information about a process in a record called the **PCB (Process Control Block)**: **Lesson 8**. Saving one process's CPU state and loading another's is a **context switch**: **Lesson 9**. A process can have several **threads** (smaller paths of execution inside it): **Lesson 10**.

### 3.4 Process memory layout: the 4 parts 🔴
When a program becomes a process, its memory is divided into **four sections**:

```
 High addresses
 ┌───────────────────────────┐
 │  STACK                    │  function calls: local variables, parameters, return address
 │     ↓ grows down          │
 │                           │
 │   (free space)            │  ← stack and heap grow TOWARDS each other
 │                           │
 │     ↑ grows up            │
 │  HEAP                     │  dynamic memory: malloc() in C, new in C++/Java
 ├───────────────────────────┤
 │  DATA                     │  global and static variables
 ├───────────────────────────┤
 │  TEXT (code)              │  the program's instructions (usually read-only)
 └───────────────────────────┘
 Low addresses
```

| Section | What it stores | Size | Example in C |
|---|---|---|---|
| **Text (code)** 🔴 | The program's **machine instructions**. Usually **read-only**, so the program cannot change its own code by mistake | Fixed | The compiled code of `main()` and `add()` |
| **Data** 🔴 | **Global** variables and **static** variables | Fixed | `int total = 0;` written outside any function; `static int count;` |
| **Heap** 🔴 | Memory you ask for **while the program is running** (dynamic memory). Stays until you free it | Grows **up** | `int *arr = malloc(100 * sizeof(int));` · in Java: `new Student()` |
| **Stack** 🔴 | One **stack frame** per function call: its **local variables**, **parameters** and **return address**. Freed automatically when the function returns | Grows **down** | `int x = 5;` written inside a function |

> **Global variable** = declared outside all functions; every function can use it. **Static variable** = keeps its value between function calls. **Stack frame** = the block of stack memory for one function call. **Return address** = where to go back to when the function finishes.

**Memory trick (bottom to top):** **T**ext → **D**ata → **H**eap ↑ … ↓ **S**tack → "**T**hat **D**og **H**as **S**pots".

### 3.5 Why stack and heap grow towards each other 🟡
- The heap starts **just above the data** section and grows **upwards**.
- The stack starts at the **top** and grows **downwards**.
- They share the **free space in the middle**, so neither needs a fixed size decided in advance.
- If they ever **meet**, the process has **run out of free memory** there.

### 3.6 How the stack works during function calls 🔴
```c
int add(int a, int b) {      // a, b = parameters → on the stack
    int sum = a + b;         // sum  = local variable → on the stack
    return sum;
}
int main() {
    int x = add(2, 3);       // x = local variable of main → on the stack
}
```
```
 main() starts      main calls add()        add() returns
 ┌──────────┐       ┌──────────────┐        ┌──────────┐
 │ main: x  │       │ main: x      │        │ main: x=5│
 └──────────┘       ├──────────────┤        └──────────┘
                    │ add: a,b,sum │ ← new frame pushed   (add's frame removed automatically)
                    └──────────────┘
```
Each call **pushes** a new frame; each return **pops** it. Last in, first out, like a **stack of plates**.

### 3.7 Stack overflow: a real crash 🔴
The stack has a **fixed, limited size**. **Stack overflow** = the stack needs more memory than it has, and the program **crashes**.

> **Recursion** = a function that calls itself. **Base case** = the condition where it stops calling itself.

**Most common cause: infinite (or very deep) recursion.** A function that calls itself with no stopping condition:
```c
int fact(int n) {
    return n * fact(n - 1);   // ❌ no base case: never stops calling itself
}
```
- Every call pushes a new frame. No call ever returns, so no frame is ever removed.
- The stack fills up → **stack overflow** → crash (in C on Linux, usually a **segmentation fault**; in Java, a `StackOverflowError`).
> **Segmentation fault** = the OS stops a program that tried to use memory it is not allowed to use.

- **Fix:** add a base case: `if (n <= 1) return 1;`

Another cause: a **very large local array** (for example, a huge array declared inside a function). Fix: allocate it on the **heap** instead (`malloc` / `new`).

> 💡 The website **Stack Overflow** (where programmers ask questions) is named after this error.

---

## 4. Real-world example: see processes on your own laptop 🔴

**Windows:** press **Ctrl + Shift + Esc** → **Task Manager** → **Details** tab.
```
 Name            PID     Memory
 chrome.exe      4812    210 MB     ┐
 chrome.exe      5120     95 MB     ├─ one program (Chrome), many processes
 chrome.exe      6044     60 MB     ┘
 Code.exe        7316    300 MB     ← VS Code
 Spotify.exe     8012    150 MB
```
(The numbers above are only an example. Your PIDs will be different, and they change every time a program starts.)

**Linux / macOS:** type `ps` in the terminal (or `ps aux` to see every process). It lists processes with their **PID**.

- Click **End task** in Task Manager (or `kill <PID>` in Linux) → that **process** ends. The **program** (`chrome.exe`) is still on your disk; you can start it again.
- Your own code can ask for its PID with the `getpid` system call (Lesson 4: information maintenance).

---

## 5. Practical relevance: why a software engineer cares
- **`StackOverflowError` in Java / segmentation fault in C** during a recursion problem in a coding test = missing or wrong **base case**. Now you know why.
- **Memory leak** = you keep taking heap memory and never free it (in C/C++). The process's memory keeps growing until it slows down or crashes. (In Java and Python a **garbage collector** frees unused heap objects automatically, but leaks are still possible if you keep references.)
- **Local variables vs objects:** in Java, `int x = 5;` inside a method lives on the stack; `new Student()` creates an object on the heap, and the stack holds only a reference to it.
- **"App not responding" → End task** in Task Manager, or `kill PID` on a Linux server, is everyday process management.
- **Servers:** one program (say a Python web app) is often run as **several processes** to serve more users. Same program, many processes.

---

## 6. Important differences

### 6.1 Program vs Process 🔴 (very common question)
| Point | Program | Process |
|---|---|---|
| What it is | A set of instructions in a file | A program **in execution** |
| Nature | **Passive** (does nothing by itself) | **Active** (running, changing) |
| Where it lives | **Disk** (secondary storage) | **RAM** (main memory), while running |
| Lifetime | Stays until you **delete** the file | Exists only **until it finishes** or is killed |
| Resources | Only disk space | CPU time, memory, open files, I/O devices |
| Identity | A file name, e.g. `chrome.exe` | A unique **PID** given by the OS |
| Tracking record | None | The OS keeps a **PCB** for it (Lesson 8) |
| Count | One file | **Many processes** can run the same program |

### 6.2 Stack vs Heap 🔴
| Point | Stack | Heap |
|---|---|---|
| Stores | Local variables, parameters, return addresses | Memory asked for at run time (`malloc`, `new`) |
| Who frees it | **Automatically**, when the function returns | **You** (`free` / `delete` in C/C++), or the **garbage collector** in Java/Python |
| Lifetime | Only while the function is running | Until freed, can outlive the function |
| Speed | Generally **faster** | Generally **slower** to allocate |
| Size | **Smaller, limited** | **Larger** |
| Grows | **Down** (towards lower addresses) | **Up** (towards higher addresses) |
| Typical error | **Stack overflow** (deep / infinite recursion) | **Memory leak**, fragmentation |

---

## 7. Interview preparation 🎯

### ✅ Interview definitions: say them like this
> **Process:** "A process is a program in execution. It is an active entity that has its own memory, a process ID, a program counter and registers, and resources such as open files."
>
> **Program vs process:** "A program is a passive set of instructions stored on disk. When it is loaded into memory and starts running, it becomes a process, which is active and uses CPU, memory and I/O. One program can have many processes."

### 🗣️ 30-second answer: "What is a process? How is it laid out in memory?"
> "A process is a program in execution. A program is just a passive file of instructions on the disk; when the OS loads it into RAM and starts running it, it becomes an active process. The OS gives each process a unique PID, its own memory, and saves its CPU state, that is the program counter and registers, so it can pause and resume it. One program, like Chrome, can run as many processes. A process's memory has four sections: text, which holds the code; data, for global and static variables; the heap, for dynamic memory like malloc or new, which grows upward; and the stack, for function calls and local variables, which grows downward. If recursion never stops, the stack runs out of space and we get a stack overflow."

### ❓ Most asked questions
**Q1. What is a process?**
A program in execution. An active entity with its own memory, PID, CPU state (program counter, registers) and resources.

**Q2. What is the difference between a program and a process?**
Program = passive instructions on disk; process = active, running instance in RAM, using CPU and memory, with a PID and a PCB. One program can create many processes.

**Q3. What are the sections of a process in memory?**
Text (code), data (global/static variables), heap (dynamic memory), stack (function calls, local variables).

**Q4. What is stored on the stack and what on the heap?**
Stack: local variables, function parameters, return addresses, one frame per call, freed automatically. Heap: memory allocated at run time with `malloc`/`new`, freed by the programmer or the garbage collector.

**Q5. What is a stack overflow? Give an example.**
The stack runs out of its limited space and the program crashes. Common cause: infinite or very deep recursion, e.g. a factorial function without a base case.

**Q6. What is a PID?**
Process ID: a unique number the OS gives each process, used to identify, monitor or kill it.

**Q7. Can one program have multiple processes?**
Yes. Opening the same program several times creates several processes, each with its own PID and memory. Chrome even uses several processes for one window.

### 🔁 Follow-up questions interviewers may ask
- **Where are global variables stored?** → Data section. **Local variables?** → Stack. **Objects created with `new`?** → Heap.
- **Why does the stack grow down and the heap grow up?** → So both can share the free space in the middle and neither needs a fixed size in advance.
- **Why is the text section read-only?** → So the program cannot accidentally change its own instructions.
- **What happens to the program when you close the process?** → Nothing. The process ends and its memory is freed; the program file stays on the disk.
- **What is a memory leak?** → Heap memory that is allocated but never freed, so the process keeps using more memory.
- **How do you see processes on Windows / Linux?** → Task Manager (Details tab shows PIDs) / `ps` command.
- **How does the OS create a process?** → Through a system call: `fork` + `exec` on Linux, `CreateProcess` on Windows (Lesson 4; more in Lesson 11).

### ⚠️ Common mistakes
- Saying "a program and a process are the same". ❌ A program is **passive** (file on disk); a process is **active** (running in RAM).
- Saying "a process is stored on the disk". ❌ The **program** is on the disk; the **process** lives in **RAM** while running.
- Mixing up stack and heap: local variables go on the **stack**, `malloc`/`new` memory on the **heap**.
- Putting global variables on the stack. ❌ They are in the **data** section.
- Saying "stack overflow happens when the heap is full". ❌ It is the **stack** that runs out, usually from deep or infinite recursion.
- Forgetting that the stack frees memory **automatically**, but heap memory must be freed (in C/C++).

---

## 8. GATE / Govt exam corner 🎯 (read once)
- The data section is often split in two: **initialized data** (globals/statics given a value, e.g. `int a = 5;`) and **BSS** (globals/statics **not** given a value; the system sets them to **zero**). On Linux, the `size` command shows the sizes of text, data and bss of an executable.
- A process is sometimes called a **job** or **task** in older books.
- The stack frame is also called an **activation record**.
- When the heap needs more memory, `malloc` (a library function) asks the OS for it with a system call (Lesson 4). You don't need the call names for interviews.
- In MCQs: "**A process is a program in execution**" is the standard textbook line. "**Passive vs active entity**" is the standard way to compare program and process.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/) | Program becoming a process, one program → many processes, what a process has, the 4 memory sections, stack and heap growing, a stack overflow, and Task Manager, step by step with narration. |
| [Process Management (Processes and Threads): Neso Academy (YouTube)](https://www.youtube.com/watch?v=OrM7nZcxXZU) | Board-style lecture introducing processes (and threads, which come in Lesson 10). (Title and channel checked on YouTube.) |
| [YouTube search: "process memory layout stack heap text data"](https://www.youtube.com/results?search_query=process+memory+layout+stack+heap+text+data) | ⚠️ This is a **search link**, not one checked video. Pick a short video that shows the four sections. |
| [GeeksforGeeks: Difference between Program and Process](https://www.geeksforgeeks.org/operating-systems/difference-between-program-and-process/) | Comparison table: passive vs active, disk vs RAM, lifetime, resources, PCB. |
| [GeeksforGeeks: Memory Layout of C Program](https://www.geeksforgeeks.org/c/memory-layout-of-c-program/) | Diagram of text, initialized data, BSS, heap and stack, with small C examples. |
| [TutorialsPoint: Processes](https://www.tutorialspoint.com/operating_system/os_processes.htm) | Short text: "a process is a program in execution" and the stack / heap / text / data picture. |
| [Wikipedia: Stack overflow](https://en.wikipedia.org/wiki/Stack_overflow) | What a stack overflow is, with infinite-recursion and large-array examples in C. |

---

## 10. Quick revision
1. **Program = passive** file of instructions on the **disk**. **Process = program in execution**, **active**, in **RAM**.
2. **One program → many processes**, each with its own **PID**, memory and CPU state.
3. A process has: **PID, own memory, CPU state (program counter + registers), open files**, and a state (Lesson 8).
4. **Memory layout (bottom → top): Text (code) → Data (globals/statics) → Heap ↑ … ↓ Stack (function calls, locals).** Stack and heap grow **towards each other**.
5. **Stack overflow** = stack runs out, usually from **infinite/deep recursion** → add a **base case**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
