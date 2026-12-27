/* Lesson 8 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened fresher interview question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const QBANK = {
  lesson: 'Lesson 8: Process States and PCB',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q4); also ' + SRC_GFG + ' (Q2)', scene: 'what', q: 'What are the different process states in an OS?',
        a: 'New (being created), Ready (in RAM, waiting for the CPU), Running (instructions being executed), Waiting / Blocked (waiting for an I/O or event), Terminated / Exit (finished).' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Intermediate, Q14)', scene: 'pcb', q: 'Explain the purpose of a process control block (PCB).',
        a: 'The PCB is the data structure the OS keeps for each process. It stores the process\'s state, program counter, registers, memory, I/O and other details, so the OS can manage the process and save and restore its state correctly during a context switch.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q50)', scene: 'pcb', q: 'What is PCB?',
        a: 'Process Control Block: a data structure in the OS kernel, one per process, holding everything needed to manage it: PID, state, program counter, CPU registers, scheduling info, memory info, I/O info, accounting info.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q1)', scene: 'pcb-where', q: 'What is a process and what is a process table?',
        a: 'A process is a program in execution. The process table is the kernel\'s table of all processes; each entry is (or points to) the PCB of one process, found by its PID.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is meant by the "state" of a process?',
        a: 'Its current condition: what it is doing right now, e.g. being created, waiting for the CPU, running, waiting for I/O, or finished.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is the Ready state?',
        a: 'The process is loaded in RAM and can run, but it is waiting for the CPU, in the ready queue.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is the Waiting (Blocked) state?',
        a: 'The process cannot continue until some event happens, such as an I/O operation finishing, a key press or network data arriving.' },
      { type: 'w', tag: 'core', scene: 'transitions', q: 'What does "dispatch" mean?',
        a: 'Giving the CPU to the process that the scheduler picked from the ready queue: Ready → Running.' },
      { type: 'w', tag: 'core', scene: 'transitions', q: 'What is preemption?',
        a: 'The OS taking the CPU away from a running process before it finishes (e.g. its time slice is over), so another process can run. The preempted process goes to Ready.' },
      { type: 'w', tag: 'core', scene: 'queues', q: 'What is the ready queue?',
        a: 'The queue of processes in the Ready state, waiting for the CPU. In practice it is a linked list of their PCBs.' },
      { type: 'w', tag: 'core', scene: 'queues', q: 'What is a device (waiting) queue?',
        a: 'A queue of processes in the Waiting state that are waiting for a particular device or event, e.g. the disk queue. Usually there is one per device.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'Why does the OS need to keep track of process states?',
        a: 'Only one process per core can run at a time. The OS must know which processes can run (Ready), which is running, and which are stuck waiting for I/O, so it gives the CPU only to processes that can use it.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'Why does the OS need a PCB for every process?',
        a: 'To identify and manage each process (state, priority, memory, open files) and to save where it stopped (program counter, registers) so it can be paused and resumed correctly.' },
      { type: 'w', tag: 'new', scene: 'pcb', q: 'Why are the program counter and CPU registers saved in the PCB?',
        a: 'They are the process\'s exact point of execution and its work-in-progress values. Saving them lets the process later continue exactly where it stopped.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'Why does a process go from Waiting to Ready and not directly to Running?',
        a: 'When its I/O finishes, the CPU may be busy with another process. It must wait for its turn and be dispatched by the scheduler, like every other ready process.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'Why is the Ready → Waiting transition not possible?',
        a: 'A process enters Waiting by requesting I/O or waiting for an event, which requires executing an instruction. Only a Running process executes instructions, so a Ready process cannot do this.' },
      { type: 'w', tag: 'new', scene: 'queues', q: 'Why does the OS move a process that is waiting for the disk out of the CPU?',
        a: 'It cannot do any useful work until the data arrives. Keeping it on the CPU would waste CPU time, so the OS runs another ready process meanwhile.' },
      { type: 'w', tag: 'new', scene: 'pcb-where', q: 'Why is the PCB kept in kernel memory and not in the process\'s own memory?',
        a: 'For protection. If a process could change its PCB, it could give itself top priority or access another process\'s memory. Kernel memory cannot be accessed by user programs.' },
      { type: 'w', tag: 'new', scene: 'pcb-where', q: 'How does the PCB make context switching possible? (preview)',
        a: 'When switching, the OS saves the old process\'s program counter and registers into its PCB and loads the next process\'s saved values from its PCB. Details in Lesson 9.' },
      { type: 'w', tag: 'new', scene: 'pcb', q: 'Why does the PCB store accounting information?',
        a: 'To record how much CPU time and other resources the process has used and its time limits, for statistics and for enforcing those limits.' },
    ]},

    { title: 'C. Real-world scenarios', note: 'Interviewers like to see you connect theory to apps you use daily.', qs: [
      { type: 'w', tag: 'new', scene: 'example', q: 'A video player needs the next part of a movie file from the disk. Trace its states until it plays again.',
        a: 'Running → Waiting (in the disk queue; CPU given to another process) → disk read done → Ready → dispatched → Running.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'You are typing in MS Word. Which state is Word in most of the time, and why?',
        a: 'Waiting: it waits for your next key press (an input event). When a key is pressed, it goes to Ready, is dispatched, handles the key, and waits again.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'Chrome is running when its time slice ends. What happens to its state and why?',
        a: 'The timer interrupt lets the OS preempt it: Running → Ready. It can still run, so it waits in the ready queue for its next turn.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'You double-click Spotify. Which states does it pass through before music starts playing?',
        a: 'New (OS creates the process and its PCB) → Ready (admitted, in RAM) → Running (dispatched). It will then move between Running, Ready and Waiting while it plays.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'On a Linux server, `ps` shows a process with STAT "D". What does that mean?',
        a: 'Uninterruptible sleep, usually waiting for I/O: it is in a waiting (blocked) state.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'You run `kill 4120` on Linux. Where does the number 4120 come from?',
        a: 'It is the process ID (PID), stored in the process\'s PCB and used by the OS to find the process in the process table.' },
      { type: 'w', tag: 'new', scene: 'queues', q: 'A laptop has 1 CPU core and 50 open processes. How many are Running? Where are the others?',
        a: 'Only 1 is Running. The others are in the ready queue (waiting for the CPU) or in device queues (waiting for I/O / events).' },
      { type: 'w', tag: 'new', scene: 'pcb-where', q: 'You close an app. What does the OS do with its PCB?',
        a: 'The process moves to Terminated; the OS frees its memory and resources and removes its PCB from the process table (after the parent collects its exit status).' },
    ]},

    { title: 'D. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Ready state vs Waiting (Blocked) state?',
        a: 'Ready: can run, needs only the CPU, sits in the ready queue, goes to Running when dispatched. Waiting: cannot run until an I/O/event completes, sits in a device queue, goes to Ready when the event completes.' },
      { type: 'w', tag: 'core', scene: 'queues', q: 'Ready queue vs device queue?',
        a: 'Ready queue: processes waiting for the CPU, usually one queue. Device queue: processes waiting for a specific device/event, usually one per device. Both hold PCBs.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Process vs PCB?',
        a: 'The process is the running program itself (code, data, heap, stack in user memory). The PCB is the OS\'s record about it, kept in kernel memory, used to manage, pause and resume it.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'PCB vs process table?',
        a: 'A PCB holds information about one process. The process table is the kernel\'s collection of all PCBs (one entry per process).' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'Running → Ready vs Running → Waiting: what causes each?',
        a: 'Running → Ready: the OS takes the CPU away (interrupt: time slice over or higher-priority process); the process could still run. Running → Waiting: the process itself asks for I/O or waits for an event and cannot continue.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'New state vs Ready state?',
        a: 'New: the OS is still creating the process (setting up memory and the PCB). Ready: creation is done, it is admitted into memory and only waits for the CPU.' },
    ]},

    { title: 'E. Interviewer follow-ups', note: 'Short questions that come right after "What are the process states?".', qs: [
      { type: 'w', tag: 'core', scene: 'transitions', q: 'Draw the 5-state diagram and name the cause on each arrow.',
        a: 'New →(admitted)→ Ready →(dispatch)→ Running; Running →(interrupt / time slice over)→ Ready; Running →(I/O or event wait)→ Waiting; Waiting →(I/O or event done)→ Ready; Running →(exit)→ Terminated.' },
      { type: 'w', tag: 'core', scene: 'transitions', q: 'How many processes can be in the Running state at once?',
        a: 'At most one per CPU core (n cores → at most n running).' },
      { type: 'w', tag: 'core', scene: 'pcb', q: 'Name the main fields of a PCB.',
        a: 'Process ID, process state, program counter, CPU registers, CPU scheduling info, memory-management info, I/O status info (open files), accounting info.' },
      { type: 'w', tag: 'new', scene: 'pcb', q: 'What is the PCB called in Linux?',
        a: 'task_struct (a C structure in the Linux kernel). PCB is also called a process descriptor.' },
      { type: 'w', tag: 'new', scene: 'queues', q: 'Does the ready queue store the processes themselves?',
        a: 'No. It stores (links) their PCBs. Moving a process to a queue means moving its PCB into that list.' },
      { type: 'w', tag: 'new', scene: 'transitions', q: 'Which states can a process visit more than once, and which only once?',
        a: 'Ready, Running and Waiting can repeat many times. New and Terminated happen only once.' },
      { type: 'w', tag: 'new', scene: 'pcb-where', q: 'When is a PCB created and when is it deleted?',
        a: 'Created when the process is created (New state); removed when the process terminates and its exit status has been collected.' },
    ]},

    { title: 'F. MCQs (placement test / IBPS SO style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'transitions', q: 'A running process\'s time slice expires. It moves to:', opts: ['Waiting', 'Ready', 'Terminated', 'New'], ans: 1, a: 'Ready. It is preempted but can still run.' },
      { type: 'mcq', tag: 'mcq', scene: 'transitions', q: 'Which state transition is NOT possible?', opts: ['Running → Waiting', 'Waiting → Ready', 'Ready → Waiting', 'Ready → Running'], ans: 2, a: 'Only a running process can request I/O.' },
      { type: 'mcq', tag: 'mcq', scene: 'transitions', q: 'A process requests to read a file from the disk. It moves from Running to:', opts: ['Ready', 'Waiting (Blocked)', 'Terminated', 'New'], ans: 1, a: 'It waits for the I/O to complete.' },
      { type: 'mcq', tag: 'mcq', scene: 'transitions', q: 'When the I/O of a blocked process completes, it moves to:', opts: ['Running', 'Ready', 'Terminated', 'New'], ans: 1, a: 'Waiting → Ready, never directly to Running.' },
      { type: 'mcq', tag: 'mcq', scene: 'pcb', q: 'Which of these is NOT normally stored in a PCB?', opts: ['Program counter', 'Process ID', 'Source code of the program', 'CPU registers'], ans: 2, a: 'The code is in the process\'s memory, not in the PCB.' },
      { type: 'mcq', tag: 'mcq', scene: 'pcb', q: 'PCB stands for:', opts: ['Program Control Block', 'Process Control Block', 'Process Communication Buffer', 'Program Counter Block'], ans: 1, a: 'Process Control Block.' },
      { type: 'mcq', tag: 'mcq', scene: 'transitions', q: 'On a single-core CPU, the maximum number of processes in the Running state at any instant is:', opts: ['0', '1', '2', 'No limit'], ans: 1, a: 'One per core.' },
      { type: 'mcq', tag: 'mcq', scene: 'queues', q: 'The ready queue contains processes that are:', opts: ['Waiting for I/O', 'Waiting for the CPU', 'Being created', 'Finished'], ans: 1, a: 'Ready processes wait for the CPU.' },
      { type: 'mcq', tag: 'mcq', scene: 'pcb-where', q: 'Where does the OS keep the PCBs?', opts: ['In each process\'s heap', 'In kernel memory (process table)', 'On the hard disk only', 'In the CPU cache only'], ans: 1, a: 'Protected kernel memory, in the process table.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'A process that is ready to run but has been swapped out to the disk is in which state?', opts: ['Suspend-Blocked', 'Suspend-Ready', 'Terminated', 'Running'], ans: 1, a: 'Suspend-Ready (ready, but swapped out).' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'A Suspend-Blocked process\'s event completes while it is still on the disk. It moves to:', opts: ['Running', 'Ready', 'Suspend-Ready', 'Terminated'], ans: 2, a: 'It is no longer blocked, but still swapped out → Suspend-Ready.' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'transitions', q: 'After its I/O completes, a process goes directly to the Running state.', ans: false, a: 'False. It goes to Ready first.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'A process in the Ready state is waiting for the CPU, while a process in the Waiting state is waiting for an I/O or event.', ans: true, a: 'True.' },
      { type: 'tf', tag: 'new', scene: 'transitions', q: 'When its time slice ends, a process moves to the Waiting state.', ans: false, a: 'False. It moves to Ready; it can still run.' },
      { type: 'tf', tag: 'new', scene: 'pcb', q: 'Every process has its own PCB.', ans: true, a: 'True. One process = one PCB.' },
      { type: 'tf', tag: 'new', scene: 'pcb-where', q: 'A user program can directly edit its own PCB to raise its priority.', ans: false, a: 'False. PCBs are in protected kernel memory.' },
      { type: 'tf', tag: 'new', scene: 'transitions', q: 'A process can be in the New state many times during its life.', ans: false, a: 'False. New and Terminated happen only once.' },
      { type: 'tf', tag: 'new', scene: 'queues', q: 'The ready queue is usually implemented as a linked list of PCBs.', ans: true, a: 'True (in the standard textbook model).' },
      { type: 'tf', tag: 'new', scene: 'what', q: '"Blocked" and "Waiting" are two names for the same state in the 5-state model.', ans: true, a: 'True.' },
    ]},
  ],
};
