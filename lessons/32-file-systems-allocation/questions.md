# Lesson 32 Question Bank: File Systems & Allocation Methods

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is a file system in an OS?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q13); also GeeksforGeeks: "Operating Systems Interview Questions" (Q91 "Write down the basic concept of the File System.") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q2.** What are file systems, and why are they important in an operating system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q29) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#why)</sub>

**Q3.** What is a file? What are its attributes?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q4.** What is the difference between a file and a directory in a file system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q30) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory)</sub>

**Q5.** What are inodes, and what information do they store?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q31) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q6.** What is a file control block (FCB)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q7.** Write the names of different operations on a File.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q93) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q8.** What is the Direct Access Method?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q28) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#access)</sub>

**Q9.** What is a File Allocation Table (FAT)?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q95) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q10.** Define the Term Bit Vector.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q94) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#freespace)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** What are the benefits of journaling in file systems?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q16) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q12.** Explain the concept of journaling in file systems and its benefits.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Cognizant GenC Interview Questions 2026" (Technical round, Advanced Technical Questions) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q13.** How does the OS ensure data consistency in a multi-user environment with simultaneous I/O requests?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q77) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q14.** Why does contiguous allocation suffer from external fragmentation, and why is it hard for a file to grow?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q15.** Why is random access slow in linked allocation? How does FAT fix it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q16.** Why does the Unix inode mix 12 direct pointers with single, double and triple indirect pointers, instead of using one big index?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode)</sub>

**Q17.** What can go wrong if the power fails in the middle of a file update? How was this fixed before journaling?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q18.** What is internal fragmentation in a file system? Does it happen with all three allocation methods?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>


## C. Comparisons

Difference questions are the most common follow-ups. Learn table 6.1 of the lesson perfectly.

**Q19.** Compare contiguous, linked and indexed allocation.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#differences)</sub>

**Q20.** What is the difference between hard links and soft links in a file system?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q32) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory)</sub>

**Q21.** Sequential vs direct vs indexed access: explain each with an example.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#access)</sub>

**Q22.** Compare single-level, two-level, tree and acyclic-graph directory structures.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory)</sub>

**Q23.** FAT32 vs NTFS: give four differences.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#filesystems)</sub>


## D. Numericals (inode, allocation, bitmap)

Units: K = 2^10, M = 2^20, G = 2^30. Pointers per block n = block size ÷ pointer size; max file = (direct + n + n² + n³) × block size. Bitmaps: 1 = free. Every answer was checked with a script and by hand.

**Q24.** An inode has 12 direct pointers, one single, one double and one triple indirect pointer. The block size is 4 KB and a pointer is 4 bytes. Find the data reachable at each level and the maximum file size.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode)</sub>

**Q25.** A small file system's inode has 8 direct pointers and 1 single indirect pointer. Blocks are 1 KB and block addresses are 4 bytes. What is the maximum file size?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode)</sub>

**Q26.** A file system uses 1 KB blocks and 32-bit block addresses. A single indirect block contains only block pointers. How many data blocks can be addressed through one single-indirect pointer?  
(a) 256 blocks · (b) 512 blocks · (c) 1024 blocks · (d) 2048 blocks  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode)</sub>

**Q27.** A file system uses a block size of 4 KB. A file has a size of 18 KB. How many blocks are required, and how much internal fragmentation occurs?  
(a) 4 blocks and 2 KB · (b) 5 blocks and 2 KB · (c) 5 blocks and 1 KB · (d) 6 blocks and 2 KB  
<sub>✅ Seen in a prep list · Source: Testbook: "File System MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q28.** A file system uses linked allocation with one pointer stored inside every 4 KB data block. Each pointer occupies 4 bytes. What is the maximum useful data capacity of a 100-block file?  
(a) 399,600 bytes · (b) 409,200 bytes · (c) 409,600 bytes · (d) 409,900 bytes  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q29.** A file starts at physical block 500 and contains 40 blocks using contiguous allocation. What is the physical block corresponding to logical block 25?  
(a) Block 523 · (b) Block 524 · (c) Block 525 · (d) Block 526  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q30.** A 64 GB disk uses 4 KB blocks and a bit vector for free space. How big is the bitmap?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#freespace)</sub>

**Q31.** A 16-block disk has the bit vector 0011 1100 1111 1100 (block 0 on the left, 1 = free). (a) Which blocks are free? (b) Which is the first free block? (c) Write the free space with the counting method.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#freespace)</sub>

**Q32.** The directory entry / file control block is already in memory. How many disk reads are needed to read the 10th block of a file with (a) contiguous, (b) linked, (c) FAT with the table cached in RAM, (d) indexed allocation?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#differences)</sub>

**Q33.** A 2 GB FAT partition uses 4 KB clusters and 4-byte FAT entries. How big is the FAT (one copy)?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q34.** You try to copy a 5 GB movie to a pen drive that has 16 GB free, but the copy fails. What is the most likely reason, and how do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#filesystems)</sub>

**Q35.** A video player reads movies from start to end, while a banking database jumps to random records all day. Which allocation method suits each, and why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#differences)</sub>

**Q36.** You run ln report.txt r2 and ln -s report.txt r3, then delete report.txt. What happens to r2 and r3? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory)</sub>

**Q37.** The power fails while a file is being saved on an ext4 disk. Walk through what happens on reboot.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q38.** Is FAT an example of linked or indexed allocation? Explain.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q39.** Where is a file's name stored in Unix, and why does that make hard links possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q40.** Does Linux ext4 use the direct / single / double / triple indirect scheme?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#inode)</sub>


## F. MCQs (placement test / IBPS style)

Click an option. The correct answer is shown after you choose.

**Q41.** Which file allocation method uses a separate index block to store addresses of file blocks?  
(a) Linked allocation · (b) Contiguous allocation · (c) Indexed allocation · (d) Sequential allocation  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#indexed)</sub>

**Q42.** Which table is used in MS DOS for linked list allocation?  
(a) TLB · (b) Page Table · (c) FAT · (d) Index Table  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q43.** The FAT is used much as a _______.  
(a) stack · (b) linked list · (c) data · (d) pointer  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q44.** Which of the following is not a type of file allocation system.  
(a) Linked allocation · (b) Contiguous system allocation · (c) Non-contiguous system allocation · (d) Indexed allocation  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q45.** What is called Journaling in Linux operating system?  
(a) Process scheduling · (b) File saving as transaction · (c) A type of thread · (d) An editor  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#journaling)</sub>

**Q46.** The sequence of directory names leading to a file is called a _________.  
(a) User files · (b) Path · (c) Root · (d) Partition  
<sub>✅ Seen in a prep list · Source: Testbook: "File Allocation MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#directory)</sub>

**Q47.** Fragmentation of the file system  
(a) occurs only if the file system is used improperly · (b) can always be prevented · (c) can be temporarily removed by compaction · (d) is a characteristic of all file systems  
<sub>✅ Seen in a prep list · Source: Testbook: "File System MCQ Quiz" page · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#allocation)</sub>

**Q48.** Which allocation method supports direct access AND has no external fragmentation?  
(a) Contiguous · (b) Linked · (c) Indexed · (d) None of these  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#differences)</sub>

**Q49.** An inode stores the name of the file. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#what)</sub>

**Q50.** A FAT32 pen drive can store a single 6 GB file. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#filesystems)</sub>

**Q51.** In a bit vector where 1 = free and 0 = allocated, the map of an 8-block disk is 0001 1011 (block 0 on the left). Which is the first free block?  
(a) 0 · (b) 3 · (c) 4 · (d) 7  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#freespace)</sub>


## G. GATE / Govt corner

Previous-year questions copied from pages that show the accepted answer. Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.

**Q52.** GATE CS 2004. A Unix-style i-node has 10 direct pointers and one single, one double and one triple indirect pointer. Disk block size is 1 Kbyte, disk block address is 32 bits, and 48-bit integers are used. What is the maximum possible file size?  
(a) 2^24 bytes · (b) 2^32 bytes · (c) 2^34 bytes · (d) 2^48 bytes  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2004 (examside explanation: option C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q53.** GATE CS 2019. The index node (inode) of a Unix-like file system has 12 direct, one single-indirect and one double-indirect pointers. The disk block size is 4 kB, and the disk block address is 32-bits long. The maximum possible file size is (rounded off to 1 decimal place) ___________ GB.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2019 (correct answer 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q54.** GATE CS 2012. A file system with 300 G Byte disk uses a file descriptor with 8 direct block addresses, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system is  
(a) 3 K Bytes · (b) 35 K Bytes · (c) 280 K Bytes · (d) dependent on the size of the disk  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2012 (examside explanation: option B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q55.** GATE CS 2014 (Set 2). A FAT (file allocation table) based file system is being used and the total overhead of each entry in the FAT is 4 bytes in size. Given a 100 × 10<sup>6</sup> bytes disk on which the file system is stored and data block size is 10<sup>3</sup> bytes, the maximum size of a file that can be stored on this disk in units of 10<sup>6</sup> bytes is __________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 2 (correct answer 99.55 to 99.65) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q56.** GATE CS 2017 (Set 2). In a file allocation system, which of the following allocation scheme(s) can be used if no external fragmentation is allowed? I. Contiguous &nbsp; II. Linked &nbsp; III. Indexed  
(a) I and III only · (b) II only · (c) III only · (d) II and III only  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2017 Set 2 (correct option D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q57.** GATE CS 2008. The data blocks of a very large file in the Unix file system are allocated using  
(a) contiguous allocation · (b) linked allocation · (c) indexed allocation · (d) an extension of indexed allocation.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2008 (examside explanation: option D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q58.** GATE CS 2003. Using a larger block size in a fixed block size file system leads to  
(a) better disk throughput but poorer disk space utilization · (b) better disk throughput and better disk space utilization · (c) poorer disk throughput but better disk space utilization · (d) poorer disk throughput and poorer disk space utilization  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2003 (examside explanation: option A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q59.** GATE CS 2002. In the index allocation scheme of blocks to a file, the maximum possible size of the file depends on  
(a) The size of the blocks, and the size of the address of the blocks. · (b) The number of blocks used for the index, and the size of the blocks. · (c) The size of the blocks, the number of blocks used for the index, and the size of the address of the blocks. · (d) None of the above.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2002 (examside explanation: option C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q60.** GATE CS 2022. Consider two file systems A and B, that use contiguous allocation and linked allocation, respectively. A file of size 100 blocks is already stored in A and also in B. Now, consider inserting a new block in the middle of the file (between 50<sup>th</sup> and 51<sup>st</sup> block), whose data is already available in the memory. Assume that there are enough free blocks at the end of the file and that the file control blocks are already in memory. Let the number of disk accesses required to insert a block in the middle of the file in A and B are n<sub>A</sub> and n<sub>B</sub>, respectively, then the value of n<sub>A</sub> + n<sub>B</sub> is _____________.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2022 (correct answer 153) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q61.** GATE CS 2026 (Set 2). To keep track of free blocks in a file system, one of the two approaches is generally used - using bitmaps (bit vectors) or using linked lists. Consider that the linked list approach is used to keep track of free blocks in a file system. Assume that the disk size is 16 GB, block size is 2 KB, and block numbers used are 32-bit long. A single pointer of size 4 bytes is used in each block of the list to point to the next block of the list. The number of blocks required to hold the free disk block numbers is ____ (answer in integer) Note: 1 K = 2<sup>10</sup> and 1 G = 2<sup>30</sup>  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 2 (correct answer 16417) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q62.** GATE CS 1993. The root directory of a disk should be placed:  
(a) At a fixed address in main memory · (b) At a fixed location on the disk · (c) Any where on the disk · (d) At a fixed location on the system disk  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1993 (examside explanation: option B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q63.** IBPS SO IT Officer Mains 2024 (held 14 December 2024; memory-based paper). Which of the following is NOT a valid file system format used in operating systems? (a) NTFS (b) exFAT (c) FAT32 (d) FAT84 (e) ReFS  
<sub>✅ Seen in a prep list · Source: Adda247: "IBPS SO IT Officer Mains Memory Based 2024 Held on 14 December 2024" PDF (Q7, Ans. (d)) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q64.** IBPS SO IT Officer Mains 2022 (held 29 January 2023; memory-based paper). What are the partitioning styles available in Windows operating systems? (a) NTFS and FAT32 (b) Primary and Extended (c) Logical and Physical (d) MBR and GPT (e) BIOS and UEFI  
<sub>✅ Seen in a prep list · Source: Adda247: "IBPS SO IT Officer Mains Memory Based 2022 Held on 29 January 2023" PDF (Q44, Ans. (d)) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

**Q65.** IBPS SO IT Officer Mains 2023 (held 28 January 2024; memory-based paper). What is the maximum file size supported by the original Macintosh Hierarchical File System (HFS)? (a) 2 GB (b) 4 GB (c) 8 GB (d) 16 GB (e) 32 GB  
<sub>✅ Seen in a prep list · Source: Adda247: "IBPS SO IT Officer Mains Memory Based 2023 Held on 28 January 2024" PDF (Q16, Ans. (a)) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/32-file-systems-allocation/#gate)</sub>

