// Usage: node tools/build-questions-md.mjs lessons/01-introduction-to-operating-systems
// Writes questions.md (questions only, no answers) from questions-data.js
import fs from 'fs'; import path from 'path'; import vm from 'vm';
const dir = process.argv[2];
const slug = path.basename(dir);
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(dir, 'questions-data.js'), 'utf8') + ';this.QBANK=QBANK;', ctx);
const B = ctx.QBANK;
const site = `https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/${slug}/`;
const TAG = { verified: '✅ Seen in a prep list', core: '📚 Core basic', mcq: '📝 MCQ practice', new: '✨ New practice', gate: '🎯 GATE / Govt' };
const total = B.sections.reduce((n, s) => n + s.qs.length, 0);
let out = `# ${B.lesson.replace(/^Lesson (\d+):/, 'Lesson $1 Question Bank:')}\n\n> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](${site}questions.html)**. There, a model answer opens only after you write your own.\n\nEach question links to the animation that explains it. Total: ${total} questions.\n`;
let n = 0;
for (const s of B.sections) {
  out += `\n## ${s.title}\n\n${s.note}\n\n`;
  for (const q of s.qs) {
    n++;
    out += `**Q${n}.** ${q.q}${q.type === 'tf' ? ' *(True / False)*' : ''}  \n`;
    if (q.type === 'mcq') out += q.opts.map((o, k) => `(${'abcd'[k]}) ${o}`).join(' · ') + '  \n';
    out += `<sub>${TAG[q.tag]}${q.src ? ' · Source: ' + q.src : ''} · [▶ watch](${site}#${q.scene})</sub>\n\n`;
  }
}
fs.writeFileSync(path.join(dir, 'questions.md'), out);
console.log('wrote', n, 'questions');
