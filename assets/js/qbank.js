/* Question bank renderer: written, MCQ and true/false questions, with progress saved in the browser. */
const QTAGS = {
  verified: ['must', '✅ Seen in a prep list'],
  core: ['imp', '📚 Core basic'],
  mcq: ['imp', '📝 MCQ practice'],
  new: ['aware', '✨ New practice question'],
  gate: ['gate', '🎯 GATE / Govt'],
};

function renderBank(root, bank, storeKey) {
  const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
  const save = () => localStorage.setItem(storeKey, JSON.stringify(saved));
  let n = 0;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

  root.innerHTML = bank.sections.map(sec => `
    <section class="block qsec">
      <h2>${sec.title}</h2><p class="sub">${sec.note}</p>
      ${sec.qs.map(q => {
        const id = 'q' + (++n);
        q.id = id;
        const [cls, label] = QTAGS[q.tag];
        const watch = q.scene === 'gate'
          ? `<a href="${bank.lessonUrl}#gate">📖 Read: GATE corner</a>`
          : `<a href="${bank.lessonUrl}#${q.scene}">▶ Watch the animation</a>`;
        let body = '';
        if (q.type === 'w') body = `<textarea placeholder="Write your answer here first…"></textarea>
          <button class="check">Show model answer</button>`;
        if (q.type === 'mcq') body = `<div class="opts">${q.opts.map((o, k) => `<button data-k="${k}">(${'abcd'[k]}) ${esc(o)}</button>`).join('')}</div>`;
        if (q.type === 'tf') body = `<div class="opts tf"><button data-k="true">True</button><button data-k="false">False</button></div>`;
        return `<div class="quiz-q bank-q" id="${id}" data-type="${q.type}">
          <div class="qhead"><b>Q${n}.</b> <span class="pill ${cls}">${label}</span> <span class="qwatch">${watch}</span></div>
          <p class="qtext">${q.q}</p>${q.src ? `<p class="qsrc">Source: ${q.src}</p>` : ''}
          ${body}
          <div class="feedback explain">${q.type === 'w' ? '<b>Model answer:</b> ' : ''}${q.type === 'mcq' ? `<b>Answer: (${'abcd'[q.ans]}) ${esc(q.opts[q.ans])}.</b> ` : ''}${q.type === 'tf' ? `<b>Answer: ${q.ans ? 'True' : 'False'}.</b> ` : ''}${q.a}</div>
        </div>`;
      }).join('')}
    </section>`).join('');

  const all = bank.sections.flatMap(s => s.qs);
  const counter = document.getElementById('progress-count');
  const update = () => {
    const done = all.filter(q => saved[q.id]).length;
    const right = all.filter(q => saved[q.id] && saved[q.id].ok === true).length;
    const objective = all.filter(q => saved[q.id] && saved[q.id].ok !== undefined).length;
    counter.innerHTML = `Attempted <b>${done}</b> / ${all.length}` + (objective ? ` · MCQ / True-False score: <b>${right}</b> / ${objective}` : '');
  };

  const reveal = (q, div, state) => {
    div.querySelector('.feedback').classList.add('show');
    div.classList.add('done');
    if (q.type === 'w') {
      div.querySelector('textarea').value = state.text || '';
    } else {
      div.querySelectorAll('.opts button').forEach(b => {
        b.disabled = true;
        if (b.dataset.k === String(q.ans)) b.classList.add('right');
        if (b.dataset.k === state.pick && state.pick !== String(q.ans)) b.classList.add('wrong');
      });
    }
  };

  all.forEach(q => {
    const div = document.getElementById(q.id);
    if (saved[q.id]) reveal(q, div, saved[q.id]);
    if (q.type === 'w') {
      const ta = div.querySelector('textarea');
      div.querySelector('.check').onclick = () => {
        if (ta.value.trim().length < 10) { ta.placeholder = 'Write your own answer first (at least one sentence), then check.'; ta.focus(); return; }
        saved[q.id] = { text: ta.value };
        save(); reveal(q, div, saved[q.id]); update();
      };
    } else {
      div.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
        saved[q.id] = { pick: b.dataset.k, ok: b.dataset.k === String(q.ans) };
        save(); reveal(q, div, saved[q.id]); update();
      });
    }
  });

  // Filters
  document.querySelectorAll('.filters button').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('.filters button').forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.f;
    all.forEach(q => {
      const div = document.getElementById(q.id);
      const show = f === 'all' || (f === 'todo' ? !saved[q.id] : q.tag === f);
      div.style.display = show ? '' : 'none';
    });
    document.querySelectorAll('.qsec').forEach(s => {
      s.style.display = [...s.querySelectorAll('.bank-q')].some(d => d.style.display !== 'none') ? '' : 'none';
    });
  });

  document.getElementById('reset-progress').onclick = () => {
    if (!confirm('Clear all your answers on this page?')) return;
    localStorage.removeItem(storeKey);
    location.reload();
  };
  update();
}
