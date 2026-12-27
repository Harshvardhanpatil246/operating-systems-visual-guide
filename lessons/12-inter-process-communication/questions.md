# Lesson 12 Question Bank: Inter-Process Communication (IPC)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is IPC?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q40) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q2.** Explain inter-process communication (IPC).  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q3.** What is the purpose of inter-process communication (IPC)?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Top 50 Operating System Interview Questions for Freshers" (Q19) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q4.** What are the different IPC mechanisms?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q41); also placementpreparation.io: "Top 50 Operating System Interview Questions for Freshers" (Q20: "What are the different types of IPC mechanisms?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#mechanisms)</sub>

**Q5.** What is a cooperating process? What is an independent process?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q6.** What is shared memory IPC?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q7.** What is message passing IPC?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q8.** What is a pipe and when is it used?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q37) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q9.** What is a named pipe (FIFO)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q10.** What is a message queue?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#mechanisms)</sub>

**Q11.** What is a socket in IPC?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>

**Q12.** What is a signal? Give an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>


## B. Concepts: the "why" and "how" questions

These check whether you really understand, not just memorised.

**Q13.** Why can't two processes simply share a variable? Why is IPC needed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q14.** Threads of one process don't need IPC, but processes do. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q15.** Why is shared memory the fastest IPC method?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q16.** Why does shared memory need synchronization?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q17.** Why is message passing slower than shared memory?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q18.** Give two advantages of message passing over shared memory.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q19.** A pipe is one-way. How do two processes talk in both directions using pipes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q20.** What happens when a process reads from an empty pipe, or writes to a full pipe?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q21.** Why does an ordinary pipe work only between related processes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q22.** What is the difference between direct and indirect communication?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>

**Q23.** What are blocking (synchronous) and non-blocking (asynchronous) send and receive?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>

**Q24.** What is the producer–consumer problem (in one or two lines)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#producer)</sub>


## C. Which IPC mechanism fits? (match the situation)

Placement tests often describe a situation and ask which mechanism is used.

**Q25.** In the shell command cat log.txt | grep ERROR, which IPC mechanism carries the data from cat to grep?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q26.** Two processes on the same computer must exchange large video frames as fast as possible. Which mechanism and why? What extra care is needed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q27.** A mobile app must get data from a server in another city. Which IPC mechanism is used?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>

**Q28.** You want to tell a running program to stop cleanly, but let it save its work first. Which signal should you send, and how?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q29.** Two unrelated programs (not parent and child) on one Linux machine must pass a stream of text, one way. Which simple mechanism fits?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q30.** Many programs need to drop messages for one logging service, even when the logger is busy or not running at that moment. Which mechanism fits?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#mechanisms)</sub>


## D. Real-world scenarios

Interviewers like to see you connect theory to real systems.

**Q31.** You type ls | grep txt. Explain step by step how the shell makes the two programs communicate.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q32.** Why does Chrome use separate processes for web pages, and how do they communicate?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>

**Q33.** You press Ctrl+C but a program does not stop at once; it prints "Saving…" and then exits. How is this possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q34.** docker stop is run on a container. Which signals does the main process receive?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#relevance)</sub>

**Q35.** Your Node.js app and MySQL run on the same laptop. Do they share memory? How do they talk?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>


## E. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q36.** How do message-passing and shared-memory IPC differ?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q37.** What is the difference between a pipe and a named pipe (FIFO)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q38.** What is the difference between a signal and a message?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#differences)</sub>

**Q39.** How is communication between threads different from communication between processes?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#differences)</sub>

**Q40.** Synchronous vs asynchronous communication: explain with an everyday example.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>


## F. MCQs (placement test / GATE style)

Click an option. The correct answer is shown after you choose.

**Q41.** Which IPC mechanism provides the highest performance for communication between processes on the same computer?  
(a) Pipes · (b) Shared memory · (c) Message passing · (d) Semaphores  
<sub>✅ Seen in a prep list · Source: freshersnow.com: "Inter Process Communication Quiz" (MCQ pattern seen there; answer re-checked here, because some answer keys on that page are wrong) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q42.** Which IPC mechanism involves the use of a common memory space between two processes?  
(a) Shared memory · (b) Message passing · (c) Remote procedure call · (d) Signal  
<sub>✅ Seen in a prep list · Source: freshersnow.com: "Inter Process Communication Quiz" (MCQ pattern seen there; answer re-checked here, because some answer keys on that page are wrong) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q43.** Which of the following is NOT a type of IPC?  
(a) Shared memory · (b) Message passing · (c) Remote procedure call (RPC) · (d) Multithreading  
<sub>✅ Seen in a prep list · Source: freshersnow.com: "Inter Process Communication Quiz" (MCQ pattern seen there; answer re-checked here, because some answer keys on that page are wrong) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q44.** A disadvantage of message passing compared to shared memory, for processes on the same computer, is:  
(a) Higher overhead · (b) It cannot send data · (c) It needs no kernel · (d) It works only between threads  
<sub>✅ Seen in a prep list · Source: freshersnow.com: "Inter Process Communication Quiz" (MCQ pattern seen there; answer re-checked here, because some answer keys on that page are wrong) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q45.** Which IPC model requires the programmer to take care of synchronization?  
(a) Message passing · (b) Shared memory · (c) Signals · (d) Sockets  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q46.** An ordinary (anonymous) pipe is:  
(a) Two-way, between any two processes · (b) One-way, between related processes · (c) Two-way, only across a network · (d) One-way, only between computers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q47.** Unrelated processes on the same machine can communicate one way through a:  
(a) Anonymous pipe · (b) Named pipe (FIFO) · (c) Signal handler · (d) Thread  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q48.** A process reads from an empty pipe whose write end is still open. What happens?  
(a) It gets an error at once · (b) It blocks until data arrives · (c) It reads random data · (d) The pipe is deleted  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q49.** Pressing Ctrl+C in a Linux terminal sends which signal to the running program?  
(a) SIGKILL · (b) SIGCHLD · (c) SIGINT · (d) SIGSTOP  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q50.** Which signal cannot be caught, blocked or ignored?  
(a) SIGINT · (b) SIGTERM · (c) SIGKILL · (d) SIGCHLD  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q51.** If no signal is named, the kill command sends:  
(a) SIGKILL · (b) SIGTERM · (c) SIGINT · (d) SIGSTOP  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q52.** Which IPC mechanism can be used between processes on different computers?  
(a) Shared memory · (b) Anonymous pipe · (c) Socket · (d) Named pipe on one disk  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>

**Q53.** In indirect communication, messages are sent to and received from:  
(a) The process ID of the receiver · (b) A mailbox (port) · (c) The CPU registers · (d) The stack  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>

**Q54.** A non-blocking (asynchronous) send means the sender:  
(a) Waits until the message is received · (b) Sends the message and continues · (c) Cannot send again · (d) Must use shared memory  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>

**Q55.** When both send and receive are blocking, the communication is called:  
(a) Polling · (b) Rendezvous · (c) Spooling · (d) Paging  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q56.** Message passing is faster than shared memory. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q57.** Shared memory needs no synchronization because the kernel handles everything. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#shared)</sub>

**Q58.** An ordinary pipe allows data to flow in both directions. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q59.** Sockets can be used only between different computers. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#example)</sub>

**Q60.** A named pipe (FIFO) can be used by unrelated processes. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#pipe)</sub>

**Q61.** A program can catch SIGINT (Ctrl+C) and do some cleanup before exiting. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q62.** A signal carries a large block of data to the process. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#signals)</sub>

**Q63.** Threads of the same process need IPC to share a variable. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#what)</sub>

**Q64.** In message passing, every send and receive involves the kernel. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#message)</sub>

**Q65.** A blocking receive returns immediately with null if no message is available. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/12-inter-process-communication/#modes)</sub>

