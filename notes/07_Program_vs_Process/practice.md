# Lesson 7 Practice: Program vs Process, Process Memory Layout

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#practice). Each model answer opens only after you have written your own.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is a process? Use the words *program*, *RAM* and *active*.

**Q2. (Why)** Why does the OS give every process its own memory and its own PID? Give two reasons.

**Q3. (Scenario)** You run the same program twice, for example `python3 bot.py` in two different terminal windows. How many programs and how many processes are there? Then you stop the first one. What happens to the program file and to the second process?

**Q4. (Layout)** Look at this C code. For each of `total`, `x`, `p` and the memory that `malloc` returns, say which section of the process's memory it is in: text, data, heap or stack.
```c
int total = 0;
int main() {
    int x = 10;
    int *p = malloc(100 * sizeof(int));
}
```

**Q5. (Debugging)** Your recursive factorial function crashes with a `StackOverflowError` in Java. What is the most likely reason, why does it crash, and how do you fix it?

---

## Part B: MCQs (TCS NQT / IBPS SO style)

**M1.** A process is best described as:
- (a) A program stored on the hard disk
- (b) A program in execution
- (c) A compiled source file
- (d) A part of the CPU

**M2.** Local variables of a function are stored in the:
- (a) Text section
- (b) Data section
- (c) Heap
- (d) Stack

**M3.** Infinite recursion in a program most likely causes:
- (a) Heap overflow
- (b) Deadlock
- (c) Stack overflow
- (d) Page fault

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
