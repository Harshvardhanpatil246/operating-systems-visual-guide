# Lesson 12 Practice: Inter-Process Communication (IPC)

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#practice). Each model answer opens only after you have written your own.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is IPC? Use the words *process*, *own memory* and *exchange*.

**Q2. (Why)** Two threads of the same program can share a variable directly, but two processes cannot. Why? What does the OS give processes instead?

**Q3. (Difference)** Compare shared memory and message passing on four points: how data moves, kernel involvement, speed, and synchronization. Which one would you choose to send small messages between two computers?

**Q4. (Scenario)** You type `ls | grep txt` in a Linux terminal. Which IPC mechanism is used? Explain step by step how the data goes from `ls` to `grep`, and what happens if `grep` reads faster than `ls` writes.

**Q5. (Scenario)** A program is running in your terminal and you press Ctrl+C. What does the OS send to the program? Can the program refuse to stop? How is this different from `kill -9`?

---

## Part B: MCQs (TCS NQT / placement-test style)

**M1.** Which IPC mechanism is generally the fastest for processes on the same computer?
- (a) Pipes
- (b) Message queues
- (c) Shared memory
- (d) Sockets

**M2.** An ordinary (anonymous) pipe is:
- (a) Two-way, and used between any two processes
- (b) One-way, and used between related processes (such as parent and child)
- (c) Two-way, and used only across a network
- (d) One-way, and used only between computers

**M3.** Pressing Ctrl+C in a Linux terminal sends which signal to the running program?
- (a) SIGKILL
- (b) SIGCHLD
- (c) SIGINT
- (d) SIGSTOP

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
