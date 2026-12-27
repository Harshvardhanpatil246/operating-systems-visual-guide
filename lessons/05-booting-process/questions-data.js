/* Lesson 5 question bank.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened fresher interview / prep page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers"';
const SRC_UNSTOP_BOOT = 'Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions)';
const SRC_GFG = 'GeeksforGeeks: "Operating System Interview Questions"';
const QBANK = {
  lesson: 'Lesson 5: Booting Process (BIOS / UEFI, Bootloader)',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The most basic questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'core', scene: 'what', q: 'What is booting?',
        a: 'Booting is the process of starting a computer and loading the operating system from the disk into RAM, so that the OS can take control.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q39)', scene: 'what', q: 'What is a Bootstrap Program in an Operating System?',
        a: 'The first small program that runs when the computer is switched on. It is stored in firmware (ROM/flash), initialises the hardware and starts loading the OS (through the bootloader). Some sources, including GeeksforGeeks, use "bootstrap program" and "bootloader" for the same thing.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q4)', scene: 'bios-uefi', q: 'What is BIOS?',
        a: 'BIOS (Basic Input/Output System) is older firmware stored in a ROM/flash chip on the motherboard. It runs first at power-on, performs POST, finds a boot device and starts the bootloader.' },
      { type: 'w', tag: 'core', scene: 'bios-uefi', q: 'What is UEFI?',
        a: 'UEFI (Unified Extensible Firmware Interface) is the modern firmware standard that replaced BIOS. It supports GPT disks larger than 2 TB, loads the bootloader as a file from the EFI System Partition, starts faster and offers Secure Boot.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is firmware?',
        a: 'Software stored permanently in a chip (ROM/flash) on the motherboard. It keeps its contents without power and is the first code the CPU runs at power-on. BIOS and UEFI are firmware.' },
      { type: 'w', tag: 'core', scene: 'steps', q: 'What is POST?',
        a: 'Power-On Self-Test: a quick check of critical hardware (CPU, RAM, storage, video) done by the firmware right after power-on. Errors are shown as messages or beep codes.' },
      { type: 'w', tag: 'core', scene: 'steps', q: 'What is a bootloader? Give two examples.',
        a: 'A small program whose job is to load the OS kernel into RAM and hand control to it. Examples: GRUB (Linux), Windows Boot Manager (Windows).' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP + ' (Advanced, Q19)', scene: 'mbr-gpt', q: 'What is the purpose of the Master Boot Record (MBR)?',
        a: 'The MBR is the first sector (512 bytes) of a disk. It holds the first bootloader code and the partition table, so the computer knows how to start loading the OS. If it is damaged, the computer may not boot. Modern systems often use GPT instead.' },
      { type: 'w', tag: 'core', scene: 'mbr-gpt', q: 'What is GPT?',
        a: 'GUID Partition Table: the newer partition style that is part of the UEFI standard. It supports many partitions (128 on Windows), disks far larger than 2 TB, and keeps a backup copy of the partition table.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q1)', scene: 'steps', q: 'What is the boot device?',
        a: 'The storage device the computer loads the OS from, for example the SSD, a USB pen drive or the network. The firmware picks it using the boot order saved in its settings.' },
      { type: 'w', tag: 'core', scene: 'mbr-gpt', q: 'What is a disk partition?',
        a: 'A separate section of a disk that acts like its own drive, such as C: and D: in Windows. The partition table (MBR or GPT) records where each partition starts and ends.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q3)', scene: 'what', q: 'Why do we need booting?',
        a: 'RAM is volatile and empty at power-on, and the CPU can only run instructions in memory. The OS lives on the disk. Booting is the chain (firmware → bootloader → kernel) that loads the OS into RAM so the computer becomes usable.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q5)', scene: 'steps', q: 'What are the basic steps of booting?',
        a: 'Power on → firmware (BIOS/UEFI) → POST → choose boot device from the boot order → bootloader → kernel loaded into RAM → first process (init/systemd) → services and login screen.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'Why is the bootstrap program stored in ROM/flash and not in RAM?',
        a: 'RAM loses everything when power goes off, so it is empty at power-on. ROM/flash keeps its contents without power, so the start-up code is always there when the CPU wakes up.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Why is it called "booting"?',
        a: 'It is short for bootstrapping, from the phrase "pull yourself up by your own bootstraps": a tiny program loads a bigger program, which loads the OS.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'Why does the firmware run POST before loading the OS?',
        a: 'To make sure critical hardware (CPU, RAM, storage, video) works. If something is badly wrong, it reports an error or beep code instead of trying to load the OS on broken hardware.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'Why is a separate bootloader needed? Why can\'t the firmware load the kernel itself?',
        a: 'The firmware is generic and does not know each OS. The bootloader belongs to the OS: it knows where its kernel is and how to load it, and it can offer a menu to pick between OSes (dual boot).' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q7)', scene: 'bios-uefi', q: 'How does Secure Boot enhance the booting process?',
        a: 'Secure Boot is a UEFI feature that checks the digital signature of the bootloader (and boot drivers) before running it. Only trusted, signed code can start, so malware cannot load before the OS.' },
      { type: 'w', tag: 'new', scene: 'mbr-gpt', q: 'Why was GPT introduced when MBR already existed?',
        a: 'MBR supports only 4 primary partitions and disks up to about 2 TB, and has a single copy of its table. GPT supports many partitions, much bigger disks, and keeps a backup table with checksums for reliability.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'What does the kernel do after the bootloader hands over control?',
        a: 'It sets up memory management, devices and drivers, then starts the first user-space process (init, usually systemd on Linux), which starts all other services and the login screen.' },
    ]},

    { title: 'C. Real-world scenarios', note: 'Interviewers like to see you connect theory to things you do daily.', qs: [
      { type: 'w', tag: 'core', scene: 'example', q: 'Explain step by step what happens when you switch on a Windows laptop until the login screen.',
        a: 'Power on → UEFI firmware runs POST (maker\'s logo) → reads the boot order → finds Windows Boot Manager in the EFI System Partition → Secure Boot checks its signature → boot manager (with the Windows loader) loads the kernel into RAM → kernel starts drivers and services (Windows logo) → login screen.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'You want to install Ubuntu from a pen drive, but the laptop keeps starting Windows. What do you change?',
        a: 'The boot order in the BIOS/UEFI setup (or use the one-time boot menu), so the USB drive is tried before the SSD. (Secure Boot settings may also matter for some Linux versions.)' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'You switch on a PC and hear beeps, and nothing appears on screen. Which boot step is failing?',
        a: 'POST: the firmware found a hardware problem (for example RAM or graphics) before even looking for the OS.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Windows crashes right after login because of a newly installed driver. How can you start Windows to fix it?',
        a: 'Start in safe mode: Windows loads only a limited set of files and drivers, so the bad driver does not load and you can remove or roll it back.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'A developer has Windows and Ubuntu on one laptop. At start-up, a menu asks which one to start. What is this setup called, and what shows the menu?',
        a: 'Dual boot. The bootloader (commonly GRUB) shows the menu and then loads the chosen OS\'s kernel.' },
      { type: 'w', tag: 'new', scene: 'mbr-gpt', q: 'A 4 TB disk shows only about 2 TB usable. Why, and how do you fix it?',
        a: 'It uses the MBR partition style, which cannot address space beyond about 2 TB. Back up the data and initialise/convert the disk to GPT (conversion needs an empty disk).' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Your laptop is slow and acting strange. Your friend says "just restart it". Is that a cold or warm boot, and why does it often help?',
        a: 'A restart is a warm boot. It reloads the OS and programs fresh into memory, clearing stuck processes and temporary state, which often fixes the problem.' },
      { type: 'w', tag: 'new', scene: 'mbr-gpt', q: 'A virus overwrote the first sector of a BIOS/MBR disk. What will happen at the next start-up?',
        a: 'The computer will probably fail to boot, because the MBR (first sector) holds the first bootloader code and the partition table. The firmware cannot find a valid bootloader.' },
    ]},

    { title: 'D. Differences', note: 'Comparison questions are very common. Answer in 2–3 points.', qs: [
      { type: 'w', tag: 'core', scene: 'bios-uefi', q: 'BIOS vs UEFI.',
        a: 'BIOS: older, MBR, can\'t boot disks over ~2 TB, 16-bit, slower, text setup, no Secure Boot. UEFI: modern replacement, GPT + EFI System Partition, boots disks over 2 TB, 32/64-bit, faster, graphical setup possible, Secure Boot.' },
      { type: 'w', tag: 'core', scene: 'mbr-gpt', q: 'MBR vs GPT.',
        a: 'MBR: first 512-byte sector, 4 primary partitions, disks up to 2 TB, single table, used with BIOS. GPT: part of UEFI, many partitions (128 on Windows), disks far over 2 TB, backup table + checksums.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q6)', scene: 'types', q: 'What is the difference between cold boot and warm boot?',
        a: 'Cold (hard) boot: starting the computer when it was completely powered off. Warm (soft) boot: restarting while the power stays on (e.g. Restart). A warm boot is usually quicker; a cold boot is a completely fresh start.' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Bootloader vs kernel.',
        a: 'The bootloader is a small program that only loads the kernel into RAM and then hands over control. The kernel is the core of the OS that keeps running and manages CPU, memory and devices.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'BIOS vs MBR: are they the same thing?',
        a: 'No. BIOS is firmware (a program) in a chip on the motherboard. MBR is a 512-byte area in the first sector of the disk holding the first bootloader code and the partition table. BIOS reads the MBR.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Firmware vs bootloader vs kernel: where does each live and in what order do they run?',
        a: 'Firmware: chip on the motherboard, runs 1st. Bootloader: on the disk (MBR or EFI System Partition), runs 2nd. Kernel: on the disk, loaded into RAM, runs 3rd and keeps running.' },
      { type: 'w', tag: 'new', scene: 'types', q: 'Safe mode vs normal mode (Windows).',
        a: 'Normal mode loads all drivers, services and start-up apps. Safe mode loads only a limited set of files and drivers, used to troubleshoot problems.' },
    ]},

    { title: 'E. Interviewer follow-ups', note: 'Short questions that come right after "What happens when you turn on a computer?".', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP_BOOT + ' (Q2)', scene: 'types', q: 'What are the types of booting?',
        a: 'Cold boot (hard boot: starting from power off) and warm boot (soft boot: restarting without cutting power).' },
      { type: 'w', tag: 'new', scene: 'bios-uefi', q: 'Where is the BIOS stored?',
        a: 'In a ROM chip on the motherboard; modern systems use rewritable flash memory. Not on the hard disk.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'What is the first process started on Linux?',
        a: 'init. On most modern Linux distributions, init is systemd. It starts all other services.' },
      { type: 'w', tag: 'new', scene: 'steps', q: 'What is the boot order?',
        a: 'A saved list in the firmware settings that decides which device (SSD, USB, network…) to try first when looking for an OS.' },
      { type: 'w', tag: 'new', scene: 'mbr-gpt', q: 'How big is the MBR and where is it located?',
        a: '512 bytes, in the first sector of the disk.' },
      { type: 'w', tag: 'new', scene: 'example', q: 'Where does a UEFI system find its bootloader?',
        a: 'As a file in the EFI System Partition (ESP), a small partition on the GPT disk. For Windows it is Windows Boot Manager.' },
      { type: 'w', tag: 'new', scene: 'bios-uefi', q: 'Has UEFI completely removed support for old BIOS-style booting?',
        a: 'Not necessarily. Many UEFI systems include a CSM (Compatibility Support Module) that lets UEFI behave like a legacy BIOS for older systems.' },
    ]},

    { title: 'F. MCQs (placement test / IBPS SO style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'steps', q: 'Which of these runs FIRST when a computer is switched on?', opts: ['OS kernel', 'Bootloader', 'Firmware (BIOS/UEFI)', 'Login screen'], ans: 2, a: 'Firmware → bootloader → kernel → login.' },
      { type: 'mcq', tag: 'mcq', scene: 'steps', q: 'POST stands for:', opts: ['Power-On Self-Test', 'Primary Operating System Test', 'Power Output Start Timer', 'Program Operating Startup Task'], ans: 0, a: 'Power-On Self-Test.' },
      { type: 'mcq', tag: 'mcq', scene: 'mbr-gpt', q: 'How many primary partitions does an MBR disk support?', opts: ['2', '4', '16', '128'], ans: 1, a: '4 primary partitions.' },
      { type: 'mcq', tag: 'mcq', scene: 'mbr-gpt', q: 'The size of the Master Boot Record is:', opts: ['64 bytes', '512 bytes', '1 KB', '4 KB'], ans: 1, a: 'The MBR is the first 512-byte sector of the disk.' },
      { type: 'mcq', tag: 'mcq', scene: 'what', q: 'The bootstrap program is usually stored in:', opts: ['RAM', 'Cache', 'ROM / flash (firmware)', 'Registers'], ans: 2, a: 'ROM/flash, because RAM is empty at power-on.' },
      { type: 'mcq', tag: 'mcq', scene: 'steps', q: 'Which is a bootloader?', opts: ['GRUB', 'NTFS', 'POST', 'CMOS'], ans: 0, a: 'GRUB is a bootloader (mostly on Linux). NTFS is a file system.' },
      { type: 'mcq', tag: 'mcq', scene: 'bios-uefi', q: 'Secure Boot is a feature of:', opts: ['BIOS', 'UEFI', 'MBR', 'RAM'], ans: 1, a: 'Secure Boot is a UEFI feature.' },
      { type: 'mcq', tag: 'mcq', scene: 'mbr-gpt', q: 'Which partition style is needed to use the full space of a 4 TB disk?', opts: ['MBR', 'GPT', 'FAT', 'Either works'], ans: 1, a: 'GPT. MBR is limited to about 2 TB.' },
      { type: 'mcq', tag: 'mcq', scene: 'types', q: 'Restarting a computer without switching off the power is called:', opts: ['Cold boot', 'Warm boot', 'Dual boot', 'Safe boot'], ans: 1, a: 'Warm (soft) boot.' },
      { type: 'mcq', tag: 'gate', scene: 'gate', q: 'In an MBR, the partition table occupies:', opts: ['16 bytes', '64 bytes', '446 bytes', '512 bytes'], ans: 1, a: '64 bytes = 4 entries × 16 bytes (446 bytes are boot code, 2 bytes signature).' },
    ]},

    { title: 'G. True or False: common misconceptions', note: 'These catch the most common mistakes freshers make.', qs: [
      { type: 'tf', tag: 'new', scene: 'what', q: 'The OS starts first, and then it starts the BIOS.', ans: false, a: 'False. The firmware (BIOS/UEFI) runs first, then the bootloader, then the OS.' },
      { type: 'tf', tag: 'new', scene: 'bios-uefi', q: 'The BIOS is stored on the hard disk.', ans: false, a: 'False. It is firmware in a ROM/flash chip on the motherboard.' },
      { type: 'tf', tag: 'new', scene: 'what', q: 'At power-on, RAM already contains the operating system from last time.', ans: false, a: 'False. RAM is volatile; it is empty at power-on.' },
      { type: 'tf', tag: 'new', scene: 'differences', q: 'The bootloader and the kernel are the same program.', ans: false, a: 'False. The bootloader only loads the kernel and hands over control.' },
      { type: 'tf', tag: 'new', scene: 'bios-uefi', q: 'UEFI is the modern replacement for BIOS.', ans: true, a: 'True.' },
      { type: 'tf', tag: 'new', scene: 'mbr-gpt', q: 'An MBR disk can use all the space on a 6 TB drive.', ans: false, a: 'False. MBR is limited to about 2 TB; use GPT.' },
      { type: 'tf', tag: 'new', scene: 'steps', q: 'On modern Linux systems, systemd is usually the first process started by the kernel.', ans: true, a: 'True. It acts as init and starts the other services.' },
      { type: 'tf', tag: 'new', scene: 'types', q: 'Safe mode loads every driver and start-up program so you can test them all.', ans: false, a: 'False. Safe mode loads only a limited set of files and drivers.' },
    ]},
  ],
};
