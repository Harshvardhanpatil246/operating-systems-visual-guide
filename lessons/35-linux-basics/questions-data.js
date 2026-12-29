/* Lesson 35 question bank: Linux Basics for Interviews.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions: r = 4, w = 2, x = 1, - = 0; add inside each group of three (user, group, others).
 * Every rwx <-> number conversion and every symbolic chmod result was checked with a small script and by hand.
 * Govt-exam questions (section G) are copied from Testbook / GATE Overflow pages that show the exam, the year and the accepted answer.
 */
const SRC_GFG = 'GeeksforGeeks: "Linux Interview Questions and Answers"';
const SRC_GFGOS = 'GeeksforGeeks: "Operating Systems Interview Questions" (Q37)';
const SRC_TBI = 'Testbook: "Linux Commands Interview Questions"';
const SRC_UN = 'Unstop: "50 Most-Asked Linux Interview Questions"';
const SRC_WIPRO = 'heynatively.com: "Wipro Technical Interview Questions" (the page says its questions are "common types, written by us" and "not leaked Wipro questions")';
const SRC_COG = 'placementpreparation.io: Cognizant GenC interview questions (Computer Science Fundamentals, sample question 7)';
const SRC_PPM = 'placementpreparation.io: "150+ Linux Multiple Choice Questions"';
const SRC_TBQ = 'Testbook question page (no exam tag shown): ';
const SRC_TBS = 'Testbook: "Shell Programming MCQ" page';
const SRC_ADDA = 'Adda247: Computer Awareness question page, "Basic of Unix/Linux" (no exam tag shown)';
const QBANK = {
  lesson: 'Lesson 35: Linux Basics for Interviews',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q1)', scene: 'why', q: 'What is the Linux kernel?',
        a: 'The kernel is the core of Linux: it controls the hardware and manages CPU scheduling, memory, devices, processes and file systems. Strictly, "Linux" is only this kernel, written by Linus Torvalds (1991) as a free, open-source clone of Unix. A distribution adds the shell, tools and apps around it.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is a Linux distribution? Name four.',
        a: 'A complete operating system built on the Linux kernel: kernel + shell + basic tools + a package manager + apps (and optionally a desktop GUI). Examples: Ubuntu (based on Debian), Debian, Fedora, Red Hat Enterprise Linux (RHEL), CentOS Stream. (The old CentOS Linux has ended.)' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q2)', scene: 'differences', q: 'What is the difference between Linux and Unix?',
        a: 'Linux is open source and free, developed by a community, with many distributions (Ubuntu, Debian, Fedora, RHEL). Unix is mostly proprietary and commercial, developed by vendors, with vendor versions (AIX, HP-UX, Solaris). The Linux kernel is a Unix clone, written from scratch.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q3)', scene: 'script', q: 'What is the root user?',
        a: 'The superuser, with user ID 0 and unrestricted access to the whole system. It bypasses file permission checks. Its prompt usually ends with #, a normal user\'s with $. Its home folder is /root.' },
      { type: 'w', tag: 'verified', src: SRC_UN + ' (Basic Q4)', scene: 'why', q: 'What is the Bourne Again Shell (BASH)?',
        a: 'bash ("GNU Bourne-Again SHell") is a command language interpreter: the usual default shell on Linux. It reads the commands you type (or a script), runs programs, and supports variables, if, loops, pipes and redirection.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is the difference between the terminal, the shell and the kernel?',
        a: 'Terminal = the window that shows text and takes your typing. Shell (e.g. bash) = the program in it that reads your command and starts programs (fork + exec). Kernel = the core of the OS that does the real work (files, processes, devices) when programs make system calls.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q5)', scene: 'tree', q: 'What is the Linux file system hierarchy?',
        a: 'One tree starting at the root directory /. Key folders: /bin essential commands, /usr most programs and libraries (/usr/bin), /etc configuration files, /home users\' home folders, /root the root user\'s home, /tmp temporary files, /var changing data such as logs (/var/log), /dev device files, /proc live information about processes and the kernel.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q6)', scene: 'tree', q: 'What is the difference between an absolute path and a relative path?',
        a: 'An absolute path starts with / and gives the full location from the root, e.g. /home/riya/notes.txt; it works from any folder. A relative path does not start with / and starts from the current working directory, e.g. notes.txt or ../riya/notes.txt.' },
      { type: 'w', tag: 'verified', src: SRC_COG, scene: 'script', q: 'Explain the purpose and functionality of shell scripts in Unix/Linux.',
        a: 'A shell script is a text file of shell commands that run one after another, to automate tasks (backups, deployments, log clean-up, reports). It usually starts with a shebang (#!/bin/bash) that names the interpreter, can use variables, if/else, loops and command-line arguments, and is run with chmod +x script.sh and then ./script.sh (or bash script.sh).' },
      { type: 'w', tag: 'verified', src: SRC_GFGOS, scene: 'pipes', q: 'What is a pipe, and when is it used?',
        a: 'A pipe is a one-way channel inside the kernel that connects the output (stdout) of one process to the input (stdin) of another (Lesson 12). In the shell it is the | symbol: ps aux | grep java sends the process list into grep, which keeps only the java lines. Used to chain small commands together.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q37)', scene: 'permissions', q: 'What are Linux file permissions?',
        a: 'Every file has three permissions, read (r), write (w) and execute (x), for three classes of users: the user who owns it (u), the group (g) and others (o). ls -l shows them as 9 letters after the file type, e.g. -rwxr-xr--. The kernel checks them when a process opens or runs the file; root bypasses them.' },
      { type: 'w', tag: 'core', scene: 'permissions', q: 'What do r, w and x mean on a directory (folder)?',
        a: 'r = you can list the names inside (ls). w = you can create and delete files inside it. x = you can enter it (cd) and reach the files inside. So a folder you can see but cannot cd into is missing x.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q39)', scene: 'octal', q: 'What is the difference between chmod and chown?',
        a: 'chmod changes a file\'s permissions (what is allowed), e.g. chmod 644 file or chmod u+x file. chown changes its owner and/or group (who owns it), e.g. sudo chown riya:dev file. Only a privileged process (root) may change a file\'s owner.' },
      { type: 'w', tag: 'core', scene: 'why', q: 'Why is Linux popular on servers and in the cloud?',
        a: 'It is free and open source (GPL), so anyone may run, study, change and share it; it is chosen for its versatility and security (Red Hat); it is multi-user and multitasking; it runs the world\'s 500 most powerful supercomputers (Red Hat); and servers can be managed remotely by text over SSH.' },
      { type: 'w', tag: 'core', scene: 'script', q: 'What is sudo? How is it different from su?',
        a: 'sudo runs ONE command as the superuser (or another user) if the security policy (sudoers) allows you; it may ask for your password. su switches user: with no user named it starts an interactive shell as root. Use a normal account and sudo only for the command that needs it.' },
      { type: 'w', tag: 'core', scene: 'script', q: 'What is the PATH variable? Why do we run a script as ./script.sh and not just script.sh?',
        a: 'PATH is a colon-separated list of directories where the shell looks for commands (e.g. /usr/local/bin:/usr/bin:/bin). For a plain name like ls, bash searches these folders and finds /usr/bin/ls. A name containing a slash, like ./script.sh, is run directly from that place without a PATH search; the current folder is not in the usual PATH.' },
      { type: 'w', tag: 'verified', src: SRC_UN + ' (Advanced Q8)', scene: 'octal', q: 'What is the default mode for creating files and directories in Linux? How can you modify the default permissions?',
        a: 'Usually 644 (rw-r--r--) for new files and 755 (rwxr-xr-x) for new directories. Reason: programs normally create files with 666 and directories with 777, and the usual umask 022 removes write for group and others (umask(2): 0666 & ~022 = 0644). Change it with the umask command (e.g. umask 077 → new files 600, folders 700), or fix a single file afterwards with chmod.' },
      { type: 'w', tag: 'core', scene: 'pipes', q: 'What is the difference between >, >> and < in the shell?',
        a: '> sends a command\'s output to a file; the file is created, or emptied first if it exists (ls > files.txt). >> appends the output to the end of the file (echo "done" >> log.txt). < makes the command read its input from a file instead of the keyboard (sort < names.txt).' },
      { type: 'w', tag: 'verified', src: SRC_UN + ' (Advanced Q5, second part)', scene: 'script', q: 'What are environment variables? Discuss their role in user-specific configuration.',
        a: 'Named values that every process receives a copy of from its parent, e.g. HOME (your home folder), USER (your name), PATH (where to find commands). They configure programs per user: the shell uses PATH to find commands and HOME for cd and ~. export NAME=value passes a variable to the programs you start; echo $PATH shows one.' },
    ]},

    { title: 'C. Numericals: permissions as letters and numbers', note: 'r = 4, w = 2, x = 1, - = 0. Add inside each group of three. Every answer here was checked with a small script.', qs: [
      { type: 'w', tag: 'verified', src: SRC_WIPRO, scene: 'octal', q: 'Which Linux commands do you use, and what does chmod 755 mean?',
        a: 'Commands: pwd, ls, cd, mkdir, touch, cp, mv, rm, cat, less, head, tail, grep, find, chmod, chown, ps, top, kill, df, du, ssh, ping, curl, man. chmod 755: 7 = 4+2+1 = rwx for the owner; 5 = 4+0+1 = r-x for the group; 5 = r-x for others. The owner can read, change and run it; everyone else can read and run it. Typical for scripts and directories.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q38)', scene: 'permissions', q: 'What do the permissions rwxr-xr-- mean? Also give the number.',
        a: 'Owner: rwx (read, write, execute). Group: r-x (read, execute). Others: r-- (read only). Number: 4+2+1 = 7, 4+0+1 = 5, 4+0+0 = 4 → 754.' },
      { type: 'w', tag: 'new', scene: 'octal', q: 'Convert rwxr-x--- to a number, and say who can do what.',
        a: '750. User rwx = 7 (read, write, run); group r-x = 5 (read, run); others --- = 0 (nothing).' },
      { type: 'w', tag: 'new', scene: 'octal', q: 'Convert 644 and 711 to letters, and say who can do what.',
        a: '644 = rw-r--r--: owner reads and writes, group and others only read (normal files). 711 = rwx--x--x: owner has everything; group and others can only execute (run the file, or enter the folder without listing it).' },
      { type: 'mcq', tag: 'new', scene: 'octal', q: 'The permission string rw-r----- is the same as:', opts: ['604', '640', '644', '460'], ans: 1,
        a: 'rw- = 4+2 = 6, r-- = 4, --- = 0 → 640.' },
      { type: 'mcq', tag: 'new', scene: 'octal', q: 'Which number gives the owner read and write, and nobody else anything (as for an SSH private key)?', opts: ['600', '644', '700', '666'], ans: 0,
        a: '600 = rw-------. 644 lets others read; 700 adds execute for the owner; 666 lets everyone read and write. The ssh manual says it will "simply ignore a private key file if it is accessible by others".' },
      { type: 'w', tag: 'new', scene: 'octal', q: 'A file is 644. You run chmod u+x file and then chmod g+w file. What are its permissions now, as letters and as a number?',
        a: 'Start rw-r--r-- (644). u+x → rwxr--r-- (744). g+w → rwxrw-r-- (764). Each symbolic change touches only the named class.' },
      { type: 'w', tag: 'new', scene: 'octal', q: 'A folder is 755. After chmod go-x folder, what is it? Can other users still cd into it?',
        a: 'go-x removes execute from group and others: rwxr-xr-x → rwxr--r-- = 744. Other users can no longer cd into it (no x), though they can still list its names (r).' },
      { type: 'mcq', tag: 'mcq', scene: 'octal', q: 'A student adds all nine values of rwxr-x--- together and writes 12. What is the correct answer?', opts: ['12', '750', '705', '570'], ans: 1,
        a: '750. Add only inside each group: 4+2+1 = 7, 4+0+1 = 5, 0 → three separate digits.' },
    ]},

    { title: 'D. Commands: what does it do, which one to use', note: 'Short "which command" questions, asked in interviews and online tests.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q8); ' + SRC_UN + ' (Basic Q13)', scene: 'commands', q: 'What is the current working directory? What does pwd do?',
        a: 'The current working directory is the folder you are "in"; relative paths start from it. pwd ("print working directory") prints its absolute path, e.g. /home/riya. cd changes it.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q11)', scene: 'commands', q: 'How do you list all files, including hidden files?',
        a: 'ls -a ("do not ignore entries starting with ."). Hidden files are files whose names start with a dot, like .env or .bashrc. ls -la gives the long format plus hidden files.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q12)', scene: 'commands', q: 'What does rm -rf do?',
        a: 'Deletes files and directories recursively (-r: the folder and everything inside) without asking for confirmation (-f). There is no recycle bin: use it with great care, especially as root.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q22, Q23)', scene: 'commands', q: 'What do head and tail do? What is the difference between cat, more and less?',
        a: 'head prints the first 10 lines of a file, tail the last 10 (-n changes the number; tail -f keeps showing new lines as a log grows). cat prints the whole file at once; more shows one page at a time, forward only; less shows one page at a time, forward and backward (q quits).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q14, Q21); ' + SRC_TBI + ' (Q14, Q18)', scene: 'commands', q: 'What is the grep command? How do you search for files? (grep vs find)',
        a: 'grep searches INSIDE files and prints the lines that match a pattern: grep "ERROR" app.log (-i ignores case, -r searches folders). find searches the directory tree for FILES by name, type, size and more: find /home -name "*.py".' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q20); ' + SRC_UN + ' (Advanced Q7)', scene: 'commands', q: 'How do you check disk usage? What is the difference between df and du?',
        a: 'df -h shows the size, used and free space of each mounted file system (the whole disk or partition). du -sh folder shows how much space that folder (or file) uses. Use df to see if a disk is full, du to find which folder is big.' },
      { type: 'w', tag: 'verified', src: SRC_TBI + ' (Q15); ' + SRC_GFG + ' (Q26, Q27)', scene: 'pipes', q: 'How do you view all running processes, and how do you terminate one?',
        a: 'ps aux shows a snapshot of all processes with their PIDs (top shows a live view). Find the PID, e.g. ps aux | grep java, then kill PID, which sends SIGTERM so the process can clean up. If it does not stop, kill -9 PID sends SIGKILL, which cannot be caught.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q44); ' + SRC_UN + ' (Advanced Q6)', scene: 'pipes', q: 'What are background processes? What are jobs, bg and fg?',
        a: 'Ending a command with & runs it in the background: the shell does not wait and prints the job number and PID, e.g. [1] 25647. jobs lists background jobs; fg brings a job to the foreground; bg resumes a suspended job (Ctrl+Z suspends) in the background. ps, top and kill also work on them.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q49, Q51); ' + SRC_TBI + ' (Q23); ' + SRC_UN + ' (Basic Q24)', scene: 'commands', q: 'What do ssh, ping and curl do? How do you securely connect to a remote server?',
        a: 'ssh user@host logs in to a remote machine over an encrypted connection and runs commands there (port 22, CN Lesson 5). ping host sends ICMP echo requests to check if the host is reachable and how fast (CN Lesson 24). curl URL transfers data from or to a server, e.g. to test an API or download a page.' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q25; the answer here is this lesson\'s)', scene: 'relevance', q: 'A server is slow. Which command do you run first, and why? What next?',
        a: 'top first: it shows live CPU and memory use per process, so you see at once if one process is the problem. Then: df -h (is a disk full?), du -sh on big folders, tail -f / grep on the app\'s log in /var/log, ps aux | grep app to get the PID, and kill PID (SIGTERM) if the process must be restarted.' },
      { type: 'w', tag: 'new', scene: 'script', q: 'You run ./deploy.sh and get "Permission denied". Why? How do you fix it?',
        a: 'The file has no execute (x) permission, so the kernel will not run it. Fix: chmod +x deploy.sh (or chmod 755 deploy.sh), then ./deploy.sh. Alternatively bash deploy.sh runs it without x, because bash itself is the program being run.' },
      { type: 'w', tag: 'new', scene: 'permissions', q: 'You can see a folder named backup with ls, but cd backup says "Permission denied". Why?',
        a: 'You do not have execute (x) permission on that folder. On a directory, x is needed to enter it and reach the files inside; r only lets you list names. The owner (or root) can fix it, e.g. chmod o+x backup or chmod 755 backup.' },
      { type: 'w', tag: 'new', scene: 'octal', q: 'ssh refuses to use your private key file. ls -l shows -rw-r--r-- for it. What is wrong, and what is the fix?',
        a: 'The key is readable by group and others (644). The ssh manual: key files should be "readable by the user but not accessible by others", and ssh "will simply ignore a private key file if it is accessible by others". Fix: chmod 600 key (or 400).' },
      { type: 'w', tag: 'new', scene: 'pipes', q: 'You typed ls > files.txt and the old contents of files.txt are gone. What happened, and how would you have added to it instead?',
        a: '> opens the file for writing and empties it first ("truncated to zero size") before the command\'s output goes in. To add to the end, use >>: ls >> files.txt.' },
      { type: 'w', tag: 'new', scene: 'pipes', q: 'Write one command that shows only the lines containing "timeout" (any case) in app.log, and saves them into timeouts.txt.',
        a: 'grep -i "timeout" app.log > timeouts.txt   (or cat app.log | grep -i timeout > timeouts.txt). -i ignores case; > writes the result to the file.' },
      { type: 'w', tag: 'new', scene: 'script', q: 'Write a tiny script that prints "Disk check" and then the free disk space. How do you run it?',
        a: '#!/bin/bash<br>echo "Disk check"<br>df -h<br>Save as check.sh, then chmod +x check.sh and run ./check.sh (or bash check.sh).' },
    ]},

    { title: 'F. MCQs (placement test style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_PPM + ' (Q11; answer is the standard one)', scene: 'tree', q: 'What is the root directory in the Linux file system?', opts: ['/root', '/home', '/', '/var'], ans: 2,
        a: '/ is the root directory, where the whole tree starts. /root is only the root user\'s home folder.' },
      { type: 'mcq', tag: 'verified', src: SRC_PPM + ' (Q13; answer is the standard one)', scene: 'tree', q: 'What is the purpose of the /etc directory in the Linux file system?', opts: ['Contains user home directories', 'Contains configuration files', 'Contains binary executables', 'Contains temporary files'], ans: 1,
        a: 'Configuration files (hier(7): "configuration files which are local to the machine").' },
      { type: 'mcq', tag: 'verified', src: SRC_PPM + ' (Q22; answer is the standard one)', scene: 'permissions', q: 'A user can see a directory named backup in their home directory, but cannot enter it using cd backup. What could be the reason?', opts: ['The directory does not exist', 'The user does not have execute permissions', 'The directory is a symbolic link', 'The directory is hidden'], ans: 1,
        a: 'Execute (x) on a directory is needed to enter it.' },
      { type: 'mcq', tag: 'verified', src: SRC_PPM + ' (Q25; answer is the standard one)', scene: 'commands', q: 'Which command is used to view the last few lines of a file?', opts: ['head', 'tail', 'cat', 'less'], ans: 1,
        a: 'tail (last 10 lines by default). head shows the first lines.' },
      { type: 'mcq', tag: 'verified', src: SRC_PPM + ' (Q28; answer is the standard one); same question on ' + SRC_ADDA, scene: 'commands', q: 'Which command is used to display the disk usage of files and directories?', opts: ['df', 'du', 'diskusage', 'checkdisk'], ans: 1,
        a: 'du ("estimate file space usage"). df reports the space of whole file systems.' },
      { type: 'mcq', tag: 'verified', src: SRC_ADDA + ' (its fifth option, "None of the above", is left out here)', scene: 'commands', q: 'Which Linux command is used to delete files or directories?', opts: ['rm', 'del', 'erase', 'remove'], ans: 0,
        a: 'rm (rm -r for a directory and its contents). del and erase are Windows commands.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBQ + '"What does chmod +x script.sh do?" (its fifth option, "Changes script owner", is left out here)', scene: 'script', q: 'What does chmod +x script.sh do?', opts: ['Compiles the script', 'Runs the script', 'Adds execute permission', 'Removes read permission'], ans: 2,
        a: 'It adds execute permission; then you can run ./script.sh. It does not compile or run the script.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBQ + '"In Linux, what command is used to display the characteristics of a process?" (its fifth option, "None of the above", is left out here)', scene: 'pipes', q: 'In Linux, what command is used to display the characteristics of a process?', opts: ['Au', 'Ps', 'Du', 'Pid'], ans: 1,
        a: 'ps displays information about processes (PID, user, CPU, command). du is disk usage; a PID is a process\'s number, not a command.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBQ + '"What is the function of the Linux Shell?"', scene: 'why', q: 'What is the function of the Linux Shell?', opts: ['To execute user commands and act as an interface between the user and the kernel', 'To create and delete partitions', 'To directly manage hardware resources', 'To store user data'], ans: 0,
        a: 'The shell runs your commands and is the interface between you and the kernel. The kernel, not the shell, manages the hardware.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBS + ' (Question 13; its fifth option, "null", is left out here)', scene: 'script', q: 'What is the exit status of a successful command in Unix?', opts: ['-1', '1', '2', '0'], ans: 3,
        a: '0 means success; any non-zero value means failure. (bash: "an exit status of zero indicates success".)' },
      { type: 'mcq', tag: 'mcq', scene: 'pipes', q: 'If you run kill 4321 without naming a signal, which signal is sent?', opts: ['SIGKILL', 'SIGTERM', 'SIGINT', 'SIGSTOP'], ans: 1,
        a: 'SIGTERM (kill(1): "If no signal is specified, the TERM signal is sent"). SIGKILL needs kill -9; SIGINT comes from Ctrl+C.' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Official-paper questions, copied from pages that show the exam and the accepted answer. Mainly for IBPS SO / RBI / NABARD / SEBI style tests, UGC NET and GATE. Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: 'Testbook: UGC NET Computer Science (Paper 3), Nov 2017 Official Paper (accepted answer: option 3)', scene: 'gate', q: 'Consider the following statements: (a) UNIX provides three types of permissions: Read, Write, Execute. (b) UNIX provides three sets of permissions: permission for owner, permission for group, permission for others. Which of the above statement/s is/are true?', opts: ['Only (a)', 'Only (b)', 'Both (a) and (b)', 'Neither (a) nor (b)'], ans: 2,
        a: 'Both: three types (r = 4, w = 2, x = 1) for each of three sets (owner, group, others).' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow: UGC NET June 2016 Paper III, Q69 (accepted answer: C)', scene: 'gate', q: 'In Unix, files can be protected by assigning each one a 9-bit mode called rights bits, now, consider the following two statements: I. A mode of 641 (octal) means that the owner can read and write the file, other members of the owner\'s group can read it, and users can execute only. II. A mode of 100 (octal) allows the owner to execute the file , but prohibits all other access. Which of the following statements is correct with reference to above statements?', opts: ['Only I is correct', 'Only II is correct', 'Both I and II are correct', 'Both I and II are incorrect'], ans: 2,
        a: 'Both correct. 641: 6 = rw- (owner), 4 = r-- (group), 1 = --x (others) → rw-r----x. 100: 1 = --x for the owner, 0 for the rest → --x------.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: UGC NET Computer Science (Paper 2) July 2018 Paper (accepted answer: option 1; the spacing of the options is as printed on the page)', scene: 'gate', q: 'Which UNIX/Linux command is used to make all files and sub-directories in the directory “progs” executable by all users?', opts: ['chmod− R a + x progs', 'chmod −R 222 progs', 'chmod−X a + x progs', 'chmod −X 222 progs'], ans: 0,
        a: 'chmod -R a+x progs: -R = recursive (every file and sub-directory), a = all users, +x = add execute. 222 would set write-only (-w--w--w-).' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: MP ITI Training Officer COPA, 6 Nov 2016 Shift 1 Official Paper (accepted answer: option 2)', scene: 'gate', q: 'Which command in Linux is used to change the access permissions to the file or directory?', opts: ['Ch per', 'Ch mod', 'Ls', 'Grep'], ans: 1,
        a: 'chmod ("change file mode bits"). "Ch per" is not a command; ls lists files; grep searches text.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: MP Patwari Group-2 (Sub Group-4) 2022 Official Paper, held 02 Apr 2023 Shift 1 (accepted answer: option 2)', scene: 'gate', q: 'Which Linux command enables the user to create a directory?', opts: ['grep', 'mkdir', 'pwd', 'chmod'], ans: 1,
        a: 'mkdir ("make directories").' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: MPPSC Assistant Professor (Library and Information Science) 2022 Official Paper-II (accepted answer: option 4; "IS" is printed that way on the page)', scene: 'gate', q: 'Which of the following commands is used to display the current working directory in UNIX/LINUX (OS)?', opts: ['IS', 'cd', 'dir', 'pwd'], ans: 3,
        a: 'pwd = print working directory. ls lists files, cd changes directory, dir is the Windows listing command.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: RRB NTPC Graduate Level CBT-I Official Paper, held 11 Jun 2025 Shift 1 (accepted answer: option 4)', scene: 'gate', q: 'In most Unix-based operating systems, which command is used to create an empty file if the file does not already exist?', opts: ['mkdir', 'mkfile', 'cp', 'touch'], ans: 3,
        a: 'touch. mkdir makes directories; cp copies.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: RRB Technician Grade 1, 19 Dec 2024 Shift 1 Official Paper (accepted answer: option 4)', scene: 'gate', q: 'What is the purpose of the \'grep\' command in the Linux operating system?', opts: ['To rename files', 'To display the calendar', 'To display system processes', 'To search for a specific pattern in a file'], ans: 3,
        a: 'grep prints the lines that match a pattern. mv renames, cal shows a calendar, ps shows processes.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: SSC Scientific Assistant Computer Science Official Paper, held 24 November 2017 Shift 1 (accepted answer: option 1; "Is -I" is how the page prints ls -l)', scene: 'gate', q: 'Which of the following commands is used to display the directory attributes rather than its contents?', opts: ['Is -I -d', 'Is -I', 'Is -x', 'Is -F'], ans: 0,
        a: 'ls -l -d: -l gives the long format (permissions, owner, size…) and -d lists the directory itself instead of what is inside it.' },
      { type: 'mcq', tag: 'verified', src: 'Testbook: NVS Junior Secretariat Assistant, 9 March 2022 Shift II Official Paper (accepted answer: option 4)', scene: 'gate', q: 'Which of the following statements related to the Linux operating system is FALSE? (i) It is an open-source operating system. (ii) It can be characterised as both, multitasking and multiuser operating system.', opts: ['Only (ii)', 'Both (i) and (ii)', 'Only (i)', 'Neither (i) nor (ii)'], ans: 3,
        a: 'Neither is false: Linux is open source, and it is multitasking and multiuser.' },
      { type: 'mcq', tag: 'verified', src: 'GATE Overflow: GATE CSE 1997, Question 3.7 (accepted answer: B)', scene: 'gate', q: 'GATE CSE 1997. I/O redirection', opts: ['implies changing the name of a file', 'can be employed to use an existing file as input file for a program', 'implies connecting 2 programs through a pipe', 'None of the above'], ans: 1,
        a: 'command < file makes the program read its input from an existing file instead of the keyboard (and > sends output to a file). Renaming is mv; connecting two programs is a pipe, not redirection.' },
    ]},
  ],
};
