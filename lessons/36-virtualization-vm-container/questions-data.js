/* Lesson 36 question bank: Virtualization: VM vs Container.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * No numericals in this lesson. Facts in the answers come from pages that were opened (see questions.html).
 * Exam questions with five options are shown as written questions (the options are copied into the question text).
 */
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q14)';
const SRC_DEL = 'placementpreparation.io: Deloitte interview questions page (Topic 5: Cloud and DevOps)';
const SRC_ACC = 'placementpreparation.io: Accenture interview questions page (Topic 4: Cloud and DevOps)';
const SRC_COG = 'placementpreparation.io: Cognizant GenC interview questions page (Topic 4: Cloud and DevOps)';
const SRC_AC = 'AffairsCloud: "Operating System Questions – Set 13" (a practice set for IBPS SO IT officer; the site\'s own practice questions, not a past paper)';
const QBANK = {
  lesson: 'Lesson 36: Virtualization: VM vs Container',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'why', q: 'What is virtualization, and how does it benefit operating systems?',
        a: 'Virtualization means running several operating systems at the same time on one physical machine, each inside its own virtual machine (VM), on top of a hypervisor. Benefits: fewer physical servers (server consolidation) and lower cost, isolation (a crash or virus stays inside one VM), running another OS without another computer, and easy testing on many OS versions.' },
      { type: 'w', tag: 'verified', src: SRC_UNSTOP, scene: 'hypervisor', q: 'What is a hypervisor in virtualization?',
        a: 'A hypervisor, also called a virtual machine monitor (VMM), is software (or firmware/hardware) that creates and runs virtual machines and shares the real CPU, memory, disk and network between them. It sits between the guest operating systems and the hardware and stays in control of the hardware. Type 1 runs directly on the hardware (e.g. VMware ESXi); Type 2 runs on a host OS (e.g. VirtualBox).' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'hypervisor', q: 'What is a hypervisor, and what are the two types?',
        a: 'Software that creates and manages VMs. Type 1 (bare-metal / native) runs directly on the hardware with no OS below it: VMware ESXi, Microsoft Hyper-V, KVM, Xen; used in data centres and the cloud. Type 2 (hosted) runs as an application on a normal host OS: Oracle VirtualBox, VMware Workstation; used on laptops for learning and testing, usually slower because of the extra OS layer.' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'differences', q: 'What are containers, and how do they differ from virtual machines?',
        a: 'A container packages an app with its libraries and settings and runs it as an isolated process that shares the host OS kernel (Docker docs: "an ordinary process ... that runs in isolation"). A VM contains a full guest OS with its own kernel on a hypervisor. So containers are smaller, start faster (about a second) and many fit on one machine, but their isolation is weaker; VMs are heavier and slower to start, but more strongly isolated and can run a different OS from the host. (Note: the source page says containers run "on any OS"; more exactly, a Linux container needs a Linux kernel.)' },
      { type: 'w', tag: 'core', scene: 'why', q: 'What is a virtual machine (VM)?',
        a: 'A computer made of software: it has a virtual CPU, memory, disk and network card given by the hypervisor, and it runs its own full operating system (the guest OS) and apps, as if it were a separate physical computer.' },
      { type: 'w', tag: 'core', scene: 'hypervisor', q: 'What is a host OS and what is a guest OS?',
        a: 'Host OS: the operating system of the physical computer on which the hypervisor (for example VirtualBox) is installed. Guest OS: the operating system running inside a virtual machine. Example: VirtualBox on Windows 11 running Ubuntu: Windows 11 is the host OS, Ubuntu is the guest OS.' },
      { type: 'w', tag: 'core', scene: 'containers', q: 'What is Docker?',
        a: 'Docker is the most widely used tool to build container images and run containers. You describe the image in a Dockerfile ("a text document that contains all the commands a user could call on the command line to assemble an image", Docker docs), build it once, and run the same image anywhere as containers.' },
      { type: 'w', tag: 'core', scene: 'containers', q: 'What is the difference between a Docker image and a container?',
        a: 'Image: a read-only package with everything a container needs to start (OS files, language runtime, libraries, code, the start command). It is immutable and made of layers. Container: a running, isolated instance started from an image; it adds a thin writable layer on top. One image can start many containers, just as one program can run as many processes (Lesson 7).' },
      { type: 'w', tag: 'core', scene: 'containers', q: 'What are namespaces and cgroups in Linux?',
        a: 'Two Linux kernel features that make containers possible. Namespaces: give a group of processes their own isolated view of a global resource (process IDs, network, mount points/files, hostname, IPC, users), so a container cannot see other containers. Control groups (cgroups): organise processes into groups whose use of resources (CPU, memory, number of processes, disk I/O) can be limited and monitored, so one container cannot use up everything.' },
      { type: 'w', tag: 'verified', src: SRC_DEL + '; also ' + SRC_ACC, scene: 'relevance', q: 'What role does Kubernetes play in managing containerized applications?',
        a: 'Kubernetes is "a portable, extensible, open source platform for managing containerized workloads and services" (kubernetes.io). When an app runs as many containers on many machines, Kubernetes starts them, restarts failed ones and scales them up or down. Docker builds and runs containers; Kubernetes manages many of them. (Fresher-level answer; details are beyond this OS course.)' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'why', q: 'How is a hypervisor similar to an operating system? (Link to Lesson 1)',
        a: 'An OS shares one CPU and memory between many processes and gives each the illusion of its own machine. A hypervisor does the same one level lower: it shares the real hardware between many whole operating systems and gives each OS the illusion that it controls the machine. OSTEP calls it "an operating system for operating systems".' },
      { type: 'w', tag: 'core', scene: 'hypervisor', q: 'How does the hypervisor stop a guest OS from taking over the real hardware? (Link to Lesson 3)',
        a: 'Privileged instructions run only in the most privileged (kernel) mode, and that level belongs to the hypervisor. The guest OS kernel runs at a lower privilege. When it tries a privileged instruction, the CPU traps into the hypervisor, which checks it and does the work safely, then returns. Modern Intel and AMD CPUs have hardware support that makes this faster (hardware-assisted virtualization).' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Why does a container start much faster than a virtual machine?',
        a: 'A VM must boot a whole guest operating system with its own kernel. A container has no guest OS: it is just an isolated process on the already-running host kernel, so there is nothing to boot. Docker docs: "There is no operating system to boot, which is why a container starts in about a second."' },
      { type: 'w', tag: 'core', scene: 'differences', q: 'Why are virtual machines more strongly isolated than containers?',
        a: 'Each VM has its own kernel, and VMs are separated by the hardware boundary that the hypervisor creates. Containers share one host kernel and are separated only by that kernel (namespaces, cgroups). If the shared kernel has a problem, every container on it is affected, just as a kernel crash brings down everything above it (Lesson 3).' },
      { type: 'w', tag: 'new', scene: 'containers', q: 'Your friend says "A container is just a small virtual machine." Is that correct?',
        a: 'Not really. A VM virtualises hardware and boots its own OS kernel. A container is an ordinary process (or group of processes) on the host, isolated by namespaces and limited by cgroups. It has no guest OS and no kernel of its own. It feels like a separate machine, but technically it is an isolated process.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'Virtual memory and virtual machine both use the word "virtual". Are they the same?',
        a: 'No. A virtual machine is a whole computer made of software, running its own OS on a hypervisor. Virtual memory (Lesson 29) is a memory technique inside one OS that gives each process its own large address space, using the disk to extend RAM. Same word, different ideas.' },
      { type: 'w', tag: 'new', scene: 'gate', q: 'Is the Java Virtual Machine (JVM) a virtual machine like VirtualBox?',
        a: 'Not the same kind. VirtualBox gives system VMs: a whole virtual computer that runs a full guest OS. The JVM is a process VM: it runs one program (Java bytecode) in a platform-independent way and exists only while that program runs (Testbook UGC NET notes). Both are called "virtual machines".' },
    ]},

    { title: 'C. Hypervisors: Type 1 vs Type 2', note: 'Know where each one runs, two examples of each, and host vs guest.', qs: [
      { type: 'w', tag: 'core', scene: 'hypervisor', q: 'Compare Type 1 and Type 2 hypervisors.',
        a: 'Type 1 (bare-metal/native): installed directly on the hardware, no OS underneath; usually faster; used in data centres and cloud; ESXi, Hyper-V, KVM, Xen. Type 2 (hosted): runs as an app on a host OS such as Windows or macOS; easier to install on a laptop; usually slower because of the extra OS layer; VirtualBox, VMware Workstation.' },
      { type: 'w', tag: 'new', scene: 'hypervisor', q: 'Classify each as Type 1 or Type 2: VMware ESXi, Microsoft Hyper-V, KVM, Xen, Oracle VirtualBox, VMware Workstation.',
        a: 'Type 1: VMware ESXi (IBM: "Type 1 or bare metal"), Microsoft Hyper-V (Microsoft Learn: "type-1 hypervisor"), KVM (Red Hat lists it as type 1; it is part of the Linux kernel), Xen (Xen Project: "open-source type-1 hypervisor"). Type 2: Oracle VirtualBox (its manual: "hosted hypervisor ... type 2"), VMware Workstation (IBM: includes a Type 2 hypervisor).' },
      { type: 'w', tag: 'new', scene: 'hypervisor', q: 'You install VirtualBox on your Windows 11 laptop and create a VM that runs Ubuntu. Name the host OS, the guest OS and the hypervisor type.',
        a: 'Host OS: Windows 11 (the OS of the physical laptop). Guest OS: Ubuntu (inside the VM). Hypervisor: VirtualBox, a Type 2 (hosted) hypervisor, because it runs as an app on Windows.' },
      { type: 'w', tag: 'new', scene: 'hypervisor', q: 'Is KVM a Type 1 or a Type 2 hypervisor?',
        a: 'Usually classified as Type 1 (Red Hat; VMware\'s hypervisor page lists "Linux KVM" under type 1). KVM is part of the Linux kernel, so Linux itself becomes the hypervisor. Wikipedia notes that "the distinction between these two types is not always clear" for KVM. For exams, answer Type 1.' },
    ]},

    { title: 'D. Containers, Docker and the Linux features behind them', note: 'Images, containers, namespaces, cgroups and the DevOps questions that service companies list.', qs: [
      { type: 'w', tag: 'verified', src: SRC_DEL + '; also ' + SRC_ACC, scene: 'relevance', q: 'What are Jenkins and Docker, and how are they used in DevOps workflows?',
        a: 'Jenkins is "the leading open source automation server" (jenkins.io): it automates CI/CD, i.e. it builds, tests and deploys code automatically on every change. Docker packages the app and its libraries into an image and runs it as containers. Together: Jenkins builds a Docker image from the code, tests it, and deploys the same image to test and production servers, so every environment runs exactly the same thing. (Fresher-level answer.)' },
      { type: 'w', tag: 'verified', src: SRC_COG, scene: 'relevance', q: 'How do you implement microservices using Docker and Kubernetes?',
        a: 'Split the app into small independent services (for example login, payments, search). Write a Dockerfile for each service and build one image per service. Run each service as one or more containers. Kubernetes runs these containers across many machines, restarts failed ones and scales each service up or down on its own. (Fresher-level answer; this is a cloud/DevOps topic built on the OS ideas in this lesson.)' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'relevance', q: 'What are microservices, and how are they related to operating systems?',
        a: 'Microservices = an application built as many small, independent services that talk over the network. Each service usually runs in its own container. The OS is involved because containers are OS processes isolated by kernel features (namespaces, cgroups), and the OS handles their networking (the source page: the OS manages "the underlying containers and network communication").' },
      { type: 'w', tag: 'core', scene: 'containers', q: 'Which Linux kernel features make containers possible?',
        a: 'Namespaces (isolation: each container gets its own view of process IDs, network, mount points/files, hostname, IPC, users) and control groups, cgroups (limits and monitoring of CPU, memory, number of processes, disk I/O). Docker docs: "behind the scenes Docker creates a set of namespaces and control groups for the container."' },
      { type: 'w', tag: 'new', scene: 'containers', q: 'Two different containers both show their main process as PID 1. How is that possible?',
        a: 'Each container has its own PID namespace. man7: "processes in different PID namespaces can have the same PID", and the first process in a new PID namespace gets PID 1. The host still sees them with different, ordinary PIDs.' },
      { type: 'w', tag: 'new', scene: 'containers', q: 'One container has a memory leak and starts slowing down the other containers on the same server. Which kernel feature should be used, and how does it help?',
        a: 'Control groups (cgroups). Put a memory limit (and if needed a CPU limit) on the container. The kernel then stops that container from using more than its share, so the others keep running. Docker docs: cgroups "help prevent one container from exhausting resources".' },
      { type: 'w', tag: 'new', scene: 'containers', q: 'Lesson 4 said containers can be limited in the system calls they make. How does Docker do it?',
        a: 'With seccomp ("Secure computing mode", a Linux kernel feature). Docker\'s default seccomp profile "disables around 44 system calls out of 300+" (Docker docs), so a process inside a container cannot use those kernel services at all.' },
      { type: 'w', tag: 'new', scene: 'containers', q: 'Why do Docker images solve the "it works on my machine" problem?',
        a: 'The image carries the app together with its exact runtime and library versions and settings. The same immutable image runs on the developer laptop, the test server and production, so all of them use the same files. Only the host kernel is shared, which is why the host must have a compatible (for Linux containers, Linux) kernel.' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'differences', q: 'A bank must run an old Windows-only application on its Linux servers. Container or VM? Why?',
        a: 'A virtual machine. The app needs the Windows OS and kernel. A container shares the host\'s (Linux) kernel, so it cannot provide Windows. A VM can run a full Windows guest OS on a hypervisor on the Linux server.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'A team wants to run 20 copies of the same Node.js web service and start new copies within seconds when traffic grows. Container or VM? Why?',
        a: 'Containers. They are small, start in about a second because there is no OS to boot, and one image can start many identical containers. Kubernetes can add or remove copies automatically.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'A cloud provider runs code from many unrelated customers on the same physical machines. Why does it usually put each customer in a separate VM, even if the customer uses containers?',
        a: 'For stronger isolation. Containers from different customers on one kernel are separated only by that kernel; VMs are separated by the hardware boundary the hypervisor creates. So customers get their own VMs, and they run their containers inside those VMs (Docker docs: "Cloud servers are usually VMs that run many containers each").' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'You start an Amazon EC2 instance. Is it a VM or a container?',
        a: 'A VM. AWS docs: "An EC2 instance is a virtual server in the AWS Cloud." You pick its OS from a template (an AMI), and you can run containers inside it.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'How does WSL 2 let you run Linux on Windows? How is it different from WSL 1?',
        a: 'Microsoft Learn: WSL 2 uses virtualization "to run a Linux kernel inside of a lightweight utility virtual machine (VM)", which Windows manages for you, so it has full system call compatibility. WSL 1 had no real Linux kernel; it used a translation layer that converted Linux system calls.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'Why does Docker Desktop on Windows and macOS need a virtual machine to run Linux containers?',
        a: 'Containers share the host kernel, and Linux containers need a Linux kernel. Windows and macOS do not have one, so Docker Desktop runs the Linux containers inside a small Linux VM that it manages (Docker docs). On Windows it can use WSL 2 for this.' },
    ]},

    { title: 'F. MCQs and True/False (placement test style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'mcq', scene: 'hypervisor', q: 'Which type of hypervisor runs directly on the hardware, without a host operating system?', opts: ['Type 1 (bare-metal)', 'Type 2 (hosted)', 'Both', 'Neither: every hypervisor needs a host OS'], ans: 0,
        a: 'Type 1 is installed directly on the hardware. Type 2 runs as an app on a host OS.' },
      { type: 'mcq', tag: 'mcq', scene: 'hypervisor', q: 'Oracle VirtualBox is an example of a:', opts: ['Type 1 hypervisor', 'Type 2 hypervisor', 'Container engine', 'Guest operating system'], ans: 1,
        a: 'The VirtualBox manual calls it "a so-called hosted hypervisor, sometimes referred to as a type 2 hypervisor". It needs an existing OS.' },
      { type: 'mcq', tag: 'mcq', scene: 'hypervisor', q: 'Which of these is NOT a Type 1 hypervisor?', opts: ['VMware ESXi', 'Microsoft Hyper-V', 'Xen', 'VMware Workstation'], ans: 3,
        a: 'VMware Workstation is a Type 2 (hosted) hypervisor. ESXi, Hyper-V and Xen are Type 1.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Containers running on the same host share the host\'s:', opts: ['Guest operating systems', 'Hypervisor', 'Operating system kernel', 'Virtual CPUs'], ans: 2,
        a: 'Docker docs: "every container on a machine shares that machine\'s kernel."' },
      { type: 'mcq', tag: 'mcq', scene: 'containers', q: 'Which Linux kernel feature limits and monitors how much CPU and memory a group of processes (such as a container) can use?', opts: ['Namespaces', 'Control groups (cgroups)', 'Pipes', 'Semaphores'], ans: 1,
        a: 'cgroups limit and monitor resource usage. Namespaces control what the processes can see.' },
      { type: 'mcq', tag: 'mcq', scene: 'containers', q: 'Which Linux kernel feature gives a container its own view of process IDs, network and hostname?', opts: ['cgroups', 'Namespaces', 'Paging', 'Spooling'], ans: 1,
        a: 'man7: a namespace makes it appear to the processes inside it "that they have their own isolated instance of the global resource".' },
      { type: 'mcq', tag: 'mcq', scene: 'containers', q: 'In Docker, a read-only package from which containers are started is called a(n):', opts: ['Image', 'Volume', 'Hypervisor', 'Kernel module'], ans: 0,
        a: 'An image is the immutable, layered package; a container is a running instance of it.' },
      { type: 'mcq', tag: 'mcq', scene: 'relevance', q: 'WSL 2 runs Linux on Windows by:', opts: ['Translating every Linux system call into a Windows system call', 'Running a real Linux kernel inside a lightweight utility virtual machine', 'Replacing the Windows kernel with Linux', 'Running Linux inside a Docker container on the Windows kernel'], ans: 1,
        a: 'Microsoft Learn: WSL 2 runs "a Linux kernel inside of a lightweight utility virtual machine (VM)". Option (a) describes WSL 1\'s translation layer.' },
      { type: 'mcq', tag: 'mcq', scene: 'relevance', q: 'An Amazon EC2 instance is best described as a:', opts: ['Physical server rented to one customer only', 'Virtual server (virtual machine) in the AWS Cloud', 'Docker image', 'Type 2 hypervisor'], ans: 1,
        a: 'AWS docs: "An EC2 instance is a virtual server in the AWS Cloud."' },
      { type: 'tf', tag: 'mcq', scene: 'differences', q: 'Each Docker container boots its own operating system kernel.', ans: false,
        a: 'False. Containers share the host kernel; that is why they start in about a second.' },
      { type: 'tf', tag: 'mcq', scene: 'hypervisor', q: 'Microsoft Hyper-V is a Type 1 hypervisor.', ans: true,
        a: 'True. Microsoft Learn: "As a type-1 hypervisor, Hyper-V runs directly on computing hardware."' },
      { type: 'tf', tag: 'mcq', scene: 'differences', q: 'A virtual machine can run a different operating system from the host, for example Windows on a Linux server.', ans: true,
        a: 'True. Each VM has its own full guest OS and kernel. A container cannot do this, because it shares the host kernel.' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Government IT exam questions (IBPS SO, OSSC, UGC NET, NIC) copied from pages that show the answer. Virtualization is not in the GATE CS OS syllabus, and no GATE question was found.', qs: [
      { type: 'w', tag: 'verified', src: 'IBPS SO IT Officer Mains 2023 (held 28 January 2024), memory-based paper, Q22 (Adda247 PDF; answer key on the paper: (c))', scene: 'gate', q: 'IBPS SO IT Officer Mains 2023 (memory-based). Which primary function of a hypervisor (Virtual Machine Manager) involves ensuring efficient distribution and management of CPU, memory, and storage resources among virtual machines? (a) Virtual Machine Isolation (b) Hardware Emulation (c) Resource Allocation (d) Network Virtualization (e) Snapshot Management',
        a: '(c) Resource Allocation. Sharing the real CPU, memory and storage between VMs is the hypervisor\'s resource-allocation job, just as an OS allocates resources between processes (Lesson 1).' },
      { type: 'mcq', tag: 'verified', src: 'OSSC CGL 2022 Official Paper (Held on: 18th Oct, Shift 2), Testbook question page (answer: Option 2, Hypervisor; the paper is bilingual, the Odia text next to GPU and SSD is left out)', scene: 'gate', q: 'OSSC CGL 2022. In Virtualization, the operating system runs on a ____________ instead of being under the direct control of the hardware.', opts: ['GPU', 'Hypervisor', 'SSD', 'Docker'], ans: 1,
        a: 'Hypervisor. It sits between the OS and the hardware. Docker is a container tool (it does not run a separate OS), a GPU renders graphics and an SSD is storage.' },
      { type: 'mcq', tag: 'verified', src: 'UGC NET Paper 2: Computer Science and Applications (held 22 Jun 2026, Shift II), Testbook question page (answer: Option 2, Hypervisor)', scene: 'gate', q: 'UGC NET CS, June 2026. Which of the following technologies enables the creation of virtual servers in cloud computing environment?', opts: ['DNS Server', 'Hypervisor', 'Firewall', 'Load Balancer'], ans: 1,
        a: 'Hypervisor. It splits one physical server into many virtual servers (VMs). A DNS server maps names to IP addresses, a firewall filters traffic, a load balancer spreads traffic across servers.' },
      { type: 'mcq', tag: 'verified', src: 'NIC Scientist B Official Paper (held 22 Nov 2020), Testbook question page (answer: Option 1, Para Virtualization)', scene: 'gate', q: 'NIC Scientist B 2020. In _____ VMs do not simulate the underlying hardware.', opts: ['Para Virtualization', 'Full Virtualization', 'Hardware-Assisted Virtualization', 'Network Virtualization'], ans: 0,
        a: 'Para Virtualization. The guest OS is modified to cooperate with the hypervisor instead of seeing a complete simulated machine (OSTEP: "Running a modified OS to run on a VMM is generally called para-virtualization"). In full virtualization the guest runs unmodified. Note: Testbook\'s explanation says the para-virtualization hypervisor is installed "over the host OS"; that mixes it up with Type 2, so use the OSTEP definition.' },
      { type: 'w', tag: 'verified', src: 'Adda247 question page "Hyper-V is a product of which of the following?" (no exam label shown; answer: C. Microsoft)', scene: 'gate', q: 'Hyper-V is a product of which of the following? (A) VMware (B) Oracle (C) Microsoft (D) Red Hat (E) Google',
        a: '(C) Microsoft. Hyper-V is built into Windows Server and Windows (Microsoft Learn). Remember the pairs: VirtualBox: Oracle; ESXi and Workstation: VMware.' },
      { type: 'w', tag: 'verified', src: SRC_AC + ', Q5 (answer: A. Hypervisor)', scene: 'gate', q: 'Which is a computer software, firmware, or hardware, that creates and runs virtual machine? (A) Hypervisor (B) Uninterruptible OS (C) Parser (D) Network OS (E) None of these',
        a: '(A) Hypervisor, also called the virtual machine monitor (VMM).' },
      { type: 'w', tag: 'verified', src: SRC_AC + ', Q3 (answer: A. Guest OS)', scene: 'gate', q: 'Which is a virtual machine (VM) that is installed under the host operating system? (A) Guest OS (B) Network OS (C) Common OS (D) Shared OS (E) None of these',
        a: '(A) Guest OS: the OS that runs inside a VM on the host. (The page says "installed under the host operating system"; it means a VM that runs on top of the host OS.)' },
      { type: 'w', tag: 'gate', scene: 'gate', q: 'In one line each: full virtualization, para-virtualization, hardware-assisted virtualization.',
        a: 'Full virtualization: the guest OS runs unmodified and does not know it is in a VM. Para-virtualization: the guest OS is modified to cooperate with the hypervisor, which can make it nearly as fast as no VM (OSTEP, citing the Xen paper). Hardware-assisted virtualization: the CPU itself has special support for running VMs (Intel and AMD, per OSTEP).' },
    ]},
  ],
};
