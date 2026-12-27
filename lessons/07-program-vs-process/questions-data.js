/* Lesson 7 question bank.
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
const QBANK = {
  lesson: 'Lesson 7: Program vs Process, Process Memory Layout',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Basic, Q2)', scene: 'what', q: 'What is a process in an OS?',
        a: 'A process is a program in execution. It is an active entity: the program loaded into RAM and running, with its own memory, a process ID (PID), CPU state (program counter and registers) and resources such as open files.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q1)', scene: 'contents', q: 'What is a process and what is a process table?',
        a: 'A process is a running instance of a program. The process table is the list the OS keeps of all active processes, with details such as each process\'s ID, state and allocated resources (each entry is a PCB, Lesson 8).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a program?',
        a: 'A set of instructions stored in a file on the disk, for example chrome.exe. It is passive: it does nothing and uses no CPU or RAM until it is run.' },
      { type: 'w', tag: 'core', scene: 'contents', q: 'What is a PID?',
        a: 'Process ID: a unique number the OS gives each process. It is used to identify, monitor or kill the process (e.g. in Task Manager or with kill PID on Linux).' },
      { type: 'w', tag: 'core', scene: 'layout', q: 'What are the sections of a process in memory?',
        a: 'Four sections: text (the code, usually read-only), data (global and static variables), heap (dynamic memory from malloc/new, grows up) and stack (function calls: local variables, parameters, return addresses; grows down).' },
      { type: 'w', tag: 'core', scene: 'layout', q: 'What is the stack section used for?',
        a: 'For function calls. Each call gets a stack frame holding its local variables, parameters and return address. The frame is removed automatically when the function returns.' },
      { type: 'w', tag: 'core', scene: 'layout', q: 'What is the heap section used for?',
        a: 'For dynamic memory: memory a program asks for while it runs, with malloc in C or new in C++/Java. It stays until it is freed (by the programmer or the garbage collector).' },
      { type: 'w', tag: 'core', scene: 'layout', q: 'What is stored in the text and data sections?',
        a: 'Text: the program\'s machine instructions (usually read-only). Data: global variables and static variables.' },
      { type: 'w', tag: 'core', scene: 'overflow', q: 'What is a stack overflow?',
        a: 'When the stack needs more memory than its fixed, limited size, so the program crashes. The most common cause is infinite or very deep recursion.' },
      { type: 'w', tag: 'core', scene: 'grow', q: 'What is a stack frame?',
        a: 'The block of stack memory created for one function call. It holds that call\'s local variables, parameters and return address, and is removed when the function returns.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'Why is a program called passive and a process called active?',
        a: 'A program just sits on the disk and does nothing by itself. A process is running: it executes instructions, uses CPU and memory, and its state changes every moment.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Why does the OS need the idea of a "process" at all? Why not just run programs?',
        a: 'Because one program can run many times, and each run needs its own memory, progress and resources. The process is the unit the OS creates, schedules, protects and ends; it also lets the OS pause and resume each run by saving its CPU state.' },
      { type: 'w', tag: 'new', scene: 'contents', q: 'Why does the OS save the program counter and registers of a process?',
        a: 'So it can pause the process (to give the CPU to another) and later continue it exactly where it stopped. The program counter says which instruction is next; registers hold the values being worked on.' },
      { type: 'w', tag: 'new', scene: 'many', q: 'Why does each process get its own memory?',
        a: 'For protection and correctness: one process cannot read or damage another\'s data, a crash in one does not affect others, and two runs of the same program can keep different data.' },
      { type: 'w', tag: 'new', scene: 'layout', q: 'Why do the stack and heap grow towards each other?',
        a: 'They share the free space between them, so neither needs a fixed size decided in advance. Whichever needs more can use more of the gap.' },
      { type: 'w', tag: 'new', scene: 'layout', q: 'Why is the text section usually read-only?',
        a: 'So the program cannot accidentally (or maliciously) change its own instructions while running.' },
      { type: 'w', tag: 'new', scene: 'grow', q: 'Why is stack memory freed automatically but heap memory is not?',
        a: 'Stack memory belongs to one function call, so it can be removed the moment the function returns (last in, first out). Heap memory may be needed after the function ends, so it lives until it is explicitly freed or collected by the garbage collector.' },
      { type: 'w', tag: 'new', scene: 'overflow', q: 'Why does infinite recursion cause a stack overflow and not a heap problem?',
        a: 'Each function call pushes a new frame on the stack. With infinite recursion no call returns, so frames keep piling up until the limited stack is full. The heap is not used for function calls.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Why does closing an app not delete the app?',
        a: 'Closing ends the process (the running copy in RAM) and frees its memory. The program file stays on the disk, so it can be run again as a new process.' },
    ]},

    { title: 'C. Real-world scenarios', note: 'Interviewers like to see you connect theory to apps you use daily.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'Explain what happens, from program to process, when you double-click Chrome.',
        a: 'The OS gets the request, creates a process with a system call, loads chrome.exe\'s code from disk into RAM, gives it a PID, its own memory and a saved CPU state, and the CPU starts running it. Closing Chrome ends the process; chrome.exe stays on disk.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Task Manager shows chrome.exe five times. Is Chrome installed five times?',
        a: 'No. It is one program running as several processes. Chrome uses separate processes (a main browser process plus processes for tabs and sites), each with its own PID.' },
      { type: 'w', tag: 'new', scene: 'many', q: 'You run the same Python script in two terminals. How many programs and processes are there?',
        a: 'One program, two processes. Each process has its own PID, memory and data.' },
      { type: 'w', tag: 'new', scene: 'overflow', q: 'Your recursive function in a coding test crashes with StackOverflowError (Java) or a segmentation fault (C). What do you check first?',
        a: 'The base case: is it missing, wrong, or never reached? Without a working base case the recursion never stops and fills the stack. For very deep recursion, use a loop instead.' },
      { type: 'w', tag: 'new', scene: 'grow', q: 'A C program\'s memory use keeps growing the longer it runs, until it slows down. What is a likely cause?',
        a: 'A memory leak: heap memory is allocated with malloc/new but never freed, so the process keeps taking more memory.' },
      { type: 'w', tag: 'new', scene: 'overflow', q: 'You declare a very large array as a local variable inside a function and the program crashes immediately. Why, and how do you fix it?',
        a: 'Local variables live on the stack, which has a limited size; the huge array does not fit, causing a stack overflow. Fix: allocate it on the heap (malloc in C, new in C++/Java) or make it global.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'VS Code is "Not responding". How do you stop just that app on Windows and on a Linux server?',
        a: 'Windows: Task Manager → select it → End task. Linux: find its PID with ps (or ps aux) and run kill PID. Only that process ends; other processes keep running.' },
      { type: 'w', tag: 'new', scene: 'grow', q: 'In Java, where do int x = 5 (inside a method) and new Student() live?',
        a: 'x lives on the stack (in the method\'s frame). The Student object is created on the heap; the stack holds only a reference to it. The garbage collector frees the object when it is no longer reachable.' },
      { type: 'w', tag: 'new', scene: 'contents', q: 'Spotify is paused by the OS to let Chrome run, then continues the song exactly where it stopped. What made that possible?',
        a: 'The OS saved Spotify\'s CPU state (program counter and registers) when pausing it, and restored it later. (Doing this switch is a context switch, Lesson 9.)' },
    ]},

    { title: 'D. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q54)', scene: 'differences', q: 'Write the difference between a program and a process.',
        a: 'Program: passive set of instructions stored on disk, exists until deleted, needs only storage, no PCB. Process: active program in execution in RAM, exists until it finishes, uses CPU, memory and I/O, has a PID and a PCB. Many processes can run the same program.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Stack vs heap.',
        a: 'Stack: local variables, parameters, return addresses; freed automatically; faster; smaller; grows down; error = stack overflow. Heap: run-time memory (malloc/new); freed by you or the garbage collector; larger; grows up; error = memory leak.' },
      { type: 'w', tag: 'core', scene: 'layout', q: 'Data section vs heap.',
        a: 'Data: global and static variables, fixed size, known when the program starts. Heap: memory allocated while running (malloc/new), grows and shrinks.' },
      { type: 'w', tag: 'new', scene: 'layout', q: 'Global variable vs local variable: where is each stored?',
        a: 'Global (declared outside all functions): data section, lives for the whole run. Local (declared inside a function): stack, lives only while that function runs.' },
      { type: 'w', tag: 'new', scene: 'overflow', q: 'Stack overflow vs memory leak.',
        a: 'Stack overflow: the stack runs out of space (deep/infinite recursion, huge local arrays) and the program crashes. Memory leak: heap memory is never freed, so memory use keeps growing over time.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Ending a process vs uninstalling a program.',
        a: 'Ending a process stops that running copy and frees its memory; the program stays on the disk. Uninstalling removes the program files from the disk.' },
    ]},

    { title: 'E. Interviewer follow-ups', note: 'Short questions that come right after "What is a process?".', qs: [
      { type: 'w', tag: 'new', scene: 'what', q: 'Is a process stored on the disk or in RAM?',
        a: 'In RAM, while it is running. The program it came from is stored on the disk.' },
      { type: 'w', tag: 'new', scene: 'many', q: 'Can one program have more than one process?',
        a: 'Yes. Each time it is started, a new process is created with its own PID and memory. Chrome even uses several processes for one window.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Which system calls create a process on Linux and on Windows?',
        a: 'Linux: fork (copy the process) and exec (load a new program). Windows: CreateProcess. (Lesson 4; more in Lesson 11.)' },
      { type: 'w', tag: 'new', scene: 'example', q: 'How can a program find out its own PID?',
        a: 'With the getpid system call (information maintenance, Lesson 4).' },
      { type: 'w', tag: 'new', scene: 'example', q: 'How do you list processes on Windows and Linux?',
        a: 'Windows: Task Manager → Details tab (shows PIDs). Linux/macOS: the ps command (ps aux for all processes).' },
      { type: 'w', tag: 'new', scene: 'contents', q: 'Where does the OS keep all the information about a process? (one line)',
        a: 'In the Process Control Block (PCB). Full lesson: Lesson 8.' },
      { type: 'w', tag: 'new', scene: 'grow', q: 'Who frees heap memory in C, and who frees it in Java?',
        a: 'In C, the programmer with free (delete in C++). In Java, the garbage collector frees objects that are no longer reachable.' },
    ]},

    { title: 'F. MCQs (placement test / IBPS SO style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'A process is best described as:', opts: ['A program stored on the hard disk', 'A program in execution', 'A compiled source file', 'A part of the CPU'], ans: 1, a: 'A process is a program in execution.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'A program is a ______ entity, while a process is an ______ entity.', opts: ['active, passive', 'passive, active', 'active, active', 'passive, passive'], ans: 1, a: 'Program = passive; process = active.' },
      { type: 'mcq', tag: 'mcq', scene: 'layout', q: 'Local variables of a function are stored in the:', opts: ['Text section', 'Data section', 'Heap', 'Stack'], ans: 3, a: 'Stack, inside the function\'s frame.' },
      { type: 'mcq', tag: 'mcq', scene: 'layout', q: 'Memory allocated with malloc() in C comes from the:', opts: ['Stack', 'Heap', 'Text section', 'Registers'], ans: 1, a: 'Heap (dynamic memory).' },
      { type: 'mcq', tag: 'mcq', scene: 'layout', q: 'Global and static variables are stored in the:', opts: ['Stack', 'Heap', 'Data section', 'Text section'], ans: 2, a: 'Data section.' },
      { type: 'mcq', tag: 'mcq', scene: 'layout', q: 'The executable instructions of a process are in the:', opts: ['Text section', 'Heap', 'Stack', 'Data section'], ans: 0, a: 'Text (code) section, usually read-only.' },
      { type: 'mcq', tag: 'mcq', scene: 'overflow', q: 'Infinite recursion in a program most likely causes:', opts: ['Heap overflow', 'Deadlock', 'Stack overflow', 'Page fault'], ans: 2, a: 'Stack overflow: every call adds a frame and none is removed.' },
      { type: 'mcq', tag: 'mcq', scene: 'layout', q: 'In the usual layout, the stack and the heap:', opts: ['Both grow upward', 'Both grow downward', 'Grow towards each other', 'Have fixed sizes'], ans: 2, a: 'Heap grows up, stack grows down: towards each other.' },
      { type: 'mcq', tag: 'mcq', scene: 'contents', q: 'Which of these is NOT part of a process?', opts: ['Program counter value', 'Process ID', 'Its own memory (stack, heap)', 'The compiler that built it'], ans: 3, a: 'The compiler is a separate program, not part of the process.' },
      { type: 'mcq', tag: 'mcq', scene: 'grow', q: 'Memory that is allocated on the heap but never freed is called a:', opts: ['Stack overflow', 'Memory leak', 'Page fault', 'Deadlock'], ans: 1, a: 'Memory leak.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'Uninitialized global and static variables in C are stored in the:', opts: ['Text segment', 'BSS segment', 'Stack', 'Heap'], ans: 1, a: 'BSS (part of the data area), set to zero by the system.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'A stack frame is also called a(n):', opts: ['Page table', 'Activation record', 'Process control block', 'Interrupt vector'], ans: 1, a: 'Activation record.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'what', q: 'A program and a process are the same thing.', ans: false, a: 'False. A program is passive (file on disk); a process is the program running (active, in RAM).' },
      { type: 'tf', tag: 'new', scene: 'many', q: 'One program can be running as several processes at the same time.', ans: true, a: 'True. Each run is a separate process with its own PID.' },
      { type: 'tf', tag: 'new', scene: 'layout', q: 'Global variables are stored on the stack.', ans: false, a: 'False. They are in the data section.' },
      { type: 'tf', tag: 'new', scene: 'grow', q: 'Stack memory is freed automatically when a function returns.', ans: true, a: 'True. Its frame is popped.' },
      { type: 'tf', tag: 'new', scene: 'overflow', q: 'A stack overflow happens when the heap is full.', ans: false, a: 'False. It is the stack that runs out, usually due to deep or infinite recursion.' },
      { type: 'tf', tag: 'new', scene: 'example', q: 'Ending a process in Task Manager deletes the program from the disk.', ans: false, a: 'False. Only the running process ends; the program file stays.' },
      { type: 'tf', tag: 'new', scene: 'example', q: 'A process keeps the same PID every time you start the program.', ans: false, a: 'False. Each start creates a new process, and the OS gives it a PID that is usually different.' },
    ]},
  ],
};
