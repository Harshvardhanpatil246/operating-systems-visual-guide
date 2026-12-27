/* Lesson 10 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened fresher interview question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_CAP = 'placementpreparation.io: Capgemini interview questions';
const SRC_CTS = 'placementpreparation.io: Cognizant GenC interview questions';
const SRC_WIPRO = 'heynatively: Wipro technical interview guide (Java). Note: that page says its questions are common example types written by the site, not real Wipro questions';
const QBANK = {
  lesson: 'Lesson 10: Threads, Process vs Thread, Multithreading',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q3)', scene: 'what', q: 'What is a thread?',
        a: 'A thread is the smallest unit of execution inside a process: one path the CPU follows through the code. Threads of a process share its code, data, heap and open files, but each has its own thread ID, program counter, registers and stack.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Basic, Q3)', scene: 'types', q: 'What are threads and their types?',
        a: 'A thread is the smallest unit of execution inside a process. Two types: user-level threads (managed by a thread library in user space; the kernel does not know about them) and kernel-level threads (managed and scheduled directly by the OS kernel).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'Why is a thread called a "lightweight process"?',
        a: 'Because it uses the memory and resources its process already has. Creating, ending and switching a thread is much cheaper than doing the same for a full process.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q5) · also ' + SRC_GFG + ' (Q5: benefits of multithreaded programming)', scene: 'benefits', q: 'Define multithreading and its benefits.',
        a: 'Multithreading = one process running many threads at the same time. Benefits: responsiveness (the app keeps responding during long tasks), resource sharing (threads share memory and files), economy (threads are cheap to create and switch), and use of multiple cores (threads can run in parallel).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is the difference between a single-threaded and a multithreaded process?',
        a: 'A single-threaded process has one thread, so it does one job at a time. A multithreaded process has many threads inside the same process, each doing a different job (e.g. typing, spell-check, auto-save).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is the main thread?',
        a: 'The first thread of a process, created when the process starts. Every process has at least one thread.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q67)', scene: 'concurrency', q: 'What is concurrency?',
        a: 'Concurrency means many tasks (processes or threads) make progress during the same period of time, with their execution overlapping. On one core this happens by fast switching (taking turns).' },
      { type: 'w', tag: 'core', scene: 'concurrency', q: 'What is parallelism?',
        a: 'Parallelism means tasks run at the exact same instant on different processing units (cores or processors). It needs more than one core.' },
      { type: 'w', tag: 'core', scene: 'share', q: 'What is a program counter, and why does each thread need its own?',
        a: 'The program counter is a CPU register that holds the address of the next instruction. Each thread is at a different point in the code, so each needs its own program counter.' },
      { type: 'w', tag: 'core', scene: 'example', q: 'What is a thread pool? (basic idea)',
        a: 'A ready group of threads that a program (like a server) keeps and reuses for tasks, so it does not create a new thread for every request.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why do we need threads? Give one example.',
        a: 'To do many jobs at the same time inside one program while sharing its memory. Example: in MS Word, one thread handles typing, one checks spelling and one auto-saves, so the window never freezes.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Why not use several processes instead of several threads inside Word?',
        a: 'Each process has its own separate memory, so each would need its own copy of the document and would have to talk through IPC. That is heavy and slow. Threads share one memory and see the same document directly.' },
      { type: 'w', tag: 'new', scene: 'share', q: 'Why does each thread need its own stack?',
        a: 'The stack holds local variables and the chain of function calls. Each thread runs different functions, so one shared stack would mix up their local variables and return points.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Why is switching between threads of the same process faster than switching between processes?',
        a: 'Threads of one process share the same memory (address space), so the OS only saves and loads the thread\'s registers, program counter and stack pointer. A process switch must also switch the memory mappings, which costs more.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Why can one bad thread crash the whole process?',
        a: 'All threads share the same memory. An illegal operation in one thread (for example a bad memory access) can kill the whole process or corrupt data used by the others.' },
      { type: 'w', tag: 'new', scene: 'share', q: 'Why is shared data between threads dangerous?',
        a: 'Two threads can read and change the same variable at the same time and produce a wrong result. This is a race condition. It is controlled with locks and semaphores (Module 4).' },
      { type: 'w', tag: 'new', scene: 'concurrency', q: 'Does multithreading make a program faster on a single-core CPU?',
        a: 'Not in raw computing speed, because only one thread runs at any instant. But it can make the program more responsive, because while one thread waits (e.g. for disk or network), another can run. On many cores, threads can also run in parallel and finish faster.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Why does a blocking call in a user-level thread block the whole process?',
        a: 'The kernel does not know about user-level threads; it sees only one thread for the process. When that one kernel thread blocks (e.g. waiting for disk), the kernel cannot run any other user thread of that process.' },
    ]},

    { title: 'C. Process vs thread, shared vs own (🔴 most asked)', note: 'Practise saying these differences out loud.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Basic, Q4) · also ' + SRC_GFG + ' (Q4) · ' + SRC_CAP + ' · ' + SRC_CTS, scene: 'compare', q: 'What is the difference between a process and a thread?',
        a: 'Process: a program in execution with its own separate memory; heavyweight; slower to create and switch; communicates through IPC; isolated, so its crash does not affect other processes. Thread: a path of execution inside a process; shares the process\'s memory; lightweight; faster to create and switch; communicates through shared memory; a bad thread can crash the whole process.' },
      { type: 'w', tag: 'core', scene: 'share', q: 'What do threads of the same process share?',
        a: 'Code, data (global variables), heap, and open files and other OS resources (the whole address space).' },
      { type: 'w', tag: 'core', scene: 'share', q: 'What does each thread have of its own?',
        a: 'Thread ID, program counter, registers, and stack.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'How do two processes communicate, and how do two threads of one process communicate?',
        a: 'Processes need IPC (Inter-Process Communication, e.g. pipes, message passing, shared memory set up through the OS). Threads simply read and write the shared memory of their process.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q61)', scene: 'benefits', q: 'What is the difference between multithreading and multitasking?',
        a: 'Multitasking: the OS runs many processes (e.g. Chrome, Spotify, VS Code), each with its own resources. Multithreading: one process runs many threads that share its resources.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q60)', scene: 'types', q: 'What is the difference between a user-level thread and a kernel-level thread?',
        a: 'User-level: managed by a thread library in user space, kernel unaware, very fast to create and switch, but one blocking call blocks the whole process and it cannot use many cores. Kernel-level: managed and scheduled by the kernel, slower to create and switch, but a blocking thread does not stop the others and threads can run on different cores.' },
      { type: 'w', tag: 'core', scene: 'concurrency', q: 'Concurrency vs parallelism: explain with an example.',
        a: 'Concurrency = tasks take turns and overlap in time; possible on one core (one cook switching between two dishes). Parallelism = tasks run at the same instant on different cores (two cooks, each cooking one dish).' },
      { type: 'w', tag: 'core', scene: 'types', q: 'Name the three multithreading models.',
        a: 'Many-to-one (many user threads on one kernel thread), one-to-one (each user thread has its own kernel thread; used by Linux, Windows, macOS), many-to-many (many user threads on a smaller or equal number of kernel threads).' },
    ]},

    { title: 'D. Scenario questions', note: 'Interviewers like "what would happen if…" questions. Think, then answer.', qs: [
      { type: 'w', tag: 'new', scene: 'example', q: 'A bank web server must serve 1,000 customers at once. Processes or threads? Why?',
        a: 'Threads (usually from a thread pool). They are cheap to create and switch and share the server\'s code and data, so many customers are served together. Risk: shared data needs careful locking, and one bad thread can crash the whole server process.' },
      { type: 'w', tag: 'new', scene: 'why', q: 'Your Android app freezes while downloading a file. What is the likely cause and fix?',
        a: 'The download is running on the main (UI) thread, so the screen cannot respond. Fix: do the download on a background thread and let the main thread keep handling the screen.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Google Chrome runs web pages in separate processes rather than only separate threads. Why?',
        a: 'For stability and security (as the Chromium design document says): if one page\'s process crashes, only that tab shows a "sad tab" page and the rest of the browser keeps working. Separate processes can also be given fewer permissions.' },
      { type: 'w', tag: 'new', scene: 'share', q: 'Two threads both add 1 to a shared counter 1,000 times. The final value is less than 2,000. Why?',
        a: 'A race condition: both threads read the same old value and write back the same new value, so some updates are lost. The fix is synchronization (locks/mutex), covered in Module 4.' },
      { type: 'w', tag: 'new', scene: 'concurrency', q: 'You run 4 heavy calculation threads on a quad-core laptop and on a single-core laptop. What differs?',
        a: 'On quad-core, the 4 threads can run in parallel, one per core, and finish much faster. On single-core, they only run concurrently, taking turns, so total time is about the same as doing them one after another (plus switching overhead).' },
      { type: 'w', tag: 'new', scene: 'types', q: 'A program uses many-to-one user threads. One thread reads a large file from disk. What happens to the other threads?',
        a: 'They all stop, because the kernel sees only one thread for the process and that thread is blocked waiting for the disk.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'In a multithreaded process, thread 3 accesses an invalid memory address. What happens to threads 1 and 2?',
        a: 'Usually the OS kills the whole process, so threads 1 and 2 die too, because they share the same process and memory.' },
      { type: 'w', tag: 'new', scene: 'code', q: 'In Java you call t.run() instead of t.start(). What happens?',
        a: 'No new thread is created. run() just executes in the current thread like a normal method call. start() creates a new thread, which then calls run().' },
    ]},

    { title: 'E. Interview follow-ups and practical', note: 'Questions that come right after "process vs thread".', qs: [
      { type: 'w', tag: 'verified', src: SRC_WIPRO, scene: 'code', q: 'How do you create a thread in Java, and which way is better?',
        a: 'Two classic ways: extend the Thread class and override run(), or implement the Runnable interface and pass it to a Thread. Then call start(). Implementing Runnable is usually preferred, because a Java class can extend only one class and the task stays separate from the thread.' },
      { type: 'w', tag: 'core', scene: 'code', q: 'How do you create a thread in Python?',
        a: 'With the threading module: create threading.Thread(target=some_function), call start() to run it, and join() to wait for it to finish.' },
      { type: 'w', tag: 'new', scene: 'benefits', q: 'Can multithreading have disadvantages?',
        a: 'Yes: shared data can cause race conditions and deadlocks, bugs are harder to find, one bad thread can crash the whole process, and too many threads add switching overhead.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Give one real example of separate processes and one of threads inside a process.',
        a: 'Processes: Spotify and VS Code running at the same time. Threads: inside MS Word, the typing thread and the spell-check thread.' },
      { type: 'w', tag: 'new', scene: 'interview', q: 'Explain process vs thread using an analogy.',
        a: 'Processes are separate flats: private and safe from each other, but sharing between them is slow. Threads are flatmates in one flat: they share the kitchen and fridge easily, but one person causing a fire affects everyone in that flat.' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'What is a TCB?',
        a: 'Thread Control Block: a small record the OS keeps for each thread (thread ID, saved registers, program counter, stack pointer, state). The threads of a process share the process\'s PCB and address space.' },
    ]},

    { title: 'F. MCQs: placement-test style', note: 'Click an option. TCS NQT / IBPS SO pattern.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'share', q: 'Which of the following is NOT shared by threads of the same process?', opts: ['Code section', 'Global variables', 'Stack', 'Open files'], ans: 2, a: 'Each thread has its own stack.' },
      { type: 'mcq', tag: 'mcq', scene: 'share', q: 'Which of these does each thread have its own copy of?', opts: ['Heap', 'Program counter', 'Code', 'Open files'], ans: 1, a: 'Program counter, registers, stack and thread ID are per thread.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'A thread is also called a:', opts: ['Heavyweight process', 'Lightweight process', 'Daemon', 'Kernel'], ans: 1, a: 'Lightweight process.' },
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'Compared to process creation, thread creation is:', opts: ['Slower', 'Faster', 'Same speed', 'Not possible without a new process'], ans: 1, a: 'Faster: threads reuse the process\'s memory and resources.' },
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'Threads of the same process communicate mainly through:', opts: ['Pipes only', 'Shared memory of the process', 'Network sockets only', 'They cannot communicate'], ans: 1, a: 'They share the process\'s memory.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'In the many-to-one model, if one thread makes a blocking system call:', opts: ['Only that thread blocks', 'The entire process blocks', 'The kernel creates a new thread', 'Other threads move to another core'], ans: 1, a: 'The kernel sees one thread, so the whole process blocks.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'Which threads are managed directly by the operating system kernel?', opts: ['User-level threads', 'Kernel-level threads', 'Green threads', 'None'], ans: 1, a: 'Kernel-level threads.' },
      { type: 'mcq', tag: 'mcq', scene: 'concurrency', q: 'Running two tasks at the exact same instant on two different CPU cores is called:', opts: ['Concurrency', 'Parallelism', 'Context switching', 'Spooling'], ans: 1, a: 'Parallelism.' },
      { type: 'mcq', tag: 'mcq', scene: 'benefits', q: 'Which is NOT a benefit of multithreading?', opts: ['Responsiveness', 'Resource sharing', 'Complete crash isolation between threads', 'Use of multiple cores'], ans: 2, a: 'Threads are not isolated: one bad thread can crash the whole process.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'The model in which each user thread maps to its own kernel thread is:', opts: ['Many-to-one', 'One-to-one', 'Many-to-many', 'One-to-many'], ans: 1, a: 'One-to-one (used by Linux, Windows, macOS).' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'Switching between user-level threads of the same process:', opts: ['Needs a switch to kernel mode', 'Does not need the kernel', 'Needs a new PCB', 'Is slower than a process switch'], ans: 1, a: 'User-level thread switching is done by the library in user space; no kernel involvement.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'Which model cannot use multiple processors for one process?', opts: ['One-to-one', 'Many-to-many', 'Many-to-one', 'All can'], ans: 2, a: 'Many-to-one: only one kernel thread, so only one thread runs at a time.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'share', q: 'Threads of the same process share the same stack.', ans: false, a: 'False. Each thread has its own stack.' },
      { type: 'tf', tag: 'new', scene: 'share', q: 'Threads of the same process share global variables.', ans: true, a: 'True. Data (globals), code, heap and open files are shared.' },
      { type: 'tf', tag: 'new', scene: 'compare', q: 'If one thread crashes, the other threads of that process are always safe.', ans: false, a: 'False. A bad thread can crash the whole process.' },
      { type: 'tf', tag: 'new', scene: 'what', q: 'Every process has at least one thread.', ans: true, a: 'True: the main thread.' },
      { type: 'tf', tag: 'new', scene: 'concurrency', q: 'Parallelism is possible on a single-core CPU.', ans: false, a: 'False. A single core gives only concurrency (taking turns). Parallelism needs multiple cores.' },
      { type: 'tf', tag: 'new', scene: 'types', q: 'The kernel knows about user-level threads and schedules each one.', ans: false, a: 'False. User-level threads are managed by a library; the kernel sees only one thread.' },
      { type: 'tf', tag: 'new', scene: 'compare', q: 'Every Chrome tab is just a thread inside one Chrome process.', ans: false, a: 'False. Chrome mainly runs web pages in separate processes for stability and security.' },
      { type: 'tf', tag: 'new', scene: 'compare', q: 'Two processes can directly read each other\'s memory without the OS.', ans: false, a: 'False. Each process has its own protected memory; they need IPC.' },
    ]},
  ],
};
