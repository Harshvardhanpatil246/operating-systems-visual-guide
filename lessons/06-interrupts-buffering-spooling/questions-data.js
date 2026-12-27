/* Lesson 6 question bank.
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
  lesson: 'Lesson 6: Interrupts, Buffering and Spooling',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q34)', scene: 'what', q: 'What are interrupts?',
        a: 'An interrupt is a signal from hardware or software telling the CPU that an event needs immediate attention. The CPU pauses its current work, runs the interrupt service routine (handler), and then resumes the interrupted program.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q5)', scene: 'what', q: 'What is the role of interrupts in an OS?',
        a: 'They notify the CPU of important events so it does not have to keep polling devices; they let programs request OS services (system calls via traps); they report errors (exceptions); and the timer interrupt lets the OS take back the CPU to switch between processes.' },
      { type: 'w', tag: 'core', scene: 'how', q: 'What is an Interrupt Service Routine (ISR)?',
        a: 'Also called the interrupt handler: the piece of OS code that runs when a particular interrupt occurs and handles that event (e.g. the keyboard ISR reads which key was pressed).' },
      { type: 'w', tag: 'core', scene: 'how', q: 'What is the interrupt vector table?',
        a: 'A table in memory that lists, for each type of interrupt, the address of its handler (ISR). The CPU uses it to jump to the right handler.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is polling?',
        a: 'A method where the CPU repeatedly checks (asks) a device whether it needs service, by reading its status bit in a loop. It wastes CPU time when the device is usually not ready.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q53, "What are Trap and Trapdoor?": trap part)', scene: 'types', q: 'What is a trap?',
        a: 'A software-generated interrupt, caused by a program, for example by a system call or by an error such as divide by zero. It transfers control from the running program to the OS.' },
      { type: 'w', tag: 'core', scene: 'types', q: 'What is an exception (in the context of interrupts)?',
        a: 'An interrupt caused by an error or special condition while the CPU runs an instruction, such as divide by zero, invalid memory access or a page fault. The OS handles it, often by stopping the faulty program (or, for a page fault, loading the missing data).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q7)', scene: 'buffering', q: 'What is a buffer?',
        a: 'A temporary memory area (usually in RAM) that holds data while it is being transferred between two devices or between a device and a program. It helps when they work at different speeds.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Basic, Q12)', scene: 'spooling', q: 'How do you define spooling in an OS?',
        a: 'Spooling (Simultaneous Peripheral Operations On-Line) means the OS stores jobs for a slow device, like a printer, in a queue on the disk. Programs hand over their jobs quickly and continue, and the device processes the jobs one by one at its own speed.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q32)', scene: 'spooling', q: 'What is spooling? What is its full form?',
        a: 'Simultaneous Peripheral Operations On-Line. Jobs/data for an I/O device are stored temporarily, usually on disk, before going to the device (e.g. the print queue), so the CPU and programs do not wait for the slow device.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q31)', scene: 'differences', q: 'What is caching?',
        a: 'Keeping a copy of frequently used data in a small, fast memory (a cache) so it can be accessed faster next time. Examples: CPU cache, browser cache.' },
      { type: 'w', tag: 'core', scene: 'timer', q: 'What is DMA (Direct Memory Access)? (one line)',
        a: 'A hardware controller copies a block of data between a device and RAM by itself; the CPU only starts the transfer and gets one interrupt when the block is done.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'Why are interrupts better than polling for devices like a keyboard?',
        a: 'Key presses are rare compared to CPU speed. With polling the CPU would waste most of its time asking "any key?". With interrupts, the CPU does useful work and is disturbed only when a key is actually pressed.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q15)', scene: 'how', q: 'How does the OS handle interrupt-driven I/O?',
        a: 'The OS starts the I/O operation and lets the CPU run other work. When the device is ready or finished, it raises an interrupt; the CPU saves state, the OS\'s handler completes the transfer (e.g. moves the data, wakes the waiting process), and the CPU resumes. No continuous polling is needed.' },
      { type: 'w', tag: 'core', scene: 'how', q: 'Why does the CPU save its state before running the ISR?',
        a: 'The ISR uses the CPU\'s registers too. Saving the program counter and registers lets the CPU restore them afterwards and continue the interrupted program exactly where it stopped, as if nothing happened.' },
      { type: 'w', tag: 'new', scene: 'how', q: 'Why does the CPU finish the current instruction before handling an interrupt?',
        a: 'Stopping half-way would leave the program in a messy, half-done state. At an instruction boundary, the state is clean and can be saved and resumed correctly.' },
      { type: 'w', tag: 'core', scene: 'timer', q: 'Why is the timer interrupt needed for multitasking?',
        a: 'While an app runs, the OS is not running. The timer interrupt regularly gives control back to the OS, so the scheduler can switch to another process when the time slice ends. Without it, a program in an infinite loop could keep the CPU forever.' },
      { type: 'w', tag: 'core', scene: 'buffering', q: 'Why is buffering needed?',
        a: 'To handle the speed (or data-size) difference between the producer and the consumer of data, so neither has to wait for the other at every step and the data flows smoothly.' },
      { type: 'w', tag: 'core', scene: 'spooling', q: 'Why is spooling used for printers?',
        a: 'A printer is slow and can print one job at a time. Spooling lets programs drop their jobs into a disk queue at full speed and continue working, while the printer prints the jobs one by one without mixing them.' },
      { type: 'w', tag: 'new', scene: 'buffering', q: 'Why is double buffering better than single buffering?',
        a: 'With two buffers, the device can fill one while the program reads the other, then they swap. With one buffer, one side often has to wait for the other to finish.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q4)', scene: 'differences', q: 'How does caching improve system performance?',
        a: 'It keeps copies of often-used data in a smaller, faster memory closer to where it is needed (e.g. CPU cache near the CPU). Repeated accesses are served from the fast cache instead of slower main memory or disk, reducing access time.' },
    ]},

    { title: 'C. Real-world scenarios', note: 'Interviewers like to see you connect theory to things you use daily.', qs: [
      { type: 'w', tag: 'new', scene: 'how', q: 'You press "A" while Chrome is running. Explain what happens inside the CPU and OS.',
        a: 'Keyboard raises a hardware interrupt → CPU finishes its instruction → saves Chrome\'s state → looks up the keyboard handler in the interrupt vector table → runs the ISR, which reads "A" and passes it towards Chrome → restores state and resumes Chrome.' },
      { type: 'w', tag: 'new', scene: 'buffering', q: 'YouTube shows a spinning "buffering…" circle. What is actually happening?',
        a: 'The buffer in RAM that holds upcoming video data has run empty because data is arriving slower than the player uses it. The player waits until enough data fills the buffer again.' },
      { type: 'w', tag: 'new', scene: 'spooling', q: 'Five employees print at the same time on one office printer. How does the OS handle it?',
        a: 'With spooling: each job is written into the print queue (spool) on the disk, and each employee\'s program continues immediately. The printer prints the jobs one by one, usually in first-in, first-out order.' },
      { type: 'w', tag: 'new', scene: 'timer', q: 'Your program has an infinite loop, but you can still open Task Manager and kill it. Which OS feature makes this possible?',
        a: 'The timer interrupt. It regularly gives control back to the OS, which keeps scheduling other processes (like Task Manager) even though your program never gives up the CPU by itself.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'A C program divides a number by zero and crashes. Which type of interrupt is this and who handles it?',
        a: 'An exception (some books call it a trap). The CPU detects the error and transfers control to the OS, which usually terminates the program and reports the error.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Your Python code calls open("notes.txt"). Which type of interrupt is involved?',
        a: 'A software interrupt / trap: open() leads to a system call, which uses a trap to switch to kernel mode so the OS can open the file.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'You copy a 2 GB movie to a pen drive and keep browsing smoothly. Which concepts help here?',
        a: 'Interrupts (the drive signals when it is ready or done instead of the CPU polling), buffering (data is held in RAM buffers between disk and pen drive), and DMA (🎯: the controller copies blocks without the CPU, interrupting once per block). The timer interrupt keeps the browser getting CPU time.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Your C program\'s printf output appears late, only when the program ends. Why?',
        a: 'Output is buffered: printf collects text in a buffer and writes it in bigger pieces. It is written when the buffer is flushed (e.g. buffer full, newline on a terminal, fflush(), or program exit).' },
    ]},

    { title: 'D. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Polling vs interrupts.',
        a: 'Polling: the CPU keeps checking the device\'s status bit; wastes CPU time; device served only when checked. Interrupt: the device signals the CPU on an interrupt line; CPU disturbed only when needed; served by the ISR.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Hardware interrupt vs software interrupt.',
        a: 'Hardware: caused by a device (keyboard, disk, timer), can come any time (asynchronous). Software/trap: caused by a program instruction, e.g. a system call, at a known point (synchronous).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Buffering vs spooling.',
        a: 'Buffering: small area in RAM, smooths speed difference for data passing through, overlaps I/O with the same job\'s work (video streaming). Spooling: queue on disk, holds whole jobs from many programs for a shared device, overlaps I/O of one job with other jobs (print queue). Spooling has a full form; buffering does not.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Buffer vs cache.',
        a: 'Buffer: holds data while it moves between producer and consumer, to handle speed differences. Cache: holds a copy of frequently used data in fast memory so it can be reused quickly.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Spooling vs caching.',
        a: 'Spooling queues complete jobs on disk so a slow shared device can process them one by one. Caching keeps copies of often-used data in fast memory to speed up repeated access.' },
      { type: 'w', tag: 'new', scene: 'buffering', q: 'Single buffer vs double buffer.',
        a: 'Single: one buffer, filled then emptied, so one side often waits. Double: two buffers; one is filled while the other is emptied, then they swap (buffer swapping), so less waiting.' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'Maskable vs non-maskable interrupt.',
        a: 'Maskable: can be temporarily disabled (masked) by the CPU. Non-maskable (NMI): cannot be ignored; used for critical events such as hardware failure.' },
    ]},

    { title: 'E. Interviewer follow-ups', note: 'Short questions that come right after "What is an interrupt?".', qs: [
      { type: 'w', tag: 'new', scene: 'how', q: 'What exactly does the CPU save when an interrupt comes?',
        a: 'The state of the running program: mainly the program counter (address of the next instruction) and the other registers.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Is a system call an interrupt?',
        a: 'Yes. It is carried out with a software interrupt / trap that switches the CPU to kernel mode so the OS can do the requested work.' },
      { type: 'w', tag: 'new', scene: 'timer', q: 'How does the OS get control back from a running program?',
        a: 'Through interrupts, mainly the timer interrupt (also when the program makes a system call or causes an exception).' },
      { type: 'w', tag: 'new', scene: 'spooling', q: 'Why is the spool kept on the disk and not in RAM?',
        a: 'Print jobs can be large and many may wait at once; the disk has plenty of space, and jobs can wait there until the printer is free.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Is polling ever better than interrupts?',
        a: 'Sometimes: when events come extremely often, the cost of handling an interrupt each time (save, look up, restore) can be higher than simply checking. For normal devices, interrupts are better.' },
      { type: 'w', tag: 'new', scene: 'spooling', q: 'Where can you see the spool on a Windows laptop?',
        a: 'In the printer\'s print queue (Settings → Printers → your printer → Open print queue). The list of waiting jobs is the spool.' },
    ]},

    { title: 'F. MCQs (placement test / IBPS SO style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'spooling', q: 'SPOOL stands for:', opts: ['Simultaneous Peripheral Operations On-Line', 'Sequential Program Output On Line', 'System Peripheral Output Overlap', 'Simultaneous Processing Of Online Logs'], ans: 0, a: 'Simultaneous Peripheral Operations On-Line.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'A system call made by a program is an example of a:', opts: ['Hardware interrupt', 'Software interrupt (trap)', 'Timer interrupt', 'Polling loop'], ans: 1, a: 'The program itself asks the OS for service using a trap.' },
      { type: 'mcq', tag: 'mcq', scene: 'buffering', q: 'Which keeps a YouTube video playing smoothly when the network slows briefly?', opts: ['Spooling', 'Polling', 'Buffering', 'Booting'], ans: 2, a: 'Buffering.' },
      { type: 'mcq', tag: 'mcq', scene: 'spooling', q: 'Spooling is most commonly associated with:', opts: ['Keyboard', 'Printer', 'Mouse', 'CPU registers'], ans: 1, a: 'The print spooler / print queue.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'In polling, who checks whether a device needs service?', opts: ['The device', 'The CPU', 'The printer', 'The user'], ans: 1, a: 'The CPU repeatedly checks the device.' },
      { type: 'mcq', tag: 'mcq', scene: 'how', q: 'The table that gives the address of the handler for each interrupt is the:', opts: ['Page table', 'Interrupt vector table', 'Process table', 'File allocation table'], ans: 1, a: 'Interrupt vector table.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'Dividing a number by zero in a program causes a(n):', opts: ['Hardware interrupt', 'Exception', 'Timer interrupt', 'Spool'], ans: 1, a: 'Exception (some books say trap).' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'Which of these is a hardware interrupt?', opts: ['A system call', 'Divide by zero', 'Disk finished reading a block', 'A function call in C'], ans: 2, a: 'It comes from a device (the disk).' },
      { type: 'mcq', tag: 'mcq', scene: 'timer', q: 'Which interrupt lets the OS take the CPU back from a running process for time-sharing?', opts: ['Keyboard interrupt', 'Timer interrupt', 'Printer interrupt', 'Page fault'], ans: 1, a: 'Timer interrupt.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'In spooling, waiting jobs are usually stored in:', opts: ['CPU registers', 'Cache memory', 'Disk (secondary storage)', 'ROM'], ans: 2, a: 'The spool is a queue on the disk.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'Buffering overlaps the I/O of a job with:', opts: ['The computation of other jobs', 'Its own computation', 'Booting', 'Page replacement'], ans: 1, a: 'Buffering: same job. Spooling: I/O of one job overlaps with other jobs.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'An interrupt that cannot be disabled by the CPU is called:', opts: ['Maskable interrupt', 'Non-maskable interrupt', 'Software interrupt', 'Vectored polling'], ans: 1, a: 'Non-maskable interrupt (NMI).' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'what', q: 'Polling wastes less CPU time than interrupts for a keyboard.', ans: false, a: 'False. Polling wastes CPU time asking again and again.' },
      { type: 'tf', tag: 'new', scene: 'how', q: 'After handling an interrupt, the CPU restarts the interrupted program from the beginning.', ans: false, a: 'False. It restores the saved state and resumes exactly where it stopped.' },
      { type: 'tf', tag: 'new', scene: 'spooling', q: 'The spool (print queue) is kept on the disk.', ans: true, a: 'True.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'Buffering and caching are exactly the same thing.', ans: false, a: 'False. A buffer smooths a speed gap for data passing through; a cache keeps a copy for faster reuse.' },
      { type: 'tf', tag: 'new', scene: 'types', q: 'A timer tick is a hardware interrupt.', ans: true, a: 'True. It comes from the hardware timer.' },
      { type: 'tf', tag: 'new', scene: 'buffering', q: 'In double buffering, one buffer is filled while the other is being emptied.', ans: true, a: 'True.' },
    ]},
  ],
};
