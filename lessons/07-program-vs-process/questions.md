# Lesson 7 Question Bank: Program vs Process, Process Memory Layout

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is a process in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q2.** What is a process and what is a process table?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>

**Q3.** What is a program?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q4.** What is a PID?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>

**Q5.** What are the sections of a process in memory?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q6.** What is the stack section used for?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q7.** What is the heap section used for?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q8.** What is stored in the text and data sections?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q9.** What is a stack overflow?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q10.** What is a stack frame?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why is a program called passive and a process called active?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q12.** Why does the OS need the idea of a "process" at all? Why not just run programs?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q13.** Why does the OS save the program counter and registers of a process?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>

**Q14.** Why does each process get its own memory?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#many)</sub>

**Q15.** Why do the stack and heap grow towards each other?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q16.** Why is the text section usually read-only?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q17.** Why is stack memory freed automatically but heap memory is not?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>

**Q18.** Why does infinite recursion cause a stack overflow and not a heap problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q19.** Why does closing an app not delete the app?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to apps you use daily.

**Q20.** Explain what happens, from program to process, when you double-click Chrome.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q21.** Task Manager shows chrome.exe five times. Is Chrome installed five times?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

**Q22.** You run the same Python script in two terminals. How many programs and processes are there?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#many)</sub>

**Q23.** Your recursive function in a coding test crashes with StackOverflowError (Java) or a segmentation fault (C). What do you check first?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q24.** A C program's memory use keeps growing the longer it runs, until it slows down. What is a likely cause?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>

**Q25.** You declare a very large array as a local variable inside a function and the program crashes immediately. Why, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q26.** VS Code is "Not responding". How do you stop just that app on Windows and on a Linux server?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

**Q27.** In Java, where do int x = 5 (inside a method) and new Student() live?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>

**Q28.** Spotify is paused by the OS to let Chrome run, then continues the song exactly where it stopped. What made that possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q29.** Write the difference between a program and a process.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q54) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#differences)</sub>

**Q30.** Stack vs heap.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#differences)</sub>

**Q31.** Data section vs heap.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q32.** Global variable vs local variable: where is each stored?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q33.** Stack overflow vs memory leak.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q34.** Ending a process vs uninstalling a program.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What is a process?".

**Q35.** Is a process stored on the disk or in RAM?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q36.** Can one program have more than one process?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#many)</sub>

**Q37.** Which system calls create a process on Linux and on Windows?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q38.** How can a program find out its own PID?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

**Q39.** How do you list processes on Windows and Linux?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

**Q40.** Where does the OS keep all the information about a process? (one line)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>

**Q41.** Who frees heap memory in C, and who frees it in Java?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q42.** A process is best described as:  
(a) A program stored on the hard disk · (b) A program in execution · (c) A compiled source file · (d) A part of the CPU  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q43.** A program is a ______ entity, while a process is an ______ entity.  
(a) active, passive · (b) passive, active · (c) active, active · (d) passive, passive  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q44.** Local variables of a function are stored in the:  
(a) Text section · (b) Data section · (c) Heap · (d) Stack  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q45.** Memory allocated with malloc() in C comes from the:  
(a) Stack · (b) Heap · (c) Text section · (d) Registers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q46.** Global and static variables are stored in the:  
(a) Stack · (b) Heap · (c) Data section · (d) Text section  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q47.** The executable instructions of a process are in the:  
(a) Text section · (b) Heap · (c) Stack · (d) Data section  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q48.** Infinite recursion in a program most likely causes:  
(a) Heap overflow · (b) Deadlock · (c) Stack overflow · (d) Page fault  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q49.** In the usual layout, the stack and the heap:  
(a) Both grow upward · (b) Both grow downward · (c) Grow towards each other · (d) Have fixed sizes  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q50.** Which of these is NOT part of a process?  
(a) Program counter value · (b) Process ID · (c) Its own memory (stack, heap) · (d) The compiler that built it  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#contents)</sub>

**Q51.** Memory that is allocated on the heap but never freed is called a:  
(a) Stack overflow · (b) Memory leak · (c) Page fault · (d) Deadlock  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>

**Q52.** Uninitialized global and static variables in C are stored in the:  
(a) Text segment · (b) BSS segment · (c) Stack · (d) Heap  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#gate)</sub>

**Q53.** A stack frame is also called a(n):  
(a) Page table · (b) Activation record · (c) Process control block · (d) Interrupt vector  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q54.** A program and a process are the same thing. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#what)</sub>

**Q55.** One program can be running as several processes at the same time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#many)</sub>

**Q56.** Global variables are stored on the stack. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#layout)</sub>

**Q57.** Stack memory is freed automatically when a function returns. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#grow)</sub>

**Q58.** A stack overflow happens when the heap is full. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#overflow)</sub>

**Q59.** Ending a process in Task Manager deletes the program from the disk. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

**Q60.** A process keeps the same PID every time you start the program. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/07-program-vs-process/#example)</sub>

