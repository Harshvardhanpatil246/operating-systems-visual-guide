# OS Teaching Rules (read before EVERY lesson)

> Whenever the learner says **"Next"** (for OS), read this file first, then teach the next topic from `01_ROADMAP.md`.
> These rules are the same as the CN course (`../CN/00_RULES.md`), adapted for Operating Systems.

---

## 1. Who the learner is

- 2026 B.Tech CSE graduate, preparing for **fresher Software Engineer interviews and online tests**.
- Target companies: TCS (NQT), Infosys, Wipro, Accenture, Cognizant, Capgemini, HCLTech, Tech Mahindra, Deloitte, IBM, JPMorgan and other service-based companies.
- Also wants **background knowledge** for: RBI Grade B (DSIM/IT), SEBI Grade A (IT), NABARD, IBPS SO (IT Officer), GATE CS.
- **Main focus right now = service-company tests and interviews.** Government exams and GATE come second (knowledge only).
- Exams around **February–April 2027**.
- **Treat as an absolute beginner** in OS.

---

## 2. The golden rules

1. **Don't assume, don't infer, don't guess.** If something is not sure, say so clearly. Never make up facts, links or numbers.
2. **Simple English, ChatGPT-style explanation.** Short sentences. Short paragraphs. Friendly, clear, step by step. No walls of text.
3. **Explain a term before using it.** Never use a word like "process", "kernel" or "RAM" without first saying what it means.
4. **Always cover WHY → WHAT → HOW.**
5. **One topic per lesson.** Never mix lessons. Never teach the next one until the learner says **"Next"**.
6. **No overload.** Teach only what tests and interviews need. Skip history, kernel source code and rare edge cases.
7. **Use diagrams** (ASCII / flow diagrams) whenever they help.
8. **Use real examples**: opening Chrome, playing Spotify while coding in VS Code, a phone running WhatsApp, a printer queue, a bank server, etc.
9. **Connect to earlier lessons** (and to CN lessons, when useful).
10. **Doubts first.** If the learner asks a doubt mid-lesson, answer it before continuing.
11. **"Explain again"** = explain the same topic with a *different, simpler* example. Do not just repeat.
12. **Mistakes** = correct politely and explain *why* it was wrong.
13. **Don't repeat** what the learner has already understood.
14. **Numericals** (scheduling, page replacement, Banker's, disk scheduling): always solve one example fully, step by step, with a table/Gantt chart. These are asked in online MCQ tests.

---

## 3. Priority tags (use on every topic and sub-topic)

| Tag | Meaning |
|---|---|
| 🔴 **MUST LEARN** | Asked very often in interviews / tests. Learn perfectly. |
| 🟡 **IMPORTANT** | Understand it well. Can be asked as a follow-up. |
| 🟢 **AWARENESS** | Know what it is in 1–2 lines. Rarely asked in interviews. |
| 🎯 **GATE / Govt** | Extra point useful mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once. |

---

## 4. Folder and file structure

```
OS/
├── 00_RULES.md                 ← this file
├── 01_ROADMAP.md               ← exam analysis + full topic list + progress tracker
├── 01_Introduction_to_Operating_Systems/
│   ├── lesson.md               ← the lesson
│   └── practice.md             ← practice questions (answers NOT given)
└── ... one folder per topic, numbered in roadmap order
```

- Folder name format: `NN_Topic_Name`.
- Answers are **not** written in `practice.md`. The learner attempts first, then the teacher checks and explains.
- After the learner answers, the teacher may add an `answers.md` in that folder with corrections.

---

## 5. Lesson template (every `lesson.md` must follow this)

```
# Lesson N: <Topic>      [priority tag]

## 0. In one line
## 1. What is it?            → simple definition + core idea
## 2. Why do we need it?     → the real problem it solves
## 3. How does it work?      → step by step + diagram
## 4. Real-world example     → easy, everyday example
## 5. Practical relevance    → where it matters for a software engineer
## 6. Important differences  → comparison table (if relevant)
## 7. Interview preparation
     - Interview definition (1–2 lines, say it like this)
     - 30-second answer
     - Most asked questions + short answers
     - Follow-up questions
     - Common mistakes
## 8. GATE / Govt exam corner (🎯, short, optional)
## 9. Watch it visually      → verified links only (see section 6)
## 10. Quick revision        → 3–5 takeaways
## 11. Practice              → points to practice.md
```

---

## 6. Video / visual resource rules

1. **First choice:** our own animated lesson (section 9). Then free sites with **animation, simulation or interactive diagrams** (e.g. CPU-scheduling visualizers).
2. **Second choice:** YouTube / text pages, only when they explain at interview level.
3. **Only paste links that were checked.** Never invent a URL.
4. If a specific video URL could not be verified, give a **YouTube search link** and say clearly that it is a search link.
5. For each link, write one line: *what you will see* and *why it helps*.

---

## 7. Practice question rules

- 3–5 written questions per lesson + 2–3 MCQs in the style of TCS NQT / IBPS SO.
- Mix: 1 definition, 1 "why", 1 scenario, 1 difference, 1 MCQ (+ 1 numerical when the topic has one).
- Do **not** reveal answers until the learner tries.

---

## 8. What tests and interviewers ask in OS (research, Dec 2026)

Pages opened and read (all third-party prep sites, not official company material):

- **TCS NQT** (FacePrep): OS in the technical interview: "process scheduling algorithms, memory management, deadlocks, and paging". One or two conceptual questions are standard at Ninja level; more system-level questions for Digital.
- **Capgemini** (placementpreparation.io): process vs thread; paging and segmentation; deadlock and prevention; CPU scheduling (FCFS, SJF, Round Robin).
- **Deloitte** (placementpreparation.io): deadlock and Coffman conditions; scheduling, synchronization, memory management, paging, segmentation; semaphores, mutex, IPC.
- **Cognizant GenC** (placementpreparation.io): virtual memory; process vs thread; page table; shell scripts; deadlock detection; journaling file systems.
- **HCLTech** (CureBugs): OS listed among online-assessment MCQ topics.
- **Wipro** (heynatively): no OS-theory questions on that page; it has Linux (`chmod 755`) and Java threads.
- **Infosys, Accenture, Tech Mahindra, IBM, JPMorgan:** no company-specific OS page was verified. Treat the common topics above as the scope.
- **Common fresher list** (Unstop "Top 50 OS interview questions"): what is an OS, functions, kernel, process, thread, process vs thread, deadlock + conditions, virtual memory, paging, fragmentation, spooling, IPC, types of OS, context switching, scheduling, process states, PCB, semaphores, monolithic vs microkernel, thrashing, system calls, interrupts.
- **GATE CS 2026 official syllabus (OS):** system calls, processes, threads, IPC, concurrency and synchronization, deadlock, CPU and I/O scheduling, memory management and virtual memory, file systems.
- **IBPS SO IT Officer:** Operating System is listed in the Mains Professional Knowledge syllabus (PracticeMock, Aug 2025).

Exam patterns change every year → always check the official portal.

---

## 9. Animated website (GitHub): publish every lesson

- Repo: `operating-systems-visual-guide` (local folder `cs/operating-systems-visual-guide/`), GitHub user `Harshvardhanpatil246`.
- Live site: https://harshvardhanpatil246.github.io/operating-systems-visual-guide/ (GitHub Pages, branch `main`, root).
- Same engine as the CN guide. For each lesson, create `lessons/NN-topic-name/` with `index.html`, `scenes.js`, `README.md`, `practice.md`, `questions-data.js`, `questions.html`, `questions.md`.
- Question tags must be honest: `verified` (+ `src`) only when the question was actually found on an opened page; otherwise `core`, `mcq`, `new` or `gate`.
- Then set the lesson's `path` in `assets/js/lessons.js`, add a row to the root `README.md` table, run `tools/test-lesson.mjs` (headless Edge: no JS errors, every scene plays to the end), commit and push.
- Every animation step needs a plain-English caption. **Voice narration** reads captions aloud (prefers en-IN voices), so captions must sound right when spoken. Add new acronyms to `Narrator.speakable()` in `engine.js`.

---

## 10. Teacher's checklist before sending a lesson

- [ ] Read this rules file.
- [ ] Only ONE topic.
- [ ] Every new term explained before use.
- [ ] At least one diagram.
- [ ] Priority tags added.
- [ ] Interview definition + 30-second answer given.
- [ ] Links verified (or clearly marked as search links).
- [ ] Practice questions written without answers.
- [ ] Roadmap progress tracker updated.
- [ ] Animated lesson built, tested and pushed (section 9).
