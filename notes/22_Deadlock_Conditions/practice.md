# Lesson 22 Practice: Deadlock and its 4 Necessary Conditions

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/22-deadlock-conditions/#practice). Each model answer opens only after you have written your own.
>
> Rules for the numericals: one resource type with identical instances; each process asks for **one instance at a time**, keeps what it has, and releases everything only after it has its full need.

---

## Part A: Short answers

**Q1. (Definition)** In your own words, what is a deadlock? Use the words *resource*, *holds* and *waiting*, and give one everyday example that is not the pen-and-notebook story.

**Q2. (Conditions / scenario)** Thread T1 runs `lock(A); lock(B);` and thread T2 runs `lock(B); lock(A);`.
- Show how a deadlock can happen (give the order of events).
- Name the 4 necessary conditions and point to each one in this example.
- Which one condition would you break, and how, to fix the code?

**Q3. (Resource allocation graph)** R1 has **2** instances and R2 has **1** instance. R1's instances are held by P1 and P2. R2 is held by P3. P1 requests R2. P3 requests R1.
- Draw the graph (circles, rectangles with dots, request and assignment edges).
- Is there a cycle? Is there a deadlock? Explain who can finish, in which order.
- Now P2 **also** requests R2. Is there a deadlock now? Why?

**Q4. (Numerical)**
- (a) 4 processes each need at most 3 instances of a resource. What is the **minimum** number of instances so that a deadlock can never happen? Show the worst-case table.
- (b) Show with a table that one instance fewer can deadlock.
- (c) A system has 10 instances and each process needs at most 4. What is the **maximum** number of processes that is always deadlock free?

**Q5. (Difference)** Explain deadlock vs starvation with one example each. Then say in one line how a livelock is different from both.

---

## Part B: MCQs (TCS NQT / GATE style)

**M1.** (GATE CS 1997) An operating system contains 3 user processes each requiring 2 units of resource R. The minimum number of units of R such that no deadlocks will ever arise is
- (a) 3
- (b) 5
- (c) 4
- (d) 6

**M2.** A resource allocation graph has a cycle, and one of the resources in the cycle has 2 instances. Which statement is TRUE?
- (a) The system is definitely deadlocked
- (b) The system is definitely not deadlocked
- (c) The system may or may not be deadlocked
- (d) A cycle is impossible when a resource has 2 instances

**M3.** Which of the following is NOT one of the four necessary conditions for deadlock?
- (a) Mutual exclusion
- (b) Hold and wait
- (c) Preemption
- (d) Circular wait

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
