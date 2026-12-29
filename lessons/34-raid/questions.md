# Lesson 34 Question Bank: RAID Levels

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 54 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** How does a RAID system work in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#what)</sub>

**Q2.** What is RAID, and what are its different levels?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q35) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>

**Q3.** Enumerate the different RAID levels?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q19) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#oldlevels)</sub>

**Q4.** What does RAID stand for? What did the letter "I" mean originally? What do redundancy and fault tolerance mean?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#what)</sub>

**Q5.** What is striping?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q6.** What is mirroring (also called disk shadowing)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q7.** What is parity in RAID?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q8.** Why is RAID 0 said to be "not really RAID"? And why does adding more disks make a RAID 0 array LESS reliable?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q9.** How can one parity block rebuild any one lost disk? Why can it not rebuild two?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>

**Q10.** Why does RAID 5 distribute the parity across all disks instead of keeping it on one disk like RAID 4?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>

**Q11.** Why are small writes slower in RAID 5 than in RAID 10?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>

**Q12.** Why do large arrays of big disks prefer RAID 6 over RAID 5?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>

**Q13.** Is RAID a backup? Why not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#backup)</sub>

**Q14.** What happens when one disk of a RAID 5 array fails? What is a rebuild?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>


## C. Levels and comparisons

The "difference between" questions, and which level to pick.

**Q15.** What is the difference between RAID 0 and RAID 1?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>

**Q16.** What is the difference between RAID 5 and RAID 6?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>

**Q17.** RAID 5 or RAID 10 for a busy database server? Explain.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>

**Q18.** What is the difference between RAID 10 (1+0) and RAID 01 (0+1)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>

**Q19.** What is the difference between hardware RAID and software RAID?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#backup)</sub>

**Q20.** Describe RAID 2, RAID 3 and RAID 4 in one line each, with the textbook (Silberschatz) names used in MCQs.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#oldlevels)</sub>

**Q21.** What is the minimum number of disks needed for RAID 6?  
(a) 2 · (b) 3 · (c) 4 · (d) 5  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>


## D. Numericals: capacity and XOR parity

N = number of disks, B = size of one disk. Every answer was checked with a script and by hand.

**Q22.** You have 4 disks of 2 TB each. Find the usable space, the percentage of raw space, and the number of failures each level is guaranteed to survive, for RAID 0, 1, 5, 6 and 10.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q23.** Five 1 TB disks. Usable space and efficiency in RAID 0, RAID 5 and RAID 6?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q24.** Consider the truth value of the following statements regarding disk performance metrics and RAID storage characteristics:<br>Statement 1: The average rotational latency of a hard disk drive is defined as the time required for one full rotation of the disk platter, calculated using the formula 60/RPM.<br>Statement 2: In a storage array consisting of five disks, a RAID 5 configuration provides a storage efficiency of 80%, whereas a RAID 6 configuration with the same number of disks provides 60% efficiency.  
(a) Statement 1 is false, but Statement 2 is true. · (b) Both statements are true. · (c) Both statements are false. · (d) Statement 1 is true, but Statement 2 is false.  
<sub>✅ Seen in a prep list · Source: Testbook question page: "Consider the truth value of the following statements regarding disk performance metrics and RAID storage characteristics" (the page does not name an exam) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q25.** You need 20 TB of usable space and you buy 4 TB disks. What is the smallest number of disks for RAID 0, RAID 5, RAID 6 and RAID 10?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q26.** A 120 GB disk and a 320 GB disk are striped together as RAID 0. What is the size of the array?  
(a) 120 GB · (b) 240 GB · (c) 320 GB · (d) 440 GB  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>

**Q27.** Data disks hold Disk 1 = 1100, Disk 2 = 1010, Disk 3 = 0110. (a) Compute the parity block. (b) Disk 1 fails: rebuild it.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>

**Q28.** A stripe has data blocks 1001 and 0111 on two disks, a third data block on a failed disk, and parity 1010. What was the lost block?  
(a) 0100 · (b) 1010 · (c) 0110 · (d) 1110  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>

**Q29.** Three equal disks are used in RAID 5. What fraction of the raw space is usable (approximately)?  
(a) 33.3% · (b) 50% · (c) 66.7% · (d) 100%  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q30.** Eight 1 TB disks are set up as RAID 10 (4 mirror pairs). (a) Usable space? (b) How many failures are guaranteed to be survived? (c) What is the most failures it can survive, and when?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>

**Q31.** Four 10 TB disks. What is the usable space in RAID 5 and in RAID 10?  
(a) 30 TB and 20 TB · (b) 40 TB and 20 TB · (c) 30 TB and 30 TB · (d) 20 TB and 10 TB  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#numerical)</sub>

**Q32.** In the lesson example (Disk 1 = 1011, Disk 2 = 0110, Disk 3 = 1100, parity = 0001), the block on Disk 2 changes to 0011. (a) What is the new parity? (b) Which disk operations does RAID 5 need for this small write?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#parity)</sub>

**Q33.** Each disk fails during a year with probability 0.1, independently of the others. What is the probability that a 2-disk RAID 0 array survives the year?  
(a) 0.9 · (b) 0.81 · (c) 0.19 · (d) 0.99  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>


## E. Scenarios: which level, and what can go wrong?

Real-world thinking questions, like an interviewer's follow-up.

**Q34.** A bank's core database does many small writes and must keep running if a disk fails. Which RAID level would you pick, and what else is still needed?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#relevance)</sub>

**Q35.** A family wants a storage box (NAS) with 3 disks to keep photos. Mostly reading, space matters. Which level? Is that enough to keep the photos safe?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#relevance)</sub>

**Q36.** A student builds RAID 0 with two SSDs because it is "twice as fast", and keeps the only copy of the final-year project on it. What is the risk?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q37.** Ransomware encrypts all the files on a server that uses RAID 6. Can RAID 6 help recover them? What would?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#backup)</sub>

**Q38.** A disk in a RAID 5 array fails on Friday evening. The admin says, "The server still works, I will replace it on Monday." What is the risk?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>


## F. Quick checks: MCQ and true/false

Govt-exam style one-liners. Several are copied from opened question pages (source shown).

**Q39.** Which type of disk drive redundancy uses separate controller cards for each disk and duplicates the contents of one disk to a second disk?  
(a) Disk Mirroring · (b) Disk Hybrid · (c) Drive Striping · (d) Both (a) and (c)  
<sub>✅ Seen in a prep list · Source: Adda247 question page (Operating Systems, Storage Management; an IBPS-style 5-option practice question; the page does not name an exam); the page has a fifth option, "None of the above" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q40.** Which of the following RAID levels does not use parity for data redundancy?  
(a) RAID 0 · (b) RAID 3 · (c) RAID 4 · (d) RAID 5  
<sub>✅ Seen in a prep list · Source: Adda247 question page (Operating Systems, Storage Management; an IBPS-style 5-option practice question; the page does not name an exam); the page has a fifth option, "RAID 6" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#oldlevels)</sub>

**Q41.** Consider the following statements regarding RAID (Redundant Array of Independent Disks) technology:<br>I. RAID provides greater data reliability through redundancy by storing data across multiple hard drives.<br>II. RAID helps eliminate single points of failure and reduces the risk of data loss.<br>III. RAID system can increase read/write throughput and overall storage capacity by distributing data across multiple drives.<br>Which of the above statements are correct?  
(a) II and III only · (b) I and II only · (c) I, II and III · (d) I and III only  
<sub>✅ Seen in a prep list · Source: Adda247 question page (Operating Systems, Storage Management; an IBPS-style 5-option practice question; the page does not name an exam); the page has a fifth option, "None of the above" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#what)</sub>

**Q42.** The redundancy in the RAID can be achieved by  
(a) Parity scheme · (b) Shadowing · (c) Both 1 and 2 · (d) None of the above  
<sub>✅ Seen in a prep list · Source: Testbook question page: "The redundancy in the RAID can be achieved by" (the page does not name an exam) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#blocks)</sub>

**Q43.** RAID is related to  
(a) Storage · (b) File format · (c) Data Retrieval · (d) Web service  
<sub>✅ Seen in a prep list · Source: Testbook question page: "RAID is related to" (the page does not name an exam) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#what)</sub>

**Q44.** Match the RAID (Redundant Array of Independent Disks) levels in LIST-I with their architectural characteristics or performance features in LIST-II.<br>LIST-I (RAID Level): A. RAID 0 · B. RAID 1 · C. RAID 4 · D. RAID 6<br>LIST-II (Key Characteristic):<br>I. Employs double distributed parity to ensure the array can tolerate the simultaneous failure of two disks.<br>II. Utilizes block-level striping without redundancy, providing maximal performance but zero fault tolerance.<br>III. Uses a mirroring technique to duplicate data on separate disks, resulting in a 50% storage efficiency.<br>IV. Implements block-level striping with a single dedicated parity disk, which often acts as a write bottleneck.  
(a) A-I, B-II, C-III, D-IV · (b) A-II, B-III, C-IV, D-I · (c) A-III, B-IV, C-I, D-II · (d) A-II, B-IV, C-III, D-I  
<sub>✅ Seen in a prep list · Source: Testbook question page: "Match the RAID (Redundant Array of Independent Disks) levels in LIST-I…" (the page does not name an exam) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#compare)</sub>

**Q45.** RAID 5 can survive two disk failures at the same time. *(True / False)*  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#levels)</sub>


## G. GATE / Govt exam previous-year questions

Copied exactly from the pages that show the accepted answer (source under each question). Read once.

**Q46.** Raid configurations of the disks are used to provide  
(a) Fault-tolerance · (b) High speed · (c) High data density · (d) (A) & (B)  
<sub>✅ Seen in a prep list · Source: GATE CS 1999 (Q2.18), also ISRO 2008 (Q46). Accepted answer D on GATE Overflow: gateoverflow.in/1496 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q47.** Which one of these is characteristic of RAID 5?  
(a) Dedicated parity · (b) Double parity · (c) Hamming code parity · (d) Distributed parity  
<sub>✅ Seen in a prep list · Source: ISRO Scientist CS 2017 (Paper I). Accepted answer: Testbook question page (option 4) and GATE Overflow gateoverflow.in/128687 ("Answer: D") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q48.** Which of the following RAID level provides the highest Data Transfer Rate (Read/Write)  
(a) RAID 1 · (b) RAID 3 · (c) RAID 4 · (d) RAID 5  
<sub>✅ Seen in a prep list · Source: ISRO CS 2007 (Q56). Accepted answer A on GATE Overflow: gateoverflow.in/49539 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q49.** Match List I with List II<br>LIST I: A. RAID level 2 · B. RAID level 4 · C. RAID level 5 · D. RAID level 3<br>LIST II: I. Bit interleaved parity · II. Block interleaved distributed parity · III. Error correcting parity · IV. Block interleaved parity<br>Choose the correct answer from the options given below:  
(a) A - IV, B - III, C - I, D - II · (b) A - III, B - IV, C - II, D - I · (c) A - III, B - I, C - II, D - IV · (d) A - I, B - III, C - IV, D - I  
<sub>✅ Seen in a prep list · Source: UGC NET Computer Science (Paper 2), 17 June 2023. Accepted answer: Testbook question page (option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q50.** Match the LIST-I with LIST-II<br>LIST - I: A. RAID level 1 · B. RAID level 2 · C. RAID level 3 · D. RAID level 4<br>LIST - II: I. bit-interleaved parity organization · II. disk mirroring · III. block-interleaved parity organization · IV. ECC organization<br>Choose the correct answer from the options given below:  
(a) A - II, B - I, C - IV, D - III · (b) A - II, B - IV, C - I, D - III · (c) A - III, B - IV, C - I, D - II · (d) A - IV, B - III, C - II, D - I  
<sub>✅ Seen in a prep list · Source: UGC NET Paper 2: Computer Science, 6 Jan 2025 Shift 1. Accepted answer: Testbook question page (option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q51.** Match List I with List II<br>List I: A. RAID Level 2 · B. RAID Level 3 · C. RAID Level 5 · D. RAID Level 6<br>List II: I. Block interleaved distribution parity · II. Also known as P+Q redundancy Scheme · III. Bit interleaved parity · IV. Also known as Memory style error correcting code organization<br>Choose the correct answer from the options given below:  
(a) A→IV, B→III, C→I, D→II · (b) A→III, B→IV, C→I, D→II · (c) A→I, B→III, C→IV, D→I · (d) A→II, B→IV, C→I, D→III  
<sub>✅ Seen in a prep list · Source: UGC NET Paper 2: Computer Science and Application, 26 June 2025 Shift 1. Accepted answer: Testbook question page (option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q52.** Which of the following RAID (Redundant Array of Independent Disks) levels uses large stripes meaning that one can read records from any single drive and allows to use of overlapped I/O for read operations?  
(a) RAID 0 · (b) RAID 4 · (c) RAID 3 · (d) RAID 2  
<sub>✅ Seen in a prep list · Source: DFCCIL Jr. Executive S&T, 27 Sept 2021. Accepted answer: Testbook question page (option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q53.** RAID implements a combination of which of the following processes?<br>A. Redundancy<br>B. Data stripping  
(a) Only A · (b) Only B · (c) A and B both · (d) Neither A nor B  
<sub>✅ Seen in a prep list · Source: UPPCL AE CS 2016 (held on 12 Nov 2016). Accepted answer: Testbook question page (option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

**Q54.** The computer storage concept RAID stands for __________.  
(a) Redundant Array of Independent Disks · (b) Redundant Array of Input Disks · (c) Random Array of Independent Disks · (d) Random Array of Independent Devices  
<sub>✅ Seen in a prep list · Source: OSSC BSSO 2022 (held on 7 Nov 2022, Shift 2). Accepted answer: Testbook question page (option 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/34-raid/#gate)</sub>

