# Lesson 8 Question Bank: Process States and PCB

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What are the different process states in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q4); also GeeksforGeeks: "Operating Systems Interview Questions" (Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>

**Q2.** Explain the purpose of a process control block (PCB).  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Intermediate, Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q3.** What is PCB?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q50) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q4.** What is a process and what is a process table?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>

**Q5.** What is meant by the "state" of a process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>

**Q6.** What is the Ready state?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>

**Q7.** What is the Waiting (Blocked) state?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>

**Q8.** What does "dispatch" mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q9.** What is preemption?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q10.** What is the ready queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q11.** What is a device (waiting) queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q12.** Why does the OS need to keep track of process states?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#why)</sub>

**Q13.** Why does the OS need a PCB for every process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#why)</sub>

**Q14.** Why are the program counter and CPU registers saved in the PCB?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q15.** Why does a process go from Waiting to Ready and not directly to Running?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q16.** Why is the Ready → Waiting transition not possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q17.** Why does the OS move a process that is waiting for the disk out of the CPU?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q18.** Why is the PCB kept in kernel memory and not in the process's own memory?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>

**Q19.** How does the PCB make context switching possible? (preview)  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>

**Q20.** Why does the PCB store accounting information?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to apps you use daily.

**Q21.** A video player needs the next part of a movie file from the disk. Trace its states until it plays again.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#example)</sub>

**Q22.** You are typing in MS Word. Which state is Word in most of the time, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q23.** Chrome is running when its time slice ends. What happens to its state and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q24.** You double-click Spotify. Which states does it pass through before music starts playing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q25.** On a Linux server, `ps` shows a process with STAT "D". What does that mean?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#relevance)</sub>

**Q26.** You run `kill 4120` on Linux. Where does the number 4120 come from?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#relevance)</sub>

**Q27.** A laptop has 1 CPU core and 50 open processes. How many are Running? Where are the others?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q28.** You close an app. What does the OS do with its PCB?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q29.** Ready state vs Waiting (Blocked) state?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#differences)</sub>

**Q30.** Ready queue vs device queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q31.** Process vs PCB?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#differences)</sub>

**Q32.** PCB vs process table?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#differences)</sub>

**Q33.** Running → Ready vs Running → Waiting: what causes each?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q34.** New state vs Ready state?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What are the process states?".

**Q35.** Draw the 5-state diagram and name the cause on each arrow.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q36.** How many processes can be in the Running state at once?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q37.** Name the main fields of a PCB.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q38.** What is the PCB called in Linux?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q39.** Does the ready queue store the processes themselves?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q40.** Which states can a process visit more than once, and which only once?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q41.** When is a PCB created and when is it deleted?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q42.** A running process's time slice expires. It moves to:  
(a) Waiting · (b) Ready · (c) Terminated · (d) New  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q43.** Which state transition is NOT possible?  
(a) Running → Waiting · (b) Waiting → Ready · (c) Ready → Waiting · (d) Ready → Running  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q44.** A process requests to read a file from the disk. It moves from Running to:  
(a) Ready · (b) Waiting (Blocked) · (c) Terminated · (d) New  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q45.** When the I/O of a blocked process completes, it moves to:  
(a) Running · (b) Ready · (c) Terminated · (d) New  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q46.** Which of these is NOT normally stored in a PCB?  
(a) Program counter · (b) Process ID · (c) Source code of the program · (d) CPU registers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q47.** PCB stands for:  
(a) Program Control Block · (b) Process Control Block · (c) Process Communication Buffer · (d) Program Counter Block  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q48.** On a single-core CPU, the maximum number of processes in the Running state at any instant is:  
(a) 0 · (b) 1 · (c) 2 · (d) No limit  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q49.** The ready queue contains processes that are:  
(a) Waiting for I/O · (b) Waiting for the CPU · (c) Being created · (d) Finished  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q50.** Where does the OS keep the PCBs?  
(a) In each process's heap · (b) In kernel memory (process table) · (c) On the hard disk only · (d) In the CPU cache only  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>

**Q51.** A process that is ready to run but has been swapped out to the disk is in which state?  
(a) Suspend-Blocked · (b) Suspend-Ready · (c) Terminated · (d) Running  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#gate)</sub>

**Q52.** A Suspend-Blocked process's event completes while it is still on the disk. It moves to:  
(a) Running · (b) Ready · (c) Suspend-Ready · (d) Terminated  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q53.** After its I/O completes, a process goes directly to the Running state. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q54.** A process in the Ready state is waiting for the CPU, while a process in the Waiting state is waiting for an I/O or event. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#differences)</sub>

**Q55.** When its time slice ends, a process moves to the Waiting state. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q56.** Every process has its own PCB. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb)</sub>

**Q57.** A user program can directly edit its own PCB to raise its priority. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#pcb-where)</sub>

**Q58.** A process can be in the New state many times during its life. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#transitions)</sub>

**Q59.** The ready queue is usually implemented as a linked list of PCBs. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#queues)</sub>

**Q60.** "Blocked" and "Waiting" are two names for the same state in the 5-state model. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/08-process-states-and-pcb/#what)</sub>

