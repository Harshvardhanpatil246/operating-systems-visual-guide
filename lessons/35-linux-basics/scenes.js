/* Lesson 35: Linux Basics for Interviews: animated scenes
 * Terminal lines are drawn as left-aligned monospace text. Outputs shown are either real
 * (the shell script, grep and sort examples were run in bash 5) or clearly simple examples.
 * Every rwx <-> number conversion shown here was checked with a small script and by hand.
 */
const L35_MONO = "font-family:Consolas,'Courier New',monospace;";
const L35_C = { prompt: '#4ade80', cmd: '#e6e9f5', out: '#9aa4cc', red: '#f87171', amber: '#fbbf24', blue: '#38bdf8', purple: '#a78bfa', green: '#4ade80' };

function l35Show(s, ids) { ids.forEach(i => s.show(i)); }
function l35Hide(s, ids) { ids.forEach(i => s.hide(i)); }

/* A left-aligned terminal line. kind: 'cmd' (green "$ " + white command), 'out' (grey), or a colour. */
function l35Line(s, id, x, y, text, kind = 'cmd', size = 15, prompt = '$ ') {
  const g = el('g', { transform: `translate(${x},${y})` }, s.L.tags);
  const t = el('text', { x: 0, y: 1, 'text-anchor': 'start', style: L35_MONO + `font-size:${size}px;dominant-baseline:middle;white-space:pre;` }, g);
  t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
  if (kind === 'cmd') {
    const a = el('tspan', { style: `fill:${L35_C.prompt};font-weight:700` }, t); a.textContent = prompt;
    const b = el('tspan', { style: `fill:${L35_C.cmd}` }, t); b.textContent = text;
  } else {
    t.style.fill = kind === 'out' ? L35_C.out : kind;
    t.textContent = text;
  }
  s._reg(id, g, x, y);
  return g;
}
/* A centred tag in monospace (with the normal tag box) */
function l35Mono(s, id, x, y, text, cls = '', size = 15) {
  const g = s.tag(id, x, y, text, cls);
  const t = g.querySelector('text');
  t.style.fontFamily = "Consolas,'Courier New',monospace";
  t.style.fontSize = size + 'px';
  t.style.whiteSpace = 'pre';
  t.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve');
  s._fit(g);
  return g;
}
/* Colour the box (and optionally the text) of a tag */
function l35Paint(s, id, color, textToo = false, boxToo = true) {
  const g = s.items[id].g;
  const r = g.querySelector('rect');
  if (r && boxToo) { r.style.stroke = color; r.style.strokeWidth = '2.5'; }
  if (textToo) g.querySelector('text').style.fill = color;
}
async function l35Go(s, a, id, to, ms = 800) {
  if (!s.items[id].g.classList.contains('on')) { s.at(id, to); s.show(id); return; }
  await s.move(id, [s.p(id), to], ms, a);
}

const SCENES = [

/* ---------------------------------------------------------------- 1 */
{
  id: 'linux-kernel',
  title: 'Linux is the kernel; a distribution is the complete OS',
  build(s) {
    s.tag('title', 400, 22, 'Linux = the kernel  ·  a distribution = the complete OS', 'title');
    s.area('dist', 210, 165, 340, 230, 'A DISTRIBUTION (for example Ubuntu)', '');
    s.bar('apps', 210, 100, 300, 40, 'Apps (and an optional desktop GUI)', '#b45309');
    s.bar('tools', 210, 150, 300, 40, 'Tools + package manager', '#15803d');
    s.bar('shell', 210, 200, 300, 40, 'Shell: bash', '#6d28d9');
    s.bar('kern', 210, 250, 300, 40, 'LINUX KERNEL', '#0369a1');
    s.bar('hw', 210, 315, 300, 40, 'Hardware: CPU, RAM, disk', '#334155');
    s.tag('recall', 400, 388, 'Lesson 3: the kernel controls the hardware  ·  the shell takes your commands', 'plain');
    s.tag('k1', 600, 110, 'Strictly, "Linux" = only the kernel', 'note');
    s.tag('k2', 600, 155, 'Written by Linus Torvalds, 1991');
    s.tag('k3', 600, 200, 'A free, open-source clone of Unix');
    s.tag('k4', 600, 245, 'kernel.org: the kernel is "just a component"', 'plain');
    s.tag('d1', 600, 100, 'Ubuntu (Canonical, based on Debian)');
    s.tag('d2', 600, 140, 'Debian');
    s.tag('d3', 600, 180, 'Fedora → CentOS Stream → RHEL (Red Hat)');
    s.tag('d4', 600, 220, 'The old CentOS Linux has ended', 'note');
    s.tag('d5', 600, 260, 'Android phones also use the Linux kernel', 'plain');
    s.tag('w0', 600, 72, 'Why servers and the cloud use Linux', 'plain');
    s.tag('w1', 600, 108, '✔ Free and open source (GPL licence)', 'good');
    s.tag('w2', 600, 146, '✔ Anyone may study, change and share it', 'good');
    s.tag('w3', 600, 184, '✔ Chosen for versatility and security', 'good');
    s.tag('w4', 600, 222, '✔ Runs the top 500 supercomputers', 'good');
    s.tag('w5', 600, 260, '✔ Many users and programs at once', 'good');
    s.tag('w6', 600, 298, '✔ Managed remotely, by text, over SSH', 'good');
    s.node('term', 620, 210, '🖥️', 'Terminal (the window)', { w: 110, h: 70 });
    s.packet('pk', 'ls', L35_C.amber);
    s.packet('pr', 'file list', L35_C.green);
    s.tag('f1', 610, 305, 'Terminal = the window that shows text');
    s.tag('f2', 610, 340, 'Shell (bash) = reads your command');
    s.tag('f3', 610, 375, 'Kernel = does the work (system calls)');
    s.tag('sum', 400, 395, 'Linux = the kernel  ·  a distro = the full OS', 'big');
  },
  steps: [
    { text: 'Recall Lesson 3. At the bottom is the hardware. Above it, the <b>kernel</b> controls that hardware. The <b>shell</b>, like bash, takes your commands. Tools and apps sit on top.',
      run(s) { l35Show(s, ['title', 'hw', 'kern', 'shell', 'tools', 'apps', 'recall']); } },
    { text: 'So what exactly is Linux? Strictly, Linux is only this one layer: the <b>kernel</b>. Linus Torvalds wrote it in 1991, as a free, open-source clone of Unix.',
      run(s) { s.hide('recall'); s.hl('kern'); l35Show(s, ['k1', 'k2', 'k3', 'k4']); } },
    { text: 'But a kernel alone is not something you can use. A <b>distribution</b> packs the kernel with the shell, tools, a package manager and apps, into a complete operating system.',
      run(s) { s.hl('kern', false); l35Hide(s, ['k1', 'k2', 'k3', 'k4']); s.show('dist'); s.hl('dist'); } },
    { text: 'Some distributions: <b>Ubuntu</b>, which is based on Debian. <b>Fedora</b>, CentOS Stream and <b>Red Hat Enterprise Linux</b> form one family. The old CentOS Linux has ended. Android phones also run on the Linux kernel.',
      run(s) { s.hl('dist', false); l35Show(s, ['d1', 'd2', 'd3', 'd4', 'd5']); } },
    { text: 'Why do servers and the cloud use Linux? It is free and open source, so anyone may study, change and share it. It is chosen for its versatility and security, it runs the top 500 supercomputers, it handles many users and programs at once, and you can manage it remotely, by text, over SSH.',
      run(s) { l35Hide(s, ['d1', 'd2', 'd3', 'd4', 'd5']); l35Show(s, ['w0', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6']); } },
    { text: 'How do you use it? You type a command, like ls, in the <b>terminal</b>, which is just a window. The <b>shell</b> reads it and starts the program. The program asks the <b>kernel</b> through system calls, and the result comes back to your screen.',
      async run(s, a) {
        l35Hide(s, ['w0', 'w1', 'w2', 'w3', 'w4', 'w5', 'w6']); s.show('term');
        s.at('pk', [540, 210]); s.show('pk');
        await s.move('pk', [[540, 210], [430, 210], [430, 200], [300, 200]], 800, a);
        s.hl('shell'); await s.wait(300, a);
        await s.move('pk', [[300, 200], [300, 250]], 500, a);
        s.hl('shell', false); s.hl('kern'); await s.wait(300, a);
        s.hide('pk'); s.at('pr', [300, 250]); s.show('pr');
        await s.move('pr', [[300, 250], [430, 250], [430, 140], [620, 140]], 1000, a);
        s.hl('kern', false);
        l35Show(s, ['f1', 'f2', 'f3']);
      } },
    { text: 'So remember: Linux is the kernel. A distribution, like Ubuntu, is the complete operating system. And you talk to it through a shell, in a terminal.',
      run(s) { l35Hide(s, ['f1', 'f2', 'f3']); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- 2 */
{
  id: 'dir-tree',
  title: 'One directory tree, starting at the root: /',
  build(s) {
    s.tag('title', 400, 22, 'Linux has ONE directory tree. It starts at the root: /', 'title');
    l35Mono(s, 'r', 400, 62, '/', 'big', 22);
    const kids = ['bin', 'etc', 'home', 'root', 'tmp', 'usr', 'var', 'dev', 'proc'];
    kids.forEach((k, i) => {
      const x = 60 + i * 85;
      l35Mono(s, 'c-' + k, x, 130, '/' + k, '', 15);
      s.link('lk-' + k, [400, 78], [x, 116]);
    });
    l35Mono(s, 'riya', 230, 198, 'riya/', '', 15);
    s.link('lk-riya', [230, 144], [230, 185]);
    l35Mono(s, 'notes', 150, 265, 'notes.txt', '', 15);
    l35Mono(s, 'proj', 310, 265, 'projects/', '', 15);
    s.link('lk-notes', [215, 211], [160, 252]);
    s.link('lk-proj', [245, 211], [300, 252]);
    l35Mono(s, 'app', 310, 332, 'app.py', '', 15);
    s.link('lk-app', [310, 279], [310, 319]);
    // directory descriptions: two columns
    const L = [['bin', 'essential commands (ls, cp, mkdir)'], ['usr', 'most programs (/usr/bin) and libraries'], ['etc', 'system configuration files'],
      ['home', 'one folder per user (/home/riya)'], ['root', 'home folder of the root user']];
    const R = [['tmp', 'temporary files, may be deleted'], ['var', 'changing data: logs in /var/log'], ['dev', 'device files (disks, terminals)'], ['proc', 'live info on processes and kernel']];
    L.forEach(([k, d], i) => s.tag('d-' + k, 210, 192 + i * 40, '/' + k + ': ' + d));
    R.forEach(([k, d], i) => s.tag('d-' + k, 590, 192 + i * 40, '/' + k + ': ' + d));
    s.tag('mnt', 590, 352, 'Other disks and USB sticks join this same tree', 'plain');
    s.tag('abs', 600, 200, 'Absolute path: /home/riya/projects/app.py', 'note');
    s.tag('abs2', 600, 235, 'Starts with / → works from any folder', 'plain');
    s.tag('you', 345, 198, '📍 you are here', 'good');
    s.tag('rel', 600, 290, 'You are in /home/riya (that is what pwd prints)');
    s.tag('rel2', 600, 325, 'Relative path: projects/app.py', 'note');
    s.tag('rel3', 600, 360, 'No / at the start → starts from where you are', 'plain');
    l35Mono(s, 'dt1', 600, 168, '.   = this folder', '', 15);
    l35Mono(s, 'dt2', 600, 203, '..  = the parent folder (one level up)', '', 15);
    l35Mono(s, 'dt3', 600, 238, '~   = your home folder (/home/riya)', '', 15);
    l35Line(s, 'cdcmd', 470, 318, 'cd ..', 'cmd', 16);
    s.tag('cdres', 600, 355, 'projects → riya: one level up', 'good');
    s.tag('sum', 400, 395, 'Absolute: starts with /  ·  Relative: from where you are', 'big');
  },
  steps: [
    { text: 'Windows has a C drive and a D drive. Linux has just <b>one tree</b> of folders. It starts at the very top, at the <b>root directory</b>, written as a single slash.',
      run(s) {
        l35Show(s, ['title', 'r']);
        ['bin', 'etc', 'home', 'root', 'tmp', 'usr', 'var', 'dev', 'proc'].forEach(k => { s.show('c-' + k); s.show('lk-' + k); });
      } },
    { text: 'Some key folders. The <b>bin</b> folder holds essential commands, like ls and copy. <b>U S R</b> holds most other programs and libraries. <b>E T C</b> holds the system\'s configuration files.',
      run(s) { ['bin', 'usr', 'etc'].forEach(k => { s.show('d-' + k); }); } },
    { text: '<b>home</b> has one folder for each user, like home, slash riya. <b>root</b> is the home folder of the root user, the administrator. The temp folder, <b>T M P</b>, holds temporary files that may be deleted at any time. <b>var</b> holds data that keeps changing, like log files.',
      run(s) { ['home', 'root', 'tmp', 'var'].forEach(k => s.show('d-' + k)); } },
    { text: '<b>dev</b> holds special device files, for disks and terminals. <b>proc</b> shows live information about running processes and the kernel. Other disks and USB sticks are attached somewhere inside this same tree.',
      run(s) { ['dev', 'proc'].forEach(k => s.show('d-' + k)); s.show('mnt'); } },
    { text: 'Now, paths. Riya\'s home folder holds notes dot T X T and a projects folder with app dot P Y. An <b>absolute path</b> starts with a slash, at the root: slash home, slash riya, slash projects, slash app dot P Y. It works from any folder.',
      async run(s, a) {
        ['bin', 'usr', 'etc', 'home', 'root', 'tmp', 'var', 'dev', 'proc'].forEach(k => s.hide('d-' + k)); s.hide('mnt');
        l35Show(s, ['riya', 'notes', 'proj', 'app', 'lk-riya', 'lk-notes', 'lk-proj', 'lk-app']);
        for (const l of ['lk-home', 'lk-riya', 'lk-proj', 'lk-app']) { s.hl(l); await s.wait(300, a); }
        l35Show(s, ['abs', 'abs2']);
      } },
    { text: 'A <b>relative path</b> does not start with a slash. It starts from your current folder. If you are in home slash riya, the same file is simply projects, slash app dot P Y.',
      run(s) {
        ['lk-home', 'lk-riya', 'lk-proj', 'lk-app'].forEach(l => s.hl(l, false));
        s.at('you', [345, 198]); s.show('you');
        s.hl('lk-proj'); s.hl('lk-app');
        l35Show(s, ['rel', 'rel2', 'rel3']);
      } },
    { text: 'Three short symbols. A single <b>dot</b> means this folder. <b>Dot dot</b> means the parent folder, one level up. A <b>tilde</b> means your home folder. So if you are in projects and type C D, dot dot, you go up to riya.',
      async run(s, a) {
        s.hl('lk-proj', false); s.hl('lk-app', false);
        l35Hide(s, ['abs', 'abs2', 'rel', 'rel2', 'rel3']);
        l35Show(s, ['dt1', 'dt2', 'dt3']);
        s.at('you', [430, 272]);
        await s.wait(500, a);
        s.show('cdcmd');
        await s.wait(400, a);
        await s.move('you', [[430, 272], [345, 198]], 900, a);
        s.hl('lk-proj');
        s.show('cdres');
      } },
    { text: 'So: one tree from the root. An absolute path starts with a slash and works from anywhere. A relative path starts from the folder you are in.',
      run(s) { s.hl('lk-proj', false); l35Hide(s, ['cdcmd', 'cdres']); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- 3 */
{
  id: 'terminal',
  title: 'Everyday commands, in a terminal',
  build(s) {
    s.tag('title', 400, 20, 'Everyday Linux commands, in a terminal', 'title');
    s.area('term', 215, 224, 410, 376, 'TERMINAL  (bash)', '');
    const X = 30;
    const groups = {
      an: [['cmd', 'ls -l /home/riya']],
      nv: [['cmd', 'pwd'], ['out', '/home/riya'], ['cmd', 'ls'], ['out', 'notes.txt  projects'], ['cmd', 'cd projects'], ['cmd', 'pwd'], ['out', '/home/riya/projects'], ['cmd', 'ls -a'], ['out', '.  ..  .env  app.py']],
      fl: [['cmd', 'mkdir logs'], ['cmd', 'touch logs/app.log'], ['cmd', 'cp app.py app_backup.py'], ['cmd', 'mv app_backup.py old.py'], ['cmd', 'rm old.py'], ['cmd', 'rm -r logs']],
      vw: [['cmd', 'cat notes.txt'], ['out', 'Buy milk. Revise OS lesson 35.'], ['cmd', 'less big.log'], ['cmd', 'head -n 5 app.log'], ['cmd', 'tail app.log'], ['cmd', 'tail -f app.log']],
      sr: [['cmd', 'grep "ERROR" app.log'], ['out', 'ERROR db timeout'], ['cmd', 'grep -i error app.log'], ['out', 'ERROR db timeout'], ['out', 'error disk'], ['cmd', 'find /home -name "*.py"'], ['out', '/home/riya/projects/app.py']],
      dk: [['cmd', 'df -h'], ['cmd', 'du -sh logs'], ['cmd', 'ping google.com'], ['cmd', 'curl https://example.com'], ['cmd', 'ssh riya@203.0.113.5']],
      hp: [['cmd', 'man chmod'], ['out', 'CHMOD(1)      User Commands'], ['out', 'NAME'], ['out', '   chmod - change file mode bits']],
    };
    s.G = {};
    for (const [k, lines] of Object.entries(groups)) {
      s.G[k] = lines.map((ln, i) => {
        const id = k + i;
        l35Line(s, id, X, 78 + i * (k === 'dk' ? 44 : k === 'fl' ? 44 : 32), ln[1], ln[0]);
        return id;
      });
    }
    const R = 610;
    const tags = {
      an: ['ls = the COMMAND (what to do)', '-l = an OPTION (how: long list)', '/home/riya = the ARGUMENT (on what)'],
      nv: ['pwd = print working directory', 'ls = list files (-l long, -a hidden too)', 'cd = change directory'],
      fl: ['mkdir = make a directory', 'touch = create an empty file', 'cp = copy (cp -r for a folder)', 'mv = move or rename', 'rm = remove a file', 'rm -r = remove a whole folder'],
      vw: ['cat = print the whole file', 'less = one screen at a time (q quits)', 'head = first 10 lines (-n 5: first 5)', 'tail = last 10 lines', 'tail -f = keep showing new lines'],
      sr: ['grep = search INSIDE files for text', '-i = ignore upper / lower case', 'find = search for FILES by name, size…'],
      dk: ['df = free space on each disk', 'du = space used by files and folders', 'ping = can I reach it? (CN Lesson 24)', 'curl = fetch a URL, test an API', 'ssh = secure login to a server'],
      hp: ['man = the manual of any command', 'Press q to quit the manual'],
    };
    s.T = {};
    for (const [k, list] of Object.entries(tags)) {
      s.T[k] = list.map((t, i) => { const id = 't' + k + i; s.tag(id, R, 80 + i * 44, t); return id; });
    }
    s.tag('prompt', R, 230, 'The $ prompt = a normal user, ready for a command', 'plain');
    s.tag('hidden', R, 230, 'Names that start with a dot are hidden', 'plain');
    s.tag('warn', R, 345, '⚠ No recycle bin: rm -rf deletes at once', 'bad');
    s.tag('grepnote', R, 230, 'grep finds lines · find finds files', 'good');
    s.tag('net', R, 300, 'ssh uses port 22 (CN Lesson 5)', 'plain');
    s.tag('groups', R, 200, 'Navigate · Files · View · Search', 'good');
    s.tag('groups2', R, 244, 'Disk · Network · Help', 'good');
  },
  steps: [
    { text: 'Every command line has three parts. The <b>command</b> says what to do, here ls. An <b>option</b>, which starts with a dash, says how: dash L means a long list. The <b>argument</b> says on what: the folder, home slash riya.',
      run(s) { l35Show(s, ['title', 'term', ...s.G.an, ...s.T.an, 'prompt']); } },
    { text: 'Moving around. <b>P W D</b> prints the folder you are in. <b>ls</b> lists the files. <b>C D</b> changes directory. And ls, dash A, also shows hidden files, whose names start with a dot.',
      run(s) { l35Hide(s, [...s.G.an, ...s.T.an, 'prompt']); l35Show(s, [...s.G.nv, ...s.T.nv, 'hidden']); } },
    { text: 'Working with files. <b>mkdir</b> makes a folder. <b>touch</b> creates an empty file. <b>C P</b> copies. <b>M V</b> moves or renames. <b>R M</b> removes. Careful: there is no recycle bin. R M, dash R F, deletes a whole folder at once, without asking.',
      run(s) { l35Hide(s, [...s.G.nv, ...s.T.nv, 'hidden']); l35Show(s, [...s.G.fl, ...s.T.fl]); s.show('warn'); } },
    { text: 'Reading files. <b>cat</b> prints the whole file. <b>less</b> shows one screen at a time, and Q quits. <b>head</b> shows the first ten lines, and <b>tail</b> the last ten. Tail, dash F, keeps showing new lines as they arrive: perfect for watching live logs.',
      run(s) { l35Hide(s, [...s.G.fl, ...s.T.fl, 'warn']); l35Show(s, [...s.G.vw, ...s.T.vw]); } },
    { text: 'Searching. <b>grep</b> searches inside files and prints the matching lines. Dash I ignores upper and lower case. <b>find</b> is different: it searches for the files themselves, by name, size or type.',
      run(s) { l35Hide(s, [...s.G.vw, ...s.T.vw]); l35Show(s, [...s.G.sr, ...s.T.sr, 'grepnote']); } },
    { text: 'Disk and network. <b>D F</b> shows the free space on each disk, and <b>D U</b> shows how much space a folder uses. From the networks course: <b>ping</b> checks if a host is reachable, <b>curl</b> fetches a web address, and SSH logs you in to a remote server, securely.',
      run(s) { l35Hide(s, [...s.G.sr, ...s.T.sr, 'grepnote']); l35Show(s, [...s.G.dk, ...s.T.dk, 'net']); } },
    { text: 'And when you forget an option, type <b>man</b> and the command name. It opens that command\'s manual. Learn the commands in these seven groups: navigate, files, view, search, disk, network and help.',
      run(s) { l35Hide(s, [...s.G.dk, ...s.T.dk, 'net']); l35Show(s, [...s.G.hp, ...s.T.hp, 'groups', 'groups2']); } },
  ]
},

/* ---------------------------------------------------------------- 4 */
{
  id: 'ls-l',
  title: 'Reading one line of ls -l: type and permissions',
  build(s) {
    s.tag('title', 400, 22, 'Reading one line of  ls -l', 'title');
    l35Line(s, 'cmd', 325, 56, 'ls -l deploy.sh', 'cmd', 16);
    const segs = [['sType', '-'], ['sU', 'rwx'], ['sG', 'r-x'], ['sO', 'r--'], ['sL', '1'], ['sOwn', 'riya'], ['sGrp', 'dev'], ['sSz', '2048'], ['sDt', 'Dec 29 10:30'], ['sNm', 'deploy.sh']];
    const ws = segs.map(([id, t]) => { const g = l35Mono(s, id, 0, 100, t, '', 17); return +g.querySelector('rect').getAttribute('width'); });
    const gap = 10;
    let x = 400 - (ws.reduce((p, q) => p + q, 0) + gap * (segs.length - 1)) / 2;
    segs.forEach(([id], i) => { s.at(id, [x + ws[i] / 2, 100]); x += ws[i] + gap; });
    const labels = { sType: 'type', sU: 'user', sG: 'group', sO: 'others', sL: 'links', sOwn: 'owner', sGrp: 'group', sSz: 'size', sDt: 'modified', sNm: 'name' };
    for (const [id, lb] of Object.entries(labels)) s.tag('lb' + id, s.p(id)[0], 138, lb, 'plain');
    l35Paint(s, 'sU', L35_C.blue); l35Paint(s, 'sG', L35_C.purple); l35Paint(s, 'sO', L35_C.amber);
    l35Paint(s, 'lbsU', L35_C.blue, true, false); l35Paint(s, 'lbsG', L35_C.purple, true, false); l35Paint(s, 'lbsO', L35_C.amber, true, false);
    s.tag('t1', 400, 182, 'First character = file type:   -  regular file   ·   d  directory   ·   l  symbolic link', 'note');
    s.tag('ug1', 400, 182, 'Next 9 characters = 3 groups of 3:  user (owner)  ·  group  ·  others', 'note');
    s.tag('ug2', 400, 216, 'Each group always has the same order: r, then w, then x', 'plain');
    s.tag('fh', 230, 252, 'On a FILE', 'title');
    s.tag('fr', 230, 287, 'r = read it (cat)');
    s.tag('fw', 230, 322, 'w = change it');
    s.tag('fx', 230, 357, 'x = run it as a program');
    s.tag('fd', 230, 392, '-  = that permission is not given', 'plain');
    s.tag('dh', 580, 252, 'On a DIRECTORY', 'title');
    s.tag('dr', 580, 287, 'r = list the names inside (ls)');
    s.tag('dw', 580, 322, 'w = create / delete files inside');
    s.tag('dx', 580, 357, 'x = enter it (cd)', 'good');
    s.tag('dec1', 150, 182, 'riya (user): read, write, run');
    s.tag('dec2', 405, 182, 'dev (group): read, run');
    s.tag('dec3', 645, 182, 'others: read only');
    l35Paint(s, 'dec1', L35_C.blue); l35Paint(s, 'dec2', L35_C.purple); l35Paint(s, 'dec3', L35_C.amber);
    s.tag('sc', 580, 392, 'See a folder but cd fails? → no x on it', 'note');
    s.tag('rest', 400, 182, 'Then: number of links · owner · group · size in bytes · last modified · name');
    s.tag('k1', 400, 216, 'The KERNEL checks these bits on every open or run · root (user ID 0) bypasses them', 'good');
  },
  steps: [
    { text: 'Type L S, dash L, to see a long listing. Each file gets one line like this. Let\'s decode it, piece by piece.',
      run(s) { l35Show(s, ['title', 'cmd', 'sType', 'sU', 'sG', 'sO', 'sL', 'sOwn', 'sGrp', 'sSz', 'sDt', 'sNm']); } },
    { text: 'The very first character is the <b>file type</b>. A dash means a regular file. D means a directory, and L means a symbolic link, a shortcut to another file.',
      run(s) { s.show('lbsType'); s.show('t1'); } },
    { text: 'The next nine characters are three groups of three. The first group is for the <b>user</b> who owns the file, the second for the <b>group</b>, and the third for all <b>others</b>. Each group always has the same order: R, then W, then X.',
      run(s) { s.hide('t1'); l35Show(s, ['lbsU', 'lbsG', 'lbsO', 'ug1', 'ug2']); } },
    { text: 'What do the letters mean on a file? <b>R</b> means read it. <b>W</b> means change it. <b>X</b> means run it, as a program or a script. A dash in that place means the permission is not given.',
      run(s) { l35Show(s, ['fh', 'fr', 'fw', 'fx', 'fd']); } },
    { text: 'So let\'s read this line. Riya, the owner, has R W X: read, write and run. The dev group has R, dash, X: read and run. Everyone else has R, dash, dash: read only.',
      run(s) { l35Hide(s, ['ug1', 'ug2']); l35Show(s, ['dec1', 'dec2', 'dec3']); } },
    { text: 'On a <b>directory</b>, the same letters mean slightly different things. R lets you list the names inside. W lets you create or delete files inside. X lets you enter it, with C D. So if you can see a folder but cannot enter it, you are missing X.',
      run(s) { l35Show(s, ['dh', 'dr', 'dw', 'dx', 'sc']); } },
    { text: 'The rest of the line: the number of links, the owner riya, the group dev, the size in bytes, the time it was last modified, and finally the name.',
      run(s) { l35Hide(s, ['dec1', 'dec2', 'dec3']); l35Show(s, ['lbsL', 'lbsOwn', 'lbsGrp', 'lbsSz', 'lbsDt', 'lbsNm', 'rest']); } },
    { text: 'Who enforces all this? The <b>kernel</b> checks these bits every time a process opens or runs a file. Only the root user, with user ID zero, can bypass them.',
      run(s) { s.show('k1'); } },
  ]
},

/* ---------------------------------------------------------------- 5 */
{
  id: 'octal-calc',
  title: 'Permission numbers: r = 4, w = 2, x = 1',
  build(s) {
    s.tag('title', 400, 22, 'Permission numbers: add r = 4, w = 2, x = 1 inside each group', 'title');
    s.tag('v4', 235, 62, 'r = 4', 'good'); s.tag('v2', 345, 62, 'w = 2', 'good'); s.tag('v1', 455, 62, 'x = 1', 'good'); s.tag('v0', 565, 62, '-  = 0');
    s.tag('dir', 400, 96, 'letters → number', 'plain');
    l35Mono(s, 'gU', 250, 132, 'rwx', '', 22); l35Mono(s, 'gG', 400, 132, 'r-x', '', 22); l35Mono(s, 'gO', 550, 132, 'r-x', '', 22);
    l35Paint(s, 'gU', L35_C.blue); l35Paint(s, 'gG', L35_C.purple); l35Paint(s, 'gO', L35_C.amber);
    s.tag('lU', 250, 166, 'user', 'plain'); s.tag('lG', 400, 166, 'group', 'plain'); s.tag('lO', 550, 166, 'others', 'plain');
    s.tag('sU', 250, 205, '4 + 2 + 1 = 7'); s.tag('sG', 400, 205, '4 + 0 + 1 = 5'); s.tag('sO', 550, 205, '4 + 0 + 1 = 5');
    l35Mono(s, 'res', 400, 258, '755', 'big', 26);
    l35Mono(s, 'ans', 400, 305, 'rwxr-xr-x  =  755', 'good', 17);
    s.tag('warn', 400, 350, 'Add INSIDE each group only. Never add across groups.', 'note');
    // common values table (left-aligned rows)
    const rows = [['755  rwxr-xr-x   scripts, programs, folders', L35_C.cmd], ['644  rw-r--r--   normal files', L35_C.cmd], ['700  rwx------   only the owner', L35_C.cmd],
      ['600  rw-------   private files, SSH keys', L35_C.cmd], ['777  rwxrwxrwx   everyone can do everything: avoid!', L35_C.red]];
    rows.forEach(([t, c], i) => l35Line(s, 'c' + i, 175, 112 + i * 40, t, c, 17));
    s.tag('tip', 400, 330, 'Quick: 7 = rwx · 6 = rw- · 5 = r-x · 4 = r-- · 0 = ---', 'note');
    // chmod forms
    const ms = [['chmod 755 deploy.sh', 'number: set all three groups at once'], ['chmod u+x notes.sh', 'u + x: add execute for the user'],
      ['chmod go-w report.txt', 'g, o − w: remove write from group, others'], ['chmod +x script.sh', '+x: add execute (as if a: all)'], ['chmod -R a+x progs', '-R: every file and sub-folder too']];
    ms.forEach(([c, e], i) => { l35Line(s, 'm' + i, 40, 100 + i * 46, c, 'cmd', 15); s.tag('e' + i, 590, 100 + i * 46, e); });
    s.tag('who', 400, 340, 'Who:  u = user  ·  g = group  ·  o = others  ·  a = all', 'plain');
    s.tag('how', 400, 372, 'How:  + add  ·  − remove  ·  = set exactly', 'plain');
    // symbolic worked example
    l35Mono(s, 'w1', 400, 105, 'Start:  644  =  rw-r--r--', '', 17);
    l35Mono(s, 'w2', 400, 155, '$ chmod u+x file', 'note', 17);
    s.tag('w3', 400, 205, 'Only the user part changes:  rw-  plus x  →  rwx');
    l35Mono(s, 'w4', 400, 258, 'rwxr--r--', 'big', 24);
    s.tag('w5', 400, 308, '4+2+1 = 7,  4,  4   →   744', 'good');
    // chown
    l35Mono(s, 'o1', 400, 110, '$ sudo chown riya:dev report.txt', 'note', 17);
    s.tag('o2', 400, 160, 'Owner → riya   ·   group → dev');
    s.tag('o3', 400, 205, 'Only root may change a file\'s owner (that is why we need sudo)', 'plain');
    s.tag('o4', 400, 268, 'chmod = WHAT is allowed  ·  chown = WHO owns it', 'big');
  },
  steps: [
    { text: 'Every permission letter has a value. <b>R is 4</b>, <b>W is 2</b>, <b>X is 1</b>, and a dash is 0. Add the values inside each group of three, and each group becomes one digit.',
      run(s) { l35Show(s, ['title', 'v4', 'v2', 'v1', 'v0']); } },
    { text: 'Example: R W X, R dash X, R dash X. For the user: 4 plus 2 plus 1 is 7. For the group: 4 plus 0 plus 1 is 5. For others: also 5. So the number is <b>7 5 5</b>.',
      async run(s, a) {
        l35Show(s, ['dir', 'gU', 'gG', 'gO', 'lU', 'lG', 'lO']);
        for (const k of ['sU', 'sG', 'sO']) { await s.wait(350, a); s.show(k); }
        await s.wait(350, a); s.show('res'); s.show('ans');
      } },
    { text: 'Now the other way. Take <b>6 4 4</b>. Break each digit into fours, twos and ones. 6 is 4 plus 2, so R W, dash. 4 is just 4, so R, dash, dash. So 6 4 4 is R W dash, R dash dash, R dash dash.',
      async run(s, a) {
        s.setText('dir', 'number → letters');
        s.setText('res', '644');
        l35Hide(s, ['sU', 'sG', 'sO', 'ans']);
        await s.wait(300, a);
        s.setText('sU', '6 = 4 + 2 → rw-'); s.setText('sG', '4 = 4 → r--'); s.setText('sO', '4 = 4 → r--');
        s.setText('gU', 'rw-'); s.setText('gG', 'r--'); s.setText('gO', 'r--');
        for (const k of ['sU', 'sG', 'sO']) { s.show(k); await s.wait(300, a); }
        s.setText('ans', '644  =  rw-r--r--'); s.show('ans');
      } },
    { text: 'One more: R W X, R dash X, dash dash dash. That is 7, then 5, then 0, because a group with no letters is zero. The answer is <b>7 5 0</b>. Never add across the groups.',
      async run(s, a) {
        s.setText('dir', 'letters → number');
        l35Hide(s, ['sU', 'sG', 'sO', 'ans']);
        s.setText('gU', 'rwx'); s.setText('gG', 'r-x'); s.setText('gO', '---');
        s.setText('sU', '4 + 2 + 1 = 7'); s.setText('sG', '4 + 0 + 1 = 5'); s.setText('sO', '0 + 0 + 0 = 0');
        s.setText('res', '750');
        for (const k of ['sU', 'sG', 'sO']) { await s.wait(300, a); s.show(k); }
        s.setText('ans', 'rwxr-x---  =  750'); s.show('ans'); s.show('warn');
      } },
    { text: 'Memorise these. 7 5 5 for scripts and folders. 6 4 4 for normal files. 7 0 0 and 6 0 0 for private things, like an SSH key. And 7 7 7 gives everyone everything, so avoid it.',
      run(s) {
        l35Hide(s, ['dir', 'gU', 'gG', 'gO', 'lU', 'lG', 'lO', 'sU', 'sG', 'sO', 'res', 'ans', 'warn']);
        l35Show(s, ['c0', 'c1', 'c2', 'c3', 'c4', 'tip']);
      } },
    { text: 'The <b>C H mod</b> command changes permissions, in two ways. With a number, like C H mod 7 5 5, you set all three groups at once. With letters: U, G, O or A says who, plus adds, minus removes, and equals sets exactly.',
      run(s) {
        l35Hide(s, ['v4', 'v2', 'v1', 'v0', 'c0', 'c1', 'c2', 'c3', 'c4', 'tip']);
        l35Show(s, ['m0', 'm1', 'm2', 'm3', 'm4', 'e0', 'e1', 'e2', 'e3', 'e4', 'who', 'how']);
      } },
    { text: 'A worked example. A file is 6 4 4: R W dash, R dash dash, R dash dash. C H mod, U plus X, adds execute for the user only. Now it is R W X, R dash dash, R dash dash: 4 plus 2 plus 1, then 4, then 4. That is <b>7 4 4</b>.',
      async run(s, a) {
        l35Hide(s, ['m0', 'm1', 'm2', 'm3', 'm4', 'e0', 'e1', 'e2', 'e3', 'e4', 'who', 'how']);
        s.show('w1'); await s.wait(400, a); s.show('w2'); await s.wait(400, a); s.show('w3'); await s.wait(400, a);
        s.show('w4'); await s.wait(300, a); s.show('w5');
      } },
    { text: '<b>C H own</b> changes the owner and the group. Only root may change a file\'s owner, so we put sudo in front. Remember: C H mod decides what is allowed. C H own decides who owns the file.',
      run(s) { l35Hide(s, ['w1', 'w2', 'w3', 'w4', 'w5']); l35Show(s, ['o1', 'o2', 'o3', 'o4']); } },
  ]
},

/* ---------------------------------------------------------------- 6 */
{
  id: 'pipe-flow',
  title: 'A stuck app: processes, pipes and redirection',
  build(s) {
    s.tag('title', 400, 20, 'The shop app is stuck: processes, pipes and redirection', 'title');
    const X = 40;
    l35Line(s, 'p0', X, 62, 'ps aux');
    l35Line(s, 'p1', X, 92, 'USER   PID  %CPU  COMMAND', 'out');
    l35Line(s, 'p2', X, 118, 'root   900   0.0  sshd', 'out');
    l35Line(s, 'p3', X, 144, 'riya  1234   0.1  bash', 'out');
    l35Line(s, 'p4', X, 170, 'riya  4321  99.0  java -jar shop.jar', 'out');
    s.tag('pe1', 600, 70, 'ps = a snapshot of processes');
    s.tag('pe2', 600, 108, 'each one has a PID (Lesson 7)');
    s.tag('ill', 600, 146, '(a short, made-up example output)', 'plain');
    l35Line(s, 't0', X, 215, 'top');
    s.tag('te1', 600, 205, 'top = a LIVE view that keeps refreshing');
    s.tag('te2', 600, 243, 'PID 4321 is using 99% of the CPU', 'bad');
    // pipe diagram
    l35Line(s, 'q0', X, 62, 'ps aux | grep java');
    s.bar('bA', 120, 190, 160, 50, 'ps aux', '#0369a1');
    s.area('pp', 400, 190, 220, 80, 'PIPE  (inside the kernel)', '');
    s.bar('bB', 680, 190, 160, 50, 'grep java', '#6d28d9');
    s.link('la', [200, 190], [290, 190]);
    s.link('lb', [510, 190], [600, 190]);
    s.tag('so', 245, 160, 'stdout', 'plain'); s.tag('si', 555, 160, 'stdin', 'plain');
    s.packet('k1', 'sshd', '#94a3b8'); s.packet('k2', 'bash', '#94a3b8'); s.packet('k3', 'java', L35_C.amber);
    l35Mono(s, 'go', 560, 275, 'riya  4321  99.0  java -jar shop.jar', 'good', 15);
    s.tag('pn', 400, 330, 'ps writes into the pipe · grep reads from it · both run at the same time (Lesson 12)', 'plain');
    // kill
    l35Line(s, 'kl1', X, 100, 'kill 4321');
    s.tag('ke1', 560, 100, 'sends SIGTERM: "please stop" (it can clean up)');
    l35Line(s, 'kl2', X, 160, 'kill -9 4321');
    s.tag('ke2', 560, 160, 'sends SIGKILL: stops at once, cannot be caught', 'bad');
    s.tag('kn', 400, 225, 'Try plain kill first. A zombie cannot be killed: it is already dead (Lesson 11)', 'plain');
    // background
    l35Line(s, 'bg1', X, 90, './backup.sh &');
    l35Line(s, 'bg2', X, 118, '[1] 25647', 'out');
    s.tag('be1', 560, 90, '& = run in the background: no waiting');
    s.tag('be2', 560, 128, '[1] = job number · 25647 = its PID', 'plain');
    l35Line(s, 'bg3', X, 175, 'jobs');
    l35Line(s, 'bg4', X, 203, '[1]+  Running    ./backup.sh &', 'out');
    s.tag('be3', 560, 189, 'jobs = list background jobs');
    l35Line(s, 'bg5', X, 255, 'fg %1');
    s.tag('be4', 560, 255, 'fg = bring job 1 back to the front');
    // redirection
    l35Line(s, 'r1', X, 90, 'ls > files.txt');
    l35Mono(s, 're1', 560, 90, '>  : output into a file (old contents erased)', '', 14);
    l35Line(s, 'r2', X, 145, 'echo "done" >> log.txt');
    l35Mono(s, 're2', 560, 145, '>> : add to the END of the file', '', 14);
    l35Line(s, 'r3', X, 200, 'sort < names.txt');
    l35Mono(s, 're3', 560, 200, '<  : read the input from a file', '', 14);
    l35Line(s, 'r4', X, 228, 'apple', 'out'); l35Line(s, 'r5', X, 252, 'banana', 'out'); l35Line(s, 'r6', X, 276, 'cherry', 'out');
    s.tag('rn', 560, 255, 'No redirection: keyboard in, screen out', 'plain');
    // combined
    l35Line(s, 'c1', X, 90, 'ps aux | grep java > java.txt', 'cmd', 17);
    l35Mono(s, 'ce1', 400, 150, '|   sends output to another COMMAND', '', 14);
    l35Mono(s, 'ce2', 400, 188, '>   sends output to a FILE  (>> adds to the end)', '', 14);
    l35Mono(s, 'ce3', 400, 226, '<   takes input from a FILE  ·  & runs in the background', '', 14);
    s.tag('sum', 400, 295, 'pipe → a command  ·  > → a file  ·  kill PID → SIGTERM', 'big');
  },
  steps: [
    { text: 'The shop website is slow. First, see what is running. <b>ps aux</b> prints a snapshot of all processes. Each one has a PID, from Lesson 7. The java app is at the bottom.',
      run(s) { l35Show(s, ['title', 'p0', 'p1', 'p2', 'p3', 'p4', 'pe1', 'pe2', 'ill']); } },
    { text: '<b>top</b> shows the same kind of list, but live: it keeps refreshing. Here, the java app with PID 4 3 2 1 is using 99 percent of the CPU.',
      run(s) { l35Show(s, ['t0', 'te1', 'te2']); s.items.p4.g.querySelector('text').style.fill = L35_C.red; } },
    { text: 'To see only that line, use a <b>pipe</b>. The vertical bar sends the output of ps aux into the input of grep java. The two processes run together, joined by a pipe inside the kernel, as in Lesson 12. Grep keeps only the java line.',
      async run(s, a) {
        l35Hide(s, ['p0', 'p1', 'p2', 'p3', 'p4', 'pe1', 'pe2', 'ill', 't0', 'te1', 'te2']);
        l35Show(s, ['q0', 'bA', 'pp', 'bB', 'la', 'lb', 'so', 'si']);
        for (const k of ['k1', 'k2', 'k3']) {
          s.at(k, [200, 200]); s.show(k);
          await s.move(k, [[200, 200], [400, 205], [600, 200]], 700, a);
          if (k !== 'k3') s.hide(k);
        }
        await s.move('k3', [[600, 200], [680, 240]], 400, a);
        s.hide('k3'); s.show('go'); s.show('pn');
      } },
    { text: 'Now stop it. <b>kill</b>, followed by the PID, sends SIGTERM: a polite request to stop, so the program can clean up first. <b>kill dash 9</b> sends SIGKILL, which stops it at once and cannot be caught. Try the polite one first.',
      run(s) {
        l35Hide(s, ['q0', 'bA', 'pp', 'bB', 'la', 'lb', 'so', 'si', 'go', 'pn']);
        l35Show(s, ['kl1', 'ke1', 'kl2', 'ke2', 'kn']);
      } },
    { text: 'To run a long task without waiting, end the command with an <b>ampersand</b>. The shell starts it in the background and gives you the prompt back. It prints the job number and the PID. <b>jobs</b> lists background jobs, and F G brings one back to the front.',
      run(s) {
        l35Hide(s, ['kl1', 'ke1', 'kl2', 'ke2', 'kn']);
        l35Show(s, ['bg1', 'bg2', 'be1', 'be2', 'bg3', 'bg4', 'be3', 'bg5', 'be4']);
      } },
    { text: '<b>Redirection</b> connects a command to a file. One arrow, greater than, writes the output into a file and erases what was there. Two arrows add to the end instead. Less than reads the input from a file, instead of the keyboard.',
      run(s) {
        l35Hide(s, ['bg1', 'bg2', 'be1', 'be2', 'bg3', 'bg4', 'be3', 'bg5', 'be4']);
        l35Show(s, ['r1', 're1', 'r2', 're2', 'r3', 're3', 'r4', 'r5', 'r6', 'rn']);
      } },
    { text: 'Put together: ps aux, pipe, grep java, into java dot T X T. The pipe sends output to another command, and the arrow sends it to a file. That is the whole idea.',
      run(s) {
        l35Hide(s, ['r1', 're1', 'r2', 're2', 'r3', 're3', 'r4', 'r5', 'r6', 'rn']);
        l35Show(s, ['c1', 'ce1', 'ce2', 'ce3', 'sum']);
      } },
  ]
},

/* ---------------------------------------------------------------- 7 */
{
  id: 'first-script',
  title: 'root, sudo and your first shell script',
  build(s) {
    s.tag('title', 400, 20, 'root, sudo, and your first shell script', 'title');
    // root
    l35Line(s, 'u1', 70, 80, 'riya@server:~$', L35_C.green, 18);
    s.tag('ue1', 540, 80, '$  at the end = a normal user');
    l35Line(s, 'u2', 70, 135, 'root@server:~#', L35_C.red, 18);
    s.tag('ue2', 540, 135, '#  at the end = root, the superuser (user ID 0)', 'bad');
    s.tag('rt1', 400, 200, 'root bypasses all file permission checks', 'note');
    s.tag('rt2', 400, 238, 'So one wrong  rm -rf  as root can wreck the whole system', 'plain');
    // sudo
    l35Line(s, 's1', 40, 90, 'mkdir /opt/shop');
    l35Line(s, 's2', 40, 118, '✖ Permission denied', L35_C.red);
    l35Line(s, 's3', 40, 170, 'sudo mkdir /opt/shop');
    l35Line(s, 's4', 40, 198, '(may ask for your password)', 'out');
    l35Line(s, 's5', 40, 226, '✔ folder created', L35_C.green);
    s.tag('se1', 580, 104, 'Normal users cannot write to system folders');
    s.tag('se2', 580, 184, 'sudo = run ONE command as root', 'good');
    s.tag('se3', 580, 222, 'only if the sudoers policy allows you', 'plain');
    s.tag('se4', 400, 300, 'Work as a normal user · use sudo only for the one command that needs it', 'note');
    // the script file
    s.area('fa', 215, 226, 400, 368, 'hello.sh', '');
    const code = [
      ['#!/bin/bash', L35_C.amber, 75], ['# hello.sh: my first script', L35_C.out, 99], ['name="Riya"', L35_C.cmd, 123], ['echo "Hello, $name"', L35_C.cmd, 147],
      ['if [ -f notes.txt ]; then', L35_C.blue, 182], ['  echo "notes.txt found"', L35_C.cmd, 206], ['else', L35_C.blue, 230], ['  echo "notes.txt missing"', L35_C.cmd, 254], ['fi', L35_C.blue, 278],
      ['for f in a.txt b.txt; do', L35_C.purple, 313], ['  echo "Backing up $f"', L35_C.cmd, 337], ['done', L35_C.purple, 361],
    ];
    code.forEach(([t, c, y], i) => {
      const ind = t.match(/^ */)[0].length;
      l35Line(s, 'L' + i, 35 + ind * 8.3, y, t.trim(), c, 15);
    });
    s.tag('e1', 610, 75, '#!  (shebang): run me with /bin/bash', 'note');
    s.tag('e2', 610, 112, '# …  = a comment, ignored by the shell', 'plain');
    s.tag('e3', 610, 149, 'variable: name="Riya" (no spaces), use $name');
    s.tag('e4', 610, 230, 'if [ -f file ]: does that file exist?');
    s.tag('e5', 610, 337, 'for: repeat once for each item in the list');
    // run it
    const XR = 445;
    l35Line(s, 'x1', XR, 75, './hello.sh');
    l35Line(s, 'x2', XR, 103, '✖ Permission denied', L35_C.red);
    l35Line(s, 'x3', XR, 145, 'chmod +x hello.sh');
    l35Line(s, 'x4', XR, 187, './hello.sh');
    l35Line(s, 'x5', XR, 215, 'Hello, Riya', 'out');
    l35Line(s, 'x6', XR, 239, 'notes.txt found', 'out');
    l35Line(s, 'x7', XR, 263, 'Backing up a.txt', 'out');
    l35Line(s, 'x8', XR, 287, 'Backing up b.txt', 'out');
    s.tag('xn', 610, 335, 'No x permission yet → chmod +x adds it', 'note');
    // PATH
    l35Line(s, 'pa1', XR, 75, 'echo $PATH');
    l35Line(s, 'pa2', XR, 103, '/usr/local/bin:/usr/bin:/bin', 'out');
    s.tag('pe1', 610, 150, 'PATH = folders searched for commands');
    s.tag('pe2', 610, 190, 'ls → found as /usr/bin/ls', 'plain');
    s.tag('pe3', 610, 230, './hello.sh has a slash → run directly', 'note');
    s.tag('pe4', 610, 275, 'HOME, USER, PATH = environment variables', 'plain');
    s.tag('pe5', 610, 312, 'export NAME=value → passed to child programs', 'plain');
    // summary
    s.tag('sm1', 610, 120, 'Script = commands in a file (automation)', 'good');
    s.tag('sm2', 610, 165, '#!/bin/bash  ·  chmod +x  ·  ./hello.sh', 'good');
    s.tag('sm3', 610, 210, 'root = user ID 0  ·  sudo = one command as root', 'good');
    s.tag('sm4', 610, 255, 'PATH = where the shell looks for commands', 'good');
  },
  steps: [
    { text: 'Look at the end of the prompt. A dollar sign means you are a normal user. A hash sign means you are <b>root</b>, the superuser, with user ID zero. Root bypasses all file permission checks, so one wrong command as root can damage the whole system.',
      run(s) { l35Show(s, ['title', 'u1', 'ue1', 'u2', 'ue2', 'rt1', 'rt2']); } },
    { text: 'So we work as a normal user, and use <b>sudo</b> only when needed. Making a folder inside slash opt fails: permission denied. With sudo in front, that one command runs as root, if the sudoers policy allows you. It may ask for your password first.',
      run(s) {
        l35Hide(s, ['u1', 'ue1', 'u2', 'ue2', 'rt1', 'rt2']);
        l35Show(s, ['s1', 's2', 'se1', 's3', 's4', 's5', 'se2', 'se3', 'se4']);
      } },
    { text: 'A <b>shell script</b> is a text file of commands that run one after another, to automate a task. The first line, hash bang, slash bin slash bash, is the <b>shebang</b>: it says which program runs the file. A line starting with a hash is a comment. Name equals Riya creates a variable, and dollar name uses it.',
      run(s) {
        l35Hide(s, ['s1', 's2', 'se1', 's3', 's4', 's5', 'se2', 'se3', 'se4']);
        l35Show(s, ['fa', 'L0', 'L1', 'L2', 'L3', 'e1', 'e2', 'e3']);
      } },
    { text: 'Scripts can decide and repeat. The <b>if</b> block checks whether the file notes dot T X T exists. The <b>for</b> loop runs once for each file in the list.',
      run(s) { l35Show(s, ['L4', 'L5', 'L6', 'L7', 'L8', 'e4', 'L9', 'L10', 'L11', 'e5']); } },
    { text: 'Now run it. Dot slash hello dot S H says permission denied, because the file has no execute permission yet. C H mod, plus X, adds it. Run it again, and the output appears.',
      async run(s, a) {
        l35Hide(s, ['e1', 'e2', 'e3', 'e4', 'e5']);
        s.show('x1'); await s.wait(300, a); s.show('x2'); s.show('xn'); await s.wait(500, a);
        s.show('x3'); await s.wait(400, a); s.show('x4'); await s.wait(300, a);
        for (const k of ['x5', 'x6', 'x7', 'x8']) { s.show(k); await s.wait(200, a); }
      } },
    { text: 'Why do we type dot slash? For a plain name like ls, the shell searches the folders listed in the <b>PATH</b> variable, and finds it in slash U S R, slash bin. A name with a slash, like dot slash hello dot S H, is run straight from that place. PATH, HOME and USER are environment variables.',
      run(s) {
        l35Hide(s, ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7', 'x8', 'xn']);
        l35Show(s, ['pa1', 'pa2', 'pe1', 'pe2', 'pe3', 'pe4', 'pe5']);
      } },
    { text: 'Remember: a script is commands in a file. Start it with the shebang, give it execute permission with C H mod plus X, and run it with dot slash. Root is user ID zero, and sudo runs one command as root.',
      run(s) {
        l35Hide(s, ['pa1', 'pa2', 'pe1', 'pe2', 'pe3', 'pe4', 'pe5']);
        l35Show(s, ['sm1', 'sm2', 'sm3', 'sm4']);
      } },
  ]
},
];
