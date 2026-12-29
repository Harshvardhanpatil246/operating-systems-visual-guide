# Lesson 37 Question Bank: Windows vs Linux vs macOS, 32-bit vs 64-bit

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 53 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What's the difference between Linux and Windows operating system (OS)?  
<sub>✅ Seen in a prep list · Source: Indeed: "Linux interview questions" list (in-depth questions; no sample answer on the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q2.** What is the difference between a 32-bit and a 64-bit operating system?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#bits)</sub>

**Q3.** What is open-source software? Give an open-source and a closed-source OS.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q4.** What is a Linux distribution? Give two examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q5.** What does "64-bit" mean in a 64-bit CPU?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#bits)</sub>

**Q6.** What do x86, x64 and ARM64 mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q7.** What is WOW64?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q8.** Why can a 32-bit system address only about 4 GB of memory?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q9.** Why can a 64-bit OS run 32-bit apps, but a 32-bit OS cannot run 64-bit apps?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q10.** Your friend says "My 64-bit PC can use 16 EiB of RAM." Is that right?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q11.** Can a 32-bit OS be installed on a 64-bit CPU? Is it a good idea?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#bits)</sub>

**Q12.** A shell script that worked on your Windows laptop fails on a Linux server with "No such file or directory" for Data.csv, even though data.csv exists. Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q13.** Is Android a Linux distribution? How are Android and Linux related?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>


## C. Numericals (address bits and memory)

n address bits reach 2^n bytes. 2^10 = 1 KiB, 2^20 = 1 MiB, 2^30 = 1 GiB, 2^40 = 1 TiB, 2^60 = 1 EiB. Every answer was checked with a BigInt script and by hand.

**Q14.** Show step by step that a 32-bit address can reach 4 GiB. Give the exact number of bytes.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q15.** How many address bits are needed to address 16 GiB of byte-addressable memory?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q16.** How many bytes can a 20-bit address and a 16-bit address reach?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q17.** How many times larger is the 64-bit address space than the 32-bit one? Give the answer as a power of 2 and as a number.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q18.** How many address bits are needed to address 8 GiB of byte-addressable memory?  
(a) 32 · (b) 33 · (c) 34 · (d) 64  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q19.** The exact number of bytes in a 32-bit address space is:  
(a) 4,000,000,000 · (b) 4,294,967,296 · (c) 2,147,483,648 · (d) 4,194,304  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q20.** GATE-style link to paging (Lesson 27): a system has 32-bit logical addresses and 4 KiB pages. How many pages does one address space have?  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q21.** A laptop has 8 GB of RAM and runs 32-bit Windows 10. How much of the RAM can Windows use, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>


## D. Compatibility, names and real limits

What runs where, and what the names on download pages mean.

**Q22.** On 64-bit Windows, why are there two folders, Program Files and Program Files (x86)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q23.** Can a 32-bit program load a 64-bit DLL (a shared library)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q24.** According to Microsoft, how much user address space does a process get on Windows?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>

**Q25.** Can a Mac run 32-bit apps today?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q26.** Why is 32-bit Windows called "x86" and not "x32"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q27.** How do you check whether your Windows and your Linux are 32-bit or 64-bit?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q28.** A download page offers x64, x86 and ARM64 builds. Your laptop runs 64-bit Windows on an x64 (Intel/AMD) processor. Which do you pick, and what would happen with the others?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q29.** Which default file system does each OS use?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q30.** Which shell do you get by default on Linux and on macOS? What about Windows?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q31.** Is macOS open source because it is Unix-like? Can you legally install it on any PC?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q32.** How do you install software from the command line on Windows, Ubuntu and macOS?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>


## F. MCQs and True/False (placement test style)

Click an option. The correct answer is shown after you choose.

**Q33.** Which kernel type does Linux use?  
(a) Microkernel · (b) Monolithic (modular) · (c) Hybrid · (d) Exokernel  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q34.** Which is the default file system of macOS 10.13 and later?  
(a) NTFS · (b) ext4 · (c) APFS · (d) FAT32  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q35.** In Linux, the files Report.txt and report.txt in the same folder are:  
(a) The same file · (b) Two different files · (c) Not allowed · (d) Hidden files  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compare)</sub>

**Q36.** On 64-bit Windows, 32-bit applications run through:  
(a) WSL · (b) WOW64 · (c) Hyper-V · (d) BIOS  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q37.** On a 64-bit Intel/AMD Linux machine, the command uname -m prints:  
(a) i386 · (b) x86_64 · (c) win64 · (d) amd32  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q38.** A 32-bit operating system can run 64-bit applications if the CPU is 64-bit. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#compat)</sub>

**Q39.** Windows 11 is available only as a 64-bit operating system. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q40.** x64, x86-64 and AMD64 are names for the same 64-bit architecture. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#check)</sub>

**Q41.** A 64-bit Windows 11 Home PC can use up to 16 EiB of RAM. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#numerical)</sub>


## G. GATE / Govt corner (exam questions with accepted answers)

Copied exactly from Testbook pages that show the exam and the accepted answer. GK-style questions like these are common in govt exams; no GATE question on comparing OSes was found.

**Q42.** SSC CHSL 2019. Who developed the operating system Linux started as a project by a student of Finland?  
(a) Barbara Liskov · (b) Leslie Lamport · (c) Leonard M. Adleman · (d) Linus Torvalds  
<sub>✅ Seen in a prep list · Source: Testbook question page: SSC CHSL Previous Paper 30 (Held On: 5 July 2019 Shift 3) (answer: Option 4, Linus Torvalds) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q43.** UPPCL Assistant Accountant 2022. The Linux OS was developed by Linus Torvalds in __________.  
(a) 1995 · (b) 1980 · (c) 1991 · (d) 1988  
<sub>✅ Seen in a prep list · Source: Testbook question page: UPPCL Assistant Accountant 22 Feb 2022 Official Paper (answer: Option 3, 1991) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q44.** MP ITI Training Officer 2024. Linux was first released in 1991 at the _____________.  
(a) University of Oulu · (b) University of Helsinki · (c) University of Oxford · (d) Harvard University  
<sub>✅ Seen in a prep list · Source: Testbook question page: MP ITI Training Officer COPA 01 Oct, 2024 Shift 2 Official Paper (answer: Option 2, University of Helsinki) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q45.** DSSSB Librarian 2021. Which one of the following is a open source operating system:  
(a) MS-DOS · (b) Linux · (c) Windows NT · (d) Windows Vista  
<sub>✅ Seen in a prep list · Source: Testbook question page: DSSSB Librarian 25 Nov 2021 Official Paper (answer: Option 2, Linux) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q46.** KVS JSA 2018. Which of the following is a multiuser and open-source operating system?  
(a) Linux · (b) Solaris · (c) Unix · (d) Windows 7  
<sub>✅ Seen in a prep list · Source: Testbook question page: KVS Junior Secretariat Assistant (LDC) Official Paper (Held On: 20 Feb 2018 Shift 3) (answer: Option 1, Linux) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q47.** KVS JSA 2023. Which of the following is an Open Source Operating System?  
(a) MacOS · (b) UNIX · (c) Android · (d) MS Windows  
<sub>✅ Seen in a prep list · Source: Testbook question page: KVS Junior Secretariat Assistant Official Paper Held On: 04 March, 2023 Shift 2 (answer: Option 3, Android) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q48.** UGC NET Paper 1, Jan 2025. Android is a mobile operating system developed by __________.  
(a) IBM · (b) Apple · (c) Microsoft · (d) Google  
<sub>✅ Seen in a prep list · Source: Testbook question page: UGC NET Paper 1: Held on 6th Jan 2025 Shift 1 (answer: Option 4, Google) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q49.** Maharashtra Police 2017. Which of the following is not an operating system?  
(a) Java · (b) Android · (c) Linux · (d) Windows  
<sub>✅ Seen in a prep list · Source: Testbook question page: Maharashtra Police constable (Sindhudurg) 2017 Previous paper 3 (answer: Option 1, Java) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q50.** Rajasthan CET 2023. Which file system Windows 10 uses?  
(a) LMFS · (b) FAT 16 · (c) FAT 32 · (d) NTFS  
<sub>✅ Seen in a prep list · Source: Testbook question page: Rajasthan CET (Senior Secondary) Official Paper (Held On: 05 Feb, 2023 Shift 2) (answer: Option 4, NTFS) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q51.** OSSC BSSO 2022. The windows file system NTFS stands for _________.  
(a) Network Technology File System · (b) New Technology Firewall System · (c) New Treading File System · (d) New Technology File System  
<sub>✅ Seen in a prep list · Source: Testbook question page: OSSC BSSO Official Paper 2022 (Held on 04th Nov 2022: Shift 2) (answer: Option 4, New Technology File System) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q52.** Chhattisgarh SETE 2019. A CPU has 32 bit program counter. This means that the CPU can address:  
(a) 32 KB memory locations · (b) 32 MB memory locations · (c) 2GB memory locations · (d) 4GB memory locations  
<sub>✅ Seen in a prep list · Source: Testbook question page: Chhattisgarh Teacher (SETE) Official Paper (Held On: 11 Aug, 2019) (answer: Option 4, 4GB memory locations) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

**Q53.** Punjab Police Constable 2025. Consider a computer system with a 64-bit processor. What is the most significant advantage of 64-bit architecture over 32-bit architecture in terms of system capabilities?  
(a) The ability to directly address a large amount of random-access memory (RAM) · (b) Faster clock speed for executing instructions · (c) Reduced electricity consumption and heat generation · (d) Enhanced security features and protection against malware  
<sub>✅ Seen in a prep list · Source: Testbook question page: Punjab Police Constable Official Paper-I & II (Held On: 02 Jun, 2025 Shift 2) (answer: Option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/37-os-comparison-32-64-bit/#gate)</sub>

