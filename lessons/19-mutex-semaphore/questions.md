# Lesson 19 Question Bank: Mutex and Semaphore

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What are semaphores, and why are they used?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q2.** What is the difference between a mutex and a semaphore?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers"; also placementpreparation.io: Deloitte interview questions page (Operating Systems topic lists "semaphores, mutex locks") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q3.** What are semaphores, and how are they used in process synchronization?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q4.** What is mutual exclusion, and why is it important in process synchronization?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#mutex)</sub>

**Q5.** What is a mutex?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#mutex)</sub>

**Q6.** What are wait() and signal()? What are P and V?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q7.** What is the difference between a binary semaphore and a counting semaphore?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting)</sub>

**Q8.** What is busy waiting? What is a spinlock?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q9.** What is a critical section, and how do a mutex and a semaphore protect it?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q58 "What is a Critical Section?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#mutex)</sub>

**Q10.** Name the synchronization techniques.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q59 "Name the Synchronization Techniques.") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why must wait() and signal() be atomic?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q12.** What does "ownership" of a mutex mean, and why does it matter?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#mutex)</sub>

**Q13.** What are the advantages and drawbacks of semaphores?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q38 advantages, Q62 drawbacks) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q14.** Spinlock vs blocking (sleeping) lock: which is better, and when?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q15.** Explain the two textbook definitions of wait() and signal().  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q16.** In the blocking implementation, what does a negative semaphore value mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q17.** How do you use a semaphore so that statement B in P2 runs only after statement A in P1?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering)</sub>

**Q18.** Why can't a mutex be used for ordering ("B after A") like a semaphore can?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering)</sub>

**Q19.** What happens if a non-recursive mutex is locked more than once (by the same thread)?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q99) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#interview)</sub>

**Q20.** How does the OS implement fairness in semaphore-based synchronization to avoid starvation?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q63) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#interview)</sub>


## C. Mutex vs semaphore: comparisons

The most asked area. Learn the ownership point perfectly.

**Q21.** Is a binary semaphore the same as a mutex?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q22.** Compare mutex, binary semaphore and counting semaphore on: values, ownership, how many at once, purpose.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q23.** When would you choose a counting semaphore instead of a mutex? Give two examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting)</sub>

**Q24.** Give one real-life analogy each for a mutex, a counting semaphore and a signalling semaphore.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q25.** Name the mutex and semaphore tools in Java, Python and C (POSIX).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#relevance)</sub>


## D. Numericals (final value and blocked processes)

Final value = initial − (number of P) + (number of V). Blocked count uses the blocking version unless the question says otherwise. Every answer was checked with a simulator and by hand.

**Q26.** GATE CS 1992. At a particular time of computation, the value of a counting semaphore is 7. Then 20 P operations and 15 V operations were completed on this semaphore. The resulting value of the semaphore is:  
(a) 42 · (b) 2 · (c) 7 · (d) 12  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1992 (answer B); also GATE Overflow Q564 (accepted answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q27.** GATE CS 1998. A counting semaphore was initialized to 10. Then 6 P (wait) operations and 4 V (signal) operations were completed on this semaphore. The resulting value of the semaphore is:  
(a) 0 · (b) 8 · (c) 10 · (d) 12  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1998 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q28.** GATE CS 2016. Consider a non-negative counting semaphore S. The operation P(S) decrements S, and V(S) increments S. During an execution, 20 P(S) operations and 12 V(S) operations are issued in some order. The largest initial value of S for which at least one P(S) operation will remain blocked is ___  
<sub>✅ Seen in a prep list · Source: Testbook: GATE CS 2016 Official Paper Shift 2 question page (answer 7); listed as GATE CSE 2016 Set 2 on examside · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q29.** At a particular time of computation, the value of a counting semaphore is 7. Then 20 P operation and x V operations were completed on this semaphore. If the final value of the semaphore is 5, x will be  
(a) 18 · (b) 22 · (c) 15 · (d) 13  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q30.** A counting semaphore was initialized to 8. Then 12 P (wait) operations and 7 V (signal) operations were completed on this semaphore. The resulting value of semaphore is -  
(a) 4 · (b) 3 · (c) 1 · (d) 5  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q31.** A counting semaphore is initialized to 8. 3 wait() operations and 4 signal() operations are applied. Find the current value of semaphore variable.  
(a) 9 · (b) 5 · (c) 1 · (d) 4  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q32.** At a particular time of computation, the value of a counting semaphore is 10. Then 12 P operations and "x" V operations were performed on this semaphore. If the final value of semaphore is 7, x will be:  
(a) 8 · (b) 9 · (c) 10 · (d) 11  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q33.** A counting semaphore S = 3 guards 3 printers. P1, P2, P3, P4, P5 call wait(S) in that order; then P1 and P2 call signal(S). Using the blocking version, give S after every operation and the waiting queue at the end of the 5 waits.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting)</sub>

**Q34.** S = 2. Five different processes each call wait(S); nobody calls signal(S). (a) Blocking version: final S and number blocked? (b) Busy-waiting version: final S and number stuck?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q35.** A counting semaphore is initialised to 4. Then 9 P operations (each by a different process) and 3 V operations are done. (a) Final value (blocking version)? (b) How many processes are blocked? (c) Busy-waiting version, with all P's first: final S and number still spinning?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q36.** A semaphore (blocking version) starts at 5. Eight different processes call wait() and then two signal() operations are done. How many processes are still blocked?  
(a) 0 · (b) 1 · (c) 2 · (d) 3  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>

**Q37.** A binary semaphore mutex = 1. P1, P2 and P3 call wait(mutex) in that order, then P1 calls signal(mutex). Blocking version: what is the value of mutex now, and who is still waiting?  
(a) 0, nobody · (b) −1, P3 · (c) −2, P2 and P3 · (d) 1, nobody  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting)</sub>

**Q38.** The value of a counting semaphore goes from 10 to 7. Which operations could have done this?  
(a) 3 V operations · (b) 3 P operations · (c) 5 V and 2 P operations · (d) 2 V and 6 P operations  
<sub>✅ Seen in a prep list · Source: Testbook: "Binary Semaphores MCQ Quiz" page (Question 11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#numerical)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q39.** A website allows at most 3 file downloads at the same time. Which tool, which starting value? What happens to the 4th user? Should waiting users spin or sleep?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#counting)</sub>

**Q40.** P1 prints "Hello", P2 prints "World". Make sure "Hello" is always printed first, using one semaphore. What goes wrong if S starts at 1?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering)</sub>

**Q41.** A programmer uses a semaphore initialised to 0 for mutual exclusion around a critical section. What happens? What about one initialised to 2?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering)</sub>

**Q42.** Two processes use two semaphores S and Q (both 1). P0 does wait(S); wait(Q). P1 does wait(Q); wait(S). What can go wrong?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#interview)</sub>

**Q43.** In Java, why should unlock() be placed in a finally block?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#relevance)</sub>

**Q44.** Can any thread release a lock in Python and Java? Compare threading.Lock, RLock and ReentrantLock.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#relevance)</sub>

**Q45.** What is priority inversion, and how does it relate to locks?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#interview)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q46.** The two atomic operations permitted on semaphores are ___ and ___.  
(a) wait, stop · (b) wait, hold · (c) hold, signal · (d) wait, signal  
<sub>✅ Seen in a prep list · Source: Testbook: "Binary Semaphores MCQ Quiz" page (Question 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q47.** To allow only one process into its critical section, a binary semaphore is initialized to:  
(a) 0 · (b) 1 · (c) 2 · (d) 3  
<sub>✅ Seen in a prep list · Source: Testbook: "Binary Semaphores MCQ Quiz" page (Question 8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#ordering)</sub>

**Q48.** Which operation typically increases a semaphore and can wake a waiting thread?  
(a) wait() · (b) signal() · (c) sleep() · (d) block()  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q49.** Which synchronization mechanism uses a counter?  
(a) Semaphore · (b) Mutex · (c) Pipe · (d) Register  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q50.** Semaphores are used to solve the problem of:  
(a) Mutual exclusion only · (b) Process synchronization only · (c) Deadlock detection and recovery · (d) Both mutual exclusion and process synchronization  
<sub>✅ Seen in a prep list · Source: Testbook: "Counting Semaphores MCQ Quiz" page (Question 5; the page has a fifth option "both (1) and (2)", which is the keyed answer) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#semaphore)</sub>

**Q51.** Which statements about semaphores are correct? I: Counting semaphores can represent multiple instances of a resource. II: Binary semaphores can enforce mutual exclusion. III: Wrong ordering of semaphore operations can cause deadlock. IV: Semaphores guarantee freedom from starvation.  
(a) I, II and III only · (b) I and IV only · (c) II, III and IV only · (d) I, II, III and IV  
<sub>✅ Seen in a prep list · Source: Testbook: "Binary Semaphores MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#interview)</sub>

**Q52.** Which statement is TRUE?  
(a) Any thread can unlock a mutex, even if another thread locked it · (b) A semaphore has an owner, just like a mutex · (c) A counting semaphore initialised to N lets up to N processes use a resource at the same time · (d) wait(S) increases the value of S  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#differences)</sub>

**Q53.** In the blocking (waiting-queue) implementation, the value of a semaphore S is −3. This means:  
(a) 3 resources are free · (b) 3 processes are waiting on S · (c) The semaphore is broken · (d) 3 processes are inside the critical section  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q54.** Busy waiting is best described as:  
(a) A process sleeping in a queue until it is woken · (b) A process repeatedly checking a condition while using the CPU · (c) A process waiting for I/O to finish · (d) A process waiting in the ready queue  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>

**Q55.** A spinlock is most suitable when:  
(a) The critical section is long and there is one CPU · (b) The critical section is very short and there are multiple cores · (c) Processes must run in a fixed order · (d) There are many identical resources  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#twodefs)</sub>


## G. GATE / Govt corner

Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q56.** GATE CS 1990. Semaphore operations are atomic because they are implemented within the OS __________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1990 (fill in the blank; answer "Kernel") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#gate)</sub>

**Q57.** GATE CS 1997. Each process Pi, i = 1…9 is coded as: Repeat P(mutex) { critical section } V(mutex) Forever. The code for P10 is identical except that it uses V(mutex) in place of P(mutex). What is the largest number of processes that can be inside the critical section at any moment?  
(a) 1 · (b) 2 · (c) 3 · (d) None of the above  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1997 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#gate)</sub>

**Q58.** GATE CS 2013. A shared variable x, initialized to zero, is operated on by four concurrent processes W, X, Y, Z as follows. Each of the processes W and X reads x from memory, increments by one, stores it to memory, and then terminates. Each of the processes Y and Z reads x from memory, decrements by two, stores it to memory, and then terminates. Each process before reading x invokes the P operation (i.e., wait) on a counting semaphore S and invokes the V operation (i.e., signal) on the semaphore S after storing x to memory. Semaphore S is initialized to two. What is the maximum possible value of x after all processes complete execution?  
(a) -2 · (b) -1 · (c) 1 · (d) 2  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2013 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#gate)</sub>

**Q59.** GATE CS 2023. incr() { wait(s); X = X+1; signal(s); } and decr() { wait(s); X = X-1; signal(s); }. There are 5 threads each invoking incr once, and 3 threads each invoking decr once, on the same shared variable X. The initial value of X is 10. I-1: s is a binary semaphore initialized to 1. I-2: s is a counting semaphore initialized to 2. Let V1, V2 be the values of X at the end of execution of all the threads with implementations I-1, I-2, respectively. Which one of the following choices corresponds to the minimum possible values of V1, V2, respectively?  
(a) 15, 7 · (b) 7, 7 · (c) 12, 7 · (d) 12, 8  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2023 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#gate)</sub>

**Q60.** GATE CS 2021 (Set 1), multiple correct. S is a semaphore initialized to 5 and counter is a shared variable initialized to 0; the increment is not atomic. void parop(void) { wait(S); wait(S); counter++; signal(S); signal(S); }. If five threads execute parop concurrently, which are possible? (A) There is a deadlock involving all the threads. (B) The value of counter is 5 after all the threads successfully complete the execution of parop. (C) The value of counter is 1 after all the threads successfully complete the execution of parop. (D) The value of counter is 0 after all the threads successfully complete the execution of parop.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2021 Set 1 (answer A, B, C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/19-mutex-semaphore/#gate)</sub>

