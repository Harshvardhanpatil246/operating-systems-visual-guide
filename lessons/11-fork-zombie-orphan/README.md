<!-- Folder: Lesson 11 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Parent and child processes: the process tree | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#what) |
| 2. fork(): copy the process, two return values | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork) |
| 3. Numerical: three forks, how many times is hello printed? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count) |
| 4. fork + exec + wait: how the shell runs a command | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec) |
| 5. Zombie process | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie) |
| 6. Orphan process | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan) |
| 7. Zombie vs orphan, side by side | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#differences) |
| 📋 **Question bank: 61 questions** (interview, numerical, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#practice) |

📄 Text versions: [questions.md](questions.md) (all 61 questions, no answers) · [practice.md](practice.md)

---

# Lesson 11: fork(), Zombie and Orphan Processes 🟡 IMPORTANT

## 0. In one line
In Linux/Unix, a process creates a new process with **`fork()`**, which makes a **copy** of itself. The copy is the **child**. A **zombie** is a child that has finished but whose parent has not collected its result yet. An **orphan** is a child whose parent has died first.

> **Quick recall (Lessons 4, 7 and 8, 2 lines):** a **process** is a program that is running. The OS gives every process a number called its **process ID (PID)** and keeps a record of it in the **process table** (the kernel's list of all processes; each entry is a PCB, Lesson 8). A **system call** is a program's request to the kernel (Lesson 4).

---

## 1. What is it? 🔴

### 1.1 Parent and child processes 🔴
Every process (except the very first one) is **created by another process**.
- The process that creates is the **parent**.
- The new process is the **child**.
- Each process has its **own PID**, and it also knows its **parent's PID (PPID)**.

This makes a **process tree**:

```
            systemd  (PID 1)          ← first process started by the kernel at boot (Lesson 5)
            /       \
     login/terminal  other services
          |
        bash  (the shell, Lesson 3)   ← parent
          |
      your program  (e.g. ./a.out)    ← child of bash
```

- On Linux, the kernel starts the first user-space process (user space = where normal programs run, outside the kernel), called **init**, with **PID 1**. On most modern Linux systems, init is **systemd** (systemd's own manual says: "When run as first process on boot (as PID 1), it acts as init system").
- You can see the tree on Linux with the command `pstree`.

### 1.2 What does fork() do? 🔴
**`fork()`** is a **system call** (process-control type, Lesson 4) that **creates a new process by duplicating the calling process**.

- The child gets a **copy** of the parent: same code, same variables (same values at that moment), same open files.
- But the child has its **own PID** and its **own separate memory**. After fork, a change in one does **not** affect the other.
- **Both** processes continue from the **line right after** `fork()`.

### 1.3 The return value of fork() 🔴 (most asked point)
`fork()` is called **once** but **returns twice**: once in the parent and once in the child.

| Where | fork() returns | Meaning |
|---|---|---|
| In the **child** | **0** | "You are the child" |
| In the **parent** | **the child's PID** (a positive number, e.g. 1235) | "You are the parent; here is your child's ID" |
| On **failure** (in the parent) | **-1** | No child was created (e.g. too many processes) |

(Source: Linux manual page fork(2): "On success, the PID of the child process is returned in the parent, and 0 is returned in the child. On failure, -1 is returned in the parent, no child process is created.")

This is how one program can make the parent and child do **different jobs**:

```c
pid_t pid = fork();
if (pid == 0)        printf("I am the child\n");
else if (pid > 0)    printf("I am the parent\n");
else                 printf("fork failed\n");
```

> **Why 0 for the child?** A child can always find its parent's PID with `getppid()`, but a parent can have many children, so the parent needs the child's PID to keep track of it. 0 is never a normal child's PID, so it is a safe "you are the child" signal.

---

## 2. Why do we need it? 🟡

- **To run more than one job.** A web server or a shell needs a new process for each new job, without stopping itself.
- **To run a new program.** On Linux, **every** new program you start is created by an existing process: first `fork()` makes the copy, then `exec()` loads the new program into the copy (section 3.2).
- **Why zombies and orphans matter:** if parents don't clean up their children, dead entries fill the **process table**. If the table fills up, **no new process can be created** (Linux manual page wait(2)). This is a real bug in long-running server programs.

---

## 3. How does it work? 🔴

### 3.1 fork() step by step
```
  BEFORE                        AFTER fork()
 ┌──────────────┐          ┌──────────────┐     ┌──────────────┐
 │ Parent       │          │ Parent       │     │ Child (copy) │
 │ PID 1234     │  fork()  │ PID 1234     │     │ PID 1235     │
 │ x = 5        │ ───────► │ x = 5        │     │ x = 5        │
 └──────────────┘          │ fork() → 1235│     │ fork() → 0   │
                           └──────────────┘     └──────────────┘
                              both continue from the next line,
                              each in its OWN memory
```

Example: separate memory
```c
int x = 5;
fork();
x = x + 1;
printf("%d\n", x);
```
Output: **6** is printed **twice** (once by each process). Not 6 and 7! Each process adds 1 to **its own copy** of x.

### 3.2 exec() and wait(): the full picture 🔴
| Call | What it does |
|---|---|
| **`fork()`** | Makes a **copy** of the current process (the child) |
| **`exec()`** | **Replaces** the program running in the current process with a **new program**. The **PID stays the same**. If it works, it **never returns** (the old code is gone); it returns -1 only on error |
| **`wait()`** | The parent **waits** until a child finishes, then **collects the child's exit status** (did it succeed or fail?). Returns the PID of the finished child, or -1 on error |
| **`exit()`** | The process ends and gives an **exit status** (0 = success) |

> `exec` is a family name (`execl`, `execvp`, …). The real Linux system call is **`execve`** (Lesson 4).

### 3.3 fork + exec + wait = how a shell runs a command 🔴
You type `ls` in the terminal. The shell (bash, Lesson 3) does this:

```
   bash (PID 500)
      │  1. fork()
      ├──────────────────────────► child: a copy of bash (PID 501)
      │                                   │ 2. exec("ls")
      │ 3. wait()  … parent waits …       ▼
      │                               ls runs (still PID 501), prints the file list
      │                                   │ 4. exit(0)
      │ ◄────────── exit status 0 ────────┘
      ▼
   bash shows the prompt again  $
```
Why two steps? `fork` gives a **new process**, `exec` gives it a **new program**. The shell itself stays alive to take your next command.

> 🟢 **Windows is different:** it has no `fork`. One call, **`CreateProcess`**, creates the new process **and** loads the program together.

---

### 3.4 Numericals: how many processes? how many prints? 🔴 (asked in MCQ tests and GATE)

**The rule:** each `fork()` makes **every process that runs it** split into two. So the number of processes **doubles** after each fork.

> **n `fork()` calls in a row → 2ⁿ processes in total (including the original), and 2ⁿ − 1 child processes.**
> A `printf` after all the forks runs once in **every** process → printed **2ⁿ** times.

#### Example 1: one fork
```c
fork();
printf("hello\n");
```
```
      P
     / \
    P   C1        → 2 processes → "hello" printed 2 times
```

#### Example 2: two forks
```c
fork();
fork();
printf("hello\n");
```
```
            P
         /     \
        P       C1          after fork 1: 2 processes (P, C1)
       / \     /  \
      P   C2  C1   C3       after fork 2: P and C1 BOTH run fork 2 → 4 processes
```
"hello" printed **4** times. Children = 4 − 1 = **3**.

#### Example 3: three forks (the classic) ✅
```c
fork();
fork();
fork();
printf("hello\n");
```
Step by step:

| After | Who runs this fork | New children | Total processes |
|---|---|---|---|
| start | – | – | 1 (P) |
| fork 1 | P | C1 | **2** |
| fork 2 | P, C1 | C2, C3 | **4** |
| fork 3 | P, C1, C2, C3 | C4, C5, C6, C7 | **8** |

```
                         P
              /                     \
             P                       C1                    fork 1
         /       \               /        \
        P         C2           C1          C3              fork 2
      /   \      /   \       /    \       /    \
     P    C4   C2    C5    C1     C6    C3     C7          fork 3
```
- Total processes = 2³ = **8** → "hello" printed **8** times.
- Child processes = 2³ − 1 = **7**. (This exact question, "fork(); fork(); fork(); total number of child processes created", was asked in **GATE CS 2012**; answer 7.)

#### Example 4: print BEFORE and AFTER fork
```c
printf("A\n");
fork();
printf("B\n");
```
`A` runs **before** the fork, when only 1 process exists → **A once**. `B` runs in both → **B twice**. Output: A, B, B.
**Trick:** count only the processes that exist **when the line runs**.

#### Example 5: only the child prints
```c
if (fork() == 0)
    printf("child\n");
```
Two processes exist, but only the child gets 0 → printed **once**.

#### Quick table
| Forks in a row (n) | Total processes 2ⁿ | Child processes 2ⁿ − 1 | "hello" after all forks |
|---|---|---|---|
| 1 | 2 | 1 | 2 |
| 2 | 4 | 3 | 4 |
| 3 | 8 | 7 | 8 |
| 4 | 16 | 15 | 16 |
| n | 2ⁿ | 2ⁿ − 1 | 2ⁿ |

> ⚠️ Read the question: "total processes" = 2ⁿ, "**child** processes" = 2ⁿ − 1. This is the most common trap.

---

### 3.5 Zombie process 🔴
**Zombie (defunct) process** = a child that has **finished**, but its parent has **not yet called `wait()`** to collect its exit status. So its entry **stays in the process table**.

```
 Parent (busy, never calls wait)        Process table
 Child finishes → exit(0)               ┌─────────────────────────────┐
                                        │ 1234  parent   running      │
                                        │ 1235  child    Z <defunct>  │ ← zombie
                                        └─────────────────────────────┘
 Parent calls wait()  → reads exit status → entry REMOVED ("reaped")
```

- Why keep the entry? The kernel keeps a **small record** (its PID, its exit status, how much CPU it used) so the parent can read it later. Its memory and code are already freed.
- In the Linux command `ps`, a zombie shows state **`Z`** and the word **`<defunct>`**.
- Removing the zombie entry by `wait()` is called **reaping**.
- **Every child becomes a zombie for a moment** when it ends; it is a problem only when the parent **never** calls `wait()`.
- You **cannot kill** a zombie with `kill`: it is already dead. Fix: make the parent call `wait()`, or end the parent (then init adopts and reaps the zombie).

**Harm:** a few zombies are harmless. But **many** zombies use up process-table entries and PIDs; if the table fills, the system **cannot create new processes**.

**How to avoid zombies:** the parent should **call `wait()` / `waitpid()`** for each child (often from a handler for the **SIGCHLD** signal; a **signal** is a small notification the kernel sends to a process, and SIGCHLD means "one of your children has ended"). 🎯 Explicitly setting SIGCHLD to "ignore" (SIG_IGN) also changes this: finished children are then not kept as zombies.

### 3.6 Orphan process 🔴
**Orphan process** = a child that is **still running**, but its **parent has already finished**.

```
  BEFORE                       Parent dies                 AFTER (re-parenting)
   bash                          ✖ parent                     systemd (PID 1)
     │                           │                              │
   parent                      child (still running)          child  ← adopted
     │
   child
```
- On Linux/Unix, an orphan is **adopted** automatically by **init (PID 1, systemd on most modern Linux)**. Newer Linux also allows a "subreaper" process to adopt orphans instead of init.
- The new parent (init) calls `wait()` when the orphan finishes, so an orphan **does not stay a zombie**.
- Orphans are not always bad: a **daemon** (a background service, like a web server) is often made on purpose by letting the parent exit.

---

## 4. Real-world example 🟡

**Your terminal running a command** (section 3.3) is fork + exec + wait in action, every time you press Enter.

**A zombie bug at work:** a server program starts a child process for every task but forgets to call `wait()`. Over days, `ps` shows hundreds of `<defunct>` entries. Fix: add `wait()` (or a SIGCHLD handler) in the parent.

**An orphan on purpose:** a program that starts a background service (a **daemon**) often creates a child and then exits at once. The child keeps running with no original parent, so init/systemd (or a subreaper) becomes its new parent.

---

## 5. Practical relevance: why a software engineer cares

- **Python's** `subprocess`, **Java's** `ProcessBuilder` and **Node's** `child_process` start child processes. On Linux they are built on fork/exec-style system calls.
- **Zombies** = forgetting to **wait** for a child. In Python, calling `wait()` on a `subprocess.Popen` object collects the child.
- `ps`, `top`, `pstree` and `kill` (Lesson 35) are how you see and manage processes on Linux servers.

---

## 6. Important differences

### 6.1 Zombie vs Orphan 🔴 (very common)
| Point | Zombie process | Orphan process |
|---|---|---|
| State of the child | **Finished** (dead) | **Still running** (alive) |
| State of the parent | Alive, but has **not called wait()** | **Finished first** (dead) |
| Who fixes it | Parent calls **wait()** (reaping) | **init/systemd (PID 1)** adopts it automatically |
| Uses CPU / memory? | No; only a process-table entry | Yes, it is a normal running process |
| Shown in `ps` | State **Z**, `<defunct>` | Normal state; its parent (PPID) is now init/subreaper |
| Can `kill` remove it? | **No**, it is already dead | **Yes**, like any process |
| Harmful? | Many zombies can fill the process table | Usually not; daemons are orphans on purpose |

**Memory trick:** **Zombie** = **dead child, living parent** (parent forgot to "say goodbye"). **Orphan** = **living child, dead parent** (an "adoption" by init).

### 6.2 fork() vs exec() 🔴
| fork() | exec() |
|---|---|
| Creates a **new process** (a copy) | Creates **no** new process |
| New PID for the child | **Same PID**; only the program inside changes |
| Returns twice (0 to child, child's PID to parent) | Does **not return** if it works |
| Used first | Used after fork, in the child |

### 6.3 Parent vs Child after fork() 🟡
| Same | Different |
|---|---|
| Code, variable values (at the moment of fork), open files | PID and PPID |
| Continue from the same next line | Return value of fork (child's PID vs 0) |
| | Separate memory: changes after fork are not shared |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "fork() is a Unix/Linux system call that creates a new process by duplicating the calling process. The new process is called the child. fork() returns 0 in the child, the child's PID in the parent, and -1 if it fails. A zombie process is a child that has terminated but whose parent has not yet called wait(), so its entry remains in the process table. An orphan process is a child whose parent has terminated while the child is still running; it is adopted by init."

### 🗣️ 30-second answer
> "In Linux, a new process is created with fork. Fork makes a copy of the calling process. Both continue from the next line, but with separate memory. Fork returns zero to the child and the child's PID to the parent, so the code can tell them apart. Usually the child then calls exec to load a new program, and the parent calls wait to collect the child's exit status. This is how a shell runs a command. If n forks run one after another, we get 2 to the power n processes, so 2 to the power n minus 1 children. When a child finishes but the parent hasn't called wait, it becomes a zombie: it only holds a process-table entry. When the parent dies first, the running child becomes an orphan and is adopted by init, PID 1, which reaps it later."

### ❓ Most asked questions
**Q1. What is fork()?**
A system call that creates a new (child) process by duplicating the calling (parent) process.

**Q2. What does fork() return?**
0 in the child, the child's PID (positive) in the parent, and -1 in the parent on failure.

**Q3. How many processes are created by n fork() calls in a row?**
2ⁿ processes in total (including the parent), so 2ⁿ − 1 new child processes.

**Q4. What is a zombie process?**
A process that has finished execution but still has an entry in the process table, because its parent has not read its exit status with wait(). Shown as Z / `<defunct>` in `ps`.

**Q5. What are orphan processes, and how do they occur?**
A process whose parent has finished while it is still running. On Unix/Linux it is adopted by init (PID 1; systemd on most modern Linux), which reaps it when it ends.

**Q6. Difference between a zombie and an orphan process?**
Zombie: child dead, parent alive but hasn't called wait(). Orphan: child alive, parent dead; adopted by init.

**Q7. How do you prevent zombie processes?**
The parent must call wait()/waitpid() for each child (often in a SIGCHLD handler). If the parent exits, init adopts and reaps them.

**Q8. Difference between fork() and exec()?**
fork() creates a new process (a copy, new PID). exec() replaces the program inside the current process (same PID) and does not return on success.

### 🔁 Follow-up questions interviewers may ask
- **Does the child share variables with the parent?** → No. It gets a **copy**; after fork, each has its own memory.
- **Where does the child start running?** → From the line **after** the fork call, not from main().
- **Which process is the parent of all processes on Linux?** → init, PID 1 (systemd on most modern distributions).
- **Can you kill a zombie with `kill -9`?** → No, it is already dead. Make its parent call wait() or end the parent.
- **Why does a shell use fork + exec instead of just exec?** → exec alone would replace the shell itself; fork first keeps the shell alive.
- **How does Windows create a process?** → With `CreateProcess`, which creates the process and loads the program in one call.
- **Does an orphan become a zombie?** → Not for long: init calls wait() when it ends.

### ⚠️ Common mistakes
- Saying "fork returns the child's PID to the child". ❌ The child gets **0**; the **parent** gets the child's PID.
- Answering **2ⁿ** when the question asks for **child** processes. ❌ Children = **2ⁿ − 1**.
- Thinking the child starts from the beginning of the program. ❌ It continues from the **line after fork**.
- Thinking a variable changed in the child changes in the parent too. ❌ **Separate memory.**
- Mixing up zombie and orphan. ✅ Zombie = **dead child**; orphan = **dead parent**.
- Saying "exec creates a new process". ❌ exec **replaces** the program; the PID stays the same.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS 2012:** `fork(); fork(); fork();` → total child processes = **7**.
- **Loop form:** `for (i = 0; i < n; i++) fork();` is the same as n forks in a row → 2ⁿ processes, 2ⁿ − 1 children.
- **printf inside the loop:** `for (i = 0; i < 3; i++) { fork(); printf("hi\n"); }` → prints 2 + 4 + 8 = **14** times (each round, every process that exists prints once).
- **Short-circuit trick:** `fork() && fork(); printf("X\n");` → **3** processes, X printed **3** times. The child of the first fork gets 0, so `&&` stops and it never runs the second fork; only the parent runs it. Same count (3) for `fork() || fork();` (here the **parent** gets a non-zero value and stops; the child runs the second fork).
- **Copy-on-write:** modern systems don't copy all memory at fork time; parent and child share memory pages (a page = a small fixed-size block of memory; full lesson later) until one of them writes, then only that page is copied. Faster fork.
- These counts assume every fork succeeds and each `printf` ends with `\n` and prints at once (standard exam assumption).
- On Linux, `wait()` is built on the system calls `wait4`/`waitid`, and `exec` on `execve` (Lesson 4).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/) | The fork tree growing 1 → 2 → 4 → 8, a shell running a command with fork + exec + wait, and zombie and orphan processes in a process table. |
| [Neso Academy: fork() and exec() System Calls (YouTube)](https://www.youtube.com/watch?v=IFEFVXvjiHY) | English lecture: how fork makes a copy with a new process ID and how exec replaces the program. (Checked: YouTube confirms title and channel.) |
| [Gate Smashers: L-1.9 Questions on Fork System Call With Explanation (YouTube, Hindi)](https://www.youtube.com/watch?v=uMMvYLB4cys) | About 6.5 minutes of solving "how many processes / how many prints" fork questions, exam style. (Checked: YouTube confirms title and channel.) |
| [YouTube search: zombie and orphan process (search link)](https://www.youtube.com/results?search_query=zombie+and+orphan+process+operating+system) | This is a **search link**, not a checked video. Pick a short video from a known channel. |
| [GeeksforGeeks: fork() in C](https://www.geeksforgeeks.org/c/fork-system-call/) | Text + examples: return values, the 3-fork "hello printed 8 times" example, 2ⁿ formula, fork vs exec. |
| [GeeksforGeeks: Zombie and Orphan Processes in C](https://www.geeksforgeeks.org/c/zombie-and-orphan-processes-in-c/) | Short C programs that create a zombie and an orphan. |
| [OSTEP chapter: Process API (PDF)](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) | Free textbook chapter on fork, exec and wait with small programs. Optional; deeper than interviews need. |

---

## 10. Quick revision
1. **fork()** copies the calling process. Child = copy with its **own PID** and **separate memory**; both continue from the **next line**.
2. **Return value:** **0 in the child**, **child's PID in the parent**, **-1 on failure**.
3. **n forks in a row → 2ⁿ processes, 2ⁿ − 1 children**; a print after them runs 2ⁿ times. Count only processes that exist when a line runs.
4. **fork + exec + wait** = how a shell runs a command. exec replaces the program (same PID); wait collects the child's exit status.
5. **Zombie** = dead child, parent hasn't called wait (Z / defunct, only a table entry). **Orphan** = living child, dead parent → adopted by **init/systemd (PID 1)**. Prevent zombies: **parent calls wait()**.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
