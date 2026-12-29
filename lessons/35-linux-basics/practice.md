# Lesson 35 Practice: Linux Basics for Interviews

> Try every question yourself first and write short answers in your own words. Answers are not given here. To compare with model answers, use the [interactive quiz](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/35-linux-basics/#practice). Each model answer opens only after you have written your own.
>
> Rule for the numericals: **r = 4, w = 2, x = 1, - = 0**. Add the values inside each group of three (user, group, others), so each group gives one digit.

---

## Part A: Short answers

**Q1. (Definition)** In your own words: is Linux a kernel or a full operating system? What is a *distribution*? Name three distributions.

**Q2. (Numerical)** Convert each one:
- (a) `rwxr-x---` → number
- (b) `rw-rw-r--` → number
- (c) `640` → letters
- (d) `711` → letters
- (e) A file is `644`. After `chmod u+x file`, what is it as letters and as a number?

**Q3. (Scenario)** You are in `/home/riya/projects`. Write the command for each task:
- (a) Print the folder you are in.
- (b) Go up one level to `/home/riya`, using a relative path.
- (c) Make a folder called `logs`, and an empty file `logs/app.log`.
- (d) Show only the lines containing "ERROR" in `logs/app.log`.
- (e) Save the list of files in the current folder into `files.txt`, and then add the line `done` to the end of `files.txt` without deleting what is already there.

**Q4. (Difference)** Explain the difference in each pair, with one example: (a) absolute vs relative path, (b) `chmod` vs `chown`, (c) `grep` vs `find`, (d) `df` vs `du`, (e) `kill` vs `kill -9`.

**Q5. (Script + why)** Write a tiny shell script `hello.sh` that stores your name in a variable and prints "Hello, <name>". Then: (a) what is the first line `#!/bin/bash` for? (b) You type `./hello.sh` and get "Permission denied". Why, and what one command fixes it? (c) Why do we type `./hello.sh` and not just `hello.sh`?

---

## Part B: MCQs (TCS NQT / IBPS SO / govt-exam style)

**M1.** What does `chmod 755 deploy.sh` do?
- (a) Owner: read and write only; group and others: read only
- (b) Owner: read, write and execute; group and others: read and execute
- (c) Everyone: read, write and execute
- (d) Owner: execute only; group and others: no access

**M2.** Which command is used to display the current working directory in Linux?
- (a) cd
- (b) ls
- (c) pwd
- (d) dir

**M3.** In `ps aux | grep java`, the `|` symbol:
- (a) Saves the output of `ps aux` into a file named `grep`
- (b) Sends the output of `ps aux` as the input of `grep java`
- (c) Runs both commands one after the other, unconnected
- (d) Runs `ps aux` in the background

---

✍️ **Your answers:**

Q1:

Q2:

Q3:

Q4:

Q5:

M1:  M2:  M3:
