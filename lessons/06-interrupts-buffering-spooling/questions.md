# Lesson 6 Question Bank: Interrupts, Buffering and Spooling

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What are interrupts?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q34) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q2.** What is the role of interrupts in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q3.** What is an Interrupt Service Routine (ISR)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q4.** What is the interrupt vector table?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q5.** What is polling?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q6.** What is a trap?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q53, "What are Trap and Trapdoor?": trap part) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q7.** What is an exception (in the context of interrupts)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q8.** What is a buffer?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q9.** How do you define spooling in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q10.** What is spooling? What is its full form?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q32) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q11.** What is caching?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q31) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q12.** What is DMA (Direct Memory Access)? (one line)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q13.** Why are interrupts better than polling for devices like a keyboard?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q14.** How does the OS handle interrupt-driven I/O?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q15.** Why does the CPU save its state before running the ISR?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q16.** Why does the CPU finish the current instruction before handling an interrupt?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q17.** Why is the timer interrupt needed for multitasking?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer)</sub>

**Q18.** Why is buffering needed?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q19.** Why is spooling used for printers?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q20.** Why is double buffering better than single buffering?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q21.** How does caching improve system performance?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to things you use daily.

**Q22.** You press "A" while Chrome is running. Explain what happens inside the CPU and OS.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q23.** YouTube shows a spinning "buffering…" circle. What is actually happening?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q24.** Five employees print at the same time on one office printer. How does the OS handle it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q25.** Your program has an infinite loop, but you can still open Task Manager and kill it. Which OS feature makes this possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer)</sub>

**Q26.** A C program divides a number by zero and crashes. Which type of interrupt is this and who handles it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q27.** Your Python code calls open("notes.txt"). Which type of interrupt is involved?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q28.** You copy a 2 GB movie to a pen drive and keep browsing smoothly. Which concepts help here?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#example)</sub>

**Q29.** Your C program's printf output appears late, only when the program ends. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#relevance)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q30.** Polling vs interrupts.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q31.** Hardware interrupt vs software interrupt.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q32.** Buffering vs spooling.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q33.** Buffer vs cache.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q34.** Spooling vs caching.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q35.** Single buffer vs double buffer.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q36.** Maskable vs non-maskable interrupt.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#gate)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What is an interrupt?".

**Q37.** What exactly does the CPU save when an interrupt comes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q38.** Is a system call an interrupt?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q39.** How does the OS get control back from a running program?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer)</sub>

**Q40.** Why is the spool kept on the disk and not in RAM?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q41.** Is polling ever better than interrupts?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q42.** Where can you see the spool on a Windows laptop?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q43.** SPOOL stands for:  
(a) Simultaneous Peripheral Operations On-Line · (b) Sequential Program Output On Line · (c) System Peripheral Output Overlap · (d) Simultaneous Processing Of Online Logs  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q44.** A system call made by a program is an example of a:  
(a) Hardware interrupt · (b) Software interrupt (trap) · (c) Timer interrupt · (d) Polling loop  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q45.** Which keeps a YouTube video playing smoothly when the network slows briefly?  
(a) Spooling · (b) Polling · (c) Buffering · (d) Booting  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

**Q46.** Spooling is most commonly associated with:  
(a) Keyboard · (b) Printer · (c) Mouse · (d) CPU registers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q47.** In polling, who checks whether a device needs service?  
(a) The device · (b) The CPU · (c) The printer · (d) The user  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q48.** The table that gives the address of the handler for each interrupt is the:  
(a) Page table · (b) Interrupt vector table · (c) Process table · (d) File allocation table  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q49.** Dividing a number by zero in a program causes a(n):  
(a) Hardware interrupt · (b) Exception · (c) Timer interrupt · (d) Spool  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q50.** Which of these is a hardware interrupt?  
(a) A system call · (b) Divide by zero · (c) Disk finished reading a block · (d) A function call in C  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q51.** Which interrupt lets the OS take the CPU back from a running process for time-sharing?  
(a) Keyboard interrupt · (b) Timer interrupt · (c) Printer interrupt · (d) Page fault  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#timer)</sub>

**Q52.** In spooling, waiting jobs are usually stored in:  
(a) CPU registers · (b) Cache memory · (c) Disk (secondary storage) · (d) ROM  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q53.** Buffering overlaps the I/O of a job with:  
(a) The computation of other jobs · (b) Its own computation · (c) Booting · (d) Page replacement  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#gate)</sub>

**Q54.** An interrupt that cannot be disabled by the CPU is called:  
(a) Maskable interrupt · (b) Non-maskable interrupt · (c) Software interrupt · (d) Vectored polling  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q55.** Polling wastes less CPU time than interrupts for a keyboard. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#what)</sub>

**Q56.** After handling an interrupt, the CPU restarts the interrupted program from the beginning. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#how)</sub>

**Q57.** The spool (print queue) is kept on the disk. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#spooling)</sub>

**Q58.** Buffering and caching are exactly the same thing. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#differences)</sub>

**Q59.** A timer tick is a hardware interrupt. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#types)</sub>

**Q60.** In double buffering, one buffer is filled while the other is being emptied. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/06-interrupts-buffering-spooling/#buffering)</sub>

