<!-- Folder: Lesson 24 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. The bank story: safe and unsafe | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#bank) |
| 2. The four tables: Available, Max, Allocation, Need | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#structures) |
| 3. The safety algorithm, step by step | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#safety) |
| 4. More than one safe sequence (MCQ trap) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#sequences) |
| 5. Resource-request algorithm: P1 asks for (1, 0, 2) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#request) |
| 6. Solved GATE numerical: GATE CSE 2014 (Set 1) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#numerical) |
| 7. Limitations, and where it is really used | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#limits) |
| 📋 **Question bank: 62 questions** (interview, numerical, MCQ, GATE) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/#practice) |

📄 Text versions: [questions.md](questions.md) (all 62 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** Need = Max − Allocation; "Need ≤ Work" compares every resource type; a finished process adds its Allocation to Work. Scan order: P0, P1, … in turn, continue with the next process after a pick, go back to P0 after the last one (the same as GeeksforGeeks' program). Any valid safe sequence is accepted unless a question says otherwise. All numbers were checked with a small Banker's-algorithm program and by hand.

---

# Lesson 24: Banker's Algorithm 🟡 IMPORTANT (🎯 numericals)

## 0. In one line
The **Banker's algorithm** is a **deadlock avoidance** algorithm for resources that have **many instances**. Before the OS gives resources to a process, it **pretends** to give them and checks: "Can **every** process still finish in **some order**?" If yes, the state is **safe** and the request is granted. If no, the process **waits**.

> **Quick recall (Lessons 22–23, 3 lines):** A **deadlock** is when a set of processes each wait for a resource held by another, so none can continue. It needs all 4 conditions: **Mutual exclusion**, **Hold and wait**, **No preemption**, **Circular wait**. A **resource** (printer, memory, a lock) can have several **instances**, and a process uses it as **request → use → release**.
>
> **Deadlock avoidance** (Lesson 23) grants a request only if the system stays in a **safe state**. For one instance per resource, the Resource Allocation Graph (RAG) is enough. For **many instances**, we use **Banker's algorithm**: today's lesson.

---

## 1. What is it? 🔴

**Banker's algorithm** = a deadlock avoidance algorithm. Each process tells the OS in advance the **maximum** number of instances of each resource type it may ever need. On every request, the OS checks whether granting it keeps the system **safe**.

- **Who made it?** Edsger **Dijkstra**, while designing the THE operating system (Wikipedia). The same Dijkstra who invented semaphores (Lesson 19).
- **Why "banker"?** A bank never lends its cash in a way that it can no longer satisfy **all** its customers (Wikipedia). The UIC course notes (based on the Silberschatz textbook) say a banker won't lend a little money to start building a house unless they are sure they can later lend the rest to finish it.

### Two words you must know first
| Word | Meaning |
|---|---|
| **Safe state** | There is **at least one order** in which **all** processes can get what they still need, finish, and give everything back. GeeksforGeeks: "A system is said to be in a safe state if there exists at least one sequence in which all processes can execute and complete without causing a deadlock." |
| **Safe sequence** | That order, for example ⟨P1, P3, P4, P0, P2⟩. Each process in it can be satisfied by what is free now **plus** what the processes **before** it give back (Silberschatz slides: the slides of the standard *Operating System Concepts* textbook). |
| **Unsafe state** | No safe sequence exists. ⚠️ **Unsafe is not the same as deadlock.** It means the OS can no longer **guarantee** that deadlock will be avoided (Silberschatz slides: unsafe → "possibility of deadlock"). |

> UIC notes: "All safe states are deadlock free, but not all unsafe states lead to deadlocks."
>
> ```
>  ┌───────────────────────── all states ─────────────────────────┐
>  │  SAFE               │  UNSAFE                                │
>  │  (a safe sequence   │  (no safe sequence)                    │
>  │   exists)           │      ┌──── DEADLOCK ────┐              │
>  │                     │      └──────────────────┘              │
>  └──────────────────────────────────────────────────────────────┘
>  Deadlock is a part of unsafe. Banker's rule: never leave the SAFE side.
> ```

### The 4 data structures 🔴
Let **n** = number of processes and **m** = number of resource types (A, B, C …). (Definitions from the Silberschatz slides.)

| Name | Size | Meaning | Example |
|---|---|---|---|
| **Available** | 1 row of m | How many instances of each type are **free right now** | Available = (3, 3, 2) → 3 A, 3 B, 2 C free |
| **Max** | n × m | The **most** each process may ever hold of each type (declared in advance) | Max[P0] = (7, 5, 3) |
| **Allocation** | n × m | What each process **holds now** | Allocation[P0] = (0, 1, 0) |
| **Need** | n × m | What each process **may still ask for** | Need[P0] = (7, 4, 3) |

> 🔴 **Need = Max − Allocation** (row by row, column by column).
>
> 🔴 **Total instances of a type = Available + (sum of that column of Allocation).**
>
> ⚠️ Some questions call the Max matrix "Maximum Need" or "Maximum Requirement" (GATE 1996 does). That is **Max**, not Need. You still compute Need = Max − Allocation.

**Comparing two rows.** The algorithm keeps asking "Need ≤ Work?" (**Work** = the free instances we count as we go; section 3.1). It means **every** entry is ≤: (1, 2, 2) ≤ (3, 3, 2) ✔ because 1 ≤ 3, 2 ≤ 3, 2 ≤ 2. But (6, 0, 0) ≤ (5, 3, 2) ✖, because 6 > 5 for A. One "bigger" entry is enough to fail.

---

## 2. Why do we need it? 🟡

- Deadlock **prevention** (Lesson 23) breaks one of the 4 conditions, but it puts strict rules on every request, which wastes resources (Silberschatz slides: "poor utilization and throughput").
- **Avoidance** is smarter: allow requests freely, but **look ahead** and refuse only the dangerous ones.
- For resources with **one** instance each, a cycle check on the RAG is enough. With **many instances**, a cycle does not always mean deadlock (Lesson 22), so we need counting: **Banker's algorithm** (Silberschatz slides: "Multiple instances of a resource type → Use the Banker's Algorithm").

### The bank story (one resource type) 🟡
A small bank has **₹12 lakh** in total. Three customers have a credit limit (their **Max**):

| Customer | Limit (Max) | Already borrowed (Allocation) | May still ask (Need) |
|---|---|---|---|
| Ravi (P0) | 10 | 5 | 5 |
| Meena (P1) | 4 | 2 | 2 |
| Arjun (P2) | 9 | 2 | 7 |

Cash in hand (**Available**) = 12 − (5 + 2 + 2) = **3**.

**Is the bank safe?** Find an order in which everyone can be fully served:
1. Meena needs 2 ≤ 3 → lend her 2 (cash 1). She finishes and **repays all 4** → cash = 1 + 4 = **5**. (Shortcut: cash + what she had already borrowed = 3 + 2 = 5.)
2. Ravi needs 5 ≤ 5 → lend 5 (cash 0) → he finishes and repays 10 → cash = **10** (shortcut: 5 + 5).
3. Arjun needs 7 ≤ 10 → lend 7 → he repays 9 → cash = **12** (shortcut: 10 + 2).

Safe sequence ⟨Meena, Ravi, Arjun⟩ = ⟨P1, P0, P2⟩ → **SAFE**. (This is the Silberschatz "12 tape drives" example, with tape drives as money.)

**Now Arjun asks for 1 more lakh.** Pretend to give it: cash = 2, Arjun now needs 6.
- Meena needs 2 ≤ 2 → borrows it, finishes, repays 4 → cash = 2 + 2 = 4.
- Ravi needs 5 > 4 ✖. Arjun needs 6 > 4 ✖. Nobody else can finish.

→ **UNSAFE**. So the bank says: "Arjun, please **wait**", even though it had the cash. That is exactly what Banker's algorithm does.

---

## 3. How does it work?

Banker's algorithm has **two parts**:
1. **Safety algorithm**: "Is this state safe?" (and it gives a safe sequence)
2. **Resource-request algorithm**: "Can this request be granted?" (it uses the safety algorithm)

### 3.1 Safety algorithm 🔴 (Silberschatz slides, written simply)
```
1. Work = Available            (a copy of what is free now)
   Finish[i] = false for every process
2. Find a process i with Finish[i] = false AND Need[i] ≤ Work.
   If there is none, go to step 4.
3. Pretend i runs to the end and gives back everything it holds:
      Work = Work + Allocation[i]
      Finish[i] = true            → write i into the safe sequence
   Go back to step 2.
4. If Finish[i] = true for all i → SAFE. Otherwise → UNSAFE.
```
- **Why add Allocation, not Need?** When a process finishes, it returns **everything it holds**. Its Need was only lent for a moment (it got it, finished, and gave back Allocation + Need). The net gain to Work is its **Allocation**.
- ✅ Quick check: when every process has finished, **Work = the total instances**.

✅ **Order convention used in this course** (the same as GeeksforGeeks' program): scan **P0, P1, P2 … in order**. When a process fits, finish it at once and **continue with the next** process. After the last process, **go back to P0** and scan again. Stop when all have finished (safe) or a full pass finds nobody (unsafe).

### 3.2 Solved example 1: THE classic textbook example 🔴
(From the Silberschatz *Operating System Concepts* slides, 10th edition.) 5 processes P0–P4; 3 resource types: **A = 10, B = 5, C = 7** instances.

| Process | Allocation (A B C) | Max (A B C) | **Need = Max − Allocation** |
|---|---|---|---|
| P0 | 0 1 0 | 7 5 3 | **7 4 3** |
| P1 | 2 0 0 | 3 2 2 | **1 2 2** |
| P2 | 3 0 2 | 9 0 2 | **6 0 0** |
| P3 | 2 1 1 | 2 2 2 | **0 1 1** |
| P4 | 0 0 2 | 4 3 3 | **4 3 1** |

**Available = (3, 3, 2).** Check: Allocation column sums = (7, 2, 5); 7 + 3 = 10, 2 + 3 = 5, 5 + 2 = 7 ✔ (matches 10, 5, 7).

**Safety algorithm, step by step** (Work starts at (3, 3, 2)):

| Step | Check | Need ≤ Work? | Work after | Safe sequence so far |
|---|---|---|---|---|
| 1 | P0: (7,4,3) ≤ (3,3,2)? | ✖ (7 > 3) | (3, 3, 2) | – |
| 2 | P1: (1,2,2) ≤ (3,3,2)? | ✔ | (3,3,2) + (2,0,0) = **(5, 3, 2)** | P1 |
| 3 | P2: (6,0,0) ≤ (5,3,2)? | ✖ (6 > 5) | (5, 3, 2) | P1 |
| 4 | P3: (0,1,1) ≤ (5,3,2)? | ✔ | (5,3,2) + (2,1,1) = **(7, 4, 3)** | P1, P3 |
| 5 | P4: (4,3,1) ≤ (7,4,3)? | ✔ | (7,4,3) + (0,0,2) = **(7, 4, 5)** | P1, P3, P4 |
| 6 | back to P0: (7,4,3) ≤ (7,4,5)? | ✔ | (7,4,5) + (0,1,0) = **(7, 5, 5)** | P1, P3, P4, P0 |
| 7 | P2: (6,0,0) ≤ (7,5,5)? | ✔ | (7,5,5) + (3,0,2) = **(10, 5, 7)** | P1, P3, P4, P0, P2 |

All Finish = true → **SAFE**, safe sequence **⟨P1, P3, P4, P0, P2⟩**. Final Work (10, 5, 7) = total ✔.

### 3.3 More than one safe sequence 🔴 (exam trap)
- The Silberschatz slide prints **⟨P1, P3, P4, P2, P0⟩**. Ours is ⟨P1, P3, P4, **P0, P2**⟩. **Both are correct**: at Work = (7, 4, 5), both P0 (needs 7,4,3) and P2 (needs 6,0,0) fit, so either can go next.
- If you restart from P0 after every pick, you get ⟨P1, P3, P0, P2, P4⟩: also correct.
- Our checker found **16** safe sequences for this table. Even **P3 can go first** (Need (0,1,1) ≤ (3,3,2)). The UIC notes say the algorithm finds "one safe sequence ( of possibly many. )".
- ✅ **Rule:** unless the question says otherwise, **any valid safe sequence is accepted**. In an MCQ, don't compute your own order and look for it: **test each option** with Work.

**Testing an option, fast:** ⟨P1, P2, P3, P4, P0⟩? Work (3,3,2) → P1 fits → (5,3,2) → P2 needs (6,0,0): 6 > 5 ✖ → **not** a safe sequence. ⟨P4, …⟩? P4 needs (4,3,1), but only 3 A are free ✖.

### 3.4 Resource-request algorithm 🔴 (Silberschatz slides, written simply)
Process Pi asks for **Request** = (how many of A, B, C).
```
1. Is Request ≤ Need[i]?        No → ERROR: the process asked for more than it declared (Max).
2. Is Request ≤ Available?      No → Pi must WAIT (not enough free right now).
3. PRETEND to grant it:
      Available     = Available − Request
      Allocation[i] = Allocation[i] + Request
      Need[i]       = Need[i] − Request
   Run the SAFETY algorithm on this new state.
      Safe   → GRANT the request for real.
      Unsafe → ROLL BACK to the old state; Pi must WAIT.
```

### 3.5 Solved example 2: P1 requests (1, 0, 2) 🔴 (textbook)
Start from the table in 3.2.

**Check 1:** Request (1,0,2) ≤ Need[P1] (1,2,2)? ✔ **Check 2:** (1,0,2) ≤ Available (3,3,2)? ✔

**Pretend to allocate:**
- Available = (3,3,2) − (1,0,2) = **(2, 3, 0)**
- Allocation[P1] = (2,0,0) + (1,0,2) = **(3, 0, 2)**
- Need[P1] = (1,2,2) − (1,0,2) = **(0, 2, 0)**

**Safety on the new state** (Work = (2, 3, 0)):

| Step | Check | Fits? | Work after |
|---|---|---|---|
| 1 | P0 (7,4,3) | ✖ | (2, 3, 0) |
| 2 | P1 (0,2,0) | ✔ | (2,3,0) + (3,0,2) = (5, 3, 2) |
| 3 | P2 (6,0,0) | ✖ | (5, 3, 2) |
| 4 | P3 (0,1,1) | ✔ | (7, 4, 3) |
| 5 | P4 (4,3,1) | ✔ | (7, 4, 5) |
| 6 | P0 (7,4,3) | ✔ | (7, 5, 5) |
| 7 | P2 (6,0,0) | ✔ | (10, 5, 7) |

Safe: ⟨P1, P3, P4, P0, P2⟩ (the same sequence the slide gives) → **GRANT** P1's request.

**Two follow-up questions from the same slide** (in the state **after** P1's request was granted, so Available = (2, 3, 0)):
- **P4 requests (3, 3, 0)?** Check 1: (3,3,0) ≤ Need[P4] (4,3,1) ✔. Check 2: (3,3,0) ≤ (2,3,0)? ✖ (3 > 2 for A) → **P4 must wait** (not enough free).
- **P0 requests (0, 2, 0)?** Check 1 ✔ (≤ (7,4,3)). Check 2 ✔ (≤ (2,3,0)). Pretend: Available = **(2, 1, 0)**, Need[P0] = (7, 2, 3). Safety: P0 needs 7 A ✖, P1 needs 2 B but only 1 ✖, P2 needs 6 A ✖, P3 needs 1 C but 0 ✖, P4 needs 4 A ✖ → **nobody can finish → UNSAFE** → roll back, **P0 waits**, even though the resources were free. ⚠️ This is the key idea of avoidance.

> All numbers in this lesson were checked with a small Banker's-algorithm program (it computes Need, runs both scan orders, lists every safe sequence and checks requests) and by hand.

### 3.6 The MCQ patterns and their shortcuts 🎯
| Pattern | What to do |
|---|---|
| "Find the Need matrix" | Max − Allocation, row by row. |
| "Total instances?" / "Find Available" | Total = Available + column sum of Allocation. So Available = Total − column sum. |
| "Is the system in a safe state?" | Run the safety algorithm. Safe if **everyone** finishes. |
| "Which is a safe sequence?" | Test **each option** with Work. Any process whose Need is bigger than Work at its turn kills the option. |
| "Can request X by Pi be granted?" | 3 checks: ≤ Need, ≤ Available, then pretend + safety. |
| "Safe / deadlocked?" (GATE 2017) | Safe → **not** deadlocked. Unsafe → **may or may not** be deadlocked. |
| One resource type (tape drives) | Same method with single numbers: free = total − sum of allocations. |

---

## 4. Real-world example 🟡
- **Bank with credit limits** (section 2): customers = processes, cash in hand = Available, credit limit = Max, already borrowed = Allocation. The bank lends only if it can still serve every customer in some order.
- **Restaurant with 10 tables** that takes group bookings: each group says the most tables it may need. The manager seats a group early only if, even in the worst case, every booked group can still be seated in some order. (An analogy only; real restaurants don't run this algorithm.)

---

## 5. Practical relevance 🟢
- **Real general-purpose OSes don't use it for everyday resources.** The UIC notes say ignoring deadlocks and rebooting when needed "is the approach that both Windows and UNIX take".
- **Why not?** Wikipedia's limitations: a process rarely knows its maximum need in advance; the number of processes keeps changing; and waiting until resources are released can take far too long in a real system.
- So Banker's algorithm is mainly a **textbook and exam algorithm**: it is the standard way to teach "safe state" and is a favourite numerical in GATE and placement MCQs.
- The idea is still worth knowing as an engineer: **"before saying yes, check that everyone can still finish."**

---

## 6. Important differences

### 6.1 Safe vs unsafe vs deadlocked 🔴
| | Safe | Unsafe | Deadlocked |
|---|---|---|---|
| Safe sequence exists? | **Yes** (at least one) | No | No |
| Deadlock now? | No | **Not necessarily** | Yes |
| Deadlock possible later? | No, if we keep granting only safe requests | Possible | Already happened |
| Banker's action | Grant requests that keep it safe | Never enter it | Avoidance never lets it happen |

### 6.2 Safety algorithm vs resource-request algorithm 🟡
| | Safety algorithm | Resource-request algorithm |
|---|---|---|
| Question it answers | "Is this state safe?" | "Can this request be granted?" |
| Input | Available, Allocation, Need | A request vector from one process + the state |
| Output | Safe/unsafe (+ a safe sequence) | Error / wait / grant |
| Uses the other? | No | Yes: it runs the safety algorithm on the pretend state |

### 6.3 Banker's algorithm vs RAG (claim-edge) algorithm 🎯
| | RAG algorithm | Banker's algorithm |
|---|---|---|
| Resource instances | **One** per type | **Many** per type |
| How it decides | Grant only if no **cycle** appears | Grant only if the state stays **safe** |
| Silberschatz slides | "Single instance … Use a resource-allocation graph" | "Multiple instances … Use the Banker's Algorithm" |

### 6.4 Avoidance (Banker's) vs prevention vs detection (one line each, Lesson 23)
- **Prevention:** make one of the 4 conditions impossible (rules on how to request).
- **Avoidance:** check each request in advance and stay safe (**Banker's**).
- **Detection:** let deadlock happen, find it later, then recover. The detection algorithm looks very similar to the safety algorithm, but it uses each process's current **Request** instead of Need (Silberschatz slides; the UIC notes call it "essentially the same as the Banker's algorithm").

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Banker's algorithm is a deadlock avoidance algorithm by Dijkstra for resources with multiple instances. Every process declares its maximum need in advance. When a process requests resources, the OS pretends to allocate them and runs a safety check: if all processes can still finish in some order, called a safe sequence, the request is granted; otherwise the process waits."

### 🗣️ 30-second answer
> "Banker's algorithm avoids deadlock the way a careful bank lends money: it never lends in a way that it can't satisfy all customers. The OS keeps four tables: Available, Max, Allocation, and Need, which is Max minus Allocation. The safety algorithm sets Work to Available, then repeatedly finds a process whose Need fits in Work, pretends it finishes, and adds its Allocation back to Work. If every process can finish, the state is safe. For a request, the OS checks it is within the process's Need and within Available, pretends to grant it, and runs the safety check; it grants only if the new state is safe. Its limits are that processes must know their maximum needs in advance and the number of processes and resources must be fixed, so real OSes like Windows and Linux don't use it for everyday resources."

### ❓ Most asked questions
**Q1. What is Banker's algorithm?** *(GeeksforGeeks interview list, Q20)*
A deadlock **avoidance** algorithm for multiple-instance resources: grant a request only if the system stays in a safe state.

**Q2. When is a system in a safe state?** *(GeeksforGeeks, Q51)*
When there is at least one sequence (a safe sequence) in which all processes can get what they still need, finish, and release their resources.

**Q3. How can deadlocks be prevented or avoided?** *(placementpreparation.io freshers list, Q14: its answer names Banker's algorithm for avoidance)*
Prevent: make one of the 4 conditions impossible. Avoid: check each request in advance, e.g. with Banker's algorithm.

**Q4. What data structures does it use?**
Available (m), Max (n × m), Allocation (n × m), Need (n × m), with Need = Max − Allocation.

**Q5. Why is it called the Banker's algorithm?**
A bank never lends its money in a way that it can no longer satisfy all its customers (Wikipedia; UIC notes).

**Q6. Is an unsafe state a deadlock?**
No. Unsafe means deadlock is **possible**; the OS can no longer guarantee to avoid it. Every deadlocked state is unsafe, but not every unsafe state is deadlocked.

**Q7. What are its limitations?**
Needs each process's maximum demand in advance; assumes a fixed number of processes and resources; processes must return resources in finite time; it runs on every request, so it costs time.

### 🔁 Follow-up questions interviewers may ask
- **Can a request be refused even if the resources are free?** → Yes. If granting it makes the state unsafe (textbook: P0's request (0, 2, 0) after P1's request).
- **What if a process asks for more than its Max?** → Error: it broke its declared claim.
- **Is there only one safe sequence?** → No, there can be many. Any one proves the state is safe.
- **Why add Allocation (not Need) to Work?** → A finished process returns everything it holds.
- **Is it prevention or avoidance?** → **Avoidance.** (GATE 2026 marked "Banker's algorithm is used to prevent deadlocks" as **FALSE**.)
- **Why not use it in Linux or Windows?** → Max needs are unknown, processes come and go, and the check costs time on every request. They mostly ignore deadlocks (UIC notes).
- **Time complexity of the safety check?** → About **m × n²** (up to n passes, each over n processes, each comparing m numbers).

### ⚠️ Common mistakes
- Using **Max** instead of **Need** in the "≤ Work" check.
- Adding **Need** (instead of **Allocation**) to Work when a process finishes.
- Saying "unsafe = deadlock". ❌
- Thinking only one safe sequence is correct. ❌ In MCQs, test each option.
- Forgetting check 1 (Request ≤ Need) or check 2 (Request ≤ Available) before running the safety check.
- Forgetting to **roll back** when the pretend state is unsafe.
- Reading "Maximum Need" in a question as Need. It is **Max**.
- Comparing vectors by their total. ❌ Compare **each** resource type.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CSE 2014 (Set 1)** *(also asked again in NIELIT 2022 Scientist B)*: P0, P1, P2 with Allocation (0,0,1), (3,2,0), (2,1,1); Max (8,4,3), (6,2,0), (3,3,3); Available (3,2,2). REQ1: P0 asks (0,0,2). REQ2: P1 asks (2,0,0). Need = (8,4,2), (3,0,0), (1,2,2).
  - REQ1 → Available (3,2,0) → P1 finishes → (6,4,0) → P0 needs 8 X, P2 needs 2 Z → **unsafe**.
  - REQ2 → Available (1,2,2), Need[P1] = (1,0,0) → P1 → (6,4,2) → P2 → (8,5,3) → P0 → **safe**.
  - Answer: **(B) Only REQ2 can be permitted.**
- **GATE CSE 2018:** E, F, G; P0–P3; Available (3,3,0). Need = (3,3,0), (1,0,2), (0,3,0), (3,4,1). P0 → (4,3,1) → P2 → (5,3,4) → P1 → (6,4,6) → P3 → **(A) The system is in safe state.**
- **GATE CSE 2017 (Set 2):** 9 tape drives; P1 3/7, P2 1/6, P3 3/5 (allocation/maximum). Free = 2; Needs 4, 5, 2 → P3 → 5 free → P1 → 8 → P2 → **(B) Safe, Not Deadlocked.**
- **GATE CSE 1996 (descriptive):** Max P0 (4,1,2), P1 (1,5,1), P2 (1,2,3); Allocation (1,0,2), (0,3,1), (1,0,2); Available (2,2,0). (a) Safe: ⟨P1, P2, P0⟩. (b) P0 asks one R1 → Available (2,1,0) → unsafe → the request is **delayed**.
- **GATE CSE 2007:** 5 units each of X, Y, Z; "which process finishes LAST?" Same Work method, with "request" playing the role of Need: Available (0,1,2) → P1 → (2,1,3) → P0 → (3,3,4) → P2 → **P2**.
- **GATE CSE 2026 (Set 1):** FALSE statements: "Banker's algorithm is used to prevent deadlocks" and "An assignment edge … is marked from a process to a resource" → **A and C**.
- **ISRO CSE 2017:** "What problem is solved by Dijikstra banker' algorithm?" → **Deadlock avoidance**.
- **NIELIT 2016 (Scientist B):** "The Banker's algorithm is used:" → keyed **"to prevent deadlock"**, because "avoid" was not an option. ✅ Rule: if "avoidance" is an option, choose it.
- **UGC NET June 2013:** 10 devices; max 4, 5, 8. State 1 holds 2, 3, 4 (free 1, nobody fits → unsafe). State 2 holds 0, 2, 4 (free 4 → P1 → P2 → P3 → safe). → **State 1 unsafe, State 2 safe.**
- **Complexity:** the safety algorithm needs about **m × n²** steps (UGC NET Aug 2016 asked this; see the honest note on the question bank page).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/24-bankers-algorithm/) | The bank story, the Need table filling in, Work growing as each process finishes, many safe sequences, P1's request granted and P0's refused, GATE 2014, limitations. |
| [Gate Smashers: L-4.5 Deadlock Avoidance Banker's Algorithm with Example (YouTube)](https://www.youtube.com/watch?v=7gMLNiEz3nw) | A full worked numerical in the GATE style. (Video checked: YouTube confirms this title and channel.) |
| [Jenny's Lectures CS IT: Lec23 Deadlock Avoidance: Banker's Algorithm with example (YouTube)](https://www.youtube.com/watch?v=bYFVbzLLxfY) | Safety algorithm on a full table. (Video checked: YouTube confirms this title and channel.) |
| [Jenny's Lectures CS IT: Lec24 Deadlock Avoidance: Bankers(Resource Request Algorithm) with example (YouTube)](https://www.youtube.com/watch?v=Or40J_f2RHo) | The request part: the 3 checks and the pretend allocation. (Video checked: YouTube confirms this title and channel.) |
| [YouTube search: Banker's algorithm example](https://www.youtube.com/results?search_query=bankers+algorithm+deadlock+avoidance+example) | This is a **search link**, not one specific video. |
| [GeeksforGeeks: Banker's Algorithm in Operating System](https://www.geeksforgeeks.org/operating-systems/bankers-algorithm-in-operating-system-2/) | Text page with code in C, Java and Python. ⚠️ The numbers inside its program don't add up to the 10, 5, 7 totals the page states (and one Need comes out negative), so practise with the table in this lesson. |
| [Silberschatz slides, Chapter 8 Deadlocks (Hunter College copy, PDF)](https://www.cs.hunter.cuny.edu/~sweiss/course_materials/csci340/slides/chapter08.pdf) | The original classic example (slides 8.29–8.35). Optional. |

---

## 10. Quick revision
1. **Banker's = deadlock avoidance for multiple instances** (Dijkstra). Never lend so that you can't satisfy everyone.
2. Tables: **Available, Max, Allocation, Need = Max − Allocation**. Total = Available + column sums of Allocation.
3. **Safety:** Work = Available → find Need ≤ Work → Work += **Allocation** → repeat → all finished = **safe** (gives a safe sequence).
4. **Request:** ≤ Need? (else error) → ≤ Available? (else wait) → pretend + safety → safe = grant, unsafe = roll back and wait.
5. **Many safe sequences** can exist; any valid one is fine. **Unsafe ≠ deadlock.** Limits: needs Max in advance, fixed processes and resources, costs about m × n² per check.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

Next: **Lesson 25: Logical vs Physical Address, MMU, Memory Hierarchy** (Module 6: Memory Management).
