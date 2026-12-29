<!-- Folder: Lesson 35 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Linux is the kernel; a distribution is the complete OS | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why) |
| 2. One directory tree, starting at the root: / | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#tree) |
| 3. Everyday commands, in a terminal | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands) |
| 4. Reading one line of ls -l: type and permissions | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions) |
| 5. Permission numbers: r = 4, w = 2, x = 1 (755, 644, chmod, chown) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal) |
| 6. A stuck app: processes, pipes and redirection | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes) |
| 7. root, sudo and your first shell script | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script) |
| 📋 **Question bank: 66 questions** (interview, numerical, MCQ, govt exams) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#practice) |

📄 Text versions: [questions.md](questions.md) (all 66 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** permission numericals use r = 4, w = 2, x = 1, - = 0, added inside each group of three (user, group, others); every rwx ↔ number conversion was checked with a small script and by hand. Command meanings come from the Linux manual pages (man7.org); the sample shell script was run in bash 5. Example outputs (ps, df, PIDs) are short made-up examples and are labelled as such.

---

# Lesson 35: Linux Basics for Interviews 🟡 IMPORTANT (file permissions: 🔴 MUST LEARN)

> **Quick recall (Lessons 3, 7, 11, 12):** the **kernel** is the core of the OS that controls the hardware; the **shell** (for example **bash**) is the program that takes your typed command and asks the kernel to do it; the **terminal** is just the window that shows the text (Lesson 3). A running program is a **process** with a **PID** (Lesson 7). A shell runs each command by **fork + exec** (Lesson 11). A **pipe** connects one process's output to another's input, and a **signal** (like SIGTERM from `kill`) is a small notification to a process (Lesson 12).
>
> **Today:** the practical side. The Linux commands, the folder tree and the file permissions that interviewers and online tests ask about.

---

## 0. In one line
**Linux** is a free, open-source **kernel**; a **distribution** (Ubuntu, Debian, Fedora, Red Hat Enterprise Linux) packs it with a shell, tools and apps into a full OS. You use it from a **terminal**, by typing commands like `ls`, `cd`, `chmod` and `ps`, and every file has **read / write / execute permissions** for its **user (owner), group and others**, written as letters (`rwxr-xr-x`) or as a number (`755`).

---

## 1. What is it? 🟡

### 1.1 Linux = the kernel 🟡
- Strictly, **Linux is a kernel**. The kernel's own documentation: "Linux is a clone of the operating system Unix, written from scratch by Linus Torvalds." Red Hat: Linux was "created by Linus Torvalds in 1991".
- kernel.org says the kernel is "just a component in a working Linux system". What people install is a **distribution**: "a complete Linux system".
- It is **free and open source**: released under the **GNU General Public License (GPL)**; "Anyone can run, study, modify, and redistribute the source code" (Red Hat).

> **Open source** = the program's source code is public; anyone can read it, change it and share it (under the licence's rules).

### 1.2 Distributions ("distros") 🟡
A **distribution** = Linux kernel + shell + basic tools + a package manager (a tool that installs software) + apps (and, if you want, a desktop GUI).

| Distribution | One line (checked on the project's or company's own site) |
|---|---|
| **Ubuntu** | "based on Debian"; "Canonical leads the Ubuntu ecosystem". It is also the distribution that Windows' WSL installs by default. |
| **Debian** | The base of Ubuntu: "Debian is the rock on which Ubuntu is built". |
| **Fedora** | CentOS Stream is "positioned as a midstream between Fedora Linux and RHEL". |
| **Red Hat Enterprise Linux (RHEL)** | Red Hat's distribution for companies ("a standard operating environment for everything your enterprise does"). |
| **CentOS Stream** | Tracks "just ahead of" RHEL. ⚠️ The old **CentOS Linux** has ended (CentOS Linux 8 reached end of life on 31 December 2021; centos.org: "Legacy versions of CentOS are no longer maintained"). Today's releases are CentOS Stream 9 and 10. |
| **Android** | Not a "distro" in the usual sense, but it is built on the **Linux kernel** (Lesson 1). |

### 1.3 Terminal → shell → kernel 🔴 (recall Lesson 3)
```
 You type  ls  in the TERMINAL (the window)
      │
 SHELL (bash) reads the command, finds the program, starts it (fork + exec, Lesson 11)
      │
 The program asks the KERNEL through system calls (Lesson 4): "read this folder"
      │
 Kernel reads the disk → the program prints the file names → you see them in the terminal
```
- **bash** ("GNU Bourne-Again SHell") is the usual default shell on Linux (Unstop: "the default shell and scripting language under Linux").
- **CLI vs GUI:** a CLI (command line interface) is typed text; a GUI is windows and icons (Lesson 3). On a remote server you normally work in the CLI, logged in over SSH.

---

## 2. Why do we need it? 🟡

**Why do servers and the cloud use Linux?** Only the reasons stated on pages that were opened:
1. **Free and open source** (GPL): no licence fee, and anyone can "run, study, modify, and redistribute" it (Red Hat).
2. **Versatility and security:** "Users gravitate toward it for its versatility and security capabilities" (Red Hat).
3. **Built for heavy work:** Red Hat says Linux servers are "designed to handle the most demanding business applications", and Linux "is used in the world's 500 most powerful supercomputers".
4. **Multi-user and multitasking:** many users and many programs at the same time (an official exam question, NVS 2022, treats "open source" and "multitasking and multiuser" as TRUE statements about Linux).
5. **Remote control by text:** you log in to a server from anywhere with **SSH** and run commands (CN Lesson 5: SSH, port 22).

**Why do interviewers ask?** Your code will run on Linux servers, in Docker containers (Lesson 36) and in the cloud. Wipro-style interviews ask "Which Linux commands do you use, and what does `chmod 755` mean?" (an example question on a prep page), Cognizant GenC lists "Explain the purpose and functionality of shell scripts in Unix/Linux", and government IT exams ask one-line command MCQs (`pwd`, `mkdir`, `chmod`, `grep`, `touch`).

> 💻 **Practise on your Windows laptop:** Microsoft's `wsl --install` (Windows Subsystem for Linux) installs **Ubuntu** by default and gives you a real bash terminal (Microsoft Learn). Every command below works there.

---

## 3. How does it work?

### 3.1 The file system tree 🔴
Linux has **one tree** that starts at the **root directory `/`**. There are no `C:` or `D:` drives; other disks are attached somewhere inside this tree.

> **Directory** = a folder. **Root directory** = the top folder, written as a single slash `/`. (Not the same as the **root user** in 3.7, or the `/root` folder.)

```
/                       ← root directory: "where the whole tree starts"
├── bin                 ← essential command programs (ls, cp…)
├── etc                 ← system configuration files
├── home                ← one folder per user
│   └── riya            ← Riya's home directory (~)
│       ├── notes.txt
│       └── projects
│           └── app.py
├── root                ← home directory of the root user
├── tmp                 ← temporary files (may be deleted any time)
├── usr                 ← most programs and libraries (/usr/bin)
├── var                 ← data that changes: logs (/var/log), spool files
├── dev                 ← device files (disks, terminals)
└── proc                ← live information about processes and the kernel
```

| Directory | One line (from the Linux manual page hier(7), simplified) |
|---|---|
| `/` | The root directory: "where the whole tree starts". |
| `/bin` | Executable programs needed to start or repair the system (`ls`, `cp`, `mkdir`…). |
| `/etc` | "Configuration files which are local to the machine". |
| `/home` | Users' home directories (`/home/riya`). |
| `/root` | Usually the home directory of the **root user**. |
| `/tmp` | Temporary files that "may be deleted with no notice" (for example at boot). |
| `/usr` | Most programs and libraries; `/usr/bin` is "the primary directory for executable programs". |
| `/var` | "Files which may change in size, such as spool and log files"; logs are in `/var/log`. |
| `/dev` | "Special or device files, which refer to physical devices". |
| `/proc` | The proc filesystem: "information about running processes and the kernel". |

🎯 Also in hier(7): `/boot` (boot loader files, Lesson 5), `/sbin` (system commands usually run by the administrator), `/opt` (add-on packages), `/mnt` and `/media` (where extra disks and USB sticks are attached).

### 3.2 Paths: absolute vs relative, `.`, `..`, `~` 🔴
> **Path** = the address of a file in the tree. **Current (working) directory** = the folder you are "in" right now; `pwd` prints it.

| Path type | Rule (Linux manual page path_resolution(7)) | Example (you are in `/home/riya`) |
|---|---|---|
| **Absolute** | Starts with `/` → the lookup starts at the root directory | `/home/riya/projects/app.py` (works from anywhere) |
| **Relative** | Does not start with `/` → starts at the current working directory | `projects/app.py` |

| Symbol | Meaning | Example |
|---|---|---|
| `.` | This directory | `./deploy.sh` = "deploy.sh in this folder" |
| `..` | The parent directory (one level up) | `cd ..` from `/home/riya/projects` → `/home/riya` |
| `~` | Your home directory (bash replaces `~` with the value of `HOME`) | `cd ~` → `/home/riya` |
| `/` | The root directory, and also the separator between names | `/home/riya` |

- path_resolution(7): every directory has the entries "." and "..", which "refer to the directory itself and to its parent directory". "One cannot walk up past the root: "/.." is the same as "/"."
- `cd` with nothing after it also goes home (bash: "if dir is not supplied, the value of the HOME shell variable is used").

### 3.3 Essential commands 🔴
A command line has three parts: **command** (what to do), **options** (how, usually starting with `-`) and **arguments** (on what).
```
ls   -l   /home/riya
│    │    └── argument: which folder
│    └── option: long listing
└── command
```

| Group | Command | What it does (from its manual page, simplified) | Example |
|---|---|---|---|
| **Navigate** | `pwd` | Print name of the current/working directory | `pwd` → `/home/riya` |
| | `ls` | List directory contents (`-l` long format, `-a` also hidden files that start with `.`) | `ls -la` |
| | `cd` | Change directory (`cd ..` up, `cd ~` or `cd` home) | `cd projects` |
| **Files** | `mkdir` | Make directories | `mkdir logs` |
| | `touch` | Create an empty file if it does not exist (else just update its time) | `touch app.log` |
| | `cp` | Copy files and directories (`-r` for a folder) | `cp app.log backup.log` |
| | `mv` | Move or **rename** files | `mv old.txt new.txt` |
| | `rm` | Remove files; by default **not** directories (`-r` removes a directory and everything in it) | `rm backup.log` |
| **View** | `cat` | Print a whole file on the screen ("concatenate files and print on the standard output") | `cat notes.txt` |
| | `less` | Show a file one screen at a time; scroll up and down; `q` quits | `less big.log` |
| | `head` | First 10 lines (by default) | `head -n 5 app.log` |
| | `tail` | Last 10 lines (by default); `-f` keeps showing new lines as the file grows | `tail -f app.log` |
| **Search** | `grep` | Print lines that match a pattern (search **inside** files); `-i` ignores case, `-r` searches folders | `grep "ERROR" app.log` |
| | `find` | Search for **files** in a directory tree, by name, size, type… | `find /home -name "*.py"` |
| **Permissions** | `chmod` | Change a file's permission bits (3.5, 3.6) | `chmod 755 deploy.sh` |
| | `chown` | Change a file's owner and group | `sudo chown riya:dev report.txt` |
| **Processes** | `ps` | A snapshot of current processes, with PIDs (Lesson 7) | `ps aux` |
| | `top` | A live, updating view of processes and CPU/memory use | `top` (q quits) |
| | `kill` | Send a signal to a process; default is **SIGTERM** (Lesson 12) | `kill 4321`, `kill -9 4321` |
| **Disk** | `df` | Free and used space on each disk (each mounted file system; mounted = attached to the tree) (`-h` = human-readable sizes) | `df -h` |
| | `du` | Space used by files and folders (`-s` total only, `-h` readable) | `du -sh logs` |
| **Network** (CN course) | `ping` | Send ICMP echo requests: "can I reach this host, how fast?" (CN Lesson 24) | `ping google.com` |
| | `curl` | Transfer data from or to a server using a URL (test an API, download a page) | `curl https://example.com` |
| | `ssh` | Log in to a remote machine and run commands, encrypted (CN Lesson 5: port 22) | `ssh riya@203.0.113.5` |
| **Help** | `man` | Open the manual page of a command | `man chmod` |

⚠️ `rm -rf folder` deletes the folder and everything in it **recursively** (`-r`) **without asking** (`-f`). GeeksforGeeks: "Use with caution because deletion is permanent." The terminal has no recycle bin.

### 3.4 File permissions: reading `ls -l` 🔴
`ls -l` prints, for each file, "the file type, file mode bits, number of hard links, owner name, group name, size, and timestamp" (GNU coreutils manual) and then the name:

```
-rwxr-xr--  1  riya  dev  2048  Dec 29 10:30  deploy.sh
│└┬┘└┬┘└┬┘  │   │     │    │        │            └── name
│ │  │  │   │   │     │    │        └── last modified
│ │  │  │   │   │     │    └── size in bytes
│ │  │  │   │   │     └── group
│ │  │  │   │   └── owner (user)
│ │  │  │   └── number of hard links (how many names this file has; not needed for interviews)
│ │  │  └── others: r-- (read only)
│ │  └── group:  r-x (read + execute)
│ └── user (owner): rwx (read + write + execute)
└── file type: - regular file · d directory · l symbolic link (a shortcut to another file)
```

**Three sets of users** (who): **u = user (owner)**, **g = group** (other users in the file's group), **o = others** (everyone else).
**Three permissions** (what), and they mean different things for files and folders (GNU coreutils manual):

| Letter | On a **file** | On a **directory** |
|---|---|---|
| **r** (read) | Read the file (`cat`) | **List** the names inside (`ls`) |
| **w** (write) | Change the file | **Create and delete** files inside it |
| **x** (execute) | **Run** it as a program or script | **Enter** it and reach files inside (`cd`) |
| **-** | That permission is not given | That permission is not given |

- So `deploy.sh` above: **riya** can read, change and run it; members of **dev** can read and run it; **everyone else** can only read it.
- Scenario (placementpreparation.io MCQ): you can **see** a folder `backup` but `cd backup` fails → you have no **x** on that folder.
- Who enforces this? The **kernel** checks the bits every time a process opens or runs a file. The **root user** (user ID 0) bypasses these checks (3.7).

### 3.5 Octal numbers: worked numericals 🔴
Each permission has a value: **r = 4, w = 2, x = 1, - = 0** (chmod manual: digits are "derived by adding up the bits with values 4, 2, and 1"). Add the values **inside each group of three**, so each group becomes **one digit (0–7)**, and the three groups make **three digits: user, group, others**.

**Solved example 1: `rwxr-xr-x` → number**

| Group | Letters | Sum | Digit |
|---|---|---|---|
| user | r w x | 4 + 2 + 1 | **7** |
| group | r - x | 4 + 0 + 1 | **5** |
| others | r - x | 4 + 0 + 1 | **5** |
| **Answer** | | | **755** |

**Solved example 2: `644` → letters**

| Digit | Break it into 4, 2, 1 | Letters |
|---|---|---|
| 6 (user) | 4 + 2 → r, w (no 1, so no x) | **rw-** |
| 4 (group) | 4 → r | **r--** |
| 4 (others) | 4 → r | **r--** |
| **Answer** | | **rw-r--r--** |

**Solved example 3: `rwxr-x---` → number:** 4+2+1 = 7, 4+0+1 = 5, 0+0+0 = 0 → **750**.

**Solved example 4 (UGC NET June 2016):** `641` → 6 = rw- (owner reads and writes), 4 = r-- (group reads), 1 = --x (others only execute) → **rw-r----x**. `100` → owner execute only, nobody else anything → **--x------**.

| Number | Letters | Typical use |
|---|---|---|
| **755** | `rwxr-xr-x` | Scripts, programs, folders: everyone can run or enter, only the owner changes |
| **644** | `rw-r--r--` | Normal files: owner edits, others only read |
| **700** | `rwx------` | Private folder or script: only the owner |
| **600** | `rw-------` | Private files, e.g. an SSH private key (ssh "will simply ignore a private key file if it is accessible by others") |
| **777** | `rwxrwxrwx` | Everyone can do everything ⚠️ avoid: anyone could change or delete the file's contents |

> Tip to convert fast: **7 = rwx, 6 = rw-, 5 = r-x, 4 = r--, 0 = ---** (and rarely 3 = -wx, 2 = -w-, 1 = --x).
> Every conversion in this lesson was checked with a small script and by hand.

### 3.6 `chmod` and `chown` 🔴
**`chmod`** changes permissions. Two ways:

| Way | Example | Meaning |
|---|---|---|
| **Numeric (octal)** | `chmod 755 deploy.sh` | Set all three groups at once: rwxr-xr-x |
| **Symbolic** | `chmod u+x notes.sh` | **Add** (`+`) execute for the **user** |
| | `chmod go-w report.txt` | **Remove** (`-`) write from **group and others** |
| | `chmod o=r report.txt` | **Set** (`=`) others to exactly read |
| | `chmod +x script.sh` | Add execute permission (no u/g/o given = as if `a`, all, except bits blocked by the **umask**: the default bits that are taken away from new files, usually 022, see 7) |
| | `chmod -R a+x progs` | `-R` = recursive: every file and sub-folder in `progs` (UGC NET 2018) |

**Solved example 5 (symbolic):** a file is `644` (rw-r--r--). After `chmod u+x file` → user gets x → **rwxr--r--** = 4+2+1, 4, 4 = **744**.

**`chown`** changes the **owner** (and group): `sudo chown riya:dev report.txt` → owner riya, group dev. Only a privileged process (root) may change a file's owner; the owner may change the group to any group they belong to (chown(2) manual). **chmod = what is allowed; chown = who owns it.**

### 3.7 root and sudo 🟡
- **root** = the **superuser**, **user ID 0**. path_resolution(7): on a traditional UNIX system the superuser "is all-powerful, and bypasses all permissions restrictions when accessing files". (🎯 On Linux these powers are split into "capabilities".)
- The bash prompt ends with **`#` for root** and **`$` for a normal user** (bash manual: "If the effective UID is 0, a #, otherwise a $").
- **`sudo`** = run **one command** as the superuser (or another user) "as specified by the security policy" (the default policy is **sudoers**); it may ask you to prove who you are with a password. Example: `mkdir /opt/shop` → Permission denied; `sudo mkdir /opt/shop` → works.
- **`su`** = switch user: "When called with no user specified, su defaults to running an interactive shell as root."
- Why not always work as root? One wrong `rm -rf` as root can delete system files. Use a normal user, and `sudo` only for the one command that needs it.

### 3.8 Processes: `ps`, `top`, `kill`, `&`, `jobs` 🟡 (recall Lessons 7, 11, 12)
| Command | What it does |
|---|---|
| `ps` / `ps aux` | "Report a snapshot of the current processes": PID, user, CPU, command (Lesson 7) |
| `top` | "A dynamic real-time view of a running system": keeps refreshing, shows CPU and memory per process |
| `kill 4321` | Sends **SIGTERM** (no signal named → TERM). The process can catch it and clean up first (Lesson 12) |
| `kill -9 4321` | Sends **SIGKILL** (signal 9): ends it at once, "cannot be caught". Use only if TERM does not work |
| `command &` | Runs it **in the background**: "The shell does not wait for the command to finish". bash prints a line like `[1] 25647` = job number 1, PID 25647 |
| `jobs` / `fg %1` | List background jobs / bring job 1 back to the foreground |

Remember from Lesson 11: you **cannot** kill a zombie with `kill`; it is already dead (its parent must call `wait()`).

### 3.9 Pipes and redirection 🟡 (recall Lesson 12)
> **stdin** = a program's normal input (keyboard by default). **stdout** = its normal output (the screen by default).

| Symbol | Name | What happens (bash manual) | Example |
|---|---|---|---|
| `\|` | **Pipe** | "The standard output of command1 is connected via a pipe to the standard input of command2" | `ps aux \| grep java` |
| `>` | Output redirection | Send stdout to a file; the file is **created**, or **emptied first** ("truncated to zero size") if it exists | `ls > files.txt` |
| `>>` | Append | Send stdout to the **end** of the file; created if missing | `echo "done" >> log.txt` |
| `<` | Input redirection | Read stdin **from a file** instead of the keyboard | `sort < names.txt` |

```
 ps aux ──stdout──► [ PIPE in the kernel ] ──stdin──► grep java ──► only the java lines on screen
```
- Pipe = two **processes** running together, joined by a kernel pipe (Lesson 12). Redirection = one process, its input or output joined to a **file**.
- 🎯 GATE CSE 1997: "I/O redirection … can be employed to use an existing file as input file for a program" (that is `<`).

### 3.10 A tiny shell script, environment variables and PATH 🟡
A **shell script** is a text file of shell commands that run one after another, to **automate** a task (backups, deployment, log clean-up). This answers Cognizant GenC's "purpose and functionality of shell scripts".

```bash
#!/bin/bash
# hello.sh: my first script
name="Riya"
echo "Hello, $name"

if [ -f notes.txt ]; then
  echo "notes.txt found"
else
  echo "notes.txt missing"
fi

for f in a.txt b.txt; do
  echo "Backing up $f"
done
```
| Line | Meaning |
|---|---|
| `#!/bin/bash` | **Shebang**: the first line names the **interpreter** that runs the file (execve(2): an interpreter script starts with `#!interpreter`) |
| `# ...` | A comment: ignored by the shell |
| `name="Riya"` | A **variable** (no spaces around `=`); use it as `$name` |
| `if [ -f notes.txt ]; then … else … fi` | Condition: `-f file` is "True if file exists and is a regular file" |
| `for f in a.txt b.txt; do … done` | Loop: runs once for each item in the list |

**Run it:**
```
$ ./hello.sh            → Permission denied   (no x permission yet)
$ chmod +x hello.sh     → add execute permission
$ ./hello.sh
Hello, Riya
notes.txt found          (or "notes.txt missing" if there is no such file)
Backing up a.txt
Backing up b.txt
```
(Output checked by running this exact script in bash 5.)

- A command's **exit status**: **0 = success**, non-zero = failure (Testbook MCQ; bash manual: "an exit status of zero indicates success").
- **Environment variables** = named values that every process gets a copy of: `HOME` (your home folder), `USER`, `PATH`. `export NAME=value` passes a variable to the programs you start (bash: "marked for automatic export to the environment of subsequently executed commands").
- **`PATH`** = "a colon-separated list of directories in which the shell looks for commands". A common value (bash manual): `/usr/local/bin:/usr/local/sbin:/usr/bin:/usr/sbin:/bin:/sbin`. When you type `ls`, bash searches these folders and finds `/usr/bin/ls` (or `/bin/ls`). A name **with a slash**, like `./hello.sh`, is run directly from that place, with no PATH search. That is why we type `./`.

---

## 4. Real-world example: "the shop website is slow" 🔴
You are on support duty. Here is a typical first 5 minutes on a Linux server:
```
$ ssh riya@203.0.113.5          # log in to the server (CN Lesson 5)
$ top                            # live CPU / memory per process → java at 99% CPU
$ df -h                          # is a disk full?           → /var is 100% used
$ du -sh /var/log/*              # which folder is big?       → /var/log/shop is huge
$ tail -f /var/log/shop/app.log  # watch the log live
$ grep -i "error" /var/log/shop/app.log | tail -n 20   # last 20 error lines
$ ps aux | grep java             # find the app's PID         → 4321
$ kill 4321                      # ask it politely to stop (SIGTERM); kill -9 only if needed
$ chmod +x restart.sh && ./restart.sh   # run the team's restart script
```
(The numbers, folder names and PID are made-up examples, not real output.) Every command here is from this lesson, and it touches Lessons 7 (PID), 12 (pipe, signal) and the CN course (SSH). `&&` runs the second command only if the first one succeeded (bash: "command2 is executed if, and only if, command1 returns an exit status of zero").

---

## 5. Practical relevance: why a software engineer cares
- **Deployment and support:** you SSH into servers, read logs in `/var/log` with `tail -f` and `grep`, check disks with `df -h` / `du -sh`, and restart apps.
- **Docker and the cloud:** containers and cloud servers are where your code runs, and you meet the same shell commands there (Lesson 36).
- **Permissions bugs:** "Permission denied" when running a script → missing `x` (`chmod +x`). An SSH key that "doesn't work" → it is readable by others (`chmod 600 key`). Never "fix" things with `chmod 777`.
- **Automation:** shell scripts (and `crontab` schedules, out of scope here) run backups and reports without a human.
- **Practise:** WSL on Windows (`wsl --install` gives you Ubuntu) or any Linux machine or VM.

---

## 6. Important differences

### 6.1 Absolute vs relative path 🔴
| Absolute | Relative |
|---|---|
| Starts with `/` | Does not start with `/` |
| Starts from the root directory | Starts from the current directory |
| Same meaning from any folder | Meaning depends on where you are |
| `/home/riya/notes.txt` | `notes.txt`, `../riya/notes.txt` |

### 6.2 Commands that are often confused 🔴
| Pair | Difference |
|---|---|
| `chmod` vs `chown` | Changes **permissions** vs changes **owner/group** |
| `>` vs `>>` | **Overwrite** (empties the file first) vs **append** to the end |
| `\|` vs `>` | Output to **another command** vs output to a **file** |
| `grep` vs `find` | Searches text **inside** files vs searches for **files** by name/size/type |
| `df` vs `du` | Space of the whole **file system (disk)** vs space used by **given files/folders** |
| `ps` vs `top` | One **snapshot** vs a **live**, refreshing view |
| `kill` vs `kill -9` | SIGTERM: polite, can be caught, cleans up vs SIGKILL: forced, cannot be caught |
| `cp` vs `mv` | Copy (original stays) vs move/rename (original gone) |
| `cat` vs `less` | Prints the whole file at once vs one screen at a time, scroll both ways |
| `head` vs `tail` | First 10 lines vs last 10 lines (`tail -f` follows a growing log) |
| `sudo` vs `su` | Run **one command** as root vs start a **whole shell** as another user (root by default) |
| `rm` vs `rm -r` | Files only vs a directory and everything inside |

### 6.3 Linux vs Unix 🟢 (GeeksforGeeks Q2)
| Linux | Unix |
|---|---|
| Open source, free | Mostly proprietary, usually commercial |
| Community-developed kernel (a Unix "clone", written from scratch) | Vendor-developed |
| Many distributions: Ubuntu, Debian, Fedora, RHEL | Vendor versions: AIX, HP-UX, Solaris |

(Windows vs Linux vs macOS comes in Lesson 37.)

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Linux is a free, open-source, Unix-like operating system kernel created by Linus Torvalds in 1991. A Linux distribution such as Ubuntu or Red Hat Enterprise Linux combines the kernel with a shell, tools and applications. We use it through a shell like bash. Every file has read, write and execute permissions for three classes: the user who owns it, the group, and others, shown as letters like rwxr-xr-x or as an octal number like 755."

### 🗣️ 30-second answer ("Which Linux commands do you use? What does chmod 755 mean?")
> "Daily I use pwd, ls and cd to move around; mkdir, touch, cp, mv and rm for files; cat, less, head and tail to read files, especially tail -f for logs; grep to search inside files and find to search for files; ps, top and kill for processes; df and du for disk space; and ssh, ping and curl for remote servers and APIs. For permissions I use chmod. In chmod 755, each digit is a sum of read 4, write 2 and execute 1. Seven is read, write and execute for the owner, and five is read and execute for the group and for others. So the owner can modify and run the file, and everyone else can only read and run it. That's typical for scripts and directories, while normal files are usually 644."

### ❓ Most asked questions
**Q1. What is Linux? What is the Linux kernel?** (GeeksforGeeks Q1)
A free, open-source, Unix-like OS kernel (Linus Torvalds, 1991). The kernel is the core: it manages CPU scheduling, memory, devices, processes and file systems. A distribution adds the shell, tools and apps.

**Q2. What does `chmod 755` mean?** (Wipro example on heynatively; the page says its questions are its own examples)
Owner rwx (7 = 4+2+1), group r-x (5 = 4+1), others r-x (5).

**Q3. What do the permissions `rwxr-xr--` mean?** (GeeksforGeeks Q38)
Owner read, write, execute; group read and execute; others read only. As a number: 754.

**Q4. What are Linux file permissions? chmod vs chown?** (GeeksforGeeks Q37, Q39)
r, w, x for user, group, others. chmod changes the permissions; chown changes the owner and group.

**Q5. Absolute vs relative path?** (GeeksforGeeks Q6)
Absolute starts at `/` (complete location); relative starts from the current working directory.

**Q6. What is the root user?** (GeeksforGeeks Q3)
The superuser (user ID 0) with unrestricted access; it bypasses file permission checks. Prompt `#`.

**Q7. How do you terminate a running process?** (Testbook interview Q15; GeeksforGeeks Q27)
Find the PID with `ps aux | grep name` (or `top`), then `kill PID` (SIGTERM); if it ignores that, `kill -9 PID` (SIGKILL).

**Q8. df vs du?** (GeeksforGeeks Q20; Unstop advanced Q7)
`df -h`: free/used space of each file system. `du -sh folder`: space used by that folder.

**Q9. What is `grep`? What is `find`?** (GeeksforGeeks Q14, Q21; Testbook Q18, Q19)
grep prints lines that match a pattern inside files; find searches the directory tree for files by name, type, size.

**Q10. Explain the purpose and functionality of shell scripts.** (Cognizant GenC, placementpreparation.io)
A text file of shell commands, run in order, to automate tasks; starts with a shebang (`#!/bin/bash`), can use variables, if and loops; make it executable with `chmod +x` and run it with `./script.sh`.

**Q11. What is a pipe? What does `>` vs `>>` do?** (GeeksforGeeks OS Q37)
A pipe `|` sends one command's output into the next command's input (`ps aux | grep java`). `>` writes output to a file, replacing its contents; `>>` appends.

**Q12. What are `head` and `tail`? `cat`, `more`, `less`?** (GeeksforGeeks Q22, Q23)
head/tail: first/last 10 lines. cat prints the whole file; more pages forward only; less pages forward and backward.

### 🔁 Follow-up questions interviewers may ask
- **Why do servers prefer Linux?** → Free and open source (GPL), versatile and secure (Red Hat), multi-user and multitasking, managed remotely over SSH.
- **What is a distribution? Name some.** → Kernel + tools + package manager + apps: Ubuntu, Debian, Fedora, RHEL, CentOS Stream.
- **Is Linux an OS or a kernel?** → Strictly a kernel; in daily speech, "Linux" means a distribution built on it.
- **Why do we type `./script.sh` and not `script.sh`?** → bash only searches the PATH folders for a plain name; `./` gives the exact place.
- **You can see a folder but cannot `cd` into it. Why?** → No execute (x) permission on that folder.
- **What is `sudo`? sudo vs su?** → sudo runs one command as root if the sudoers policy allows; su starts a shell as another user (root by default).
- **What is the default permission of a new file?** → Usually 644 for files and 755 for folders (Unstop), because the usual umask is 022 (umask(2): "0666 & ~022 = 0644").
- **How do you run a command in the background?** → End it with `&`; `jobs` lists jobs; `fg` brings one back (GeeksforGeeks Q44).
- **What does `rm -rf` do?** → Deletes recursively without asking. Dangerous, especially as root.
- **How do you connect securely to a remote server?** → `ssh user@host` (Unstop Q24; SSH = encrypted remote login, port 22).

### ⚠️ Common mistakes
- Saying "Linux is a distribution" or "Ubuntu is a kernel". ❌ Linux is the kernel; Ubuntu is a distribution.
- Reading `755` as "seven hundred and fifty-five permissions". ❌ It is **three separate digits**: user 7, group 5, others 5.
- Adding across groups (e.g. rwxr-x--- = 4+2+1+4+1 = 12). ❌ Add **inside each group of three only**.
- Forgetting the **first character** of `ls -l`: it is the file type (`-`, `d`, `l`), not a permission.
- Thinking `x` on a folder means "run the folder". ❌ It means you can **enter** it (`cd`).
- Using `>` when you meant `>>`: `>` **wipes** the file first.
- Fixing every "Permission denied" with `chmod 777`. ❌ It gives write access to everyone.
- Confusing `/` (root directory), `/root` (root user's home) and the root user.

---

## 8. GATE / Govt exam corner 🎯 (read once)
Official-paper questions seen on Testbook and GATE Overflow (accepted answers shown there):
- **UGC NET CS Nov 2017:** UNIX gives three **types** of permission (read, write, execute) and three **sets** (owner, group, others) → **both statements true**.
- **UGC NET CS June 2016:** mode **641** = owner read+write, group read, others execute only; mode **100** = owner execute only → **both true**.
- **UGC NET CS July 2018:** make all files and sub-directories of `progs` executable by all users → **`chmod -R a+x progs`**.
- **MP ITI Training Officer 2016:** command to change access permissions → **chmod**.
- **MP Patwari 2022 (held 2023):** command to create a directory → **mkdir**.
- **MPPSC Assistant Professor 2022:** command to display the current working directory → **pwd**.
- **RRB NTPC 2025:** create an empty file if it does not exist → **touch**.
- **RRB Technician Grade 1, 2024:** purpose of grep → **search for a specific pattern in a file**.
- **SSC Scientific Assistant 2017:** display a directory's attributes rather than its contents → **`ls -l -d`** (`-d` lists the directory itself).
- **NVS JSA 2022:** "Linux is open source" and "Linux is multitasking and multiuser" → **neither is false** (both are true).
- **GATE CSE 1997:** I/O redirection "can be employed to use an existing file as input file for a program".
- 🎯 `ls -l` type letters: `-` regular, `d` directory, `l` symbolic link, `c` character device, `b` block device, `p` FIFO (named pipe, Lesson 12), `s` socket.
- 🎯 umask 022 → new files 644, new directories 755.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/) | The kernel and distributions, the directory tree, a terminal session, `ls -l` decoded, rwx ↔ 755 step by step, a pipe carrying `ps` output into `grep`, and a first shell script. |
| [Akamai Developers: How to use chmod, Manage File Permissions in Linux (YouTube)](https://www.youtube.com/watch?v=ngJG6Ix5FR4) | A tutorial on reading and changing file and folder permissions with chmod. (Checked: YouTube confirms this title and channel.) |
| [NetworkChuck: 60 Linux Commands you NEED to know (in 10 minutes) (YouTube)](https://www.youtube.com/watch?v=gd7BXuUQ91w) | A fast tour of common commands, good as a quick revision. (Checked: YouTube confirms this title and channel.) |
| [freeCodeCamp: The 50 Most Popular Linux & Terminal Commands, Full Course (YouTube)](https://www.youtube.com/watch?v=ZtqBQ68cfJc) | A long, detailed course. Optional; much more than interviews need. (Checked: YouTube confirms this title and channel.) |
| [Chmod Calculator](https://chmod-calculator.com/) | Interactive: tick read/write/execute for owner, group and public and see the number and the letters. Great for practising 3.5. |
| [LinuxCommand.org: Learning the Shell](https://linuxcommand.org/lc3_learning_the_shell.php) | A free text tutorial: navigation, manipulating files, I/O redirection, permissions, job control. |
| [GeeksforGeeks: Linux Interview Questions](https://www.geeksforgeeks.org/linux-unix/linux-interview-questions/) | 71 questions from beginner to advanced; the beginner and intermediate parts match this lesson. |
| [Linux manual page: hier(7)](https://man7.org/linux/man-pages/man7/hier.7.html) | The official description of every top-level folder. Optional. |
| [Microsoft Learn: Install WSL](https://learn.microsoft.com/en-us/windows/wsl/install) | Get a real Ubuntu terminal on Windows with `wsl --install`, to practise every command. |

---

## 10. Quick revision
1. **Linux = the kernel** (Torvalds, 1991, GPL, open source). A **distribution** (Ubuntu, Debian, Fedora, RHEL, CentOS Stream) = kernel + shell + tools + apps. Terminal = window, shell (bash) = reads commands, kernel = does the work.
2. **One tree from `/`**: `/home` users, `/root` root's home, `/etc` config, `/bin` and `/usr/bin` programs, `/var/log` logs, `/tmp` temporary, `/dev` devices, `/proc` process info. **Absolute** path starts with `/`; **relative** starts from `pwd`; `.` here, `..` up, `~` home.
3. **Commands:** pwd, ls, cd · mkdir, touch, cp, mv, rm · cat, less, head, tail · grep (inside files), find (files) · chmod, chown · ps, top, kill · df, du · ping, curl, ssh · man.
4. **Permissions:** `-rwxr-xr--` = type + user + group + others. **r = 4, w = 2, x = 1**, add inside each group: **755 = rwxr-xr-x, 644 = rw-r--r--, 700 = rwx------, 600 = rw-------, 777 = everything to everyone (avoid)**. On a folder, x = enter it.
5. **root** = user ID 0 (`#` prompt), **sudo** = one command as root. **`|`** pipe to a command, **`>`** overwrite a file, **`>>`** append, **`<`** input from a file, **`&`** background. Script: `#!/bin/bash`, `chmod +x`, `./script.sh`; **PATH** = folders searched for commands.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

---

**Next: Lesson 36: Virtualization: VM vs Container.**
