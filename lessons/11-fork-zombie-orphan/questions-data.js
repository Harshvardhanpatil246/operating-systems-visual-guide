/* Lesson 11 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * All fork-count answers were double-checked with a small simulation script.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const SRC_GATE12 = 'GATE CS 2012 official paper (seen on Testbook\'s question page)';
const QBANK = {
  lesson: 'Lesson 11: fork(), Zombie and Orphan Processes',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'core', scene: 'fork', q: 'What is fork()?',
        a: 'fork() is a Unix/Linux system call that creates a new process by duplicating the calling process. The caller is the parent; the new process is the child.' },
      { type: 'w', tag: 'core', scene: 'fork', q: 'What does fork() return in the parent, in the child, and on failure?',
        a: 'In the parent: the child\'s PID (a positive number). In the child: 0. On failure: -1 in the parent, and no child is created.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What are a parent process and a child process?',
        a: 'The parent is the process that creates another process; the child is the new process it created. Every process knows its parent\'s PID (PPID).' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a process tree? Which process is at the top on Linux?',
        a: 'The family tree formed by parent → child links between processes. On Linux, init (PID 1) is at the top; on most modern distributions init is systemd.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q44)', scene: 'zombie', q: 'What is a zombie process?',
        a: 'A process that has finished execution but still has an entry in the process table, because its parent has not yet read its exit status with wait(). It shows as Z / &lt;defunct&gt; in ps.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q45)', scene: 'orphan', q: 'What are orphan processes?',
        a: 'Processes that are still running after their parent has finished. The OS gives them to init/systemd (PID 1), which becomes the new parent.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q12)', scene: 'orphan', q: 'What are orphan processes, and how do they occur?',
        a: 'An orphan occurs when a parent process ends before its child. The child keeps running; on Unix/Linux it is adopted by init (PID 1) or a subreaper, which reaps it when it ends.' },
      { type: 'w', tag: 'core', scene: 'exec', q: 'What does exec() do?',
        a: 'It replaces the program running in the current process with a new program. The PID stays the same, and on success exec does not return. (Real Linux system call: execve.)' },
      { type: 'w', tag: 'core', scene: 'exec', q: 'What does wait() do?',
        a: 'The parent pauses until a child finishes, then collects the child\'s exit status. It returns the PID of the finished child, or -1 on error. It also removes the child\'s zombie entry (reaping).' },
      { type: 'w', tag: 'core', scene: 'zombie', q: 'What does "reaping" a process mean?',
        a: 'Removing a finished child\'s entry from the process table by reading its exit status with wait().' },
    ]},

    { title: 'B. Concepts: the "why" and "how" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'new', scene: 'fork', q: 'Why does fork() return 0 to the child and the child\'s PID to the parent?',
        a: 'So the same code can tell the two apart and do different jobs. The parent may have many children, so it needs each child\'s PID; the child can always get its parent\'s PID with getppid(), and 0 is never a normal child\'s PID.' },
      { type: 'w', tag: 'new', scene: 'fork', q: 'After fork(), where does the child start running?',
        a: 'From the line right after the fork() call, the same place as the parent. It does not start from the beginning of main().' },
      { type: 'w', tag: 'new', scene: 'fork', q: 'Do the parent and child share variables after fork()?',
        a: 'No. The child gets a copy of the parent\'s memory at the moment of fork. After that, each has separate memory, so a change in one is not seen by the other.' },
      { type: 'w', tag: 'new', scene: 'exec', q: 'Why does a shell use fork() and then exec(), instead of only exec()?',
        a: 'exec() replaces the program of the process that calls it. If the shell called exec itself, the shell would be gone. fork() first makes a child, the child calls exec, and the shell stays alive for the next command.' },
      { type: 'w', tag: 'new', scene: 'zombie', q: 'Why does the kernel keep a zombie\'s entry instead of deleting it at once?',
        a: 'So the parent can still read the child\'s exit status (and resource usage) with wait(). The kernel keeps only a small record: PID, exit status, CPU time used.' },
      { type: 'w', tag: 'core', scene: 'zombie', q: 'How can zombie processes be prevented?',
        a: 'The parent should call wait()/waitpid() for every child, often in a handler for the SIGCHLD signal. If the parent exits, init adopts the zombies and reaps them.' },
      { type: 'w', tag: 'new', scene: 'zombie', q: 'Why are many zombie processes harmful, even though they use no CPU?',
        a: 'Each zombie keeps a process-table entry and its PID. If the table fills up, the system cannot create new processes.' },
      { type: 'w', tag: 'new', scene: 'orphan', q: 'Why doesn\'t an orphan process stay a zombie forever after it finishes?',
        a: 'Its new parent, init (or a subreaper), calls wait() when it ends and reaps it.' },
      { type: 'w', tag: 'new', scene: 'count', q: 'Explain why n fork() calls in a row give 2ⁿ processes.',
        a: 'Each fork is run by every process that exists at that moment, and each of them creates one child. So the number of processes doubles at every fork: 1 → 2 → 4 → … → 2ⁿ.' },
    ]},

    { title: 'C. Numericals: count the processes and prints', note: 'Asked in online MCQ tests and GATE. Draw the tree; count only the processes that exist when a line runs.', qs: [
      { type: 'w', tag: 'new', scene: 'count', q: 'How many times is hello printed? fork(); printf("hello\\n");',
        a: '2 times. After one fork there are 2 processes, and both run printf.' },
      { type: 'w', tag: 'new', scene: 'count', q: 'How many times is hello printed? fork(); fork(); printf("hello\\n"); Draw the tree.',
        a: '4 times. Fork 1: P → P, C1. Fork 2: both run it → P, C2, C1, C3. 4 processes each print once.' },
      { type: 'w', tag: 'new', scene: 'count', q: 'How many times is hello printed with three fork() calls in a row followed by printf("hello\\n")? How many child processes?',
        a: 'hello is printed 8 times (2³ = 8 processes). Child processes = 8 − 1 = 7.' },
      { type: 'w', tag: 'new', scene: 'count', q: 'What is printed? printf("A\\n"); fork(); printf("B\\n");',
        a: 'A once, then B twice. Only one process exists when A is printed; after the fork, both processes print B.' },
      { type: 'w', tag: 'new', scene: 'count', q: 'How many times is "child" printed? if (fork() == 0) printf("child\\n");',
        a: 'Once. Two processes exist, but fork returns 0 only in the child.' },
      { type: 'w', tag: 'new', scene: 'fork', q: 'What is printed? int x = 5; fork(); x = x + 1; printf("%d\\n", x);',
        a: '6 is printed twice. Each process adds 1 to its own copy of x (separate memory), so neither prints 7.' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'How many times is "hi" printed? for (i = 0; i < 3; i++) { fork(); printf("hi\\n"); }',
        a: '14 times. Round 1: 2 processes print; round 2: 4 print; round 3: 8 print. 2 + 4 + 8 = 14.' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'How many processes are there in total, and how many times is X printed? fork() && fork(); printf("X\\n");',
        a: '3 processes, X printed 3 times. The first child gets 0, so && stops and it does not run the second fork. The parent gets a non-zero value, runs the second fork, and makes one more child.' },
    ]},

    { title: 'D. Real-world scenarios', note: 'Interviewers like to see you connect theory to real systems.', qs: [
      { type: 'w', tag: 'new', scene: 'exec', q: 'You type ls in a Linux terminal. Explain how the shell runs it using fork, exec and wait.',
        a: 'bash calls fork() → a child copy of bash (new PID). The child calls exec() → its program becomes ls (same PID). The parent calls wait(). ls prints the files and exits with status 0; the parent\'s wait() returns, and bash shows the prompt again.' },
      { type: 'w', tag: 'new', scene: 'zombie', q: 'On a server, ps shows hundreds of processes marked &lt;defunct&gt;. What are they, what caused them, and how do you fix it?',
        a: 'They are zombie processes: children that finished, but the parent never called wait(). Fix the parent program to call wait()/waitpid() (e.g. in a SIGCHLD handler). As an immediate fix, ending the parent makes init adopt and reap them.' },
      { type: 'w', tag: 'new', scene: 'zombie', q: 'A teammate tries "kill -9" on a zombie process, but it is still listed. Why?',
        a: 'A zombie is already dead; there is nothing to kill. Only its parent calling wait() (or the parent ending, so init reaps it) removes the entry.' },
      { type: 'w', tag: 'new', scene: 'orphan', q: 'A program starts a child and exits immediately, while the child keeps running. What is the child now, and who is its parent?',
        a: 'It is an orphan. It is re-parented to init/systemd (PID 1), or to the nearest subreaper. Daemons (background services) are often created this way on purpose.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Your Python script starts many child processes with subprocess.Popen but never waits for them. What problem can appear?',
        a: 'Finished children stay as zombies until the script waits for them (or exits). Call wait() on each Popen object to collect them.' },
    ]},

    { title: 'E. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'What is the difference between a zombie process and an orphan process?',
        a: 'Zombie: the child has finished, the parent is alive but has not called wait(); only a process-table entry remains. Orphan: the child is still running, the parent has finished; init/systemd adopts it. Trick: zombie = dead child, orphan = dead parent.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'What is the difference between fork() and exec()?',
        a: 'fork() creates a new process (a copy, new PID) and returns twice. exec() creates no new process; it replaces the program in the current process (same PID) and does not return on success.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'After fork(), what is the same and what is different between parent and child?',
        a: 'Same: code, variable values at the moment of fork, open files, the next line to run. Different: PID and PPID, fork\'s return value, and separate memory after fork.' },
      { type: 'w', tag: 'new', scene: 'exec', q: 'How does process creation on Windows differ from Linux?',
        a: 'Linux uses two steps: fork() (copy) then exec() (new program). Windows has no fork; CreateProcess creates the process and loads the program in one call.' },
    ]},

    { title: 'F. MCQs (placement test / GATE style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_GATE12, scene: 'count', q: 'A process executes the code fork(); fork(); fork(); The total number of child processes created is:', opts: ['3', '4', '7', '8'], ans: 2, a: '2³ = 8 processes in total, so 8 − 1 = 7 children.' },
      { type: 'mcq', tag: 'mcq', scene: 'fork', q: 'After a successful fork(), the value returned in the child process is:', opts: ['The child\'s PID', 'The parent\'s PID', '0', '-1'], ans: 2, a: 'The child gets 0; the parent gets the child\'s PID.' },
      { type: 'mcq', tag: 'mcq', scene: 'fork', q: 'After a successful fork(), the value returned in the parent process is:', opts: ['0', 'The child\'s PID', '1', 'The parent\'s own PID'], ans: 1, a: 'The parent gets the child\'s PID (a positive number).' },
      { type: 'mcq', tag: 'mcq', scene: 'fork', q: 'fork() returns -1 when:', opts: ['The child finishes', 'A child could not be created', 'The parent finishes first', 'exec() fails'], ans: 1, a: '-1 means fork failed and no child was created.' },
      { type: 'mcq', tag: 'mcq', scene: 'count', q: 'How many times is "hello" printed by: fork(); fork(); printf("hello\\n");', opts: ['2', '3', '4', '8'], ans: 2, a: '2² = 4 processes, each prints once.' },
      { type: 'mcq', tag: 'mcq', scene: 'count', q: 'A program calls fork() 4 times in a row and then prints one line. How many times is the line printed?', opts: ['4', '8', '15', '16'], ans: 3, a: '2⁴ = 16 processes, each prints once.' },
      { type: 'mcq', tag: 'mcq', scene: 'count', q: 'for (i = 0; i < n; i++) fork(); The total number of processes (including the original) is:', opts: ['n', '2n', '2ⁿ', '2ⁿ − 1'], ans: 2, a: 'n forks in a row → 2ⁿ processes; 2ⁿ − 1 of them are children.' },
      { type: 'mcq', tag: 'mcq', scene: 'count', q: 'printf("A\\n"); fork(); printf("B\\n"); How many lines are printed in total?', opts: ['2', '3', '4', '1'], ans: 1, a: 'A once (before fork) + B twice = 3 lines.' },
      { type: 'mcq', tag: 'mcq', scene: 'zombie', q: 'A process that has finished but whose parent has not yet called wait() is called a:', opts: ['Orphan process', 'Zombie process', 'Daemon process', 'Child thread'], ans: 1, a: 'Zombie (defunct) process.' },
      { type: 'mcq', tag: 'mcq', scene: 'orphan', q: 'On Linux, an orphan process is adopted by:', opts: ['The shell that started it', 'Its sibling', 'init / systemd (PID 1) or a subreaper', 'Nobody; it is killed'], ans: 2, a: 'Orphans are re-parented to init (PID 1) or the nearest subreaper.' },
      { type: 'mcq', tag: 'mcq', scene: 'zombie', q: 'In the output of the ps command, a zombie process is shown with the state:', opts: ['R', 'S', 'Z', 'T'], ans: 2, a: 'Z, and it is marked &lt;defunct&gt;.' },
      { type: 'mcq', tag: 'mcq', scene: 'exec', q: 'Which call replaces the current program of a process with a new program, keeping the same PID?', opts: ['fork()', 'exec()', 'wait()', 'exit()'], ans: 1, a: 'exec() (the real Linux system call is execve).' },
      { type: 'mcq', tag: 'mcq', scene: 'zombie', q: 'Which call should a parent make to prevent its finished children from staying zombies?', opts: ['fork()', 'exec()', 'wait()', 'sleep()'], ans: 2, a: 'wait() / waitpid() collects the exit status and removes the entry.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'fork() && fork(); printf("X\\n"); How many times is X printed?', opts: ['2', '3', '4', '1'], ans: 1, a: '3. The first child gets 0, so && skips the second fork for it; only the parent forks again.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'for (i = 0; i < 3; i++) { fork(); printf("hi\\n"); } How many times is "hi" printed?', opts: ['8', '6', '14', '7'], ans: 2, a: '2 + 4 + 8 = 14.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'fork', q: 'fork() returns the child\'s PID inside the child process.', ans: false, a: 'False. The child gets 0; the parent gets the child\'s PID.' },
      { type: 'tf', tag: 'new', scene: 'fork', q: 'After fork(), the child starts running from the beginning of main().', ans: false, a: 'False. It continues from the line after fork().' },
      { type: 'tf', tag: 'new', scene: 'fork', q: 'If the child changes a variable after fork(), the parent sees the new value.', ans: false, a: 'False. They have separate memory.' },
      { type: 'tf', tag: 'new', scene: 'count', q: 'Three fork() calls in a row create 8 child processes.', ans: false, a: 'False. They give 8 processes in total, of which 7 are children.' },
      { type: 'tf', tag: 'new', scene: 'exec', q: 'exec() creates a new process with a new PID.', ans: false, a: 'False. exec() replaces the program; the PID stays the same.' },
      { type: 'tf', tag: 'new', scene: 'zombie', q: 'A zombie process can be removed with kill -9.', ans: false, a: 'False. It is already dead; its parent must call wait() (or the parent must end so init reaps it).' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'An orphan process is a child whose parent has died while the child is still running.', ans: true, a: 'True.' },
      { type: 'tf', tag: 'new', scene: 'zombie', q: 'A zombie process still uses the CPU.', ans: false, a: 'False. It has finished; only a small process-table entry remains.' },
      { type: 'tf', tag: 'new', scene: 'exec', q: 'Windows creates processes using fork().', ans: false, a: 'False. Windows uses CreateProcess.' },
      { type: 'tf', tag: 'new', scene: 'what', q: 'On Linux, init (often systemd) has PID 1.', ans: true, a: 'True.' },
    ]},
  ],
};
