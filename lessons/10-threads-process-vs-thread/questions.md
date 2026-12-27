# Lesson 10 Question Bank: Threads, Process vs Thread, Multithreading

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is a thread?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q2.** What are threads and their types?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q3.** Why is a thread called a "lightweight process"?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q4.** Define multithreading and its benefits.  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q5) · also GeeksforGeeks: "Operating System Interview Questions" (Q5: benefits of multithreaded programming) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#benefits)</sub>

**Q5.** What is the difference between a single-threaded and a multithreaded process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q6.** What is the main thread?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q7.** What is concurrency?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q67) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q8.** What is parallelism?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q9.** What is a program counter, and why does each thread need its own?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q10.** What is a thread pool? (basic idea)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#example)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why do we need threads? Give one example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#why)</sub>

**Q12.** Why not use several processes instead of several threads inside Word?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#why)</sub>

**Q13.** Why does each thread need its own stack?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q14.** Why is switching between threads of the same process faster than switching between processes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q15.** Why can one bad thread crash the whole process?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q16.** Why is shared data between threads dangerous?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q17.** Does multithreading make a program faster on a single-core CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q18.** Why does a blocking call in a user-level thread block the whole process?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>


## C. Process vs thread, shared vs own (🔴 most asked)

Practise saying these differences out loud.

**Q19.** What is the difference between a process and a thread?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q4) · also GeeksforGeeks: "Operating System Interview Questions" (Q4) · placementpreparation.io: Capgemini interview questions · placementpreparation.io: Cognizant GenC interview questions · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q20.** What do threads of the same process share?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q21.** What does each thread have of its own?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q22.** How do two processes communicate, and how do two threads of one process communicate?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q23.** What is the difference between multithreading and multitasking?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q61) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#benefits)</sub>

**Q24.** What is the difference between a user-level thread and a kernel-level thread?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q60) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q25.** Concurrency vs parallelism: explain with an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q26.** Name the three multithreading models.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>


## D. Scenario questions

Interviewers like "what would happen if…" questions. Think, then answer.

**Q27.** A bank web server must serve 1,000 customers at once. Processes or threads? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#example)</sub>

**Q28.** Your Android app freezes while downloading a file. What is the likely cause and fix?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#why)</sub>

**Q29.** Google Chrome runs web pages in separate processes rather than only separate threads. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q30.** Two threads both add 1 to a shared counter 1,000 times. The final value is less than 2,000. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q31.** You run 4 heavy calculation threads on a quad-core laptop and on a single-core laptop. What differs?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q32.** A program uses many-to-one user threads. One thread reads a large file from disk. What happens to the other threads?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q33.** In a multithreaded process, thread 3 accesses an invalid memory address. What happens to threads 1 and 2?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q34.** In Java you call t.run() instead of t.start(). What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#code)</sub>


## E. Interview follow-ups and practical

Questions that come right after "process vs thread".

**Q35.** How do you create a thread in Java, and which way is better?  
<sub>✅ Seen in a prep list · Source: heynatively: Wipro technical interview guide (Java). Note: that page says its questions are common example types written by the site, not real Wipro questions · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#code)</sub>

**Q36.** How do you create a thread in Python?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#code)</sub>

**Q37.** Can multithreading have disadvantages?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#benefits)</sub>

**Q38.** Give one real example of separate processes and one of threads inside a process.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q39.** Explain process vs thread using an analogy.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#interview)</sub>

**Q40.** What is a TCB?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#gate)</sub>


## F. MCQs: placement-test style

Click an option. TCS NQT / IBPS SO pattern.

**Q41.** Which of the following is NOT shared by threads of the same process?  
(a) Code section · (b) Global variables · (c) Stack · (d) Open files  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q42.** Which of these does each thread have its own copy of?  
(a) Heap · (b) Program counter · (c) Code · (d) Open files  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q43.** A thread is also called a:  
(a) Heavyweight process · (b) Lightweight process · (c) Daemon · (d) Kernel  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q44.** Compared to process creation, thread creation is:  
(a) Slower · (b) Faster · (c) Same speed · (d) Not possible without a new process  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q45.** Threads of the same process communicate mainly through:  
(a) Pipes only · (b) Shared memory of the process · (c) Network sockets only · (d) They cannot communicate  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q46.** In the many-to-one model, if one thread makes a blocking system call:  
(a) Only that thread blocks · (b) The entire process blocks · (c) The kernel creates a new thread · (d) Other threads move to another core  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q47.** Which threads are managed directly by the operating system kernel?  
(a) User-level threads · (b) Kernel-level threads · (c) Green threads · (d) None  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q48.** Running two tasks at the exact same instant on two different CPU cores is called:  
(a) Concurrency · (b) Parallelism · (c) Context switching · (d) Spooling  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q49.** Which is NOT a benefit of multithreading?  
(a) Responsiveness · (b) Resource sharing · (c) Complete crash isolation between threads · (d) Use of multiple cores  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#benefits)</sub>

**Q50.** The model in which each user thread maps to its own kernel thread is:  
(a) Many-to-one · (b) One-to-one · (c) Many-to-many · (d) One-to-many  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q51.** Switching between user-level threads of the same process:  
(a) Needs a switch to kernel mode · (b) Does not need the kernel · (c) Needs a new PCB · (d) Is slower than a process switch  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#gate)</sub>

**Q52.** Which model cannot use multiple processors for one process?  
(a) One-to-one · (b) Many-to-many · (c) Many-to-one · (d) All can  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q53.** Threads of the same process share the same stack. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q54.** Threads of the same process share global variables. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#share)</sub>

**Q55.** If one thread crashes, the other threads of that process are always safe. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q56.** Every process has at least one thread. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#what)</sub>

**Q57.** Parallelism is possible on a single-core CPU. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#concurrency)</sub>

**Q58.** The kernel knows about user-level threads and schedules each one. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#types)</sub>

**Q59.** Every Chrome tab is just a thread inside one Chrome process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

**Q60.** Two processes can directly read each other's memory without the OS. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/10-threads-process-vs-thread/#compare)</sub>

