# Lesson 3 Question Bank: Kernel, Shell, User Mode vs Kernel Mode

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 62 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is a kernel?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#kernel)</sub>

**Q2.** What is the purpose of a kernel in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#kernel)</sub>

**Q3.** What is a shell?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q4.** What is a CLI shell and what is a GUI shell? Give examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q5.** What is user mode?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q6.** What is kernel mode?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q7.** What is the mode bit?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q8.** What is a privileged instruction? Give 3 examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q9.** What is a monolithic kernel?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q10.** What is a microkernel?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q11.** What is a hybrid kernel? Give examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q12.** Why do we need dual-mode operation (user mode and kernel mode)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q13.** Why must the kernel always stay in RAM?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#kernel)</sub>

**Q14.** Why do we need a shell if the kernel already does all the work?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q15.** Why is "setting the timer" a privileged instruction?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q16.** Why must the instruction that makes a system call (the trap) work in user mode?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q17.** Why does a crash in a kernel-mode driver crash the whole OS, while an app crash does not?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#crash)</sub>

**Q18.** Why is a monolithic kernel faster than a microkernel?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q19.** Why is a microkernel considered more reliable and secure?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q20.** What is the role of system calls in an operating system? (first look)  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to things you use daily.

**Q21.** Explain, step by step, what happens in user mode and kernel mode when you press Ctrl+S in Notepad.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#example)</sub>

**Q22.** You type "mkdir projects" in a Linux terminal. Who does what?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q23.** A game crashes, but Chrome and Spotify keep running. Which OS feature made this possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#crash)</sub>

**Q24.** After a graphics driver update, Windows shows a blue screen and restarts. Explain why.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#crash)</sub>

**Q25.** In July 2024, a faulty CrowdStrike update crashed millions of Windows PCs. Why could one update cause so much damage?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#example)</sub>

**Q26.** Your C program prints "Segmentation fault" and stops, but the rest of Linux keeps working. What happened?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#relevance)</sub>

**Q27.** A car company wants an OS for its dashboard where a crashing driver must never stop the whole system. Which kernel design fits, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q28.** You open Windows Terminal and run PowerShell. Which one is the terminal and which one is the shell?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q29.** What is the difference between a monolithic kernel and a microkernel?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q30.** What is a microkernel, and how does it differ from a monolithic kernel?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q31.** What is the difference between an operating system and a kernel?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q49) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#differences)</sub>

**Q32.** Kernel vs shell.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#differences)</sub>

**Q33.** User mode vs kernel mode: give 4 differences.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#differences)</sub>

**Q34.** Terminal vs shell.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q35.** Monolithic vs hybrid kernel: one difference and one example of each.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What is a kernel?".

**Q36.** Write about the monolithic kernel.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q47) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q37.** Is the shell part of the kernel?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q38.** Which type of kernel does Linux use? And Windows?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q39.** In which three ways can the CPU switch from user mode to kernel mode?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q40.** What happens if a user program tries to run a privileged instruction?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q41.** Linux lets you load drivers while it runs. Does that make it a microkernel?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q42.** Do all device drivers run in kernel mode?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#crash)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q43.** The core part of the OS that always stays in memory is the:  
(a) Shell · (b) Kernel · (c) Compiler · (d) File Explorer  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#kernel)</sub>

**Q44.** Which of these is a shell?  
(a) Linux kernel · (b) bash · (c) Device driver · (d) BIOS  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q45.** In the textbook convention, mode bit = 1 means:  
(a) Kernel mode · (b) User mode · (c) Boot mode · (d) Interrupt mode  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q46.** Which instruction should be privileged?  
(a) Add two registers · (b) Read the time of day · (c) Set the value of the timer · (d) Call a library function  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q47.** A user program requests a service from the kernel using a:  
(a) Device driver · (b) System call · (c) Shell script · (d) Compiler  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q48.** Linux uses which type of kernel?  
(a) Microkernel · (b) Monolithic · (c) Exokernel · (d) Nanokernel  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q49.** Which is an example of a microkernel-based OS?  
(a) Linux · (b) QNX · (c) Windows 11 · (d) Android  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q50.** The Windows NT kernel is usually classified as:  
(a) Monolithic · (b) Microkernel · (c) Hybrid · (d) Exokernel  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q51.** In a microkernel, device drivers usually run in:  
(a) Kernel mode · (b) User mode · (c) BIOS · (d) The shell  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q52.** Main disadvantage of a microkernel compared with a monolithic kernel:  
(a) Less secure · (b) Slower due to message passing · (c) Larger kernel size · (d) Cannot run drivers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q53.** Which of the following can safely be executed in user mode?  
(a) Turn off interrupts · (b) Set the timer · (c) Read the clock · (d) Access an I/O device directly  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#gate)</sub>

**Q54.** A trap is best described as:  
(a) A hardware interrupt from the keyboard · (b) A software-generated interrupt caused by an error or a system call · (c) A type of shell · (d) A memory chip  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q55.** The shell and the kernel are the same thing. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q56.** The shell runs in user mode. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#shell)</sub>

**Q57.** Linux is a microkernel. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q58.** A microkernel is usually faster than a monolithic kernel. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

**Q59.** A user-mode program can turn off interrupts. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#modes)</sub>

**Q60.** If one app crashes in user mode, the whole OS must restart. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#crash)</sub>

**Q61.** The kernel is loaded into RAM at boot and stays there until shutdown. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#kernel)</sub>

**Q62.** Android is built on a monolithic kernel. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/03-kernel-shell-user-kernel-mode/#types)</sub>

