<!-- Folder: Lesson 37 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Windows vs Linux vs macOS, row by row | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare) |
| 2. What do 32-bit and 64-bit mean? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#bits) |
| 3. Worked numerical: n address bits reach 2 to the power n bytes | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical) |
| 4. 32-bit apps on 64-bit Windows (WOW64), but not the reverse | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat) |
| 5. x86, x64, ARM64, and how to check your own system | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check) |
| 📋 **Question bank: 53 questions** (interview, numerical, MCQ, Govt exams) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#practice) |

📄 Text versions: [questions.md](questions.md) (all 53 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** every numerical uses n address bits → 2ⁿ bytes (byte-addressable memory); 2³² bytes = 4,294,967,296 = 4 GiB, which exam options write as "4 GB". All numbers were checked with a BigInt script and by hand. Real limits are Microsoft's published ones. The 12 govt-exam questions were copied exactly (question, options, accepted answer) from Testbook pages.

---

# Lesson 37: Windows vs Linux vs macOS, 32-bit vs 64-bit 🟢 AWARENESS (32-bit vs 64-bit: 🔴)

> **Quick recall (3 lines):** **Lesson 1** listed the common OSes (Windows, macOS, Linux, Android, iOS) and said Android is built on the Linux kernel. **Lesson 3** showed kernel types: Linux = **monolithic**, Windows NT and macOS's XNU = **hybrid**, and shells like bash and PowerShell. **Lesson 32** covers file systems (NTFS, FAT, ext4), and **Lesson 25** shows that every byte of memory has an **address**.
>
> **Today's two questions:** (1) How do Windows, Linux and macOS really differ? (2) What do "32-bit" and "64-bit" mean, and why can a 32-bit system use only about 4 GB of memory?

## 0. In one line
**Windows** (Microsoft) and **macOS** (Apple) are **closed-source** OSes, while **Linux** (Linus Torvalds, 1991) is **free and open source**. **32-bit vs 64-bit** is the width of the CPU's registers and memory addresses: **32 bits can address 2³² bytes = 4 GiB**, 64 bits can address far more, and a **64-bit OS can run 32-bit apps but not the other way round**.

---

## 1. What is it?

### Words you need first
| Word | Meaning |
|---|---|
| **Open source** | The source code is public. Anyone may study, change and share it under its licence. Example: Linux |
| **Closed source / proprietary** | The source code is secret and owned by a company. You only get a licence to use it. Example: Windows |
| **Licence** | The legal permission that says how you may use software (free, paid, where it may run) |
| **Distribution (distro)** | A complete Linux OS: the Linux kernel + tools + apps, packaged by someone. Examples: Ubuntu, Fedora |
| **Package manager** | A tool that downloads and installs software for you with one command |
| **Bit** | One binary digit: 0 or 1 |
| **Register** | A tiny, very fast storage box **inside the CPU** that holds the data or address it is working on right now |

### 1.1 Windows vs Linux vs macOS at a glance 🟡
| Point | Windows | Linux | macOS |
|---|---|---|---|
| Made by | **Microsoft** | **Linus Torvalds** (kernel, 1991) + a worldwide community | **Apple** |
| Source code | Closed (proprietary) | **Open source** (kernel under **GPL version 2**) | Closed (proprietary) |
| Cost / licence | **Paid**, needs a licence | **Free** | Licensed only for **Apple-branded** computers (comes with every Mac) |
| Kernel type (Lesson 3) | **Hybrid** (Windows NT kernel) | **Monolithic** (modular) | **Hybrid** (XNU) |
| Default file system (Lesson 32) | **NTFS** | Depends on the distro: **ext4** is classic (Ubuntu's default since 10.04), Fedora's desktop moved to **Btrfs** | **APFS** (macOS 10.13 or later) |
| Command-line shell (Lesson 3) | Command Prompt (cmd) and **PowerShell** | **bash** (the usual default) | **zsh** (default since macOS 10.15; bash before) |
| Installing software (one line) | Installer files, Microsoft Store, or **winget** | A package manager such as **apt** (Debian/Ubuntu) | App Store, installer files, or **Homebrew** (third-party) |
| Typical use | Most desktops and laptops | **Servers, cloud**, developers; its kernel runs **Android** | Apple laptops and desktops |

Where each fact comes from (pages opened): GeeksforGeeks "Difference between Linux and Windows" (free vs paid licence, open vs not open source, monolithic vs hybrid kernel, `/` vs `\` paths, case-sensitive file names); Wikipedia "Linux kernel" ("created by Linus Torvalds in 1991", GPL version 2); Apple's macOS Tahoe 26 licence ("For use on Apple-branded Systems", "licensed, not sold"); Microsoft Learn (NTFS "is the default file system for modern Windows-based operating system"); Ubuntu 10.04 release notes ("The default file system for installations of Ubuntu 10.04 LTS is ext4"); Fedora Magazine ("Btrfs will replace ext4 as the default filesystem in Fedora 33"); Apple Disk Utility guide (APFS "the default file system for Mac computers using macOS 10.13 or later"); Apple Support (zsh default "starting with macOS 10.15"; "bash is the default shell in macOS 10.14 and earlier"); Unstop Linux questions (bash "is the default shell and scripting language under Linux"); Microsoft Learn (WinGet); Debian man page (apt "provides a high-level commandline interface for the package management system"); brew.sh (Homebrew).

Two everyday differences (GeeksforGeeks):
- Linux file names are **case-sensitive** (`file.txt` and `File.txt` are different files); Windows file names are **not**.
- Linux paths use a **forward slash** `/home/user`; Windows uses a **backslash** `C:\Users`.

### 1.2 GK facts that govt exams ask 🎯 (all seen in exam questions, checked)
- **Linux** was developed by **Linus Torvalds** in **1991**, while he was a student at the **University of Helsinki** (Finland). Wikipedia: he made version 0.01 available on **17 September 1991**.
- **Linux** is **open source**; **MS-DOS, Windows, macOS** are not. **Android** is also open source (KVS 2023 exam).
- **Android** is developed by **Google** and is based on the Linux kernel. Android's own docs: "The Android kernel is based on an upstream Linux Long Term Supported (LTS) kernel." (Lesson 1.)
- **NTFS** = **New Technology File System**, used by Windows 10.
- "Which is **not** an OS?" → look for the option that is an **application or a programming language** (in the Maharashtra Police 2017 question it was **Java**).
- **Mobile OSes** (Lesson 2): **Android** (Google, Linux kernel) and **iOS** (Apple, iPhones).

---

## 2. Why do we need it?
- **Interviews:** "What's the difference between Linux and Windows?" is on Indeed's list of Linux interview questions. Linux is what runs on servers and in the cloud (Lesson 1's table), and you will use it there (Lesson 35).
- **Govt exams:** GK-style MCQs: who developed Linux, which OS is open source, what NTFS stands for, what a 32-bit address can reach.
- **Daily life:** every download page asks you to choose **x64, x86 or ARM64**. Pick wrong and the app either won't run at all (a 64-bit app on a 32-bit OS) or runs under emulation (an x64 app on an Arm PC, Microsoft).
- **Memory:** a 32-bit OS cannot use more than about 4 GB of RAM. So any PC with more than 4 GB of RAM needs a 64-bit OS, and **Windows 11 is 64-bit only** (Microsoft).

---

## 3. How does it work?

### 3.1 What do "32-bit" and "64-bit" mean? 🔴
- A **32-bit CPU** has registers that are **32 bits wide**: it handles data and **memory addresses** 32 bits at a time. A **64-bit CPU** has **64-bit** registers. (Wikipedia: "64-bit integers, memory addresses, or other data units are those that are 64 bits wide.")
- A **32-bit / 64-bit OS** is an OS built for that width. A **64-bit OS needs a 64-bit CPU**. A 32-bit OS can run on a 64-bit CPU, but then the CPU "would not run at its full capability" (GeeksforGeeks).
- The big practical result is **how much memory can be addressed**. That is the numerical below.

### 3.2 Worked numerical: how much memory can n address bits reach? 🔴
Memory is a long row of bytes. Each byte has an **address** (a number), like house numbers on a street (Lesson 25). With **n bits** you can write **2ⁿ** different numbers, so you can address **2ⁿ bytes**.

**Step 1: see the pattern**

| Address bits | All possible addresses | Count |
|---|---|---|
| 1 | 0, 1 | 2 = 2¹ |
| 2 | 00, 01, 10, 11 | 4 = 2² |
| 3 | 000 … 111 | 8 = 2³ |
| n | 0 … (2ⁿ − 1) | **2ⁿ** |

**Step 2: put in n = 32**
```
2^32 = 2^2 × 2^30            (because 32 = 2 + 30)
     = 4 × 1 GiB              (2^30 bytes = 1 GiB, a "gibibyte")
     = 4 GiB  = 4,294,967,296 bytes
```
Exams write this as **"4 GB"**. Strictly, 2³² bytes is **4 GiB** (about 4.29 billion bytes); "GB" in exam options means the same thing here.

**Step 3: the full table** (every row checked with a small script using exact big-integer maths)

| Address width | Addresses (= bytes) | Size |
|---|---|---|
| 16-bit | 2¹⁶ = 65,536 | 64 KiB |
| 20-bit | 2²⁰ = 1,048,576 | 1 MiB |
| **32-bit** | **2³² = 4,294,967,296** | **4 GiB** |
| 48-bit | 2⁴⁸ = 281,474,976,710,656 | 256 TiB |
| **64-bit** | **2⁶⁴ = 18,446,744,073,709,551,616** | **16 EiB** (exbibytes) |

**More solved examples**
1. **"A CPU has 32 bit program counter. This means that the CPU can address:"** (Chhattisgarh Teacher (SETE) exam, 2019) → 2³² = **4GB memory locations**.
2. **How many address bits are needed for 8 GiB?** 8 GiB = 2³ × 2³⁰ = 2³³ → **33 bits**. So a plain 32-bit address can't reach it.
3. **How many times bigger is the 64-bit address space?** 2⁶⁴ ÷ 2³² = 2³² = **4,294,967,296 times**.

### 3.3 Real limits (what the OS actually allows) 🟡
The theory is 2ⁿ, but real OSes set their own limits. From Microsoft Learn ("Memory Limits for Windows and Windows Server Releases"):

| | 32-bit (X86) Windows | 64-bit Windows |
|---|---|---|
| Physical RAM, Windows 10 (all editions) | **4 GB** | 128 GB (Home) to 6 TB (Enterprise) |
| Physical RAM, Windows 11 | (no 32-bit version) | 128 GB (Home), 2 TB (Pro), 6 TB (Enterprise) |
| User address space of a **32-bit process** | **2 GB** (up to 3 GB with a special setting) | 2 GB by default, **4 GB** if the app is marked "large address aware" |
| User address space of a **64-bit process** | not possible | **128 TB** (Windows 8.1 and later) |

- So **64-bit does not mean 16 EiB of real RAM**. It means the limit is so high that today the OS and the hardware decide it, not the address width.
- 🟢 Microsoft's "128 TB" is exactly 2⁴⁷ bytes (checked by script).

### 3.4 Can a 64-bit OS run 32-bit apps? Can a 32-bit OS run 64-bit apps? 🔴
```
   64-bit Windows  ──runs──►  64-bit apps   ✔
   64-bit Windows  ──runs──►  32-bit apps   ✔  (through WOW64)
   32-bit Windows  ──runs──►  32-bit apps   ✔
   32-bit Windows  ──runs──►  64-bit apps   ✖  (not possible)
```
- **64-bit runs 32-bit:** Microsoft: "WOW64 is the x86 emulator that allows 32-bit Windows-based applications to run seamlessly on 64-bit Windows." It is built in: it "does not have to be explicitly enabled". (**WOW64** = Windows 32-bit on Windows 64-bit.)
- You can see it on your laptop: on 64-bit Windows, 32-bit apps install into **`C:\Program Files (x86)`**, 64-bit apps into **`C:\Program Files`** (Microsoft's Known Folder IDs page).
- **32-bit cannot run 64-bit:** a 64-bit program needs 64-bit registers and addresses, which a 32-bit OS does not provide. GeeksforGeeks' table: a 32-bit OS "Can run 32-bit and 16-bit applications"; a 64-bit OS "Can run 32-bit and 64-bit applications". Microsoft's Office docs: "64-bit Office only works on 64-bit Windows."
- 🟢 Small extra facts: a 32-bit process "cannot load 64-bit DLLs", and 64-bit Windows does not run old **16-bit** apps (Microsoft). **macOS** went further: "Starting with macOS Catalina 10.15, 32-bit apps are no longer compatible with macOS" (Apple).

### 3.5 x86 vs x64 vs ARM64: what the names mean 🟡
| Name | Meaning (one line) |
|---|---|
| **x86** | The **32-bit** Intel/AMD instruction family. The name comes from Intel's chips 8086 … 80386, 80486 ("80x86"), not from "86 bits" (GeeksforGeeks) |
| **x64** (also **x86-64**, **AMD64**) | The **64-bit** extension of x86. AMD created it, so it is also called AMD64 (GeeksforGeeks; Windows reports it as AMD64) |
| **ARM64** (also **AArch64**) | **64-bit Arm** processors. Microsoft: Arm's "power-frugal nature" gives "longer battery life". Windows on Arm runs x86 and x64 apps "under emulation" |

---

## 4. Real-world example: check your own computer 🟡
**Windows 11 / 10:** Start → **Settings → System → About**. Under **Device specifications**, look at **System type** (Microsoft Support: the architecture is shown "next to System type").

**Linux:** open a terminal and run
```
$ uname -m          # "print the machine hardware name" (man7.org)
x86_64              # = 64-bit x86 (x64)
$ getconf LONG_BIT
64
```
The output above was produced on a real Ubuntu running under **WSL 2** on a 64-bit Windows 11 laptop (Lesson 36). Its kernel name ends in `microsoft-standard-WSL2`, the Linux kernel that Microsoft builds for WSL 2. On a 64-bit Arm board such as a Raspberry Pi 4, the machine name shows as **aarch64** (Arm's own learning site).

**A typical surprise:** someone installs **32-bit Windows 10** on a laptop with **8 GB RAM**. Windows can use at most **4 GB** of it (Microsoft's limit for X86 Windows 10). The fix is a **64-bit** OS.

---

## 5. Practical relevance: why a software engineer cares
- **Servers:** cloud servers are usually VMs (Lesson 36), and the OS you will work with on them in this course is **Linux** (Lesson 35 commands). Remember: case-sensitive file names and `/` paths. A script that works on Windows can fail on Linux because of `File.txt` vs `file.txt`.
- **Downloads and builds:** many tools ship separate **x64** and **ARM64** builds. Microsoft's Windows on Arm page, for example, lists Arm-native VS Code, Docker Desktop, .NET and OpenJDK. Check `uname -m` or System type before you download.
- **Big data in one app:** Microsoft: "32-bit Office is limited to 2 gigabytes (GB) of virtual address space", while 64-bit Office lets Excel work with larger sets of data. By default every 32-bit process on Windows gets 2 GB of user address space (section 3.3).
- **Mixing doesn't work inside one process:** "32-bit processes cannot load 64-bit DLLs for execution" (Microsoft). The Office docs give the real-life version: add-ins "written for 32-bit Office won't work in a 64-bit process".

---

## 6. Important differences

### 6.1 32-bit vs 64-bit 🔴 (most asked)
| Point | 32-bit | 64-bit |
|---|---|---|
| Register / address width | 32 bits | 64 bits |
| Addressable memory (theory) | **2³² bytes = 4 GiB** | **2⁶⁴ bytes = 16 EiB** |
| Real RAM limit (Windows 10) | 4 GB | 128 GB (Home) and more |
| CPU needed | 32-bit or 64-bit CPU | **64-bit CPU only** |
| Can run | 32-bit (and 16-bit) apps | **64-bit and 32-bit apps** (WOW64) |
| Names you see | x86 | x64 / AMD64, ARM64 |
| Windows 11 | No 32-bit version | **64-bit only** (Microsoft) |

### 6.2 Windows vs Linux (the interview version) 🟡
| Point | Windows | Linux |
|---|---|---|
| Cost and source | Paid, closed source | Free, open source |
| Kernel | Hybrid (Windows NT) | Monolithic |
| File names | Not case-sensitive | **Case-sensitive** |
| Path separator | `\` (backslash) | `/` (forward slash) |
| Admin account | Administrator | **root** |
| Default file system | NTFS | ext4 (classic default; depends on the distro) |
| Main use | Most desktops and laptops | Servers, cloud, developers, Android's kernel |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Windows and macOS are proprietary operating systems from Microsoft and Apple, while Linux is a free, open-source, Unix-like OS whose kernel was created by Linus Torvalds in 1991. A 32-bit or 64-bit OS refers to the width of the CPU's registers and memory addresses: 32 bits can address 2 to the power 32 bytes, which is 4 GB, while 64-bit systems can address far more. A 64-bit OS can run 32-bit apps, but a 32-bit OS cannot run 64-bit apps."

### 🗣️ 30-second answer (Windows vs Linux, 32-bit vs 64-bit)
> "Windows is a paid, closed-source OS from Microsoft with a hybrid kernel, mainly used on desktops. Linux is free and open source, with a monolithic kernel, and it is widely used on servers and in the cloud, and even Android uses the Linux kernel. Linux file names are case-sensitive and it uses forward slashes; Windows doesn't. macOS is Apple's closed-source OS for Macs. As for 32-bit versus 64-bit: it is the width of the registers and addresses. With 32 bits you can address 2 to the 32 bytes, so about 4 GB, which is why 32-bit Windows 10 can't use more than 4 GB of RAM. 64-bit can address a huge amount, so the real limit comes from the OS, like 128 GB on Windows 11 Home. And 64-bit Windows runs 32-bit apps through WOW64, but not the other way round."

### ❓ Most asked questions
**Q1. What's the difference between Linux and Windows operating system (OS)?** (Indeed's Linux interview list)
Licence and source (free, open vs paid, closed), kernel (monolithic vs hybrid), case-sensitive file names, `/` vs `\`, root vs Administrator, servers vs desktops.

**Q2. What is the difference between a 32-bit and a 64-bit OS?**
Register/address width; 2³² = 4 GiB vs 2⁶⁴ = 16 EiB in theory; 64-bit needs a 64-bit CPU; 64-bit runs 32-bit apps, not the reverse.

**Q3. Why can a 32-bit system use only about 4 GB of RAM?**
32 address bits give only 2³² = 4,294,967,296 different byte addresses = 4 GiB.

**Q4. Can a 64-bit OS run 32-bit apps? And the reverse?**
Yes, through WOW64 on Windows. No: a 32-bit OS cannot run 64-bit apps.

**Q5. Who developed Linux? Is it open source?**
Linus Torvalds, 1991, at the University of Helsinki; yes, the kernel is under GPL version 2.

**Q6. What are x86, x64 and ARM64?**
32-bit Intel/AMD; 64-bit extension of x86 (AMD64); 64-bit Arm (AArch64).

### 🔁 Follow-up questions interviewers may ask
- **Is Android Linux?** → Android is an OS built on the Linux kernel ("based on an upstream Linux Long Term Supported (LTS) kernel"); the apps and user interface on top are Android's own.
- **Why is 32-bit Windows called x86 and not x32?** → x86 comes from Intel's 8086/80386 chip names.
- **How do you check if Linux is 64-bit?** → `uname -m` shows `x86_64` (or `aarch64` on 64-bit Arm).
- **Why does Program Files (x86) exist?** → It is where 32-bit apps live on 64-bit Windows.
- **Does 64-bit always make a program faster?** → Not automatically. The main advantage is addressing much more memory (the Punjab Police 2025 exam question's answer); Testbook's explanation adds that bit-width "does not dictate the clock speed".

### ⚠️ Common mistakes
- "x86 means 86-bit" or "x86 is 64-bit". ❌ x86 = the 32-bit family; x64 = 64-bit.
- "64-bit can use 16 EiB of RAM today." ❌ That is only the theoretical address space; real limits are set by the OS and hardware.
- "A 32-bit OS can run 64-bit apps slowly." ❌ It cannot run them at all.
- "Linux is a microkernel." ❌ Monolithic (Lesson 3).
- "macOS is open source because it is Unix-like." ❌ macOS is proprietary.
- Mixing up **4 GB** (exam wording) and the exact **2³² bytes = 4 GiB = 4,294,967,296 bytes**. Know both.

---

## 8. GATE / Govt exam corner 🎯 (read once)
Questions copied from Testbook pages that show the exam and the accepted answer:
- **SSC CHSL 2019:** "Who developed the operating system Linux started as a project by a student of Finland?" → **Linus Torvalds**.
- **UPPCL Assistant Accountant 2022:** "The Linux OS was developed by Linus Torvalds in ______." → **1991**.
- **DSSSB Librarian 2021:** "Which one of the following is a open source operating system:" (MS-DOS, Linux, Windows NT, Windows Vista) → **Linux**.
- **KVS JSA 2018:** "Which of the following is a multiuser and open-source operating system?" (Linux, Solaris, Unix, Windows 7) → **Linux**.
- **KVS JSA 2023:** "Which of the following is an Open Source Operating System?" (MacOS, UNIX, Android, MS Windows) → **Android**.
- **UGC NET Paper 1, Jan 2025:** "Android is a mobile operating system developed by __________." → **Google**.
- **Rajasthan CET 2023:** "Which file system Windows 10 uses?" (LMFS, FAT 16, FAT 32, NTFS) → **NTFS**. **OSSC BSSO 2022:** NTFS stands for → **New Technology File System**.
- **Maharashtra Police 2017:** "Which of the following is not an operating system?" (Java, Android, Linux, Windows) → **Java**.
- **Chhattisgarh SETE 2019:** 32-bit program counter → **4GB memory locations**. **Punjab Police Constable 2025:** most significant advantage of 64-bit → **directly address a large amount of RAM**.
- **GATE:** no GATE question on "Windows vs Linux" was found. The **2ⁿ addresses** skill from 3.2 is what GATE uses everywhere in memory questions (paging, Lesson 27).

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/) | The three OSes compared row by row, a register growing from 32 to 64 boxes, the 2ⁿ address calculation, WOW64, and how to check your own system. |
| [YouTube search: 32-bit vs 64-bit explained](https://www.youtube.com/results?search_query=32+bit+vs+64+bit+operating+system+explained) | This is a **search link**, not one checked video. Pick a short one from a known channel. |
| [YouTube search: Linux vs Windows](https://www.youtube.com/results?search_query=linux+vs+windows+difference) | **Search link**, not a checked video. |
| [Microsoft Support: 32-bit and 64-bit Windows FAQ](https://support.microsoft.com/en-us/windows/32-bit-and-64-bit-windows-frequently-asked-questions-c6ca9541-8dce-4d48-0415-94a3faa2e13d) | How to check System type; Windows 11 is 64-bit only. |
| [Microsoft Learn: Memory limits for Windows releases](https://learn.microsoft.com/en-us/windows/win32/memory/memory-limits-for-windows-releases) | The official RAM and address-space limits used in 3.3. |
| [GeeksforGeeks: Difference between Linux and Windows](https://www.geeksforgeeks.org/linux-unix/difference-between-linux-and-windows/) | A comparison table (licence, kernel, case sensitivity, paths, users). |

---

## 10. Quick revision
1. **Windows** (Microsoft, paid, closed, hybrid NT kernel, NTFS), **Linux** (Linus Torvalds 1991, free, open source GPL v2, monolithic, ext4 classic), **macOS** (Apple, closed, Apple computers only, hybrid XNU, APFS, zsh).
2. Linux: **case-sensitive**, `/` paths, **root**; runs servers, cloud and **Android's kernel**.
3. **32-bit vs 64-bit** = register/address width. **n bits → 2ⁿ bytes**: 2³² = **4 GiB** ("4 GB"), 2⁶⁴ = **16 EiB** in theory; real limits come from the OS (Windows 11 Home: 128 GB).
4. **64-bit OS runs 32-bit apps (WOW64, Program Files (x86)); 32-bit OS cannot run 64-bit apps.** A 64-bit OS needs a 64-bit CPU.
5. **x86** = 32-bit, **x64** = AMD64 = 64-bit x86, **ARM64** = AArch64. Check with **System type** (Windows) or **`uname -m`** (Linux).

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

Next: **[Lesson 38: Final Revision: Top OS Interview Q&A](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/38-final-revision/)** 🔴
