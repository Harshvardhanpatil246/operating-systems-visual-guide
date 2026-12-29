/* Roadmap data. Set `path` when a lesson is published. */
const PRIORITY = {
  must: ['must', '🔴 Must learn'],
  imp: ['imp', '🟡 Important'],
  aware: ['aware', '🟢 Awareness'],
  gate: ['gate', '🎯 GATE / Govt'],
};
const MODULES = [
  { title: 'Module 1: Foundations', lessons: [
    [1, 'Introduction to Operating Systems', 'must', 'lessons/01-introduction-to-operating-systems/'],
    [2, 'Types of OS (Batch, Multiprogramming, Multitasking, Real-time…)', 'must', 'lessons/02-types-of-operating-systems/'],
    [3, 'Kernel, Shell, User mode vs Kernel mode', 'must', 'lessons/03-kernel-shell-user-kernel-mode/'],
    [4, 'System Calls', 'must', 'lessons/04-system-calls/'],
    [5, 'Booting Process (BIOS / UEFI, Bootloader)', 'imp', 'lessons/05-booting-process/'],
    [6, 'Interrupts, Buffering and Spooling', 'imp', 'lessons/06-interrupts-buffering-spooling/'],
  ]},
  { title: 'Module 2: Processes & Threads', lessons: [
    [7, 'Program vs Process, Process Memory Layout', 'must', 'lessons/07-program-vs-process/'],
    [8, 'Process States and PCB', 'must', 'lessons/08-process-states-and-pcb/'],
    [9, 'Context Switching, Schedulers, Dispatcher', 'imp', 'lessons/09-context-switching-schedulers-dispatcher/'],
    [10, 'Threads, Process vs Thread, Multithreading', 'must', 'lessons/10-threads-process-vs-thread/'],
    [11, 'fork(), Zombie and Orphan Processes', 'imp', 'lessons/11-fork-zombie-orphan/'],
    [12, 'Inter-Process Communication (IPC)', 'imp', 'lessons/12-inter-process-communication/'],
  ]},
  { title: 'Module 3: CPU Scheduling', lessons: [
    [13, 'Scheduling Basics: AT, BT, WT, TAT, Preemptive vs Non-preemptive', 'must', 'lessons/13-cpu-scheduling-basics/'],
    [14, 'FCFS and SJF / SRTF', 'must', 'lessons/14-fcfs-sjf-srtf/'],
    [15, 'Priority Scheduling, Starvation, Aging', 'must', 'lessons/15-priority-scheduling-starvation-aging/'],
    [16, 'Round Robin', 'must', 'lessons/16-round-robin/'],
    [17, 'Multilevel Queue & Feedback Queue', 'aware', 'lessons/17-multilevel-queue-feedback/'],
  ]},
  { title: 'Module 4: Synchronization', lessons: [
    [18, 'Race Condition and Critical Section', 'must', 'lessons/18-race-condition-critical-section/'],
    [19, 'Mutex and Semaphore', 'must', 'lessons/19-mutex-semaphore/'],
    [20, 'Producer-Consumer, Readers-Writers, Dining Philosophers', 'imp', 'lessons/20-classic-synchronization-problems/'],
    [21, "Peterson's Solution, Monitors", 'gate', 'lessons/21-peterson-solution-monitors/'],
  ]},
  { title: 'Module 5: Deadlock', lessons: [
    [22, 'Deadlock and its 4 Necessary Conditions', 'must', 'lessons/22-deadlock-conditions/'],
    [23, 'Prevention, Avoidance, Detection, Recovery', 'must', 'lessons/23-deadlock-handling/'],
    [24, "Banker's Algorithm", 'imp', 'lessons/24-bankers-algorithm/'],
  ]},
  { title: 'Module 6: Memory Management', lessons: [
    [25, 'Logical vs Physical Address, MMU, Memory Hierarchy', 'must', 'lessons/25-memory-basics/'],
    [26, 'Contiguous Allocation & Fragmentation', 'must', 'lessons/26-contiguous-allocation-fragmentation/'],
    [27, 'Paging, Page Table, TLB', 'must', 'lessons/27-paging-page-table-tlb/'],
    [28, 'Segmentation, Paging vs Segmentation', 'must', 'lessons/28-segmentation/'],
    [29, 'Virtual Memory, Demand Paging, Page Fault', 'must', 'lessons/29-virtual-memory-demand-paging/'],
    [30, 'Page Replacement: FIFO, LRU, Optimal', 'must', 'lessons/30-page-replacement/'],
    [31, 'Thrashing', 'imp', 'lessons/31-thrashing/'],
  ]},
  { title: 'Module 7: Storage & Files', lessons: [
    [32, 'File Systems & Allocation Methods', 'imp', 'lessons/32-file-systems-allocation/'],
    [33, 'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)', 'imp', 'lessons/33-disk-scheduling/'],
    [34, 'RAID Levels', 'aware', 'lessons/34-raid/'],
  ]},
  { title: 'Module 8: Practical & Revision', lessons: [
    [35, 'Linux Basics for Interviews', 'imp', 'lessons/35-linux-basics/'],
    [36, 'Virtualization: VM vs Container', 'aware', 'lessons/36-virtualization-vm-container/'],
    [37, 'Windows vs Linux vs macOS, 32-bit vs 64-bit', 'aware', 'lessons/37-os-comparison-32-64-bit/'],
    [38, 'Final Revision: Top OS Interview Q&A', 'must', 'lessons/38-final-revision/'],
  ]},
];

function renderRoadmap(root) {
  let ready = 0, total = 0;
  root.innerHTML = MODULES.map(m => `
    <div class="module"><h2>${m.title}</h2><div class="grid">
      ${m.lessons.map(([n, t, p, path]) => {
        total++; if (path) ready++;
        const [cls, label] = PRIORITY[p];
        return `<a class="card ${path ? '' : 'locked'}" ${path ? `href="${path}"` : ''}>
          <div class="num">LESSON ${String(n).padStart(2, '0')}</div>
          <h3>${t}</h3>
          <div class="meta"><span class="pill ${cls}">${label}</span>
          <span class="status ${path ? 'ready' : ''}">${path ? '▶ Interactive lesson ready' : 'Coming soon'}</span></div>
        </a>`;
      }).join('')}
    </div></div>`).join('');
  const c = document.getElementById('count');
  if (c) c.textContent = `${ready} of ${total} lessons published`;
}
