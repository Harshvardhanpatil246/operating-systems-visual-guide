# Lesson 33 Question Bank: Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 65 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** Explain the concept of disk scheduling. Why is it important?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q13); also placementpreparation.io: "Operating System Interview Questions for Freshers" (Q33 "What is disk scheduling, and why is it important?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#why)</sub>

**Q2.** What are common disk scheduling algorithms, and how do they work?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" (Q34) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#differences)</sub>

**Q3.** What is seek time?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q97 "What is Seek Time?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q4.** What is rotational latency?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q96 "What is Rotational Latency?") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q5.** What is disk access time? What is transfer time, and how do you calculate it?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q6.** Define platter, surface, track, sector and cylinder.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#structure)</sub>

**Q7.** What is SSTF disk scheduling? Give one advantage and one disadvantage.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q8.** What is the SCAN (elevator) algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q9.** What are LOOK, C-SCAN and C-LOOK?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q10.** Why does an OS need disk scheduling? Why does it target seek time and not transfer time?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#why)</sub>

**Q11.** Why can SSTF cause starvation? How is this similar to SJF in CPU scheduling (Lesson 14)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q12.** Why is SCAN called the elevator algorithm?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q13.** SCAN vs LOOK: what is the difference, and which moves the head less?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q14.** Why is C-SCAN considered fairer than SCAN, even though it may move the head more?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q15.** Does SSTF always give the minimum total head movement? Show with the classic queue (head 53; 98, 183, 37, 122, 14, 124, 65, 67).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q16.** Why is the average rotational latency taken as half of one rotation?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q17.** Do FCFS, SSTF, SCAN etc. matter for an SSD? Why or why not?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#relevance)</sub>


## C. Numericals: disk access time

One rotation (ms) = 60,000 ÷ RPM. Average rotational latency = half a rotation. Access time = seek + latency + transfer.

**Q18.** A disk rotates at 7200 RPM. Find (a) the time for one rotation and (b) the average rotational latency.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q19.** Average seek time 6 ms, rotation speed 7500 RPM, transfer rate 80 MB/s. Find the average time to read an 8 KB block (take 1 MB = 1000 KB).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q20.** A disk spins at 12,000 RPM, has an average seek time of 3 ms and 250 sectors per track. A file of 50 sectors is scattered randomly (each sector needs its own seek). How long does it take to read the file?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q21.** A disk has 4 platters (both surfaces used), 1000 tracks per surface, 500 sectors per track and 512 bytes per sector. Find the capacity in bytes, the number of cylinders and the number of read/write heads.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#structure)</sub>

**Q22.** For the classic queue (head 53; 98, 183, 37, 122, 14, 124, 65, 67), moving the head by one cylinder takes 1 ms. How long do FCFS and SSTF take to move the head, and how much time does SSTF save?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#numericals)</sub>


## D. Numericals: total head movement

Write the service order first, then add |next − current|. For the SCAN family, read the direction. Return jumps of C-SCAN / C-LOOK are counted unless the question says otherwise.

**Q23.** Cylinders 0–199, head at 53, queue (arrival order) 98, 183, 37, 122, 14, 124, 65, 67. Find the total head movement for FCFS.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#fcfs)</sub>

**Q24.** One disk queue with requests for I/O to blocks on cylinders. The Request are in the following manner: 98 183 37 122 14 124 65 67. Considering SSTF (shortest seek time first) scheduling, the total number of head movements is, if the disk head of initially at 53 is:  
(a) 236 · (b) 246 · (c) 220 · (d) 240  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q25.** Same classic queue (0–199, head 53). Find the SCAN total head movement (a) when the head is moving towards 199 and (b) when it is moving towards 0.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q26.** Same classic queue (0–199, head 53, moving towards 199). Find the C-SCAN total head movement with and without counting the return jump.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q27.** Same classic queue (0–199, head 53, moving towards 199). Find the LOOK and C-LOOK totals (C-LOOK with the jump counted, and without).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q28.** Cylinders 0–199, head at 50, requests 82, 170, 43, 140, 24, 16, 190 (arrival order). Head moving towards larger numbers. Find the total head movement for FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK (return jumps counted).  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#differences)</sub>

**Q29.** In disk scheduling example, suppose the disk tracks are numbered from 0 to 49. Head is presently positioned at track 15 and requests for tracks 4, 40, 11, 35, 7 and 14 have arrived (in that order). It takes 1 ms to travel from one track to the next adjacent track. Following disk scheduling algorithms are to be executed and total time traversed is to be recorded in ms in ascending order (assume arm- movement toward high numbered request first, wherever needed) A. FCFS B. LOOK C. SSTF D. SCAN. Choose the correct answer from the options given below:  
(a) C, B, D, A · (b) B, A, C, D · (c) C, D, B, A · (d) D, B, C, A  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#differences)</sub>

**Q30.** A disk has tracks from 0 to 179. Currently the head is at track 40. The R/W requests for tracks are in the following order- 80, 102, 26, 160, 35, 10, 135. What is the total head movement when SSTF algorithm is used?  
(a) 180 · (b) 190 · (c) 258 · (d) 542  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q31.** The head of a moving head disk with 200 tracks, numbered 0 to 199, has just finished a request at track 125, and currently serving a request at track 143. The queue of requests is given in the FIFO order as 86, 147, 91, 177, 94, 150, 102, 175, 130. What will be the total number of head movements required to satisfy these requests for SCAN algorithm?  
(a) 259 cylinders · (b) 169 cylinders · (c) 154 cylinders · (d) 264 cylinders  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q32.** In a disk scheduling, request of the track has been made in this order: 30, 17, 40, 9, 97, 20. Disk read/write is located at track 25 of tracks (0 - 99) and moving in the positive direction. What is the total seek distance in which C-SCAN would service these requests?  
(a) 190 · (b) 191 · (c) 193 · (d) 201  
<sub>✅ Seen in a prep list · Source: Testbook: "C-Scan MCQ Quiz" page (Question 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q33.** Cylinders 0–99, head at 50 moving towards 99, requests 10, 80, 35, 62, 90, 20. Find the totals for FCFS, SSTF, SCAN, C-SCAN, LOOK and C-LOOK (return jumps counted).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q34.** Cylinders 0–99, head at 30 moving towards 0, requests 55, 12, 70, 5, 40, 88. Find the totals for SCAN, LOOK, C-SCAN and C-LOOK (with and without the return jump).  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>


## E. MCQ practice

Placement-test and Testbook-style MCQs. Click an option to check.

**Q35.** In which scheduling algorithm does the disk head move in one direction, satisfying all requests until it reaches the end, and then reverses direction?  
(a) FCFS · (b) SSTF · (c) SCAN · (d) LOOK  
<sub>✅ Seen in a prep list · Source: Testbook: "C-Scan MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>

**Q36.** In _______ disk scheduling algorithm, the disk head moves from one end to other end of the disk, serving the requests along the way. When the head reaches the other end, it immediately returns to the beginning of the disk without serving any requests on the return trip.  
(a) LOOK · (b) SCAN · (c) C - LOOK · (d) C - SCAN  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q37.** Which of the following is true about FCFS disk scheduling?  
(a) It provides the best throughput compared to other algorithms. · (b) It ensures the shortest seek time first. · (c) It causes minimal delay for all processes. · (d) It serves requests in the order they are received.  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#fcfs)</sub>

**Q38.** The disk access time consists of: I. Seek Time II. Latency Time III. Booting Time  
(a) Only III · (b) Only I · (c) Only I and II · (d) Only II and III  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q39.** There are 200 tracks on a disk platter and the pending requests have come in the order - 36, 69, 167, 76, 42, 51, 126, 12, and 199, Assume the arm is located at the 100th track and moving towards track 200. If the sequence of disc access is 126, 167, 199, 12, 36, 42, 51, 69, and 76 then which disc access scheduling policy is used?  
(a) Elevator · (b) Shorter Seek time First · (c) C-SCAN · (d) First Come First Served  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q40.** Match the following. List I: I. Stack Algorithm, II. Elevator Algorithm, III. Priority Scheduling Algorithm, IV. Havender’s Algorithm. List II: P. Deadlock, Q. Disk Scheduling, R. Page Replacement, S. CPU Scheduling.  
(a) I – R, II – Q, III – S, IV – P · (b) I – Q, II – R, III – S, IV – P · (c) I – R, II – Q, III – P, IV – S · (d) I – Q, II – R, III – P, IV – S  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 9) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#differences)</sub>

**Q41.** A storage server has its disk head at cylinder 60. Two requests are at cylinders 55 and 120. Using SSTF, which request is served first and how far does the head move?  
(a) Cylinder 55 with 5 cylinders · (b) Cylinder 120 with 60 cylinders · (c) Cylinder 55 with 15 cylinders · (d) Cylinder 120 with 65 cylinders  
<sub>✅ Seen in a prep list · Source: Testbook: "Disk Scheduling MCQ Quiz" page (Question 1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>

**Q42.** A disk spins at 15,000 RPM. Its average rotational latency is:  
(a) 4 ms · (b) 2 ms · (c) 15 ms · (d) 0.25 ms  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#access-time)</sub>

**Q43.** For the same request queue and the same starting direction, LOOK never moves the head more than SCAN. *(True / False)*  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#scan-look)</sub>


## F. Tricky follow-ups and exam conventions

Small details that change the answer. Read the question carefully.

**Q44.** The head is at cylinder 40, and the queue already contains a request for cylinder 40 (plus 45 and 30). How is that request handled with SSTF, and what is the total head movement?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#numericals)</sub>

**Q45.** A question does not say which way the head is moving, but says it "just finished a request at track 125 and is now serving track 143". Which direction do you use for SCAN?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#numericals)</sub>

**Q46.** In C-SCAN or C-LOOK, should the return jump be counted in total head movement? What should you write in an exam?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#cscan-clook)</sub>

**Q47.** SSTF tie: the head is at 50, moving up, and requests are at 40, 60 and 75. Cylinders 40 and 60 are both 10 away. What happens, and does the tie rule change the total?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#sstf)</sub>


## G. GATE / Govt previous-year questions

Copied from the pages named under each question. Answers as accepted on those pages. Read once.

**Q48.** GATE CSE 2026 (Set 1). Consider a hard disk with a rotational speed of 15000 rpm. The time to move the read/ write head from a track to its adjacent track is 1 millisecond. Initially, the head is on track 0. The number of sectors per track is 400. The sector size is 1024 bytes. It is necessary to transfer data from 10 randomly located sectors in each of the following tracks in the order: 5,12 and 7. The total time for the data transfer (in milliseconds) from the hard disk is ____. (rounded off to one decimal place)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2026 Set 1 (answer 77.3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q49.** GATE CSE 2024 (Set 2). Consider a disk with the following specifications: rotation speed of 6000 RPM, average seek time of 5 milliseconds, 500 sectors/track, 512-byte sectors. A file has content stored in 3000 sectors located randomly on the disk. Assuming average rotational latency, the total time (in seconds, rounded off to 2 decimal places) to read the entire file from the disk is ____.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2024 Set 2 (accepted range 29.50 to 30.50) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q50.** GATE CSE 2020. Consider the following five disk access requests of the form (request id, cylinder number) that are present in the disk scheduler queue at a given time. (P, 155), (Q, 85), (R, 110), (S, 30), (T, 115). Assume the head is positioned at cylinder 100. The scheduler follows Shortest Seek Time First scheduling to service the requests. Which one of the following statements is FALSE?  
(a) T is serviced before P. · (b) Q is serviced after S, but before T. · (c) The head reverses its direction of movement between servicing of Q and P. · (d) R is serviced before P.  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2020 | Question: 35 (answer B); same question on questions.examside.com with the options in a different order · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q51.** GATE CSE 2016 (Set 1). Consider a disk queue with requests for I/O to blocks on cylinders 47, 38, 121, 191, 87, 11, 92, 10. The C-LOOK scheduling algorithm is used. The head is initially at cylinder number 63, moving towards larger cylinder numbers on its servicing pass. The cylinders are numbered from 0 to 199. The total head movement (in number of cylinders) incurred while servicing these requests is ____.  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2016 Set 1 | Question: 48 (answer 346); also questions.examside.com: GATE CSE 2016 Set 1 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q52.** GATE CSE 2015 (Set 1). Suppose the following disk request sequence (track numbers) for a disk with 100 tracks is given: 45, 20, 90, 10, 50, 60, 80, 25, 70. Assume that the initial position of the R/W head is on track 50. The additional distance that will be traversed by the R/W head when the Shortest Seek Time First (SSTF) algorithm is used compared to the SCAN (Elevator) algorithm (assuming that SCAN algorithm moves towards 100 when it starts execution) is ____ tracks.  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 2015 Set 1 | Question: 30 (answer 10); also questions.examside.com: GATE CSE 2015 Set 1 (answer 10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q53.** GATE CSE 2015 (Set 1). Consider a disk pack with a seek time of 4 milliseconds and rotational speed of 10000 rotations per minute (RPM). It has 600 sectors per track and each sector can store 512 bytes of data. Consider a file stored in the disk. The file contains 2000 sectors. Assume that every sector access necessitates a seek, and the average rotational latency for accessing each sector is half of the time for one complete rotation. The total time (in milliseconds) needed to read the entire file is ____.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 1 (answer 14020) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q54.** GATE CSE 2015 (Set 2). Consider a typical disk that rotates at 15000 rotations per minute (RPM) and has a transfer rate of 50 × 10^6 bytes/sec. If the average seek time of the disk is twice the average rotational delay and the controller’s transfer time is 10 times the disk transfer time, the average time (in milliseconds) to read or write a 512-byte sector of the disk is ____.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2015 Set 2 (accepted range 6.1 to 6.2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q55.** GATE CSE 2014 (Set 1). Suppose a disk has 201 cylinders, numbered from 0 to 200. At some time the disk arm is at cylinder 100, and there is a queue of disk access requests for cylinders 30, 85, 90, 100, 105, 110, 135 and 145. If Shortest-Seek Time First (SSTF) is being used for scheduling the disk access, the request for cylinder 90 is serviced after servicing ____ number of requests.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2014 Set 1 (answer 3); also Testbook: "Disk Scheduling MCQ Quiz" page (Question 15) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q56.** GATE CSE 2011. An application loads 100 libraries at startup. Loading each library requires exactly one disk access. The seek time of the disk to random location is given as 10 ms. Rotational speed of disk is 6000 rpm. If all 100 libraries are loaded from random locations on the disk, how long does it take to load all libraries? (The time to transfer data from the disk block once the head has been positioned at the start of the block may be neglected).  
(a) 0.50 s · (b) 1.50 s · (c) 1.25 s · (d) 1.00 s  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2011 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q57.** GATE CSE 2009. Consider a disk system with 100 cylinders. The requests to access the cylinders occur in following sequence: 4, 34, 10, 7, 19, 73, 2, 15, 6, 20. Assuming that the head is currently at cylinder 50, what is the time taken to satisfy all requests if it takes 1 ms to move from one cylinder to adjacent one and shortest seek time first policy is used?  
(a) 95 ms · (b) 119 ms · (c) 233 ms · (d) 276 ms  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2009 (answer B); also Testbook: "Disk Scheduling MCQ Quiz" page (Question 10) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q58.** GATE CSE 2008. For a magnetic disk with concentric circular tracks, the seek latency is not linearly proportional to the seek distance due to  
(a) non-uniform distribution of requests · (b) arm starting and stopping inertia · (c) higher capacity of tracks on the periphery of the platter · (d) use of unfair arm scheduling policies.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2008 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q59.** GATE CSE 2007. Consider a disk pack with 16 surfaces, 128 tracks per surface and 256 sectors per track. 512 bytes of data are stored in a bit serial manner in a sector. The capacity of the disk pack and the number of bits required to specify a particular sector in the disk are respectively:  
(a) 256 Mbytes, 19 bits · (b) 256 Mbytes, 28 bits · (c) 512 Mbytes, 20 bits · (d) 64 Gbyte, 28 bits  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2007 (answer A) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q60.** GATE CSE 2004. Consider an operating system capable of loading and executing a single sequential user process at a time. The disk head scheduling algorithm used is First Come First Served (FCFS). If FCFS is replaced by Shortest Seek Time First (SSTF), claimed by the vendor to give 50% better benchmark results, what is the expected improvement in the I/O performance of user programs?  
(a) 50% · (b) 40% · (c) 25% · (d) 0%  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2004 (answer D) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q61.** GATE CSE 2001, part (a). Consider a disk with the 100 tracks numbered from 0 to 99 rotating at 3000 rpm. The number of sectors per track is 100. the time to move the head between two successive tracks is 0.2 milliseconds. (a) Consider a set of disk requests to read data from tracks 32, 7, 45, 5 and 10. Assuming that the elevator algorithm is used to schedule disk requests, and the head is initially at track 25 moving up (towards larger track numbers), what is the total seek time for servicing the requests? (Part (b) of the question is not included here.)  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 2001 (5 marks; answer (a) 33.6 ms) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q62.** GATE CSE 1999. Which of the following disk scheduling strategies is likely to give the best throughput?  
(a) Farthest cylinder next · (b) Nearest cylinder next · (c) First come first served · (d) Elevator algorithm  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1999 (answer B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q63.** GATE CSE 1997. The correct matching for the following pairs is<br>(a) Disk scheduling &nbsp; (1) Round robin<br>(b) Batch processing &nbsp; (2) SCAN<br>(c) Time sharing &nbsp; (3) LIFO<br>(d) Interrupt processing &nbsp; (4) FIFO  
(a) a - 3, b - 4, c - 2, d - 1 · (b) a - 4, b - 3, c - 2, d - 1 · (c) a - 2, b - 4, c - 1, d - 3 · (d) a - 3, b - 4, c - 3, d - 2  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 1997 | Question: 3.6 (answer C); also questions.examside.com: GATE CSE 1997 · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q64.** GATE CSE 1995. The head of a moving head disk with 100 tracks numbered 0 to 99 is currently serving a request at track 55. If the queue of requests kept in FIFO order is 10, 70, 75, 23, 65 Which of the two disk scheduling algorithms FCFS (First Come First Served) and SSTF (Shortest Seek Time First) will require less head movement? Find the head movement for each of the algorithms.  
<sub>✅ Seen in a prep list · Source: questions.examside.com: GATE CSE 1995 (answer SSTF = 85, FCFS = 204) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

**Q65.** GATE IT 2004. A disk has 200 tracks (numbered 0 through 199). At a given time, it was servicing the request of reading data from track 120, and at the previous request, service was for track 90. The pending requests (in order of their arrival) are for track numbers. 30 70 115 130 110 80 20 25. How many times will the head change its direction for the disk scheduling policies SSTF(Shortest Seek Time First) and FCFS (First Come First Serve)?  
(a) 2 and 3 · (b) 3 and 3 · (c) 3 and 4 · (d) 4 and 4  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE IT 2004 | Question: 62 (answer C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/33-disk-scheduling/#gate)</sub>

