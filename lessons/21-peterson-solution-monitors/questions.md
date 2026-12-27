# Lesson 21 Question Bank: Peterson's Solution, Hardware Instructions and Monitors

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 57 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is Peterson's Approach?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q64) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q2.** What are the solutions to the Critical Section Problem?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q66) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#what)</sub>

**Q3.** Name the synchronization techniques.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q59) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#differences)</sub>

**Q4.** What does "atomic" mean in synchronization?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q5.** What is the test-and-set instruction?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q6.** What is compare-and-swap (CAS)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q7.** What is a spinlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q8.** What is a monitor?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q9.** What is a condition variable? What do wait() and signal() do on it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q10.** What is strict alternation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#turn)</sub>


## B. Software solutions: the turn attempt and Peterson's solution

Why the simple attempts fail, and how Peterson fixes them.

**Q11.** Why does the single "turn" variable solution violate progress? Explain with a small story.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#turn)</sub>

**Q12.** Attempt 2 uses only flags: wants[i] = true; while (wants[j]); CS; wants[i] = false. What goes wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#turn)</sub>

**Q13.** Write the entry and exit code of Peterson's solution for process Pi.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q14.** In Peterson's solution, both processes try to enter at the same time. Who enters first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q15.** How does Peterson's solution guarantee mutual exclusion?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q16.** How does Peterson's solution satisfy progress and bounded waiting?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q17.** What are the limitations of Peterson's solution?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q18.** Why can Peterson's solution fail on a modern multi-core computer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q19.** Peterson's solution: P1 is in its remainder section and does not want to enter. P0 sets flag[0] = true and turn = 1. Does P0 have to wait? Which requirement does this show?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>


## C. Hardware support: atomic instructions, spinlocks, disabling interrupts

Why "check and take" must be one step, and what the basic spinlock does not guarantee.

**Q20.** Why is a simple lock variable (while (lock == 1); lock = 1;) not a correct solution?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q21.** Write a spinlock using test-and-set and explain it.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q22.** Does the basic test-and-set spinlock satisfy bounded waiting? Why?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q23.** Can we solve the critical section problem by disabling interrupts? When does it work?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q24.** Spinning wastes CPU time. When is a spinlock still a good choice?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q25.** If Peterson's solution works in software, why do we need hardware instructions at all?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q26.** lock is false. A process calls TestAndSet(&lock). What happens?  
(a) Returns true; lock stays false · (b) Returns false; lock becomes true · (c) Returns false; lock stays false · (d) Returns true; lock becomes true  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>

**Q27.** lock = 1. A process calls CompareAndSwap(&lock, 0, 1). What does it return, and what is lock afterwards?  
(a) Returns 0; lock = 1 · (b) Returns 1; lock = 0 · (c) Returns 1; lock = 1 · (d) Returns 0; lock = 0  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#hardware)</sub>


## D. Monitors and condition variables

The language-level solution, and how Java uses it.

**Q28.** Why were monitors introduced when semaphores already exist?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q29.** How does a monitor guarantee mutual exclusion?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q30.** A process inside a monitor calls x.wait(). What happens to it and to the monitor?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q31.** What is the difference between signal-and-wait and signal-and-continue monitors?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q32.** How are Java's synchronized and wait()/notify() related to monitors?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#relevance)</sub>

**Q33.** Why should wait() be called inside a while loop, not an if?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#relevance)</sub>

**Q34.** Choose statements in context of monitor based synchronization scheme that use condition type variable x:<br>I: Only wait () and signal () operations can be involved on X.<br>II: If process p invokes X, wait() operation; then P is suspended until another process invokes X, signal().<br>III: The X, signal() operation resumes exactly one suspended process and if no process is suspended, the it has no effect.  
(a) I and II · (b) II and III · (c) I and III · (d) I, II and III  
<sub>✅ Seen in a prep list · Source: Testbook: HTET PGT Official Computer Science Paper 2019 question page (accepted answer shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

**Q35.** Consider the multiple processes share a mutex initialized to 1 uses following method.<br>signal(mutex);<br>//critical section<br>wait(mutex);<br>//remainder section<br>Which one of the following statements describes the properties achieved?  
(a) Deadlock · (b) Process starvation · (c) Violation of mutual exclusion · (d) All of the above  
<sub>✅ Seen in a prep list · Source: Testbook: "Monitors MCQ Quiz" page (Question 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>


## E. Differences and comparisons

The "X vs Y" questions.

**Q36.** What is the difference between a monitor and a semaphore?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#differences)</sub>

**Q37.** How is signal() on a condition variable different from signal() on a semaphore?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#cv-vs-sem)</sub>

**Q38.** Compare Peterson's solution with a test-and-set spinlock.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#differences)</sub>

**Q39.** Software solutions vs hardware solutions to the critical section problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#differences)</sub>

**Q40.** Inside a monitor, a process calls x.signal() when no process is waiting on x. What happens?  
(a) The signal is saved and the next x.wait() returns immediately · (b) The signal has no effect (it is lost) · (c) The signalling process blocks until someone waits · (d) A runtime error occurs  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#cv-vs-sem)</sub>

**Q41.** Semaphore S = 0. Process A calls signal(S); later process B calls wait(S). What happens to B?  
(a) B blocks forever · (b) B blocks until another signal · (c) B continues immediately and S becomes 0 · (d) B continues and S becomes 2  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#cv-vs-sem)</sub>


## F. GATE previous-year questions (2-process code, test-and-set, monitors)

Exact GATE questions. Method: check mutual exclusion, progress (one process not interested), deadlock, bounded waiting.

**Q42.** GATE CS 2016 Set 2: Consider the following two-process synchronization solution.<br>Process 0: Entry: loop while (turn == 1); (critical section) Exit: turn = 1;<br>Process 1: Entry: loop while (turn == 0); (critical section) Exit: turn = 0;<br>The shared variable turn is initialized to zero. Which one of the following is TRUE?  
(a) This is a correct two-process synchronization solution. · (b) This solution violates mutual exclusion requirement. · (c) This solution violates progress requirement. · (d) This solution violates bounded wait requirement.  
<sub>✅ Seen in a prep list · Source: GATE CS 2016 Set 2: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer; Testbook "GATE CS 2016 Official Paper: Shift 2" page (Option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q43.** GATE CS 2010: Consider the methods used by processes P1 and P2 for accessing their critical sections whenever needed, as given below. The initial values of shared boolean variables S1 and S2 are randomly assigned.<br>P1: while (S1 == S2); Critical Section; S1 = S2;<br>P2: while (S1 != S2); Critical Section; S2 = not(S1);<br>Which one of the following statements describes the properties achieved?  
(a) Mutual exclusion but not progress · (b) Progress but not mutual exclusion · (c) Neither mutual exclusion nor progress · (d) Both mutual exclusion and progress  
<sub>✅ Seen in a prep list · Source: GATE CS 2010: GATE Overflow (gateoverflow.in/2202, best answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q44.** GATE CS 2007: Two processes, P1 and P2, need to access a critical section of code. Consider the following synchronization construct used by the processes:<br>P1: while (true) { wants1 = true; while (wants2 == true); /* Critical Section */ wants1 = false; } /* Remainder section */<br>P2: while (true) { wants2 = true; while (wants1 == true); /* Critical Section */ wants2 = false; } /* Remainder section */<br>Here, wants1 and wants2 are shared variables, which are initialized to false. Which one of the following statements is TRUE about the above construct?  
(a) It does not ensure the mutual exclusion. · (b) It does not ensure bounded waiting. · (c) It requires that processes enter the critical section in strict alternation · (d) It does not prevent deadlocks, but ensures mutual exclusion  
<sub>✅ Seen in a prep list · Source: GATE CS 2007: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q45.** GATE CS 2015 Set 3: Two processes X and Y need to access a critical section. Consider the following synchronization construct used by both the processes.<br>Process X: /* other code for process X */ while (true) { varP = true; while (varQ == true) { /* Critical Section */ varP = false; } } /* other code for process X */<br>Process Y: /* other code for process Y */ while (true) { varQ = true; while (varP == true) { /* Critical Section */ varQ = false; } } /* other code for process Y */<br>Here, varP and varQ are shared variables and both are initialized to false. Which one of the following statements is true?  
(a) The proposed solution prevents deadlock but fails to guarantee mutual exclusion · (b) The proposed solution guarantees mutual exclusion but fails to prevent deadlock · (c) The proposed solution guarantees mutual exclusion and prevents deadlock · (d) The proposed solution fails to prevent deadlock and fails to guarantee mutual exclusion  
<sub>✅ Seen in a prep list · Source: GATE CS 2015 Set 3: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q46.** GATE CS 2001: Consider Peterson's algorithm for mutual exclusion between two concurrent processes i and j. The program executed by process is shown below.<br>Repeat<br>&nbsp;&nbsp;flag[i] = true;<br>&nbsp;&nbsp;turn = j;<br>&nbsp;&nbsp;while (P) do no-op;<br>&nbsp;&nbsp;Enter critical section, perform actions, then exit critical section<br>&nbsp;&nbsp;Flag[i] = false;<br>&nbsp;&nbsp;Perform other non-critical section actions.<br>Until false;<br>For the program to guarantee mutual exclusion, the predicate P in the while loop should be  
(a) flag[j]=true and turn=i · (b) flag[j]=true and turn=j · (c) flag[i]=true and turn=j · (d) flag[i]=true and turn=i  
<sub>✅ Seen in a prep list · Source: GATE CS 2001: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q47.** GATE CS 2009: The enter_CS() and leave_CS() functions to implement critical section of a process are realized using test-and-set instruction as follows:<br>void enter_CS(X) { while (test-and-set(X)); }<br>void leave_CS(X) { X = 0; }<br>In the above solution, X is a memory location associated with the CS and is initialized to 0. Now consider the following statements:<br>I. The above solution to CS problem is deadlock-free.<br>II. The solution is starvation free.<br>III. The processes enter CS in FIFO order.<br>IV. More than one process can enter CS at the same time.<br>Which of the above statements are TRUE?  
(a) I only · (b) I and II · (c) II and III · (d) IV only  
<sub>✅ Seen in a prep list · Source: GATE CS 2009: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q48.** GATE CS 1991: Any implementation of a critical section requires the use of an indivisible machine instruction such as test-and-set. *(True / False)*  
<sub>✅ Seen in a prep list · Source: GATE CS 1991: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q49.** GATE CS 1991: The use of monitors ensures that no dead-locks will be caused. *(True / False)*  
<sub>✅ Seen in a prep list · Source: GATE CS 1991: examside (questions.examside.com): GATE CSE "Synchronization and Concurrency" question page with answer · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#gate)</sub>

**Q50.** In Peterson's solution someone swaps the first two entry lines, so each process does turn = j; and THEN flag[i] = true; (the while loop is unchanged). What happens?  
(a) Still correct · (b) Mutual exclusion can be violated · (c) Deadlock becomes possible · (d) Only bounded waiting is lost  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes.

**Q51.** Strict alternation (a single turn variable) violates mutual exclusion. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#turn)</sub>

**Q52.** Peterson's solution works for any number of processes. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q53.** Peterson's solution uses busy waiting. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#peterson)</sub>

**Q54.** The basic test-and-set spinlock guarantees that processes enter in FIFO order. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q55.** Disabling interrupts is a correct critical-section solution on a multi-core system. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#spinlock)</sub>

**Q56.** A signal on a condition variable is remembered if no process is waiting, just like a semaphore. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#cv-vs-sem)</sub>

**Q57.** Only one process can be active inside a monitor at any time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/21-peterson-solution-monitors/#monitor)</sub>

