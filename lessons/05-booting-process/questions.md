# Lesson 5 Question Bank: Booting Process (BIOS / UEFI, Bootloader)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 60 questions.

## A. Definitions: say these in 1–2 lines

The most basic questions. Know each one in 1–2 lines.

**Q1.** What is booting?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q2.** What is a Bootstrap Program in an Operating System?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating System Interview Questions" (Q39) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q3.** What is BIOS?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q4.** What is UEFI?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q5.** What is firmware?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q6.** What is POST?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q7.** What is a bootloader? Give two examples.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q8.** What is the purpose of the Master Boot Record (MBR)?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q19) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q9.** What is GPT?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q10.** What is the boot device?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q11.** What is a disk partition?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q12.** Why do we need booting?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q13.** What are the basic steps of booting?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q14.** Why is the bootstrap program stored in ROM/flash and not in RAM?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q15.** Why is it called "booting"?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q16.** Why does the firmware run POST before loading the OS?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q17.** Why is a separate bootloader needed? Why can't the firmware load the kernel itself?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q18.** How does Secure Boot enhance the booting process?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q19.** Why was GPT introduced when MBR already existed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q20.** What does the kernel do after the bootloader hands over control?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>


## C. Real-world scenarios

Interviewers like to see you connect theory to things you do daily.

**Q21.** Explain step by step what happens when you switch on a Windows laptop until the login screen.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#example)</sub>

**Q22.** You want to install Ubuntu from a pen drive, but the laptop keeps starting Windows. What do you change?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q23.** You switch on a PC and hear beeps, and nothing appears on screen. Which boot step is failing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q24.** Windows crashes right after login because of a newly installed driver. How can you start Windows to fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q25.** A developer has Windows and Ubuntu on one laptop. At start-up, a menu asks which one to start. What is this setup called, and what shows the menu?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q26.** A 4 TB disk shows only about 2 TB usable. Why, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q27.** Your laptop is slow and acting strange. Your friend says "just restart it". Is that a cold or warm boot, and why does it often help?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q28.** A virus overwrote the first sector of a BIOS/MBR disk. What will happen at the next start-up?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>


## D. Differences

Comparison questions are very common. Answer in 2–3 points.

**Q29.** BIOS vs UEFI.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q30.** MBR vs GPT.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q31.** What is the difference between cold boot and warm boot?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q32.** Bootloader vs kernel.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#differences)</sub>

**Q33.** BIOS vs MBR: are they the same thing?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#differences)</sub>

**Q34.** Firmware vs bootloader vs kernel: where does each live and in what order do they run?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#differences)</sub>

**Q35.** Safe mode vs normal mode (Windows).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>


## E. Interviewer follow-ups

Short questions that come right after "What happens when you turn on a computer?".

**Q36.** What are the types of booting?  
<sub>✅ Seen in a prep list · Source: Unstop: "What Is Booting Process In OS?" (Frequently Asked Questions) (Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q37.** Where is the BIOS stored?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q38.** What is the first process started on Linux?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q39.** What is the boot order?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q40.** How big is the MBR and where is it located?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q41.** Where does a UEFI system find its bootloader?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#example)</sub>

**Q42.** Has UEFI completely removed support for old BIOS-style booting?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>


## F. MCQs (placement test / IBPS SO style)

Click an option. The correct answer is shown after you choose.

**Q43.** Which of these runs FIRST when a computer is switched on?  
(a) OS kernel · (b) Bootloader · (c) Firmware (BIOS/UEFI) · (d) Login screen  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q44.** POST stands for:  
(a) Power-On Self-Test · (b) Primary Operating System Test · (c) Power Output Start Timer · (d) Program Operating Startup Task  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q45.** How many primary partitions does an MBR disk support?  
(a) 2 · (b) 4 · (c) 16 · (d) 128  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q46.** The size of the Master Boot Record is:  
(a) 64 bytes · (b) 512 bytes · (c) 1 KB · (d) 4 KB  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q47.** The bootstrap program is usually stored in:  
(a) RAM · (b) Cache · (c) ROM / flash (firmware) · (d) Registers  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q48.** Which is a bootloader?  
(a) GRUB · (b) NTFS · (c) POST · (d) CMOS  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q49.** Secure Boot is a feature of:  
(a) BIOS · (b) UEFI · (c) MBR · (d) RAM  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q50.** Which partition style is needed to use the full space of a 4 TB disk?  
(a) MBR · (b) GPT · (c) FAT · (d) Either works  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q51.** Restarting a computer without switching off the power is called:  
(a) Cold boot · (b) Warm boot · (c) Dual boot · (d) Safe boot  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

**Q52.** In an MBR, the partition table occupies:  
(a) 16 bytes · (b) 64 bytes · (c) 446 bytes · (d) 512 bytes  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#gate)</sub>


## G. True or False: common misconceptions

These catch the most common mistakes freshers make.

**Q53.** The OS starts first, and then it starts the BIOS. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q54.** The BIOS is stored on the hard disk. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q55.** At power-on, RAM already contains the operating system from last time. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what)</sub>

**Q56.** The bootloader and the kernel are the same program. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#differences)</sub>

**Q57.** UEFI is the modern replacement for BIOS. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi)</sub>

**Q58.** An MBR disk can use all the space on a 6 TB drive. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt)</sub>

**Q59.** On modern Linux systems, systemd is usually the first process started by the kernel. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps)</sub>

**Q60.** Safe mode loads every driver and start-up program so you can test them all. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types)</sub>

