/* Lesson 12 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_PP = 'placementpreparation.io: "Top 50 Operating System Interview Questions for Freshers"';
const SRC_FN = 'freshersnow.com: "Inter Process Communication Quiz" (MCQ pattern seen there; answer re-checked here, because some answer keys on that page are wrong)';
const QBANK = {
  lesson: 'Lesson 12: Inter-Process Communication (IPC)',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q40)', scene: 'what', q: 'What is IPC?',
        a: 'Inter-Process Communication (IPC) is the set of mechanisms the OS provides so that processes, each with its own separate memory, can exchange data and synchronize (coordinate) with each other.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Basic, Q14)', scene: 'what', q: 'Explain inter-process communication (IPC).',
        a: 'Processes have separate memory, so they cannot read each other\'s data. IPC gives them OS-controlled ways to exchange data and coordinate. Two models: shared memory and message passing. Mechanisms: pipes, named pipes, message queues, shared memory, sockets, signals. Example: ls | grep txt uses a pipe.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q19)', scene: 'what', q: 'What is the purpose of inter-process communication (IPC)?',
        a: 'To let processes that run at the same time share data and synchronize their actions: information sharing, splitting a job across processes for speed, and building a system from separate modules.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q41); also ' + SRC_PP + ' (Q20: "What are the different types of IPC mechanisms?")', scene: 'mechanisms', q: 'What are the different IPC mechanisms?',
        a: 'Pipes (anonymous), named pipes (FIFOs), message queues, shared memory, sockets and signals. Some lists also include semaphores, which are a synchronization tool rather than a way to send data.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a cooperating process? What is an independent process?',
        a: 'A cooperating process can affect or be affected by other processes (it shares data with them), so it needs IPC. An independent process shares no data with any other process.' },
      { type: 'w', tag: 'core', scene: 'shared', q: 'What is shared memory IPC?',
        a: 'The OS sets up one memory region that two or more processes attach. They then read and write it directly, without the kernel in each access. It is the fastest IPC, but the processes must synchronize.' },
      { type: 'w', tag: 'core', scene: 'message', q: 'What is message passing IPC?',
        a: 'Processes share no memory; they exchange data with send(message) and receive(message), and the kernel carries each message (a system call and a copy each time).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q37)', scene: 'pipe', q: 'What is a pipe and when is it used?',
        a: 'A pipe is a one-way channel between processes: one end writes, the other end reads, and the kernel buffers the data. It is used between related processes (parent and child), for example by the shell\'s | operator (ls | grep txt).' },
      { type: 'w', tag: 'core', scene: 'pipe', q: 'What is a named pipe (FIFO)?',
        a: 'A pipe that has a name in the file system (created with mkfifo), so unrelated processes can open it by name and use it. Like a normal pipe, it is one-way. FIFO = First In, First Out.' },
      { type: 'w', tag: 'core', scene: 'mechanisms', q: 'What is a message queue?',
        a: 'A list of messages kept by the kernel. Processes add messages and take them out; the sender and receiver do not have to run at the same moment.' },
      { type: 'w', tag: 'core', scene: 'example', q: 'What is a socket in IPC?',
        a: 'An endpoint for communication, used mainly for client–server communication. It works over a network between computers and also between processes on the same machine (localhost, or Unix domain sockets).' },
      { type: 'w', tag: 'core', scene: 'signals', q: 'What is a signal? Give an example.',
        a: 'A small notification the kernel delivers to a process to tell it an event happened; it carries no data except the signal number. Example: Ctrl+C sends SIGINT, which by default stops the program.' },
    ]},

    { title: 'B. Concepts: the "why" and "how" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'new', scene: 'what', q: 'Why can\'t two processes simply share a variable? Why is IPC needed?',
        a: 'Each process has its own memory (address space), and the OS stops one process from touching another\'s memory for protection. So the OS must provide controlled channels (IPC) for them to exchange data.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Threads of one process don\'t need IPC, but processes do. Why?',
        a: 'Threads share the memory of their process, so they can read the same variables directly. Separate processes have separate memory, so they need OS-provided IPC.' },
      { type: 'w', tag: 'core', scene: 'shared', q: 'Why is shared memory the fastest IPC method?',
        a: 'After the kernel sets up the region once, the processes read and write it like normal memory. There is no system call and no copying through the kernel for each access.' },
      { type: 'w', tag: 'core', scene: 'shared', q: 'Why does shared memory need synchronization?',
        a: 'Both processes can read and write the same data at the same time, so the data can get mixed up. They must take turns, using tools like semaphores or mutex locks (Module 4).' },
      { type: 'w', tag: 'new', scene: 'message', q: 'Why is message passing slower than shared memory?',
        a: 'Every send and receive is a system call, and the kernel copies the message from the sender into its buffer and then to the receiver. That overhead happens for every message.' },
      { type: 'w', tag: 'new', scene: 'message', q: 'Give two advantages of message passing over shared memory.',
        a: '1) Simpler and safer: the kernel handles the order and the waiting, so the programmer does not manage shared data. 2) It works between processes on different computers (over a network), where shared memory is impossible.' },
      { type: 'w', tag: 'new', scene: 'pipe', q: 'A pipe is one-way. How do two processes talk in both directions using pipes?',
        a: 'Use two pipes: one for A → B and another for B → A. (Or use a socket, which is two-way.)' },
      { type: 'w', tag: 'new', scene: 'pipe', q: 'What happens when a process reads from an empty pipe, or writes to a full pipe?',
        a: 'Reading an empty pipe blocks (waits) until data arrives. Writing to a full pipe blocks until the reader takes some data out. The kernel does this waiting automatically.' },
      { type: 'w', tag: 'new', scene: 'pipe', q: 'Why does an ordinary pipe work only between related processes?',
        a: 'It has no name. A process can use it only if it already has the pipe\'s ends, which a child gets from its parent through fork(). Unrelated processes need a named pipe (FIFO).' },
      { type: 'w', tag: 'core', scene: 'modes', q: 'What is the difference between direct and indirect communication?',
        a: 'Direct: the sender names the receiver process (send(P2, msg)); a link connects exactly one pair. Indirect: messages go through a mailbox or port (send(A, msg)); many processes can share one mailbox.' },
      { type: 'w', tag: 'core', scene: 'modes', q: 'What are blocking (synchronous) and non-blocking (asynchronous) send and receive?',
        a: 'Blocking send: the sender waits until the message is received. Blocking receive: the receiver waits until a message arrives. Non-blocking send: send and continue. Non-blocking receive: get a message or null, and continue.' },
      { type: 'w', tag: 'core', scene: 'producer', q: 'What is the producer–consumer problem (in one or two lines)?',
        a: 'A producer puts items into a buffer of limited size and a consumer takes them out. The producer must wait when the buffer is full, and the consumer must wait when it is empty. Its full solution (synchronization) is in Module 4.' },
    ]},

    { title: 'C. Which IPC mechanism fits? (match the situation)', note: 'Placement tests often describe a situation and ask which mechanism is used.', qs: [
      { type: 'w', tag: 'new', scene: 'pipe', q: 'In the shell command cat log.txt | grep ERROR, which IPC mechanism carries the data from cat to grep?',
        a: 'An (anonymous) pipe. The shell connects cat\'s output to the pipe\'s write end and grep\'s input to the read end.' },
      { type: 'w', tag: 'new', scene: 'shared', q: 'Two processes on the same computer must exchange large video frames as fast as possible. Which mechanism and why? What extra care is needed?',
        a: 'Shared memory: it is the fastest, because there is no copying through the kernel. They must synchronize (e.g. with semaphores) so they don\'t read and write the same frame at the same time.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'A mobile app must get data from a server in another city. Which IPC mechanism is used?',
        a: 'Sockets (message passing over the network). Shared memory and pipes work only on one machine.' },
      { type: 'w', tag: 'new', scene: 'signals', q: 'You want to tell a running program to stop cleanly, but let it save its work first. Which signal should you send, and how?',
        a: 'SIGTERM, which is what the kill command sends by default (kill PID). The program can catch it in a handler and clean up. SIGKILL (kill -9) cannot be caught.' },
      { type: 'w', tag: 'new', scene: 'pipe', q: 'Two unrelated programs (not parent and child) on one Linux machine must pass a stream of text, one way. Which simple mechanism fits?',
        a: 'A named pipe (FIFO), created with mkfifo. Both programs open it by its file name: one writes, the other reads.' },
      { type: 'w', tag: 'new', scene: 'mechanisms', q: 'Many programs need to drop messages for one logging service, even when the logger is busy or not running at that moment. Which mechanism fits?',
        a: 'A message queue: the kernel keeps the messages until the logger takes them, so senders and receiver do not have to run at the same moment.' },
    ]},

    { title: 'D. Real-world scenarios', note: 'Interviewers like to see you connect theory to real systems.', qs: [
      { type: 'w', tag: 'new', scene: 'pipe', q: 'You type ls | grep txt. Explain step by step how the shell makes the two programs communicate.',
        a: 'The shell creates a pipe, then forks two children. In one, ls runs with its output connected to the pipe\'s write end; in the other, grep runs with its input connected to the read end. ls writes file names into the pipe, grep reads them and prints only lines containing txt. Both run at the same time; the kernel makes grep wait if the pipe is empty and ls wait if it is full.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Why does Chrome use separate processes for web pages, and how do they communicate?',
        a: 'Separate processes have separate memory, so a crash or bug in one page does not take down the whole browser. Because they don\'t share memory, the browser process and renderer processes exchange messages through IPC (Chrome\'s IPC system is Mojo).' },
      { type: 'w', tag: 'new', scene: 'signals', q: 'You press Ctrl+C but a program does not stop at once; it prints "Saving…" and then exits. How is this possible?',
        a: 'Ctrl+C sends SIGINT. The program has a signal handler that catches SIGINT, saves its work, and then exits. Only SIGKILL and SIGSTOP cannot be caught.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'docker stop is run on a container. Which signals does the main process receive?',
        a: 'First SIGTERM, so it can shut down cleanly; if it is still running after a grace period, SIGKILL (Docker documentation). A good server catches SIGTERM and finishes its work.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Your Node.js app and MySQL run on the same laptop. Do they share memory? How do they talk?',
        a: 'No, they are separate processes with separate memory. They talk through a socket (for example localhost:3306), the same socket idea as in Computer Networks, even on one machine.' },
    ]},

    { title: 'E. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q15)', scene: 'message', q: 'How do message-passing and shared-memory IPC differ?',
        a: 'Shared memory: one common region, kernel only sets it up, fastest, best for large data, but the programmer must synchronize. Message passing: send/receive through the kernel (pipes, sockets, message queues), a system call and copy per message, slower, but safer and easier, and it works across computers.' },
      { type: 'w', tag: 'core', scene: 'pipe', q: 'What is the difference between a pipe and a named pipe (FIFO)?',
        a: 'Pipe: no name, exists only while in use, only related processes (parent–child), created with pipe() or | in the shell. Named pipe: has a name in the file system, unrelated processes can use it, created with mkfifo. Both are one-way.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'What is the difference between a signal and a message?',
        a: 'A signal is only a notification that an event happened (e.g. Ctrl+C → SIGINT); it carries no data. A message (through a pipe, queue or socket) carries real data.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'How is communication between threads different from communication between processes?',
        a: 'Threads share their process\'s memory and talk directly (fast, but need synchronization). Processes have separate memory and need IPC (slower, but isolated and safer).' },
      { type: 'w', tag: 'new', scene: 'modes', q: 'Synchronous vs asynchronous communication: explain with an everyday example.',
        a: 'Synchronous (blocking): the sender or receiver waits, like a phone call where both must be present. Asynchronous (non-blocking): send and carry on, like a WhatsApp text that is read later.' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_FN, scene: 'shared', q: 'Which IPC mechanism provides the highest performance for communication between processes on the same computer?', opts: ['Pipes', 'Shared memory', 'Message passing', 'Semaphores'], ans: 1, a: 'Shared memory: after setup, no system call or copy is needed for each access.' },
      { type: 'mcq', tag: 'verified', src: SRC_FN, scene: 'shared', q: 'Which IPC mechanism involves the use of a common memory space between two processes?', opts: ['Shared memory', 'Message passing', 'Remote procedure call', 'Signal'], ans: 0, a: 'Shared memory.' },
      { type: 'mcq', tag: 'verified', src: SRC_FN, scene: 'what', q: 'Which of the following is NOT a type of IPC?', opts: ['Shared memory', 'Message passing', 'Remote procedure call (RPC)', 'Multithreading'], ans: 3, a: 'Multithreading is running many threads inside one process; it is not a way for processes to communicate.' },
      { type: 'mcq', tag: 'verified', src: SRC_FN, scene: 'message', q: 'A disadvantage of message passing compared to shared memory, for processes on the same computer, is:', opts: ['Higher overhead', 'It cannot send data', 'It needs no kernel', 'It works only between threads'], ans: 0, a: 'Higher overhead: a system call and a copy for every message.' },
      { type: 'mcq', tag: 'mcq', scene: 'shared', q: 'Which IPC model requires the programmer to take care of synchronization?', opts: ['Message passing', 'Shared memory', 'Signals', 'Sockets'], ans: 1, a: 'Shared memory: both processes access the same data directly, so they must take turns.' },
      { type: 'mcq', tag: 'mcq', scene: 'pipe', q: 'An ordinary (anonymous) pipe is:', opts: ['Two-way, between any two processes', 'One-way, between related processes', 'Two-way, only across a network', 'One-way, only between computers'], ans: 1, a: 'One-way; used between related processes such as parent and child.' },
      { type: 'mcq', tag: 'mcq', scene: 'pipe', q: 'Unrelated processes on the same machine can communicate one way through a:', opts: ['Anonymous pipe', 'Named pipe (FIFO)', 'Signal handler', 'Thread'], ans: 1, a: 'A named pipe has a name in the file system, so unrelated processes can open it.' },
      { type: 'mcq', tag: 'mcq', scene: 'pipe', q: 'A process reads from an empty pipe whose write end is still open. What happens?', opts: ['It gets an error at once', 'It blocks until data arrives', 'It reads random data', 'The pipe is deleted'], ans: 1, a: 'read() blocks until data is available (Linux manual page pipe(7)).' },
      { type: 'mcq', tag: 'mcq', scene: 'signals', q: 'Pressing Ctrl+C in a Linux terminal sends which signal to the running program?', opts: ['SIGKILL', 'SIGCHLD', 'SIGINT', 'SIGSTOP'], ans: 2, a: 'SIGINT, "interrupt from keyboard".' },
      { type: 'mcq', tag: 'mcq', scene: 'signals', q: 'Which signal cannot be caught, blocked or ignored?', opts: ['SIGINT', 'SIGTERM', 'SIGKILL', 'SIGCHLD'], ans: 2, a: 'SIGKILL (and also SIGSTOP).' },
      { type: 'mcq', tag: 'mcq', scene: 'signals', q: 'If no signal is named, the kill command sends:', opts: ['SIGKILL', 'SIGTERM', 'SIGINT', 'SIGSTOP'], ans: 1, a: 'SIGTERM (Linux manual page kill(1)).' },
      { type: 'mcq', tag: 'mcq', scene: 'example', q: 'Which IPC mechanism can be used between processes on different computers?', opts: ['Shared memory', 'Anonymous pipe', 'Socket', 'Named pipe on one disk'], ans: 2, a: 'Sockets work over a network (and also on the same machine).' },
      { type: 'mcq', tag: 'mcq', scene: 'modes', q: 'In indirect communication, messages are sent to and received from:', opts: ['The process ID of the receiver', 'A mailbox (port)', 'The CPU registers', 'The stack'], ans: 1, a: 'A mailbox, also called a port. Direct communication names the process instead.' },
      { type: 'mcq', tag: 'mcq', scene: 'modes', q: 'A non-blocking (asynchronous) send means the sender:', opts: ['Waits until the message is received', 'Sends the message and continues', 'Cannot send again', 'Must use shared memory'], ans: 1, a: 'It sends and continues without waiting.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'When both send and receive are blocking, the communication is called:', opts: ['Polling', 'Rendezvous', 'Spooling', 'Paging'], ans: 1, a: 'Rendezvous: sender and receiver "meet".' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'message', q: 'Message passing is faster than shared memory.', ans: false, a: 'False. Shared memory is faster; message passing has kernel overhead for every message.' },
      { type: 'tf', tag: 'new', scene: 'shared', q: 'Shared memory needs no synchronization because the kernel handles everything.', ans: false, a: 'False. The kernel only sets it up; the processes must synchronize themselves.' },
      { type: 'tf', tag: 'new', scene: 'pipe', q: 'An ordinary pipe allows data to flow in both directions.', ans: false, a: 'False. A pipe is one-way; two-way needs two pipes.' },
      { type: 'tf', tag: 'new', scene: 'example', q: 'Sockets can be used only between different computers.', ans: false, a: 'False. They also work between processes on the same machine (localhost, Unix domain sockets).' },
      { type: 'tf', tag: 'new', scene: 'pipe', q: 'A named pipe (FIFO) can be used by unrelated processes.', ans: true, a: 'True. It has a name in the file system.' },
      { type: 'tf', tag: 'new', scene: 'signals', q: 'A program can catch SIGINT (Ctrl+C) and do some cleanup before exiting.', ans: true, a: 'True. Only SIGKILL and SIGSTOP cannot be caught.' },
      { type: 'tf', tag: 'new', scene: 'signals', q: 'A signal carries a large block of data to the process.', ans: false, a: 'False. A signal is only a notification; use pipes, queues or sockets for data.' },
      { type: 'tf', tag: 'new', scene: 'what', q: 'Threads of the same process need IPC to share a variable.', ans: false, a: 'False. Threads share their process\'s memory. Processes need IPC.' },
      { type: 'tf', tag: 'new', scene: 'message', q: 'In message passing, every send and receive involves the kernel.', ans: true, a: 'True. Each is a system call, and the kernel copies the message.' },
      { type: 'tf', tag: 'new', scene: 'modes', q: 'A blocking receive returns immediately with null if no message is available.', ans: false, a: 'False. That is a non-blocking receive. A blocking receive waits until a message arrives.' },
    ]},
  ],
};
