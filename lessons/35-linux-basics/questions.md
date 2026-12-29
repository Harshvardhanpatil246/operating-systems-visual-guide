# Lesson 35 Question Bank: Linux Basics for Interviews

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 66 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is the Linux kernel?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q1) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q2.** What is a Linux distribution? Name four.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q3.** What is the difference between Linux and Unix?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#differences)</sub>

**Q4.** What is the root user?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q5.** What is the Bourne Again Shell (BASH)?  
<sub>✅ Seen in a prep list · Source: Unstop: "50 Most-Asked Linux Interview Questions" (Basic Q4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q6.** What is the difference between the terminal, the shell and the kernel?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q7.** What is the Linux file system hierarchy?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q5) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#tree)</sub>

**Q8.** What is the difference between an absolute path and a relative path?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#tree)</sub>

**Q9.** Explain the purpose and functionality of shell scripts in Unix/Linux.  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Cognizant GenC interview questions (Computer Science Fundamentals, sample question 7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q10.** What is a pipe, and when is it used?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Operating Systems Interview Questions" (Q37) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** What are Linux file permissions?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q37) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions)</sub>

**Q12.** What do r, w and x mean on a directory (folder)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions)</sub>

**Q13.** What is the difference between chmod and chown?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q39) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q14.** Why is Linux popular on servers and in the cloud?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q15.** What is sudo? How is it different from su?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q16.** What is the PATH variable? Why do we run a script as ./script.sh and not just script.sh?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q17.** What is the default mode for creating files and directories in Linux? How can you modify the default permissions?  
<sub>✅ Seen in a prep list · Source: Unstop: "50 Most-Asked Linux Interview Questions" (Advanced Q8) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q18.** What is the difference between >, >> and < in the shell?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q19.** What are environment variables? Discuss their role in user-specific configuration.  
<sub>✅ Seen in a prep list · Source: Unstop: "50 Most-Asked Linux Interview Questions" (Advanced Q5, second part) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>


## C. Numericals: permissions as letters and numbers

r = 4, w = 2, x = 1, - = 0. Add inside each group of three. Every answer here was checked with a small script.

**Q20.** Which Linux commands do you use, and what does chmod 755 mean?  
<sub>✅ Seen in a prep list · Source: heynatively.com: "Wipro Technical Interview Questions" (the page says its questions are "common types, written by us" and "not leaked Wipro questions") · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q21.** What do the permissions rwxr-xr-- mean? Also give the number.  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q38) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions)</sub>

**Q22.** Convert rwxr-x--- to a number, and say who can do what.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q23.** Convert 644 and 711 to letters, and say who can do what.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q24.** The permission string rw-r----- is the same as:  
(a) 604 · (b) 640 · (c) 644 · (d) 460  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q25.** Which number gives the owner read and write, and nobody else anything (as for an SSH private key)?  
(a) 600 · (b) 644 · (c) 700 · (d) 666  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q26.** A file is 644. You run chmod u+x file and then chmod g+w file. What are its permissions now, as letters and as a number?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q27.** A folder is 755. After chmod go-x folder, what is it? Can other users still cd into it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q28.** A student adds all nine values of rwxr-x--- together and writes 12. What is the correct answer?  
(a) 12 · (b) 750 · (c) 705 · (d) 570  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>


## D. Commands: what does it do, which one to use

Short "which command" questions, asked in interviews and online tests.

**Q29.** What is the current working directory? What does pwd do?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q8); Unstop: "50 Most-Asked Linux Interview Questions" (Basic Q13) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q30.** How do you list all files, including hidden files?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q11) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q31.** What does rm -rf do?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q12) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q32.** What do head and tail do? What is the difference between cat, more and less?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q22, Q23) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q33.** What is the grep command? How do you search for files? (grep vs find)  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q14, Q21); Testbook: "Linux Commands Interview Questions" (Q14, Q18) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q34.** How do you check disk usage? What is the difference between df and du?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q20); Unstop: "50 Most-Asked Linux Interview Questions" (Advanced Q7) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q35.** How do you view all running processes, and how do you terminate one?  
<sub>✅ Seen in a prep list · Source: Testbook: "Linux Commands Interview Questions" (Q15); GeeksforGeeks: "Linux Interview Questions and Answers" (Q26, Q27) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q36.** What are background processes? What are jobs, bg and fg?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q44); Unstop: "50 Most-Asked Linux Interview Questions" (Advanced Q6) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q37.** What do ssh, ping and curl do? How do you securely connect to a remote server?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q49, Q51); Testbook: "Linux Commands Interview Questions" (Q23); Unstop: "50 Most-Asked Linux Interview Questions" (Basic Q24) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q38.** A server is slow. Which command do you run first, and why? What next?  
<sub>✅ Seen in a prep list · Source: GeeksforGeeks: "Linux Interview Questions and Answers" (Q25; the answer here is this lesson's) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#relevance)</sub>

**Q39.** You run ./deploy.sh and get "Permission denied". Why? How do you fix it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q40.** You can see a folder named backup with ls, but cd backup says "Permission denied". Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions)</sub>

**Q41.** ssh refuses to use your private key file. ls -l shows -rw-r--r-- for it. What is wrong, and what is the fix?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#octal)</sub>

**Q42.** You typed ls > files.txt and the old contents of files.txt are gone. What happened, and how would you have added to it instead?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q43.** Write one command that shows only the lines containing "timeout" (any case) in app.log, and saves them into timeouts.txt.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q44.** Write a tiny script that prints "Disk check" and then the free disk space. How do you run it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>


## F. MCQs (placement test style)

Click an option. The correct answer is shown after you choose.

**Q45.** What is the root directory in the Linux file system?  
(a) /root · (b) /home · (c) / · (d) /var  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "150+ Linux Multiple Choice Questions" (Q11; answer is the standard one) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#tree)</sub>

**Q46.** What is the purpose of the /etc directory in the Linux file system?  
(a) Contains user home directories · (b) Contains configuration files · (c) Contains binary executables · (d) Contains temporary files  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "150+ Linux Multiple Choice Questions" (Q13; answer is the standard one) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#tree)</sub>

**Q47.** A user can see a directory named backup in their home directory, but cannot enter it using cd backup. What could be the reason?  
(a) The directory does not exist · (b) The user does not have execute permissions · (c) The directory is a symbolic link · (d) The directory is hidden  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "150+ Linux Multiple Choice Questions" (Q22; answer is the standard one) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#permissions)</sub>

**Q48.** Which command is used to view the last few lines of a file?  
(a) head · (b) tail · (c) cat · (d) less  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "150+ Linux Multiple Choice Questions" (Q25; answer is the standard one) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q49.** Which command is used to display the disk usage of files and directories?  
(a) df · (b) du · (c) diskusage · (d) checkdisk  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "150+ Linux Multiple Choice Questions" (Q28; answer is the standard one); same question on Adda247: Computer Awareness question page, "Basic of Unix/Linux" (no exam tag shown) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q50.** Which Linux command is used to delete files or directories?  
(a) rm · (b) del · (c) erase · (d) remove  
<sub>✅ Seen in a prep list · Source: Adda247: Computer Awareness question page, "Basic of Unix/Linux" (no exam tag shown) (its fifth option, "None of the above", is left out here) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#commands)</sub>

**Q51.** What does chmod +x script.sh do?  
(a) Compiles the script · (b) Runs the script · (c) Adds execute permission · (d) Removes read permission  
<sub>✅ Seen in a prep list · Source: Testbook question page (no exam tag shown): "What does chmod +x script.sh do?" (its fifth option, "Changes script owner", is left out here) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q52.** In Linux, what command is used to display the characteristics of a process?  
(a) Au · (b) Ps · (c) Du · (d) Pid  
<sub>✅ Seen in a prep list · Source: Testbook question page (no exam tag shown): "In Linux, what command is used to display the characteristics of a process?" (its fifth option, "None of the above", is left out here) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>

**Q53.** What is the function of the Linux Shell?  
(a) To execute user commands and act as an interface between the user and the kernel · (b) To create and delete partitions · (c) To directly manage hardware resources · (d) To store user data  
<sub>✅ Seen in a prep list · Source: Testbook question page (no exam tag shown): "What is the function of the Linux Shell?" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#why)</sub>

**Q54.** What is the exit status of a successful command in Unix?  
(a) -1 · (b) 1 · (c) 2 · (d) 0  
<sub>✅ Seen in a prep list · Source: Testbook: "Shell Programming MCQ" page (Question 13; its fifth option, "null", is left out here) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#script)</sub>

**Q55.** If you run kill 4321 without naming a signal, which signal is sent?  
(a) SIGKILL · (b) SIGTERM · (c) SIGINT · (d) SIGSTOP  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#pipes)</sub>


## G. GATE / Govt corner

Official-paper questions, copied from pages that show the exam and the accepted answer. Mainly for IBPS SO / RBI / NABARD / SEBI style tests, UGC NET and GATE. Read once.

**Q56.** Consider the following statements: (a) UNIX provides three types of permissions: Read, Write, Execute. (b) UNIX provides three sets of permissions: permission for owner, permission for group, permission for others. Which of the above statement/s is/are true?  
(a) Only (a) · (b) Only (b) · (c) Both (a) and (b) · (d) Neither (a) nor (b)  
<sub>✅ Seen in a prep list · Source: Testbook: UGC NET Computer Science (Paper 3), Nov 2017 Official Paper (accepted answer: option 3) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q57.** In Unix, files can be protected by assigning each one a 9-bit mode called rights bits, now, consider the following two statements: I. A mode of 641 (octal) means that the owner can read and write the file, other members of the owner's group can read it, and users can execute only. II. A mode of 100 (octal) allows the owner to execute the file , but prohibits all other access. Which of the following statements is correct with reference to above statements?  
(a) Only I is correct · (b) Only II is correct · (c) Both I and II are correct · (d) Both I and II are incorrect  
<sub>✅ Seen in a prep list · Source: GATE Overflow: UGC NET June 2016 Paper III, Q69 (accepted answer: C) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q58.** Which UNIX/Linux command is used to make all files and sub-directories in the directory “progs” executable by all users?  
(a) chmod− R a + x progs · (b) chmod −R 222 progs · (c) chmod−X a + x progs · (d) chmod −X 222 progs  
<sub>✅ Seen in a prep list · Source: Testbook: UGC NET Computer Science (Paper 2) July 2018 Paper (accepted answer: option 1; the spacing of the options is as printed on the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q59.** Which command in Linux is used to change the access permissions to the file or directory?  
(a) Ch per · (b) Ch mod · (c) Ls · (d) Grep  
<sub>✅ Seen in a prep list · Source: Testbook: MP ITI Training Officer COPA, 6 Nov 2016 Shift 1 Official Paper (accepted answer: option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q60.** Which Linux command enables the user to create a directory?  
(a) grep · (b) mkdir · (c) pwd · (d) chmod  
<sub>✅ Seen in a prep list · Source: Testbook: MP Patwari Group-2 (Sub Group-4) 2022 Official Paper, held 02 Apr 2023 Shift 1 (accepted answer: option 2) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q61.** Which of the following commands is used to display the current working directory in UNIX/LINUX (OS)?  
(a) IS · (b) cd · (c) dir · (d) pwd  
<sub>✅ Seen in a prep list · Source: Testbook: MPPSC Assistant Professor (Library and Information Science) 2022 Official Paper-II (accepted answer: option 4; "IS" is printed that way on the page) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q62.** In most Unix-based operating systems, which command is used to create an empty file if the file does not already exist?  
(a) mkdir · (b) mkfile · (c) cp · (d) touch  
<sub>✅ Seen in a prep list · Source: Testbook: RRB NTPC Graduate Level CBT-I Official Paper, held 11 Jun 2025 Shift 1 (accepted answer: option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q63.** What is the purpose of the 'grep' command in the Linux operating system?  
(a) To rename files · (b) To display the calendar · (c) To display system processes · (d) To search for a specific pattern in a file  
<sub>✅ Seen in a prep list · Source: Testbook: RRB Technician Grade 1, 19 Dec 2024 Shift 1 Official Paper (accepted answer: option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q64.** Which of the following commands is used to display the directory attributes rather than its contents?  
(a) Is -I -d · (b) Is -I · (c) Is -x · (d) Is -F  
<sub>✅ Seen in a prep list · Source: Testbook: SSC Scientific Assistant Computer Science Official Paper, held 24 November 2017 Shift 1 (accepted answer: option 1; "Is -I" is how the page prints ls -l) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q65.** Which of the following statements related to the Linux operating system is FALSE? (i) It is an open-source operating system. (ii) It can be characterised as both, multitasking and multiuser operating system.  
(a) Only (ii) · (b) Both (i) and (ii) · (c) Only (i) · (d) Neither (i) nor (ii)  
<sub>✅ Seen in a prep list · Source: Testbook: NVS Junior Secretariat Assistant, 9 March 2022 Shift II Official Paper (accepted answer: option 4) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

**Q66.** GATE CSE 1997. I/O redirection  
(a) implies changing the name of a file · (b) can be employed to use an existing file as input file for a program · (c) implies connecting 2 programs through a pipe · (d) None of the above  
<sub>✅ Seen in a prep list · Source: GATE Overflow: GATE CSE 1997, Question 3.7 (accepted answer: B) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#gate)</sub>

