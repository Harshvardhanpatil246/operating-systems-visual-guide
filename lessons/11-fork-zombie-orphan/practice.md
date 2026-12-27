# Lesson 11 Practice: fork(), Zombie and Orphan Processes

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#practice). Each model answer opens only after you have written your own.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what does `fork()` do? Use the words *parent*, *child* and *copy*.

**Q2. (Return value)** `fork()` is called once but "returns twice". What value does the parent get, what value does the child get, and what is returned if fork fails? Why is this useful?

**Q3. (Numerical)** How many times is `hello` printed by this code? Draw the process tree and show your steps.
```c
fork();
fork();
printf("hello\n");
```

**Q4. (Scenario)** You type `ls` in a Linux terminal. Explain, step by step, how the shell uses `fork()`, `exec()` and `wait()` to run it and then show the prompt again.

**Q5. (Difference)** Your friend says "A zombie process is a process whose parent has died." Is this correct? Explain the difference between a zombie and an orphan process, and say how zombies can be avoided.

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** A process executes `fork(); fork(); fork();`. The total number of **child** processes created is:
- (a) 3
- (b) 6
- (c) 7
- (d) 8

**M2.** After a successful `fork()`, the value returned in the **child** process is:
- (a) The child's own PID
- (b) The parent's PID
- (c) 0
- (d) -1

**M3.** On Linux, an orphan process is adopted by:
- (a) The shell that started it
- (b) Its sibling process
- (c) init / systemd (PID 1), or a subreaper
- (d) Nobody; it is killed at once

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
