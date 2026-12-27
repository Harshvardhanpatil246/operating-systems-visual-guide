# Lesson 4 Question Bank: System Calls

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is a system call?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#what)</sub>

**Q2.** What is the role of system calls in an operating system?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#what)</sub>

**Q3.** What are Trap and Trapdoor?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q53) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q4.** What is a trap (software interrupt) in the context of system calls?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q5.** What is a register, and why is it used in a system call?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q6.** What is the system call table?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q7.** What is an API? Give two examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q8.** What is a file descriptor?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example)</sub>

**Q9.** What does the fork system call do (one line)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q10.** What does the exec system call do?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** Why do we need system calls?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why)</sub>

**Q12.** Why can't a user program access hardware directly?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why)</sub>

**Q13.** Explain step by step how a system call works.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q14.** Why is a system call slower than a normal function call?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q15.** Why does the kernel check every system call before doing the work?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q16.** Why do programmers use library functions instead of making system calls directly?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q17.** Why does printf usually collect text in a buffer instead of making a system call for every character?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q18.** Does every system call cause a context switch? Explain.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q19.** What two benefits do system calls give the operating system and the programmer?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to code you write daily.

**Q20.** A Python script opens notes.txt, reads it and prints it. Which system calls does it make, in order?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example)</sub>

**Q21.** You write printf("Hello") in C. What happens until the text appears on the screen?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q22.** Your program gets "Permission denied" when opening /etc/shadow on Linux. What happened, in system call terms?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why)</sub>

**Q23.** A Java program reads a 1 GB file one byte at a time and is very slow. Why, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example)</sub>

**Q24.** You type ls in a Linux terminal. Which kinds of system calls are involved (at a high level)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q25.** A program on a Linux server seems stuck. Which tool can show what system call it is waiting on?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example)</sub>

**Q26.** On Windows, which API function would you use to start a new program? What is the Unix equivalent?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q27.** Two programs need to send data to each other on the same machine. Which type of system call do they use? Give examples.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q28.** Your program crashes with "Too many open files". What does this tell you?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#relevance)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q29.** System call vs normal function call?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#differences)</sub>

**Q30.** API (library function) vs system call?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q31.** Mode switch vs context switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q32.** Software interrupt (trap) vs hardware interrupt?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#gate)</sub>

**Q33.** fork vs exec?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q34.** printf vs write?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q35.** Unix fork + exec vs Windows CreateProcess?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What is a system call?".

**Q36.** Name the five types of system calls.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q37.** Is printf a system call?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q38.** Which system call creates a new process in Unix/Linux?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q39.** What happens when a system call fails?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#relevance)</sub>

**Q40.** Which mode does the kernel code of a system call run in?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q41.** Which type of system call is getpid? And pipe?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q42.** What does the open system call return on success?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#example)</sub>

**Q43.** Can one library function make more than one system call?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q44.** A system call is used by a program to:  
(a) Call another function in the same program · (b) Request a service from the operating system kernel · (c) Compile source code · (d) Connect two computers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#what)</sub>

**Q45.** During a system call, the CPU switches from:  
(a) Kernel mode to user mode · (b) User mode to kernel mode · (c) Real mode to virtual mode · (d) It does not switch  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q46.** Which system call is used to create a new process in Unix?  
(a) exec() · (b) fork() · (c) open() · (d) pipe()  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q47.** getpid() belongs to which category of system calls?  
(a) Process control · (b) File management · (c) Information maintenance · (d) Communication  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q48.** pipe() is an example of which type of system call?  
(a) Device management · (b) Communication · (c) File management · (d) Information maintenance  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q49.** Which of these is a C library function and NOT a system call?  
(a) write · (b) fork · (c) printf · (d) read  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q50.** The Windows API function equivalent to Unix fork() + exec() is:  
(a) CreateFile() · (b) CreateProcess() · (c) ExitProcess() · (d) CreatePipe()  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q51.** Compared with a normal function call, a system call is generally:  
(a) Faster, because the kernel is optimised · (b) Slower, because of the mode switch and checks · (c) Exactly the same speed · (d) Only used in Windows  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#differences)</sub>

**Q52.** A system call is implemented using a:  
(a) Hardware interrupt from a device · (b) Software interrupt (trap) · (c) Page fault only · (d) DMA transfer  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#gate)</sub>

**Q53.** Which is NOT a standard method of passing parameters to a system call?  
(a) In registers · (b) In a block in memory, with its address in a register · (c) On the stack · (d) By sending an email to the kernel  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q54.** printf is a system call. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q55.** A system call is exactly the same as a normal function call. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#differences)</sub>

**Q56.** User programs can access hardware directly in user mode. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#why)</sub>

**Q57.** Every system call causes a context switch. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

**Q58.** Windows has a system call named fork, exactly like Unix. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#types)</sub>

**Q59.** One library function can make several system calls. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#api)</sub>

**Q60.** The kernel part of a system call runs in kernel mode. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/04-system-calls/#how)</sub>

