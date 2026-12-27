<!-- Folder: Lesson 14 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. FCFS: Gantt chart built step by step (with an idle gap) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#fcfs) |
| 2. Convoy effect: 24, 3, 3 → average wait 17 vs 3 | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#convoy) |
| 3. SJF (non-preemptive): shortest arrived job, tie rule | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#sjf) |
| 4. SRTF: preemptions step by step, RT vs WT | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#srtf) |
| 5. FCFS vs SJF vs SRTF: average waiting time compared | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#differences) |
| 6. Real-world example: one billing counter | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#example) |
| 📋 **Question bank: 65 questions** (interview, 21 numericals, MCQ, GATE PYQs, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/14-fcfs-sjf-srtf/#practice) |

📄 Text versions: [questions.md](questions.md) (all 65 questions, no answers) · [practice.md](practice.md)

---

## Lesson notes

- **Priority:** 🔴 MUST LEARN · Module 3: CPU Scheduling · previous: [Lesson 13: CPU Scheduling Basics](../13-cpu-scheduling-basics/) · next: [Lesson 15: Priority Scheduling, Starvation, Aging](../15-priority-scheduling-starvation-aging/)
- **Notation (from Lesson 13):** AT, BT, CT; TAT = CT − AT; WT = TAT − BT; RT = first CPU time − AT.
- **Tie rule used everywhere in this lesson:** equal time → earlier arrival → lower process number. SRTF: equal remaining time → no preemption. Exams usually state their own rule.
- **Main worked example:** P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4) → average WT: FCFS 4.75, SJF 4, SRTF 3 ms.
- **Numerical checks:** every numerical in the animations, lesson and question bank was checked with a small FCFS / SJF / SRTF simulator and by hand. The simulator reproduced the official answers of the GATE PYQs used (2011: 5.0; 2014 Set 1: 7.2 TAT; 2014 Shift 3: 5.5; 2017: 3; 2024 Set 2: 6 and 7.5).
- The full text lesson is in the course folder: `OS/14_FCFS_SJF_SRTF/lesson.md`.
