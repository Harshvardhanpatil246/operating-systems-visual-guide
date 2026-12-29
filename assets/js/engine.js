/*
 * Step-by-step animation engine.
 * A "scene" = { id, title, viewBox, build(stage), steps: [{ text, run(stage, animate) }] }
 * The Player shows one step at a time, like a video you can pause, rewind and skip.
 */
const SVGNS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(SVGNS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function txt(parent, x, y, s, attrs = {}) {
  const t = el('text', { x, y, 'text-anchor': 'middle', ...attrs }, parent);
  t.textContent = s;
  return t;
}

class Stage {
  constructor(svg) {
    this.svg = svg;
    this.dead = false;
    this.speed = 1;
    this.items = {};
    svg.innerHTML = '';
    this.L = {};
    ['areas', 'links', 'nodes', 'tags', 'packets'].forEach(n => (this.L[n] = el('g', {}, svg)));
  }
  _reg(id, g, x, y) {
    g.classList.add('item');
    this.items[id] = { g, x, y };
    return g;
  }
  _fit(g, padX = 10, padY = 6) {
    const t = g.querySelector('text');
    const r = g.querySelector('rect');
    if (!t || !r) return;
    const b = t.getBBox();
    const w = Math.max(b.width + padX * 2, r.dataset.minw ? +r.dataset.minw : 0);
    const h = b.height + padY * 2;
    r.setAttribute('x', -w / 2);
    r.setAttribute('y', -h / 2);
    r.setAttribute('width', w);
    r.setAttribute('height', h);
  }
  p(ref) {
    if (Array.isArray(ref)) return ref;
    const it = this.items[ref];
    if (!it) throw new Error('Unknown item: ' + ref);
    return [it.x, it.y];
  }
  node(id, x, y, icon, label, o = {}) {
    const w = o.w || 96, h = o.h || 72;
    const g = el('g', { transform: `translate(${x},${y})`, class: 'node' }, this.L.nodes);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, class: 'node-box' }, g);
    txt(g, 0, 2, icon, { class: 'node-icon', 'font-size': o.iconSize || 32 });
    if (label) label.split('\n').forEach((ln, i) => txt(g, 0, h / 2 + 20 + i * 17, ln, { class: 'node-label' }));
    return this._reg(id, g, x, y);
  }
  area(id, x, y, w, h, title, icons) {
    const g = el('g', { transform: `translate(${x},${y})` }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, class: 'area-box' }, g);
    txt(g, 0, -h / 2 + 18, title, { class: 'area-title' });
    txt(g, 0, 14, icons, { 'font-size': 26, class: 'node-icon' });
    return this._reg(id, g, x, y);
  }
  /* Filled coloured bar with a centred label (used for layer stacks) */
  bar(id, x, y, w, h, label, color = '#334155') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'bar' }, this.L.areas);
    el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 9, fill: color }, g);
    txt(g, 0, 1, label, { class: 'bar-text' });
    return this._reg(id, g, x, y);
  }
  /* Dashed circle with a label on top (used for coverage areas / range) */
  ring(id, x, y, r, label, color = '#6366f1') {
    const g = el('g', { transform: `translate(${x},${y})` }, this.L.areas);
    el('circle', { cx: 0, cy: 0, r, fill: color, 'fill-opacity': 0.08, stroke: color, 'stroke-width': 2, 'stroke-dasharray': '7 6' }, g);
    if (label) txt(g, 0, -r + 18, label, { class: 'area-title', style: `fill:${color}` });
    return this._reg(id, g, x, y);
  }
  link(id, a, b, o = {}) {
    const A = this.p(a), B = this.p(b);
    const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ln = el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], class: 'link' + (o.dashed ? ' dashed' : '') }, this.L.links);
    ln.style.setProperty('--len', len);
    this.items[id] = { g: ln, x: (A[0] + B[0]) / 2, y: (A[1] + B[1]) / 2 };
    return ln;
  }
  tag(id, x, y, text, cls = '') {
    const g = el('g', { transform: `translate(${x},${y})`, class: 'tag ' + cls }, this.L.tags);
    el('rect', { rx: 9, class: 'tag-bg' }, g);
    txt(g, 0, 1, text, { class: 'tag-text' });
    this._reg(id, g, x, y);
    this._fit(g);
    return g;
  }
  packet(id, label, color = '#38bdf8') {
    const g = el('g', { transform: 'translate(-200,-200)', class: 'packet' }, this.L.packets);
    const r = el('rect', { rx: 7, fill: color }, g);
    r.dataset.minw = 40;
    txt(g, 0, 1, label);
    this._reg(id, g, -200, -200);
    this._fit(g, 8, 6);
    return g;
  }
  show(id, on = true) { this.items[id].g.classList.toggle('on', on); }
  hide(id) { this.show(id, false); }
  hl(id, on = true) { this.items[id].g.classList.toggle('hl', on); }
  at(id, ref) {
    const [x, y] = this.p(ref);
    const it = this.items[id];
    it.x = x; it.y = y;
    it.g.setAttribute('transform', `translate(${x},${y})`);
  }
  setText(id, s) {
    const g = this.items[id].g;
    g.querySelector('text').textContent = s;
    this._fit(g, g.classList.contains('packet') ? 8 : 10, 6);
  }
  wait(ms, anim) {
    if (!anim || this.dead) return Promise.resolve();
    return new Promise(r => setTimeout(r, ms / this.speed));
  }
  /* Move an item along a path of points or item ids. */
  move(id, path, ms, anim) {
    const pts = path.map(r => this.p(r));
    if (!anim || this.dead) { this.at(id, pts[pts.length - 1]); return Promise.resolve(); }
    const segs = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segs.push(d); total += d;
    }
    const dur = ms / this.speed;
    const start = performance.now();
    return new Promise(res => {
      const frame = now => {
        if (this.dead) return res();
        const t = Math.min(1, (now - start) / dur);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        let d = e * total, i = 0;
        while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; }
        const f = segs[i] ? d / segs[i] : 1;
        const a = pts[i], b = pts[i + 1] || a;
        this.at(id, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
        if (t < 1) requestAnimationFrame(frame); else res();
      };
      requestAnimationFrame(frame);
    });
  }
}

/*
 * Voice narration using the browser's built-in speech (Web Speech API).
 * Prefers natural Indian-English voices (Edge: "Neerja" / "Prabhat"; Windows: "Heera" / "Ravi").
 */
const Narrator = {
  supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  on: localStorage.getItem('osvg-voice-on') !== '0',
  voiceName: localStorage.getItem('osvg-voice-name') || '',
  voices: [],
  owner: null,
  seq: 0,
  log: [],
  listeners: [],
  active() { return this.on && this.supported; },
  score(v) {
    let s = 0;
    if (v.lang === 'en-IN') s += 100;
    if (/natural|online/i.test(v.name)) s += 50;
    if (/neerja/i.test(v.name)) s += 10;
    if (/prabhat/i.test(v.name)) s += 8;
    if (/heera/i.test(v.name)) s += 4;
    if (/^en-GB/i.test(v.lang)) s += 20;
    return s;
  },
  load() {
    if (!this.supported) return;
    this.voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => this.score(b) - this.score(a));
    this.listeners.forEach(f => f());
  },
  pick() { return this.voices.find(v => v.name === this.voiceName) || this.voices[0] || null; },
  setOn(v) {
    this.on = v;
    localStorage.setItem('osvg-voice-on', v ? '1' : '0');
    if (!v) this.stop();
    this.listeners.forEach(f => f());
  },
  setVoice(name) { this.voiceName = name; localStorage.setItem('osvg-voice-name', name); },
  /* Turn caption HTML into text that sounds right when spoken */
  speakable(html) {
    let t = html.replace(/<[^>]+>/g, '').replace(/&amp;/g, ' and ').replace(/&lt;/g, ' less than ').replace(/&gt;/g, ' greater than ');
    const rep = [
      [/\bVS Code\b/g, 'V S Code'], [/\be\.g\./gi, 'for example'], [/\bi\.e\./gi, 'that is'], [/\bvs\.?(?=\s)/gi, 'versus'], [/\betc\./gi, 'etcetera'],
      [/→/g, ' to '], [/↔/g, ' and '], [/⬆/g, ' goes up'], [/⬇/g, ' goes down'], [/\bP-L-M-W\b/g, 'P, L, M, W'],
      [/#(\d)/g, 'number $1'], [/\bIEEE\b/g, 'I triple E'], [/\bPCs\b/g, "P C's"], [/\bATMs\b/g, "A T M's"], [/\bLANs\b/g, "L A N's"],
      [/\bTCP\/IP\b/g, 'T C P I P'], [/\bPDUs?\b/g, 'P D U'], [/\bCRC\b/g, 'C R C'], [/\bUTF-8\b/g, 'U T F 8'], [/\bPOP3\b/g, 'POP 3'], [/\bRFCs\b/g, "R F C's"],
      [/\bFDDI\b/g, 'F D D I'], [/×/g, ' times '], [/−/g, ' minus '],
      [/\bP2P\b/g, 'peer to peer'], [/\bWebRTC\b/g, 'Web R T C'], [/\bISO\b/g, 'I S O'], [/\bMySQL\b/g, 'My S Q L'],
      [/\bWANs\b/g, "W A N's"], [/\bMANs\b/g, "M A N's"], [/\bISPs\b/g, "I S P's"], [/\bBSNL\b/g, 'B S N L'],
      [/\bI\/O\b/g, 'I O'], [/\biOS\b/g, 'i O S'], [/\bmacOS\b/g, 'mac O S'], [/\bOSes\b/g, "O S's"], [/\bRTOS\b/g, 'R T O S'], [/\bUEFI\b/g, 'U E F I'],
      [/\.exe\b/g, ' dot exe'], [/\bmkdir\b/g, 'make dir'], [/\bPOST\b/g, 'P O S T'], [/\bprintf\b/g, 'print f'], [/\bstrace\b/g, 'S trace'], [/\bps command\b/g, 'P S command'], [/\bSIGINT\b/g, 'sig int'], [/\bSIGTERM\b/g, 'sig term'], [/\bSIGKILL\b/g, 'sig kill'], [/\bSIGCHLD\b/g, 'sig child'], [/\bFIFO\b/g, 'F I F O'], [/\bFCFS\b/g, 'F C F S'], [/\bOSTEP\b/g, 'O S T E P'], [/\b([PQ])0\b/g, '$1 zero'], [/\bSRTF\b/g, 'S R T F'], [/\bHRRN\b/g, 'H R R N'], [/\bTAT\b/g, 'turnaround time'], [/\bAT\b/g, 'arrival time'], [/\bBT\b/g, 'burst time'], [/\bCT\b/g, 'completion time'], [/\bWT\b/g, 'waiting time'], [/\bRT\b/g, 'response time'], [/\bpstree\b/g, 'P S tree'], [/\bps\b/g, 'P S'], [/\bls\b/g, 'L S'], [/\bsystemd\b/g, 'system D'], [/\bPPID\b/g, 'parent process I D'], [/\bPIDs?\b/g, 'process I D'], [/\bCPUs\b/g, "C P U's"], [/\bPCBs\b/g, "P C B's"], [/\bIDs\b/g, "I D's"], [/(\d+) ?TB\b/g, '$1 terabytes'], [/\bTB\b/g, 'terabytes'], [/\bms\b/g, 'milliseconds'], [/\bGB\b/g, 'G B'], [/\bPostgreSQL\b/g, 'Postgres Q L'], [/\bSSTF\b/g, 'S S T F'], [/\bRPM\b/g, 'R P M'], [/\bNTFS\b/g, 'N T F S'], [/\binodes\b/g, 'i nodes'], [/\binode\b/g, 'i node'], [/\bFAT(\d+)\b/g, 'fat $1'], [/\bext(\d)\b/g, 'ext $1'], [/\bMS-DOS\b/g, 'M S DOS'], [/\bAPFS\b/g, 'A P F S'], [/\bESXi\b/g, 'E S X i'], [/\bEC2\b/g, 'E C 2'], [/\bVMware\b/g, 'V M ware'], [/\bAMD64\b/g, 'A M D 64'], [/\bARM64\b/g, 'arm 64'], [/\bAArch64\b/g, 'A arch 64'], [/\bWOW64\b/g, 'wow 64'], [/\bIBPS SO\b/g, 'I B P S S O'], [/\bIBPS\b/g, 'I B P S'], [/(\d+) ?KB\b/g, '$1 kilobytes'], [/(\d+) ?MB\b/g, '$1 megabytes'],
      [/ = /g, ' is '], [/ \+ /g, ' plus '], [/ \/ /g, ' or '], [/(\d+) m\b/g, '$1 metres'],
    ];
    rep.forEach(([a, b]) => { t = t.replace(a, b); });
    ['WLAN', 'LAN', 'WAN', 'MAN', 'PAN', 'CAN', 'SAN', 'GAN', 'ISP', 'ATM', 'HTTPS', 'HTTP', 'TCP', 'UDP', 'IP', 'DNS', 'OSI', 'UPI', 'HR', 'PC', 'USB', 'VPN', 'CDN', 'API', 'SMTP', 'IMAP', 'FTP', 'SSH', 'DHCP', 'ICMP', 'ARP', 'IETF', 'RFC', 'SNMP', 'TLS', 'SSL', 'OS', 'CPU', 'GPU', 'GUI', 'CLI', 'PCB', 'MMU', 'TLB', 'SSD', 'HDD', 'VM', 'QNX', 'XNU', 'IPC', 'NT', 'ISR', 'DMA', 'NMI', 'MBR', 'GPT', 'EFI', 'ESP', 'PDF', 'MS', 'ID', 'SJF', 'SJN', 'RR', 'MLQ', 'MLFQ', 'BSD', 'AMD', 'LRU', 'LFU', 'MFU', 'MRU', 'OPT', 'MCQ', 'KVM', 'WSL', 'AWS', 'GPL']
      .forEach(a => { t = t.replace(new RegExp('\\b' + a + '\\b', 'g'), a.split('').join(' ')); });
    t = t.replace(/\b[A-Z]{4,}\b/g, w => w.toLowerCase());                 // "GOOD MORNING" → "good morning"
    t = t.replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}]/gu, ''); // drop emoji
    return t.replace(/\s+/g, ' ').trim();
  },
  /* Speak; resolves when finished (or stopped / failed) */
  say(html, rate = 1, owner = null) {
    if (!this.active()) return Promise.resolve('off');
    this.owner = owner;
    const my = ++this.seq;
    const text = this.speakable(html);
    speechSynthesis.cancel();
    return new Promise(res => {
      let done = false;
      // resolves with 'end' (finished), 'cancel' (stopped by us) or 'fail' (browser could not speak)
      const fin = kind => { if (!done) { done = true; clearTimeout(safety); this.log.push(kind); if (this.log.length > 20) this.log.shift(); res(kind); } };
      const safety = setTimeout(() => fin('end'), (5000 + text.length * 110) / rate); // in case "end" never fires
      setTimeout(() => {               // small gap after cancel(): Chrome can drop an utterance spoken immediately
        if (done) return;
        if (my !== this.seq) return fin('cancel');   // a newer say() or stop() came first
        const speakWith = (v, retry) => {
          const u = new SpeechSynthesisUtterance(text);
          if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
          u.rate = Math.max(0.5, Math.min(2, rate * 0.95));
          u.onend = () => fin('end');
          u.onerror = e => {
            if (e.error === 'interrupted' || e.error === 'canceled') return fin('cancel');
            // Online (natural) voice failed, e.g. network hiccup → retry once with the best offline voice
            const local = this.voices.find(x => x.localService);
            if (retry && v && !v.localService && local && my === this.seq) { this.log.push('retry-local'); return speakWith(local, false); }
            fin('fail:' + e.error);
          };
          speechSynthesis.speak(u);
        };
        speakWith(this.pick(), true);
      }, 60);
    });
  },
  stop() { this.seq++; if (this.supported) speechSynthesis.cancel(); this.owner = null; },
};
if (Narrator.supported) {
  Narrator.load();
  speechSynthesis.addEventListener('voiceschanged', () => Narrator.load());
  window.addEventListener('pagehide', () => speechSynthesis.cancel());
}

const ALL_PLAYERS = [];

class Player {
  constructor(root, scene) {
    this.root = root;
    this.scene = scene;
    this.i = 0;
    this.playing = false;
    this.speed = 1;
    this.stepDone = false;
    this.onEnd = null;
    root.classList.add('player');
    root.tabIndex = 0;
    root.innerHTML = `
      <div class="stage-wrap"><svg class="stage" viewBox="${scene.viewBox || '0 0 800 420'}" role="img" aria-label="${scene.title}"></svg></div>
      <div class="caption"><span class="stepno"></span><p class="captext"></p></div>
      <div class="progress"><div class="bar"></div></div>
      <div class="controls">
        <button data-a="restart" title="Start again">⏮</button>
        <button data-a="prev" title="Previous step (←)">◀ Prev</button>
        <button data-a="play" class="primary" title="Play / Pause (Space)">▶ Play</button>
        <button data-a="next" title="Next step (→)">Next ▶</button>
        <button data-a="voice" class="voice-btn" title="Voice narration on/off"></button>
        <div class="dots"></div>
        <label class="speed">Speed
          <select>
            <option value="0.5">0.5×</option><option value="0.75">0.75×</option>
            <option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option>
          </select>
        </label>
      </div>`;
    this.svg = root.querySelector('svg');
    this.cap = root.querySelector('.captext');
    this.stepno = root.querySelector('.stepno');
    this.bar = root.querySelector('.bar');
    this.playBtn = root.querySelector('[data-a=play]');
    this.prevBtn = root.querySelector('[data-a=prev]');
    this.nextBtn = root.querySelector('[data-a=next]');
    this.voiceBtn = root.querySelector('[data-a=voice]');
    this.speech = null;
    const syncVoice = () => {
      this.voiceBtn.textContent = Narrator.active() ? '🔊 Voice on' : '🔇 Voice off';
      this.voiceBtn.classList.toggle('off', !Narrator.active());
      this.voiceBtn.disabled = !Narrator.supported;
    };
    Narrator.listeners.push(syncVoice);
    syncVoice();
    const dots = root.querySelector('.dots');
    this.dots = scene.steps.map((_, k) => {
      const d = document.createElement('span');
      d.title = 'Step ' + (k + 1);
      d.onclick = () => { this.pause(); this.go(k, true); };
      dots.appendChild(d);
      return d;
    });
    root.querySelector('.controls').addEventListener('click', e => {
      const a = e.target.closest('button')?.dataset.a;
      if (a === 'restart') { this.pause(); this.go(0, true); }
      if (a === 'prev') { this.pause(); this.go(this.i - 1, true); }
      if (a === 'next') { this.pause(); this.go(this.i + 1, true); }
      if (a === 'play') this.playing ? this.pause() : this.play();
      if (a === 'voice') {
        Narrator.setOn(!Narrator.on);
        if (Narrator.active() && this.playing) { this.speech = null; clearTimeout(this.timer); if (this.stepDone) this.scheduleNext(); }
      }
    });
    root.querySelector('select').onchange = e => {
      this.speed = +e.target.value;
      if (this.stage) this.stage.speed = this.speed;
    };
    root.addEventListener('keydown', e => {
      if (e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight') { e.preventDefault(); this.pause(); this.go(this.i + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); this.pause(); this.go(this.i - 1, true); }
      if (e.key === ' ') { e.preventDefault(); this.playing ? this.pause() : this.play(); }
    });
    ALL_PLAYERS.push(this);
    this.go(0);
  }
  get last() { return this.scene.steps.length - 1; }

  async go(i, speak = false) {
    i = Math.max(0, Math.min(this.last, i));
    this.i = i;
    clearTimeout(this.timer);
    if (this.stage) this.stage.dead = true;
    const st = new Stage(this.svg);
    st.speed = this.speed;
    this.stage = st;
    this.stepDone = false;
    this.scene.build(st);
    // Replay earlier steps instantly so the picture is correct, then animate this step.
    this.svg.classList.add('instant');
    for (let j = 0; j < i; j++) await this.scene.steps[j].run(st, false);
    if (st.dead) return;
    void this.svg.getBoundingClientRect();
    this.svg.classList.remove('instant');
    this.updateUI();
    // Narration starts together with the animation of this step
    this.speech = (speak || this.playing) && Narrator.active() ? Narrator.say(this.scene.steps[i].text, this.speed, this) : null;
    this.stepStart = performance.now();
    await new Promise(r => requestAnimationFrame(r));
    await this.scene.steps[i].run(st, true);
    if (st.dead) return;
    this.stepDone = true;
    if (this.playing) this.scheduleNext();
  }
  scheduleNext() {
    const st = this.stage;
    const advance = () => {
      if (!this.playing || st.dead) return;
      if (this.i < this.last) this.go(this.i + 1);
      else {
        this.playing = false;
        this.updateUI();
        if (this.onEnd) { const f = this.onEnd; this.onEnd = null; f(); }
      }
    };
    if (Narrator.active()) {
      // With voice: move on only after the voice has finished this step
      if (!this.speech) { this.speech = Narrator.say(this.scene.steps[this.i].text, this.speed, this); this.stepStart = performance.now(); }
      const sp = this.speech;
      sp.then(kind => {
        if (sp !== this.speech || !this.playing || st.dead) return;
        let wait = 700 / this.speed;
        if (kind !== 'end') {          // voice failed → give normal reading time instead of rushing
          const plain = this.scene.steps[this.i].text.replace(/<[^>]+>/g, '');
          wait = Math.max(wait, (1600 + plain.length * 38) / this.speed - (performance.now() - this.stepStart));
        }
        this.timer = setTimeout(advance, wait);
      });
    } else {
      const plain = this.scene.steps[this.i].text.replace(/<[^>]+>/g, '');
      this.timer = setTimeout(advance, (1600 + plain.length * 38) / this.speed);
    }
  }
  play() {
    for (const p of ALL_PLAYERS) if (p !== this) p.pause();
    this.playing = true;
    this.updateUI();
    if (this.i === this.last && this.stepDone) this.go(0);
    else if (this.stepDone) this.scheduleNext();
  }
  pause() {
    this.playing = false;
    clearTimeout(this.timer);
    if (Narrator.owner === this) Narrator.stop();
    this.speech = null;
    this.updateUI();
  }
  updateUI() {
    const s = this.scene.steps[this.i];
    this.cap.innerHTML = s.text;
    this.stepno.textContent = `Step ${this.i + 1} / ${this.last + 1}`;
    this.bar.style.width = ((this.i + 1) / (this.last + 1)) * 100 + '%';
    this.playBtn.textContent = this.playing ? '⏸ Pause' : (this.i === this.last && this.stepDone ? '↻ Replay' : '▶ Play');
    this.prevBtn.disabled = this.i === 0;
    this.nextBtn.disabled = this.i === this.last;
    this.root.classList.toggle('playing', this.playing);
    this.dots.forEach((d, k) => { d.className = k < this.i ? 'done' : k === this.i ? 'cur' : ''; });
  }
  /* Play this scene from the start; resolves when it ends. */
  playFromStart() {
    return new Promise(res => {
      this.onEnd = res;
      this.playing = true;
      for (const p of ALL_PLAYERS) if (p !== this) p.pause();
      this.go(0);
      this.updateUI();
    });
  }
}

/* Mount all scenes: <div data-scene="id"></div> */
function mountScenes(scenes) {
  const map = Object.fromEntries(scenes.map(s => [s.id, s]));
  document.querySelectorAll('[data-scene]').forEach(div => {
    const sc = map[div.dataset.scene];
    if (sc) new Player(div, sc);
  });
  // Preview helper: ?step=last shows every scene at its final step
  if (new URLSearchParams(location.search).get('step') === 'last') ALL_PLAYERS.forEach(p => p.go(p.last));
  mountVoiceBar();
  const btn = document.querySelector('.watch-all');
  if (btn) {
    let running = false;
    btn.onclick = async () => {
      if (running) { running = false; ALL_PLAYERS.forEach(p => p.pause()); btn.textContent = '▶ Watch the full lesson (all scenes, auto-play)'; return; }
      running = true;
      btn.textContent = '⏹ Stop full lesson';
      for (const p of ALL_PLAYERS) {
        if (!running) break;
        p.root.scrollIntoView({ behavior: 'smooth', block: 'center' });
        await p.playFromStart();
      }
      running = false;
      btn.textContent = '▶ Watch the full lesson (all scenes, auto-play)';
    };
  }
  // Highlight the table-of-contents entry for the section in view
  const links = [...document.querySelectorAll('.toc a')];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section.block[id]').forEach(s => obs.observe(s));
}

/* Voice settings bar under the "Watch the full lesson" button */
function mountVoiceBar() {
  const anchor = document.querySelector('.lesson-head');
  if (!anchor) return;
  const bar = document.createElement('div');
  bar.className = 'voice-bar';
  if (!Narrator.supported) {
    bar.innerHTML = '🔇 Voice narration is not supported in this browser. Try Microsoft Edge or Google Chrome.';
    anchor.appendChild(bar);
    return;
  }
  bar.innerHTML = `
    <button class="vb-toggle"></button>
    <label>Voice <select class="vb-voice"></select></label>
    <button class="vb-test">▶ Test voice</button>
    <span class="vb-tip">Tip: open in <b>Microsoft Edge</b> for natural Indian-English voices (Neerja / Prabhat).</span>`;
  anchor.appendChild(bar);
  const tog = bar.querySelector('.vb-toggle'), sel = bar.querySelector('.vb-voice');
  const sync = () => {
    tog.textContent = Narrator.on ? '🔊 Voice narration: ON' : '🔇 Voice narration: OFF';
    tog.classList.toggle('off', !Narrator.on);
    const cur = Narrator.pick();
    sel.innerHTML = Narrator.voices.map(v => `<option value="${v.name}">${v.name.replace(/^Microsoft /, '').replace(/ Online \(Natural\)/, ' (natural)')}</option>`).join('')
      || '<option>Default voice</option>';
    if (cur) sel.value = cur.name;
  };
  Narrator.listeners.push(sync);
  sync();
  tog.onclick = () => Narrator.setOn(!Narrator.on);
  sel.onchange = () => Narrator.setVoice(sel.value);
  bar.querySelector('.vb-test').onclick = () => {
    ALL_PLAYERS.forEach(p => p.pause());
    if (!Narrator.on) Narrator.setOn(true);
    Narrator.say('Hello! I will explain each step of this lesson in simple words.', 1);
  };
}

/* Quiz helpers */
function mountQuiz() {
  document.querySelectorAll('.quiz-q[data-answer]').forEach(q => {
    const ans = q.dataset.answer;
    q.querySelectorAll('.opts button').forEach(b => {
      b.onclick = () => {
        q.querySelectorAll('.opts button').forEach(x => {
          x.disabled = true;
          if (x.dataset.k === ans) x.classList.add('right');
        });
        if (b.dataset.k !== ans) b.classList.add('wrong');
        q.querySelector('.feedback').classList.add('show');
      };
    });
  });
  document.querySelectorAll('.quiz-q.written').forEach(q => {
    const ta = q.querySelector('textarea');
    q.querySelector('.check').onclick = () => {
      if (ta.value.trim().length < 10) { ta.placeholder = 'Write your answer first (at least one sentence), then check.'; ta.focus(); return; }
      q.querySelector('.feedback').classList.add('show');
    };
  });
}
