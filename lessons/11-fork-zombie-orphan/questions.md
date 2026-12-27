# Lesson 11 Question Bank: fork(), Zombie and Orphan Processes

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 61 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is fork()?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q2.** What does fork() return in the parent, in the child, and on failure?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q3.** What are a parent process and a child process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#what)</sub>

**Q4.** What is a process tree? Which process is at the top on Linux?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#what)</sub>

**Q5.** What is a zombie process?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q44) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q6.** What are orphan processes?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q45) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan)</sub>

**Q7.** What are orphan processes, and how do they occur?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan)</sub>

**Q8.** What does exec() do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q9.** What does wait() do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q10.** What does "reaping" a process mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>


## B. Concepts: the "why" and "how" questions

These check whether you really understand, not just memorised.

**Q11.** Why does fork() return 0 to the child and the child's PID to the parent?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q12.** After fork(), where does the child start running?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q13.** Do the parent and child share variables after fork()?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q14.** Why does a shell use fork() and then exec(), instead of only exec()?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q15.** Why does the kernel keep a zombie's entry instead of deleting it at once?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q16.** How can zombie processes be prevented?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q17.** Why are many zombie processes harmful, even though they use no CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q18.** Why doesn't an orphan process stay a zombie forever after it finishes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan)</sub>

**Q19.** Explain why n fork() calls in a row give 2ⁿ processes.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>


## C. Numericals: count the processes and prints

Asked in online MCQ tests and GATE. Draw the tree; count only the processes that exist when a line runs.

**Q20.** How many times is hello printed? fork(); printf("hello\n");  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q21.** How many times is hello printed? fork(); fork(); printf("hello\n"); Draw the tree.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q22.** How many times is hello printed with three fork() calls in a row followed by printf("hello\n")? How many child processes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q23.** What is printed? printf("A\n"); fork(); printf("B\n");  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q24.** How many times is "child" printed? if (fork() == 0) printf("child\n");  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q25.** What is printed? int x = 5; fork(); x = x + 1; printf("%d\n", x);  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q26.** How many times is "hi" printed? for (i = 0; i < 3; i++) { fork(); printf("hi\n"); }  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#gate)</sub>

**Q27.** How many processes are there in total, and how many times is X printed? fork() && fork(); printf("X\n");  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#gate)</sub>


## D. Real-world scenarios

Interviewers like to see you connect theory to real systems.

**Q28.** You type ls in a Linux terminal. Explain how the shell runs it using fork, exec and wait.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q29.** On a server, ps shows hundreds of processes marked &lt;defunct&gt;. What are they, what caused them, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q30.** A teammate tries "kill -9" on a zombie process, but it is still listed. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q31.** A program starts a child and exits immediately, while the child keeps running. What is the child now, and who is its parent?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan)</sub>

**Q32.** Your Python script starts many child processes with subprocess.Popen but never waits for them. What problem can appear?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#relevance)</sub>


## E. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q33.** What is the difference between a zombie process and an orphan process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#differences)</sub>

**Q34.** What is the difference between fork() and exec()?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#differences)</sub>

**Q35.** After fork(), what is the same and what is different between parent and child?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#differences)</sub>

**Q36.** How does process creation on Windows differ from Linux?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q37.** A process executes the code fork(); fork(); fork(); The total number of child processes created is:  
(a) 3 · (b) 4 · (c) 7 · (d) 8  
<sub>✅ Seen in a prep list · Source: GATE CS 2012 official paper (seen on Testbook's question page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q38.** After a successful fork(), the value returned in the child process is:  
(a) The child's PID · (b) The parent's PID · (c) 0 · (d) -1  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q39.** After a successful fork(), the value returned in the parent process is:  
(a) 0 · (b) The child's PID · (c) 1 · (d) The parent's own PID  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q40.** fork() returns -1 when:  
(a) The child finishes · (b) A child could not be created · (c) The parent finishes first · (d) exec() fails  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q41.** How many times is "hello" printed by: fork(); fork(); printf("hello\n");  
(a) 2 · (b) 3 · (c) 4 · (d) 8  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q42.** A program calls fork() 4 times in a row and then prints one line. How many times is the line printed?  
(a) 4 · (b) 8 · (c) 15 · (d) 16  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q43.** for (i = 0; i < n; i++) fork(); The total number of processes (including the original) is:  
(a) n · (b) 2n · (c) 2ⁿ · (d) 2ⁿ − 1  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q44.** printf("A\n"); fork(); printf("B\n"); How many lines are printed in total?  
(a) 2 · (b) 3 · (c) 4 · (d) 1  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q45.** A process that has finished but whose parent has not yet called wait() is called a:  
(a) Orphan process · (b) Zombie process · (c) Daemon process · (d) Child thread  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q46.** On Linux, an orphan process is adopted by:  
(a) The shell that started it · (b) Its sibling · (c) init / systemd (PID 1) or a subreaper · (d) Nobody; it is killed  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#orphan)</sub>

**Q47.** In the output of the ps command, a zombie process is shown with the state:  
(a) R · (b) S · (c) Z · (d) T  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q48.** Which call replaces the current program of a process with a new program, keeping the same PID?  
(a) fork() · (b) exec() · (c) wait() · (d) exit()  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q49.** Which call should a parent make to prevent its finished children from staying zombies?  
(a) fork() · (b) exec() · (c) wait() · (d) sleep()  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q50.** fork() && fork(); printf("X\n"); How many times is X printed?  
(a) 2 · (b) 3 · (c) 4 · (d) 1  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#gate)</sub>

**Q51.** for (i = 0; i < 3; i++) { fork(); printf("hi\n"); } How many times is "hi" printed?  
(a) 8 · (b) 6 · (c) 14 · (d) 7  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q52.** fork() returns the child's PID inside the child process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q53.** After fork(), the child starts running from the beginning of main(). *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q54.** If the child changes a variable after fork(), the parent sees the new value. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#fork)</sub>

**Q55.** Three fork() calls in a row create 8 child processes. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#count)</sub>

**Q56.** exec() creates a new process with a new PID. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q57.** A zombie process can be removed with kill -9. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q58.** An orphan process is a child whose parent has died while the child is still running. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#differences)</sub>

**Q59.** A zombie process still uses the CPU. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#zombie)</sub>

**Q60.** Windows creates processes using fork(). *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#exec)</sub>

**Q61.** On Linux, init (often systemd) has PID 1. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/11-fork-zombie-orphan/#what)</sub>

