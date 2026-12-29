/* Lesson 36: Virtualization: VM vs Container: animated scenes
 * No numericals in this lesson. Every fact shown on the stage comes from a page that was opened:
 * OSTEP (VMM appendix), Microsoft Learn (Hyper-V, WSL 2), IBM, Red Hat, Xen Project, VirtualBox manual,
 * Docker docs (containers, images, security), man7.org (namespaces, cgroups, PID namespaces), AWS EC2 docs, kubernetes.io.
 * Sizes and start-up times are shown only as relative ("smaller", "faster"), except Docker's own phrase "about a second".
 */
const L36_C = { hw: '#475569', hyp: '#b45309', host: '#0369a1', guest: '#6d28d9', app: '#15803d', lib: '#0f766e', eng: '#1d4ed8' };

function l36Show(s, ids) { ids.forEach(i => s.show(i)); }
function l36Hide(s, ids) { ids.forEach(i => s.hide(i)); }

const SCENES = [

/* ---------------------------------------------------------------- */
{
  id: 'why',
  title: 'Why virtualization: one physical machine, many operating systems',
  build(s) {
    s.tag('title', 400, 24, 'Why virtualization? One physical machine, many operating systems', 'title');
    s.tag('recall', 400, 66, 'Lesson 1: the OS shares ONE computer between many apps', 'plain');
    [['s1', 170, 'Server 1: Windows\npayroll app'], ['s2', 400, 'Server 2: Linux\nwebsite'], ['s3', 630, 'Server 3: Linux\ndatabase']]
      .forEach(([id, x, lb]) => s.node(id, x, 140, '🖥️', lb, { w: 96, h: 64, iconSize: 30 }));
    [170, 400, 630].forEach((x, i) => s.tag('idle' + i, x, 250, '😴 mostly idle', 'note'));
    s.tag('prob', 400, 310, '3 machines to buy, power and manage, but each one is mostly idle', 'bad');

    [[187, 'VM 1', 'Payroll app', 'Guest OS: Windows'], [400, 'VM 2', 'Website', 'Guest OS: Linux'], [613, 'VM 3', 'Database', 'Guest OS: Linux']]
      .forEach(([x, t, app, os], i) => {
        s.area('vm' + i, x, 175, 200, 160, t, '');
        s.bar('a' + i, x, 150, 170, 34, app, L36_C.app);
        s.bar('o' + i, x, 205, 170, 34, os, L36_C.guest);
      });
    s.bar('hyp', 400, 290, 626, 40, 'Hypervisor (virtual machine monitor)', L36_C.hyp);
    s.bar('hw', 400, 340, 626, 40, 'ONE physical machine: CPU, RAM, disk, network', L36_C.hw);
    s.tag('illus', 400, 62, 'Each OS thinks it controls the machine. The hypervisor really does.', 'note');
    s.tag('osfor', 400, 395, '"An operating system for operating systems" (OSTEP)', 'good');
    s.tag('sum', 400, 62, 'Virtualization = many VMs on one physical machine', 'big');
    s.tag('ben', 400, 395, 'Fewer servers · run another OS · test many OS versions · a crash stays inside its VM', 'good');
  },
  steps: [
    { text: 'Recall Lesson 1. The operating system shares one computer between many apps. Now look at a company that runs three services on <b>three separate servers</b>: one Windows server and two Linux servers.',
      run(s) { l36Show(s, ['title', 'recall', 's1', 's2', 's3']); } },
    { text: 'Each server runs only one service, so it is <b>mostly idle</b>. Yet all three must be bought, powered and managed. That is wasteful.',
      run(s) { l36Show(s, ['idle0', 'idle1', 'idle2', 'prob']); } },
    { text: 'The idea of <b>virtualization</b>: run all three on <b>one</b> physical machine. Each service gets its own <b>virtual machine</b>, which is a computer made of software.',
      run(s) {
        l36Hide(s, ['recall', 's1', 's2', 's3', 'idle0', 'idle1', 'idle2', 'prob']);
        l36Show(s, ['hw', 'vm0', 'vm1', 'vm2', 'a0', 'a1', 'a2']);
      } },
    { text: 'Each virtual machine runs its <b>own full operating system</b>, called the <b>guest OS</b>. Here, one Windows and two Linux.',
      run(s) { l36Show(s, ['o0', 'o1', 'o2']); } },
    { text: 'Under them sits the <b>hypervisor</b>, also called the virtual machine monitor. It creates the virtual machines and shares the real CPU, memory and disk between them. Each OS thinks it controls the machine, but the hypervisor really does.',
      run(s) { s.show('hyp'); s.show('illus'); s.hl('hyp'); } },
    { text: 'So the hypervisor does for whole operating systems what an operating system does for apps. The free textbook OSTEP calls it an operating system for operating systems.',
      run(s) { s.show('osfor'); } },
    { text: 'Why do this? Fewer servers and lower cost. You can run another OS, like Linux on a Windows laptop. You can test on many OS versions. And if one virtual machine crashes or gets a virus, the others are safe.',
      run(s) { s.hl('hyp', false); l36Hide(s, ['illus', 'osfor']); s.show('sum'); s.show('ben'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'hypervisor',
  title: 'Type 1 vs Type 2 hypervisor: where does the hypervisor run?',
  build(s) {
    s.tag('title', 400, 22, 'Type 1 vs Type 2: where does the hypervisor itself run?', 'title');
    s.area('L', 200, 225, 370, 310, 'TYPE 1: BARE-METAL (NATIVE)', '');
    s.area('R', 600, 225, 370, 310, 'TYPE 2: HOSTED', '');
    // Type 1 stack
    s.tag('lex', 200, 116, 'e.g. VMware ESXi, Hyper-V, KVM, Xen', 'note');
    s.bar('lvm1', 130, 175, 130, 40, 'VM 1', L36_C.guest);
    s.bar('lvm2', 270, 175, 130, 40, 'VM 2', L36_C.guest);
    s.bar('lhyp', 200, 240, 330, 44, 'Type 1 hypervisor', L36_C.hyp);
    s.bar('lhw', 200, 305, 330, 44, 'Hardware', L36_C.hw);
    s.tag('lnote', 200, 355, 'Runs directly on the hardware · data centres, cloud', 'plain');
    // Type 2 stack
    s.tag('rex', 600, 116, 'e.g. Oracle VirtualBox, VMware Workstation', 'note');
    s.bar('rvm1', 610, 162, 90, 34, 'VM 1', L36_C.guest);
    s.bar('rvm2', 705, 162, 90, 34, 'VM 2', L36_C.guest);
    s.bar('rapp', 480, 207, 90, 36, 'Chrome', L36_C.app);
    s.bar('rhyp', 655, 207, 200, 36, 'Type 2 hypervisor', L36_C.hyp);
    s.bar('rhost', 600, 255, 330, 40, 'Host OS (e.g. Windows 11)', L36_C.host);
    s.bar('rhw', 600, 305, 330, 44, 'Hardware', L36_C.hw);
    s.tag('rnote', 600, 355, 'Runs as an app on a host OS · laptops, learning', 'plain');
    // bottom line (one at a time)
    s.tag('speed', 400, 402, 'Type 1: usually faster (no extra OS layer) · Type 2: easy on a laptop, usually slower', 'note');
    s.tag('host', 400, 402, 'Host OS = the OS of the physical machine · Guest OS = an OS inside a VM', 'note');
    s.tag('trap', 400, 402, 'Guest OS tries a privileged instruction → trap → the hypervisor handles it', 'note');
    s.tag('sum', 400, 402, 'Type 1 = on the hardware · Type 2 = on a host OS', 'big');
  },
  steps: [
    { text: 'A hypervisor creates and runs virtual machines. But where does the hypervisor itself run? There are <b>two types</b>.',
      run(s) { l36Show(s, ['title', 'L', 'R']); } },
    { text: '<b>Type 1</b>, also called <b>bare-metal</b>. The hypervisor is installed <b>directly on the hardware</b>, with no operating system under it. The virtual machines run on top of it.',
      run(s) { l36Show(s, ['lhw', 'lhyp', 'lvm1', 'lvm2', 'lnote']); } },
    { text: 'Examples of Type 1 are VMware ESXi, Microsoft Hyper-V, KVM and Xen. They are used in data centres and in the cloud.',
      run(s) { s.show('lex'); } },
    { text: '<b>Type 2</b>, also called <b>hosted</b>. First, a normal operating system runs on the hardware, for example Windows 11. The hypervisor is just an <b>app</b> on it, like Chrome, and the virtual machines run inside that app.',
      run(s) { l36Show(s, ['rhw', 'rhost', 'rapp', 'rhyp', 'rvm1', 'rvm2', 'rnote']); } },
    { text: 'Examples of Type 2 are Oracle VirtualBox and VMware Workstation. They are used on laptops, for learning and testing. Because there is an extra OS layer in between, Type 2 is usually slower than Type 1.',
      run(s) { s.show('rex'); s.show('speed'); } },
    { text: 'Two words to know. The <b>host OS</b> is the OS of the physical machine, here Windows 11. A <b>guest OS</b> is an OS running inside a virtual machine.',
      run(s) { s.hide('speed'); s.show('host'); ['rhost', 'rvm1', 'rvm2'].forEach(i => s.hl(i)); } },
    { text: 'How does the hypervisor stay in control? Recall Lesson 3: privileged instructions need kernel mode. A guest OS is not allowed to run them directly. When it tries, the CPU <b>traps</b> into the hypervisor, which does the work safely. Modern Intel and AMD processors have hardware support for this.',
      run(s) { ['rhost', 'rvm1', 'rvm2'].forEach(i => s.hl(i, false)); s.hide('host'); s.show('trap'); s.hl('lhyp'); } },
    { text: 'One honest note: KVM is part of the Linux kernel, so Linux itself becomes the hypervisor, and the line between the types is not always sharp. For exams, call KVM Type 1. Remember: Type 1 runs on the hardware, Type 2 runs on a host OS.',
      run(s) { s.hl('lhyp', false); s.hide('trap'); s.show('sum'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'containers',
  title: 'Containers: isolated apps that share one kernel',
  build(s) {
    s.tag('title', 400, 22, 'Containers: isolated apps that share ONE kernel', 'title');
    s.tag('t1', 400, 58, 'Problem: a whole VM per app is heavy (every VM boots a full OS)', 'bad');
    s.tag('t1b', 400, 58, 'A container = app + its libraries + settings, but NO kernel of its own', 'good');
    s.tag('img', 400, 95, '📦 Web app IMAGE: a read-only package (template)', 'note');
    [[170, 'CONTAINER 1', 'Web app + libraries'], [400, 'CONTAINER 2', 'Web app + libraries'], [630, 'CONTAINER 3', 'Database + libraries']]
      .forEach(([x, t, b], i) => {
        s.area('c' + i, x, 185, 200, 110, t, '');
        s.bar('b' + i, x, 190, 170, 34, b, L36_C.app);
        s.tag('p' + i, x, 222, 'its main process is PID 1', 'plain');
      });
    s.link('l0', [370, 108], [190, 130]);
    s.link('l1', [400, 108], [400, 130]);
    s.bar('eng', 400, 268, 700, 36, 'Container engine (Docker)', L36_C.eng);
    s.bar('ker', 400, 310, 700, 36, 'Host OS: Linux kernel (SHARED by every container)', L36_C.host);
    s.bar('hw', 400, 352, 700, 36, 'Hardware', L36_C.hw);
    s.tag('ns', 400, 58, 'namespaces → what a container can SEE (own process list, network, hostname, files)', 'note');
    s.tag('cg', 400, 95, 'cgroups → how much it can USE (CPU, memory, number of processes, disk I/O)', 'note');
    s.tag('proc', 400, 398, 'Docker docs: a container is "an ordinary process ... that runs in isolation"', 'plain');
    s.tag('shared', 400, 398, 'No guest OS, nothing to boot → Docker docs: starts "in about a second"', 'note');
    s.tag('prog', 400, 398, 'One image → many containers · image : container = program : process (Lesson 7)', 'note');
    s.tag('k8s', 400, 398, 'Docker builds images and runs containers · Kubernetes manages many of them', 'good');
  },
  steps: [
    { text: 'Virtual machines are powerful but heavy: every one boots a whole operating system. Often we only want to run one app, with exactly the libraries it needs, kept apart from other apps.',
      run(s) { l36Show(s, ['title', 't1']); } },
    { text: 'That is a <b>container</b>. It packages the app, its libraries and its settings, but <b>no kernel of its own</b>. Docker\'s docs say a container is an ordinary process that runs in isolation.',
      run(s) { s.hide('t1'); l36Show(s, ['t1b', 'c0', 'c1', 'c2', 'b0', 'b1', 'b2', 'proc']); } },
    { text: 'Underneath, there is no hypervisor and no guest OS. A container engine, like Docker, runs the containers on the host operating system, and every container <b>shares the same host kernel</b>. With nothing to boot, Docker says a container starts in about a second.',
      run(s) { s.hide('proc'); l36Show(s, ['eng', 'ker', 'hw', 'shared']); s.hl('ker'); } },
    { text: 'Where does a container come from? From an <b>image</b>: a read-only package with the OS files, the language runtime, the libraries and the code. An image never changes once it is built, and it is made of layers.',
      run(s) { s.hl('ker', false); s.hide('shared'); s.show('img'); } },
    { text: 'A container is a <b>running copy</b> of an image, and one image can start many containers. Here, one web app image starts two containers. An image is to a container what a program is to a process, from Lesson 7.',
      run(s) { s.show('l0'); s.show('l1'); s.show('prog'); s.hl('b0'); s.hl('b1'); } },
    { text: 'How does Linux keep containers apart? With <b>namespaces</b>. Each container gets its own view: its own process list, network, hostname and files. That is why the main process in each container can be PID 1.',
      run(s) {
        l36Hide(s, ['img', 'l0', 'l1', 'prog', 't1b']); s.hl('b0', false); s.hl('b1', false);
        l36Show(s, ['ns', 'p0', 'p1', 'p2']);
      } },
    { text: 'And with <b>control groups</b>. They limit and monitor how much each container uses: CPU, memory, the number of processes, and disk I/O. So one container cannot eat all the memory.',
      run(s) { s.show('cg'); } },
    { text: 'So, Docker builds images and runs containers. When you have many containers on many machines, a tool called Kubernetes manages them: it starts, restarts and scales them.',
      run(s) { s.show('k8s'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'vm-vs-container',
  title: 'Virtual machine vs container: the most asked comparison',
  build(s) {
    s.tag('title', 400, 22, 'Virtual machine vs container', 'title');
    s.area('L', 200, 200, 380, 300, 'VIRTUAL MACHINES', '');
    s.area('R', 600, 200, 380, 300, 'CONTAINERS', '');
    const LX = [90, 200, 310], RX = [490, 600, 710], AB = ['App A', 'App B', 'App C'];
    LX.forEach((x, i) => {
      s.bar('la' + i, x, 100, 100, 32, AB[i], L36_C.app);
      s.bar('ll' + i, x, 140, 100, 32, 'Libraries', L36_C.lib);
      s.bar('lo' + i, x, 185, 100, 40, 'Guest OS', L36_C.guest);
    });
    s.tag('lk', 200, 225, 'each guest OS has its own kernel', 'plain');
    s.bar('lhyp', 200, 265, 340, 36, 'Hypervisor', L36_C.hyp);
    s.bar('lhw', 200, 310, 340, 36, 'Hardware', L36_C.hw);
    RX.forEach((x, i) => {
      s.bar('ra' + i, x, 100, 100, 32, AB[i], L36_C.app);
      s.bar('rl' + i, x, 140, 100, 32, 'Libraries', L36_C.lib);
    });
    s.tag('rno', 600, 190, 'no guest OS, nothing to boot', 'plain');
    s.bar('rker', 600, 265, 340, 36, 'Host OS kernel (shared)', L36_C.host);
    s.bar('rhw', 600, 310, 340, 36, 'Hardware', L36_C.hw);
    s.tag('fast', 400, 385, 'No guest OS to boot → smaller, starts faster, many more per machine', 'good');
    s.tag('iso', 400, 385, 'Isolation: VMs = hardware boundary (stronger) · containers = shared kernel (weaker)', 'note');
    const rows = [
      ['Virtualises the whole computer', 'An isolated process on the host OS'],
      ['Own full guest OS + own kernel', 'No guest OS: shares the host kernel'],
      ['Slower to start (boots an OS)', 'Starts fast ("about a second")'],
      ['Bigger · fewer per machine', 'Smaller · many per machine'],
      ['Stronger isolation', 'Weaker isolation (shared kernel)'],
      ['Can run a different OS from the host', 'Linux containers need a Linux kernel'],
    ];
    rows.forEach(([m, c], i) => { s.tag('m' + i, 200, 104 + i * 42, m); s.tag('k' + i, 600, 104 + i * 42, c); });
    s.tag('line', 400, 385, 'VM = full OS on a hypervisor · Container = app + libraries on a shared kernel', 'good');
  },
  steps: [
    { text: 'Both virtual machines and containers keep apps apart. Look at what each one carries. On the left, each virtual machine has its app, its libraries, and a full guest OS with its own kernel, on top of a hypervisor.',
      run(s) {
        l36Show(s, ['title', 'L', 'R', 'lk', 'lhyp', 'lhw']);
        [0, 1, 2].forEach(i => l36Show(s, ['la' + i, 'll' + i, 'lo' + i]));
      } },
    { text: 'On the right, each container carries only its app and its libraries. There is no guest OS. All of them share one host kernel.',
      run(s) {
        [0, 1, 2].forEach(i => l36Show(s, ['ra' + i, 'rl' + i]));
        l36Show(s, ['rno', 'rker', 'rhw']); s.hl('rker');
      } },
    { text: 'With no OS to boot, a container is smaller and starts much faster, and one machine can run many more of them.',
      run(s) { s.hl('rker', false); s.show('fast'); } },
    { text: 'The trade-off is <b>isolation</b>. Virtual machines are separated by the hardware boundary that the hypervisor creates. Containers are separated only by the shared kernel, so if that kernel fails, every container on it is affected.',
      run(s) { s.hide('fast'); s.show('iso'); s.hl('lhyp'); s.hl('rker'); } },
    { text: 'Now the comparison table. A virtual machine virtualises the whole computer and has its own guest OS and kernel. A container is an isolated process that shares the host kernel.',
      run(s) {
        s.hl('lhyp', false); s.hl('rker', false);
        l36Hide(s, ['iso', 'lk', 'lhyp', 'lhw', 'rno', 'rker', 'rhw']);
        [0, 1, 2].forEach(i => l36Hide(s, ['la' + i, 'll' + i, 'lo' + i, 'ra' + i, 'rl' + i]));
        l36Show(s, ['m0', 'k0', 'm1', 'k1']);
      } },
    { text: 'A virtual machine is slower to start and bigger, so fewer fit on one machine. A container starts fast and is small, so many fit.',
      run(s) { l36Show(s, ['m2', 'k2', 'm3', 'k3']); } },
    { text: 'A virtual machine has stronger isolation, and it can run a different OS from the host, like Windows on a Linux server. A container has weaker isolation, and a Linux container needs a Linux kernel.',
      run(s) { l36Show(s, ['m4', 'k4', 'm5', 'k5']); } },
    { text: 'Say it like this: a virtual machine is a full OS on a hypervisor; a container is an app with its libraries on a shared kernel. In the cloud, we often run containers inside virtual machines.',
      run(s) { s.show('line'); } },
  ]
},

/* ---------------------------------------------------------------- */
{
  id: 'real-world',
  title: 'Real world: cloud servers, WSL 2 and Docker Desktop',
  build(s) {
    s.tag('title', 400, 22, 'Where you will meet VMs and containers', 'title');
    s.area('L', 200, 185, 380, 250, 'CLOUD SERVER (e.g. AWS)', '');
    s.area('R', 600, 185, 380, 250, 'YOUR WINDOWS LAPTOP', '');
    // cloud side
    s.area('ec2', 200, 160, 340, 110, 'EC2 INSTANCE = A VIRTUAL SERVER (VM)', '');
    s.bar('lin', 200, 195, 300, 30, 'Guest OS (e.g. Linux)', L36_C.guest);
    [['cw', 120, 'web'], ['ca', 200, 'api'], ['cd', 280, 'db']].forEach(([id, x, lb]) => { s.packet(id, '📦 ' + lb, '#4ade80'); s.at(id, [x, 152]); });
    s.bar('lhyp', 200, 247, 340, 32, 'Hypervisor', L36_C.hyp);
    s.bar('lhw', 200, 285, 340, 32, 'Amazon\'s physical server', L36_C.hw);
    // laptop side
    s.area('wsl', 600, 160, 340, 110, 'WSL 2: LIGHTWEIGHT UTILITY VM (HYPER-V)', '');
    s.bar('rk', 600, 195, 300, 30, 'Real Linux kernel (+ Ubuntu)', L36_C.guest);
    [['dw', 540, 'web'], ['dd', 660, 'db']].forEach(([id, x, lb]) => { s.packet(id, '📦 ' + lb, '#4ade80'); s.at(id, [x, 152]); });
    s.bar('rwin', 600, 247, 340, 32, 'Windows 11 (host OS)', L36_C.host);
    s.bar('rhw', 600, 285, 340, 32, 'Laptop hardware', L36_C.hw);
    // notes
    s.tag('aws', 400, 340, 'AWS docs: "An EC2 instance is a virtual server in the AWS Cloud."', 'note');
    s.tag('both', 400, 385, 'Docker docs: "Cloud servers are usually VMs that run many containers each."', 'good');
    s.tag('wslt', 400, 340, 'Microsoft: WSL 2 runs a Linux kernel inside a lightweight utility VM', 'note');
    s.tag('dockd', 400, 385, 'Linux containers need a Linux kernel → Docker Desktop runs them in a small Linux VM', 'good');
    s.tag('k8s', 400, 340, 'Kubernetes: manages many containers across many machines', 'note');
    s.tag('sum', 400, 385, 'VMs give whole operating systems · containers ship apps · used together', 'good');
  },
  steps: [
    { text: 'First, the cloud. When you rent a server from Amazon Web Services, you get an EC2 instance. Amazon\'s own docs call it a virtual server in the AWS Cloud. So it is a virtual machine, running on a hypervisor on Amazon\'s hardware.',
      run(s) { l36Show(s, ['title', 'L', 'lhw', 'lhyp', 'ec2', 'lin', 'aws']); } },
    { text: 'Inside that virtual machine, companies usually run many containers: here a web app, an API and a database. Docker\'s docs say cloud servers are usually virtual machines that run many containers each.',
      run(s) { l36Show(s, ['cw', 'ca', 'cd', 'both']); } },
    { text: 'Now your Windows laptop. With WSL 2, the Windows Subsystem for Linux, you can run Ubuntu. Microsoft says WSL 2 runs a real Linux kernel inside a lightweight utility virtual machine, which it manages for you.',
      run(s) { l36Hide(s, ['aws', 'both']); l36Show(s, ['R', 'rhw', 'rwin', 'wsl', 'rk', 'wslt']); } },
    { text: 'Docker Desktop. Linux containers need a Linux kernel to share, and Windows does not have one. So Docker Desktop runs your Linux containers inside a small Linux virtual machine. On Windows, it can use WSL 2.',
      run(s) { l36Show(s, ['dw', 'dd', 'dockd']); } },
    { text: 'And when there are hundreds of containers on many machines, a tool called Kubernetes manages them: it starts, restarts and scales them.',
      run(s) { s.hide('wslt'); s.show('k8s'); } },
    { text: 'So: virtual machines give you whole operating systems, containers package and ship apps, and in real systems they are often used together.',
      run(s) { s.hide('dockd'); s.show('sum'); } },
  ]
},
];
