/* Lesson 37 question bank: Windows vs Linux vs macOS, 32-bit vs 64-bit.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Convention for every numerical (stated on the lesson page): memory is byte-addressable, so n address bits reach 2^n bytes;
 * 1 KiB = 2^10, 1 MiB = 2^20, 1 GiB = 2^30, 1 TiB = 2^40, 1 EiB = 2^60 bytes. Exams write "4 GB" for 2^32 bytes.
 * Every numerical answer was checked with a small BigInt script and by hand.
 * Govt-exam questions are copied exactly from Testbook pages that show the exam and the accepted answer.
 */
const SRC_INDEED = 'Indeed: "Linux interview questions" list (in-depth questions; no sample answer on the page)';
const TB = 'Testbook question page: ';
const QBANK = {
  lesson: 'Lesson 37: Windows vs Linux vs macOS, 32-bit vs 64-bit',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_INDEED, scene: 'compare', q: 'What\'s the difference between Linux and Windows operating system (OS)?',
        a: 'Windows (Microsoft) is paid and closed source; Linux is free and open source (kernel under GPL version 2). Windows uses the hybrid Windows NT kernel; Linux is monolithic. Linux file names are case-sensitive and paths use "/"; Windows file names are not case-sensitive and paths use "\\". The admin account is root on Linux and Administrator on Windows. Windows is mostly on desktops; Linux runs servers and the cloud, and Android uses its kernel.' },
      { type: 'w', tag: 'core', scene: 'bits', q: 'What is the difference between a 32-bit and a 64-bit operating system?',
        a: 'It is the width of the CPU\'s registers and memory addresses that the OS is built for. A 32-bit OS uses 32-bit addresses, so it can address at most 2^32 bytes = 4 GiB ("4 GB"). A 64-bit OS uses 64-bit registers; its address space is 2^64 bytes = 16 EiB in theory, with real limits set by the OS (e.g. 128 GB RAM on Windows 11 Home). A 64-bit OS needs a 64-bit CPU and can run 32-bit apps (WOW64 on Windows); a 32-bit OS cannot run 64-bit apps.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'What is open-source software? Give an open-source and a closed-source OS.',
        a: 'Open source = the source code is public and the licence lets anyone study, change and share it. Linux (kernel under GPL version 2) is open source; Android is also open source. Windows and macOS are closed source (proprietary): the code is owned and kept secret, and you only get a licence to use it.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'What is a Linux distribution? Give two examples.',
        a: 'A complete OS built around the Linux kernel, together with tools, a package manager and apps, packaged by a company or community. Examples: Ubuntu, Fedora (also Debian, Red Hat Enterprise Linux).' },
      { type: 'w', tag: 'core', scene: 'bits', q: 'What does "64-bit" mean in a 64-bit CPU?',
        a: 'Its registers (tiny fast storage boxes inside the CPU) and its memory addresses are 64 bits wide, so it handles data 64 bits at a time and can name far more memory addresses than a 32-bit CPU. Wikipedia: "64-bit integers, memory addresses, or other data units are those that are 64 bits wide."' },
      { type: 'w', tag: 'core', scene: 'check', q: 'What do x86, x64 and ARM64 mean?',
        a: 'x86: the 32-bit Intel/AMD instruction family (named after Intel\'s 8086 ... 80386/80486 chips). x64 (x86-64, AMD64): the 64-bit extension of x86, first created by AMD. ARM64 (AArch64): 64-bit Arm processors; Microsoft says Arm is power-frugal (longer battery life), and Windows on Arm runs x86/x64 apps under emulation.' },
      { type: 'w', tag: 'core', scene: 'compat', q: 'What is WOW64?',
        a: '"Windows 32-bit on Windows 64-bit". Microsoft: "WOW64 is the x86 emulator that allows 32-bit Windows-based applications to run seamlessly on 64-bit Windows." It is built into 64-bit Windows and does not have to be enabled. It keeps 32-bit apps separate, e.g. their system DLLs in SysWOW64 and their programs in Program Files (x86).' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'numerical', q: 'Why can a 32-bit system address only about 4 GB of memory?',
        a: 'Memory is byte-addressable: each byte needs its own address. 32 address bits can form only 2^32 different numbers = 4,294,967,296. So at most 4,294,967,296 bytes = 2^32 bytes = 4 GiB can be named. More RAM than that simply has no address.' },
      { type: 'w', tag: 'core', scene: 'compat', q: 'Why can a 64-bit OS run 32-bit apps, but a 32-bit OS cannot run 64-bit apps?',
        a: 'A 64-bit CPU and OS still support the older 32-bit instructions, and Windows adds the WOW64 layer to run 32-bit apps. A 64-bit app needs 64-bit registers and 64-bit addresses, which a 32-bit OS never provides, so it cannot run at all (Microsoft: "64-bit Office only works on 64-bit Windows").' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'Your friend says "My 64-bit PC can use 16 EiB of RAM." Is that right?',
        a: 'No. 2^64 bytes = 16 EiB is only the theoretical address space of 64-bit addresses. Real limits come from the OS and the hardware: Microsoft lists 128 GB for Windows 11 Home, 2 TB for Pro and 6 TB for Enterprise, and 128 TB of user address space per 64-bit process.' },
      { type: 'w', tag: 'new', scene: 'bits', q: 'Can a 32-bit OS be installed on a 64-bit CPU? Is it a good idea?',
        a: 'Yes, a 32-bit OS can run on a 64-bit CPU, but then the CPU "would not run at its full capability" (GeeksforGeeks): the OS stays limited to 32-bit addresses (at most 4 GB of RAM on 32-bit Windows 10) and cannot run 64-bit apps. A 64-bit OS is the better choice.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'A shell script that worked on your Windows laptop fails on a Linux server with "No such file or directory" for Data.csv, even though data.csv exists. Why?',
        a: 'Linux file names are case-sensitive: Data.csv and data.csv are two different names. Windows file names are not case-sensitive, so it worked there. Use the exact case (and forward slashes "/" in paths) on Linux.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Is Android a Linux distribution? How are Android and Linux related?',
        a: 'Android is a mobile OS developed by Google that is built on the Linux kernel: Android\'s docs say "The Android kernel is based on an upstream Linux Long Term Supported (LTS) kernel." The apps and user interface on top are Android\'s own, so exam pages describe it as "an OS based on Linux" (Testbook) rather than as a Linux distribution.' },
    ]},

    { title: 'C. Numericals (address bits and memory)', note: 'n address bits reach 2^n bytes. 2^10 = 1 KiB, 2^20 = 1 MiB, 2^30 = 1 GiB, 2^40 = 1 TiB, 2^60 = 1 EiB. Every answer was checked with a BigInt script and by hand.', qs: [
      { type: 'w', tag: 'core', scene: 'numerical', q: 'Show step by step that a 32-bit address can reach 4 GiB. Give the exact number of bytes.',
        a: '2^32 = 2^2 × 2^30 (because 32 = 2 + 30). 2^30 bytes = 1 GiB, so 2^32 bytes = 4 × 1 GiB = 4 GiB = 4,294,967,296 bytes (exams write "4 GB").' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'How many address bits are needed to address 16 GiB of byte-addressable memory?',
        a: '16 GiB = 2^4 × 2^30 = 2^34 bytes, so 34 address bits.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'How many bytes can a 20-bit address and a 16-bit address reach?',
        a: '20 bits: 2^20 = 1,048,576 bytes = 1 MiB. 16 bits: 2^16 = 65,536 bytes = 64 KiB.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'How many times larger is the 64-bit address space than the 32-bit one? Give the answer as a power of 2 and as a number.',
        a: '2^64 ÷ 2^32 = 2^32 = 4,294,967,296 times larger. (2^64 bytes = 18,446,744,073,709,551,616 bytes = 16 EiB.)' },
      { type: 'mcq', tag: 'mcq', scene: 'numerical', q: 'How many address bits are needed to address 8 GiB of byte-addressable memory?', opts: ['32', '33', '34', '64'], ans: 1,
        a: '8 GiB = 2^3 × 2^30 = 2^33 bytes → 33 bits. This is why a plain 32-bit address (4 GiB) cannot reach 8 GiB.' },
      { type: 'mcq', tag: 'mcq', scene: 'numerical', q: 'The exact number of bytes in a 32-bit address space is:', opts: ['4,000,000,000', '4,294,967,296', '2,147,483,648', '4,194,304'], ans: 1,
        a: '2^32 = 4,294,967,296. (2,147,483,648 = 2^31 = the default 2 GB user space of a 32-bit Windows process; 4,194,304 = 2^22 = 4 MiB.)' },
      { type: 'w', tag: 'gate', scene: 'numerical', q: 'GATE-style link to paging (Lesson 27): a system has 32-bit logical addresses and 4 KiB pages. How many pages does one address space have?',
        a: 'A page is a fixed-size block of the address space. Number of pages = 2^32 ÷ 4 KiB = 2^32 ÷ 2^12 = 2^20 = 1,048,576 pages. (The same 2^n idea: 12 bits of each address are the offset inside a 4 KiB page, the other 20 bits are the page number.)' },
      { type: 'w', tag: 'new', scene: 'check', q: 'A laptop has 8 GB of RAM and runs 32-bit Windows 10. How much of the RAM can Windows use, and why?',
        a: 'At most 4 GB. Microsoft\'s limit for X86 (32-bit) Windows 10 is 4 GB of physical memory in every edition, because 32-bit addresses reach only 2^32 bytes. The other 4 GB is wasted until a 64-bit Windows is installed.' },
    ]},

    { title: 'D. Compatibility, names and real limits', note: 'What runs where, and what the names on download pages mean.', qs: [
      { type: 'w', tag: 'new', scene: 'compat', q: 'On 64-bit Windows, why are there two folders, Program Files and Program Files (x86)?',
        a: 'Microsoft\'s Known Folder table: on a 64-bit OS, a 64-bit app\'s Program Files folder is %SystemDrive%\\Program Files, while a 32-bit app\'s is %SystemDrive%\\Program Files (x86). WOW64 keeps the 32-bit apps (and their DLLs, in SysWOW64) separate from the 64-bit ones.' },
      { type: 'w', tag: 'new', scene: 'compat', q: 'Can a 32-bit program load a 64-bit DLL (a shared library)?',
        a: 'No. Microsoft: "32-bit processes cannot load 64-bit DLLs for execution, and 64-bit processes cannot load 32-bit DLLs for execution." That is why add-ins must match the app: Office docs say add-ins "written for 32-bit Office won\'t work in a 64-bit process".' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'According to Microsoft, how much user address space does a process get on Windows?',
        a: 'A 32-bit process: 2 GB by default (up to 3 GB on 32-bit Windows with a special setting, and 4 GB on 64-bit Windows if the app is marked large-address-aware). A 64-bit process: 128 TB on Windows 8.1 and later (exactly 2^47 bytes).' },
      { type: 'w', tag: 'new', scene: 'compat', q: 'Can a Mac run 32-bit apps today?',
        a: 'No. Apple: "Starting with macOS Catalina 10.15, 32-bit apps are no longer compatible with macOS." Windows is different: 64-bit Windows still runs 32-bit apps through WOW64.' },
      { type: 'w', tag: 'new', scene: 'check', q: 'Why is 32-bit Windows called "x86" and not "x32"?',
        a: 'The name comes from Intel\'s chip family 8086, 80186, 80286, 80386, 80486 ("80x86"). x86 began as a 16-bit instruction set and became 32-bit with the 80386, but the family name stayed (GeeksforGeeks).' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'check', q: 'How do you check whether your Windows and your Linux are 32-bit or 64-bit?',
        a: 'Windows 11/10: Start → Settings → System → About; under Device specifications, look at System type. Linux: run uname -m ("print the machine hardware name"): x86_64 means 64-bit x86; getconf LONG_BIT prints 64 on a 64-bit system. (On a 64-bit Arm board such as a Raspberry Pi 4, the machine name shows as aarch64.)' },
      { type: 'w', tag: 'new', scene: 'check', q: 'A download page offers x64, x86 and ARM64 builds. Your laptop runs 64-bit Windows on an x64 (Intel/AMD) processor. Which do you pick, and what would happen with the others?',
        a: 'Pick x64 (native, best). The x86 build would also run, through WOW64, but as a 32-bit app with a smaller address space. The ARM64 build is for Arm processors and is not meant for an x64 laptop.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Which default file system does each OS use?',
        a: 'Windows: NTFS (Microsoft: "the default file system for modern Windows-based operating system"). macOS: APFS (Apple: default "for Mac computers using macOS 10.13 or later"). Linux: depends on the distribution: ext4 is the classic default (Ubuntu since 10.04), while Fedora\'s desktop editions switched to Btrfs in Fedora 33. (Lesson 32 covers file systems.)' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Which shell do you get by default on Linux and on macOS? What about Windows?',
        a: 'Linux: usually bash ("the default shell and scripting language under Linux", Unstop). macOS: zsh "starting with macOS 10.15"; bash in 10.14 and earlier (Apple). Windows: Command Prompt (cmd) and PowerShell (Lesson 3).' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'Is macOS open source because it is Unix-like? Can you legally install it on any PC?',
        a: 'No to both. macOS is proprietary: Apple\'s licence says the software is "licensed, not sold" and is "For use on Apple-branded Systems" (one copy "on a single Apple-branded computer"). Being Unix-like does not make an OS open source.' },
      { type: 'w', tag: 'new', scene: 'compare', q: 'How do you install software from the command line on Windows, Ubuntu and macOS?',
        a: 'Windows: winget ("discover, install, upgrade, remove and configure applications"). Ubuntu/Debian: apt ("a high-level commandline interface for the package management system"). macOS: Homebrew, a third-party package manager (brew.sh). One line each is enough for interviews.' },
    ]},

    { title: 'F. MCQs and True/False (placement test style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'Which kernel type does Linux use?', opts: ['Microkernel', 'Monolithic (modular)', 'Hybrid', 'Exokernel'], ans: 1,
        a: 'Linux is monolithic (with loadable modules). Windows NT and macOS\'s XNU are hybrid (Lesson 3).' },
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'Which is the default file system of macOS 10.13 and later?', opts: ['NTFS', 'ext4', 'APFS', 'FAT32'], ans: 2,
        a: 'APFS (Apple File System). NTFS = Windows; ext4 = classic Linux default.' },
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'In Linux, the files Report.txt and report.txt in the same folder are:', opts: ['The same file', 'Two different files', 'Not allowed', 'Hidden files'], ans: 1,
        a: 'Linux file names are case-sensitive, so these are two different files. On Windows they would be the same name.' },
      { type: 'mcq', tag: 'mcq', scene: 'compat', q: 'On 64-bit Windows, 32-bit applications run through:', opts: ['WSL', 'WOW64', 'Hyper-V', 'BIOS'], ans: 1,
        a: 'WOW64 (Windows 32-bit on Windows 64-bit), "the x86 emulator that allows 32-bit Windows-based applications to run seamlessly on 64-bit Windows". WSL runs Linux (Lesson 36).' },
      { type: 'mcq', tag: 'mcq', scene: 'check', q: 'On a 64-bit Intel/AMD Linux machine, the command uname -m prints:', opts: ['i386', 'x86_64', 'win64', 'amd32'], ans: 1,
        a: 'x86_64 (checked on Ubuntu under WSL 2). On 64-bit Arm boards it shows aarch64.' },
      { type: 'tf', tag: 'mcq', scene: 'compat', q: 'A 32-bit operating system can run 64-bit applications if the CPU is 64-bit.', ans: false,
        a: 'False. The OS itself must be 64-bit to run 64-bit apps. A 32-bit OS runs 32-bit (and 16-bit) apps only.' },
      { type: 'tf', tag: 'mcq', scene: 'check', q: 'Windows 11 is available only as a 64-bit operating system.', ans: true,
        a: 'True. Microsoft: "Windows 11 doesn\'t have a 32-bit version and is 64-bit only."' },
      { type: 'tf', tag: 'mcq', scene: 'check', q: 'x64, x86-64 and AMD64 are names for the same 64-bit architecture.', ans: true,
        a: 'True. x86-64 was the original name of AMD\'s 64-bit extension of x86, later called AMD64; Windows calls it x64.' },
      { type: 'tf', tag: 'mcq', scene: 'numerical', q: 'A 64-bit Windows 11 Home PC can use up to 16 EiB of RAM.', ans: false,
        a: 'False. 16 EiB is only the theoretical 2^64 address space. Microsoft\'s limit for Windows 11 Home is 128 GB.' },
    ]},

    { title: 'G. GATE / Govt corner (exam questions with accepted answers)', note: 'Copied exactly from Testbook pages that show the exam and the accepted answer. GK-style questions like these are common in govt exams; no GATE question on comparing OSes was found.', qs: [
      { type: 'mcq', tag: 'verified', src: TB + 'SSC CHSL Previous Paper 30 (Held On: 5 July 2019 Shift 3) (answer: Option 4, Linus Torvalds)', scene: 'gate', q: 'SSC CHSL 2019. Who developed the operating system Linux started as a project by a student of Finland?', opts: ['Barbara Liskov', 'Leslie Lamport', 'Leonard M. Adleman', 'Linus Torvalds'], ans: 3,
        a: 'Linus Torvalds, who was a student at the University of Helsinki, Finland, when he started it (Wikipedia).' },
      { type: 'mcq', tag: 'verified', src: TB + 'UPPCL Assistant Accountant 22 Feb 2022 Official Paper (answer: Option 3, 1991)', scene: 'gate', q: 'UPPCL Assistant Accountant 2022. The Linux OS was developed by Linus Torvalds in __________.', opts: ['1995', '1980', '1991', '1988'], ans: 2,
        a: '1991. Wikipedia: "The kernel was created by Linus Torvalds in 1991"; version 0.01 was made available on 17 September 1991.' },
      { type: 'mcq', tag: 'verified', src: TB + 'MP ITI Training Officer COPA 01 Oct, 2024 Shift 2 Official Paper (answer: Option 2, University of Helsinki)', scene: 'gate', q: 'MP ITI Training Officer 2024. Linux was first released in 1991 at the _____________.', opts: ['University of Oulu', 'University of Helsinki', 'University of Oxford', 'Harvard University'], ans: 1,
        a: 'University of Helsinki (Finland), where Torvalds was a student.' },
      { type: 'mcq', tag: 'verified', src: TB + 'DSSSB Librarian 25 Nov 2021 Official Paper (answer: Option 2, Linux)', scene: 'gate', q: 'DSSSB Librarian 2021. Which one of the following is a open source operating system:', opts: ['MS-DOS', 'Linux', 'Windows NT', 'Windows Vista'], ans: 1,
        a: 'Linux. MS-DOS, Windows NT and Windows Vista are Microsoft\'s proprietary systems.' },
      { type: 'mcq', tag: 'verified', src: TB + 'KVS Junior Secretariat Assistant (LDC) Official Paper (Held On: 20 Feb 2018 Shift 3) (answer: Option 1, Linux)', scene: 'gate', q: 'KVS JSA 2018. Which of the following is a multiuser and open-source operating system?', opts: ['Linux', 'Solaris', 'Unix', 'Windows 7'], ans: 0,
        a: 'Linux: multiuser and open source (GPL). Solaris and traditional Unix are mainly proprietary; Windows 7 is Microsoft\'s commercial OS.' },
      { type: 'mcq', tag: 'verified', src: TB + 'KVS Junior Secretariat Assistant Official Paper Held On: 04 March, 2023 Shift 2 (answer: Option 3, Android)', scene: 'gate', q: 'KVS JSA 2023. Which of the following is an Open Source Operating System?', opts: ['MacOS', 'UNIX', 'Android', 'MS Windows'], ans: 2,
        a: 'Android (open source, based on the Linux kernel). macOS and MS Windows are proprietary.' },
      { type: 'mcq', tag: 'verified', src: TB + 'UGC NET Paper 1: Held on 6th Jan 2025 Shift 1 (answer: Option 4, Google)', scene: 'gate', q: 'UGC NET Paper 1, Jan 2025. Android is a mobile operating system developed by __________.', opts: ['IBM', 'Apple', 'Microsoft', 'Google'], ans: 3,
        a: 'Google. Apple makes iOS.' },
      { type: 'mcq', tag: 'verified', src: TB + 'Maharashtra Police constable (Sindhudurg) 2017 Previous paper 3 (answer: Option 1, Java)', scene: 'gate', q: 'Maharashtra Police 2017. Which of the following is not an operating system?', opts: ['Java', 'Android', 'Linux', 'Windows'], ans: 0,
        a: 'Java is a programming language. Android, Linux and Windows are operating systems.' },
      { type: 'mcq', tag: 'verified', src: TB + 'Rajasthan CET (Senior Secondary) Official Paper (Held On: 05 Feb, 2023 Shift 2) (answer: Option 4, NTFS)', scene: 'gate', q: 'Rajasthan CET 2023. Which file system Windows 10 uses?', opts: ['LMFS', 'FAT 16', 'FAT 32', 'NTFS'], ans: 3,
        a: 'NTFS, "the default file system for modern Windows-based operating system" (Microsoft Learn).' },
      { type: 'mcq', tag: 'verified', src: TB + 'OSSC BSSO Official Paper 2022 (Held on 04th Nov 2022: Shift 2) (answer: Option 4, New Technology File System)', scene: 'gate', q: 'OSSC BSSO 2022. The windows file system NTFS stands for _________.', opts: ['Network Technology File System', 'New Technology Firewall System', 'New Treading File System', 'New Technology File System'], ans: 3,
        a: 'New Technology File System.' },
      { type: 'mcq', tag: 'verified', src: TB + 'Chhattisgarh Teacher (SETE) Official Paper (Held On: 11 Aug, 2019) (answer: Option 4, 4GB memory locations)', scene: 'gate', q: 'Chhattisgarh SETE 2019. A CPU has 32 bit program counter. This means that the CPU can address:', opts: ['32 KB memory locations', '32 MB memory locations', '2GB memory locations', '4GB memory locations'], ans: 3,
        a: '2^32 = 4,294,967,296 locations = 4 Gi ("4GB") memory locations.' },
      { type: 'mcq', tag: 'verified', src: TB + 'Punjab Police Constable Official Paper-I & II (Held On: 02 Jun, 2025 Shift 2) (answer: Option 1)', scene: 'gate', q: 'Punjab Police Constable 2025. Consider a computer system with a 64-bit processor. What is the most significant advantage of 64-bit architecture over 32-bit architecture in terms of system capabilities?', opts: ['The ability to directly address a large amount of random-access memory (RAM)', 'Faster clock speed for executing instructions', 'Reduced electricity consumption and heat generation', 'Enhanced security features and protection against malware'], ans: 0,
        a: 'Addressing much more RAM: 32 bits reach only 2^32 bytes (4 GiB). Testbook\'s explanation adds that the bit-width "does not dictate the clock speed".' },
    ]},
  ],
};
