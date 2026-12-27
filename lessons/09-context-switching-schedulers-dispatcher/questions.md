# Lesson 9 Question Bank: Context Switching, Schedulers and Dispatcher

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 63 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is context switching in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q1) and GeeksforGeeks: "Operating System Interview Questions" (Q48) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q2.** What is the "context" of a process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q3.** What is the role of a dispatcher in CPU scheduling? / What is a dispatcher?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q3) and GeeksforGeeks: "Operating System Interview Questions" (Q55) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q4.** Define the term dispatch latency.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q56) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q5.** What is a scheduler in an OS? Name the three types.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q6.** What is the long-term scheduler?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q7.** What is the short-term scheduler?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q8.** What is the medium-term scheduler?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q9.** What is the degree of multiprogramming?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q10.** What is a CPU-bound process and what is an I/O-bound process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>

**Q11.** What is swapping?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q12.** Why do we need context switching?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q13.** Why is context switching called pure overhead?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q14.** What happens if context switches happen too often?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q15.** Why does the size of the time slice matter for context switching?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q16.** Why must the program counter be saved during a context switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q17.** Why does the short-term scheduler have to be very fast?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q18.** Why can the long-term scheduler afford to be slow?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q19.** Why should the system have a good mix of CPU-bound and I/O-bound processes?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>

**Q20.** Why should the dispatcher be as fast as possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q21.** Why would the medium-term scheduler swap a process out?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to apps you use daily.

**Q22.** You are typing in VS Code while Spotify plays music on a single-core laptop. VS Code is waiting for your next key. What happens?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#example)</sub>

**Q23.** Chrome has used up its time slice. Which mechanism lets the OS take the CPU back?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#triggers)</sub>

**Q24.** Classify: (a) exporting a 4K video, (b) a text editor, (c) copying files to a pen drive, (d) compiling a big project.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>

**Q25.** A server creates thousands of threads, and CPU usage is high but little real work is done. What could be one OS-level reason?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#relevance)</sub>

**Q26.** Your laptop's RAM is almost full and one program has been idle for a long time. In textbook terms, which scheduler may move it to the disk, and what state is it in then?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q27.** At a college fest, a coordinator chooses the next performer, and a stage manager sets up the mic and says "go". Map these to OS parts.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q28.** Notepad calls write() to save a file and the write finishes immediately. Was there a context switch?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#triggers)</sub>

**Q29.** A batch system has admitted only I/O-bound jobs. What will you observe, and which scheduler should fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q30.** Long-term vs short-term vs medium-term scheduler.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>

**Q31.** Scheduler vs dispatcher.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>

**Q32.** Context switch vs mode switch.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>

**Q33.** CPU-bound vs I/O-bound process.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>

**Q34.** Job scheduler vs CPU scheduler: which state change does each one handle?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>

**Q35.** Dispatch latency vs context switch time: are they related?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#differences)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What is context switching?".

**Q36.** Where is the state of a process saved during a context switch?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q37.** What exactly is saved during a context switch?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q38.** What can trigger a context switch?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#triggers)</sub>

**Q39.** Which scheduler runs most frequently?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q40.** Which scheduler controls the degree of multiprogramming?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q41.** What are the three steps the dispatcher performs?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q42.** Is switching between threads cheaper than switching between processes? Why? (first look)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q43.** Name some algorithms the short-term scheduler can use.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q44.** Which scheduler controls the degree of multiprogramming?  
(a) Short-term scheduler · (b) Long-term scheduler · (c) Dispatcher · (d) Medium-term scheduler  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q45.** During a context switch, the state of the running process is saved in its:  
(a) Page table · (b) Ready queue · (c) Process Control Block (PCB) · (d) Swap space only  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q46.** Which of the following is NOT a job of the dispatcher?  
(a) Context switching · (b) Switching to user mode · (c) Jumping to the proper location in the user program · (d) Choosing which job from the disk is admitted into memory  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q47.** The short-term scheduler is also known as the:  
(a) Job scheduler · (b) CPU scheduler · (c) Swapper · (d) Spooler  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q48.** Which scheduler moves a process from the New state to the Ready state?  
(a) Short-term scheduler · (b) Medium-term scheduler · (c) Long-term scheduler · (d) Dispatcher  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q49.** Swapping processes out of memory and back in is done by the:  
(a) Long-term scheduler · (b) Medium-term scheduler · (c) Short-term scheduler · (d) Interrupt handler  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q50.** The time taken by the dispatcher to stop one process and start another is called:  
(a) Turnaround time · (b) Response time · (c) Dispatch latency · (d) Burst time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q51.** Context switching time is considered:  
(a) Useful CPU work · (b) Overhead · (c) I/O time · (d) Idle time of the disk  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q52.** Which scheduler is invoked most frequently?  
(a) Long-term · (b) Medium-term · (c) Short-term · (d) All equally  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q53.** A process that spends most of its time waiting for I/O is called:  
(a) CPU-bound · (b) I/O-bound · (c) Zombie · (d) Real-time  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>

**Q54.** In a time-sharing system, which scheduler is often absent or minimal?  
(a) Short-term scheduler · (b) Long-term scheduler · (c) Dispatcher · (d) None of these  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#gate)</sub>

**Q55.** Swapping a process out of memory by the medium-term scheduler:  
(a) Increases the degree of multiprogramming · (b) Reduces the degree of multiprogramming · (c) Has no effect on it · (d) Creates a new process  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q56.** During a context switch, the CPU does useful work for the user's programs. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q57.** The scheduler performs the context switch. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#dispatcher)</sub>

**Q58.** Every system call is a context switch. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#triggers)</sub>

**Q59.** A smaller time slice is always better. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#overhead)</sub>

**Q60.** The long-term scheduler runs more often than the short-term scheduler. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

**Q61.** A process's context is saved in its PCB. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#context)</sub>

**Q62.** If all processes are I/O-bound, the CPU may sit idle. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#mix)</sub>

**Q63.** The medium-term scheduler is also called the swapper. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/09-context-switching-schedulers-dispatcher/#schedulers)</sub>

