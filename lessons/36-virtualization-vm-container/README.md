<!-- Folder: Lesson 36 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. Why virtualization: one physical machine, many operating systems | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#why) |
| 2. Type 1 vs Type 2 hypervisor: where does the hypervisor run? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor) |
| 3. Containers: isolated apps that share one kernel | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers) |
| 4. Virtual machine vs container: the most asked comparison | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences) |
| 5. Real world: cloud servers, WSL 2 and Docker Desktop | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance) |
| 📋 **Question bank: 55 questions** (interview, MCQ, Govt exams) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#practice) |

📄 Text versions: [questions.md](questions.md) (all 55 questions, no answers) · [practice.md](practice.md)

**Lesson notes:** no numericals in this lesson. Every hypervisor classification (ESXi, Hyper-V, KVM, Xen = Type 1; VirtualBox, VMware Workstation = Type 2) was checked on an opened vendor or reference page; KVM's classification is explained honestly (usually Type 1; Wikipedia says the line "is not always clear"). Sizes and start-up times are kept relative, except Docker's own phrase "about a second".

---

# Lesson 36: Virtualization: VM vs Container 🟢 AWARENESS (with 🔴 parts)

> **Quick recall (3 lines):** In **Lesson 1** you saw that the OS is a **resource manager**: it shares one CPU, one RAM and one disk between many apps, and gives each app the feeling that it has the computer to itself. In **Lesson 3** you saw that the **kernel** runs in **kernel mode** (full power) and apps run in **user mode** (no privileged instructions). In **Lesson 7** you saw that a **program** is a file on disk and a **process** is that program running.
>
> **Today's question:** can we go one level lower and share **one physical computer between many whole operating systems**? Yes: that is **virtualization**. And a lighter trick, **containers**, shares one OS kernel between many isolated apps.

## 0. In one line
**Virtualization** lets one physical computer run **many virtual machines (VMs)**, each with its **own full OS**, on top of a **hypervisor**. A **container** is lighter: an **isolated process** that carries the app and its libraries but **shares the host's kernel**.

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning |
|---|---|
| **Physical machine** | The real computer you can touch: real CPU, RAM, disk, network card. |
| **Virtual** | Made by software. It behaves like the real thing, but it is not a separate piece of hardware. |
| **Virtual machine (VM)** | A "computer made of software". It has a virtual CPU, RAM and disk, and runs its **own full OS** (Testbook UGC NET notes: "an emulation of a computer system based on software"). |
| **Hypervisor** (also called **virtual machine monitor, VMM**) | The software (or firmware/hardware) that **creates and runs VMs** and shares the real hardware between them (Wikipedia; Unstop). |
| **Host** | The physical computer the hypervisor runs on. **Host OS** = the OS of that physical computer (VirtualBox manual). |
| **Guest** | A VM running on the host. **Guest OS** = the OS running **inside** the VM (VirtualBox manual). |

### Simple definition
**Virtualization** = running **several operating systems at the same time on one physical machine**, each inside its own virtual machine.

```
   VM 1              VM 2              VM 3
 ┌───────────┐    ┌───────────┐    ┌───────────┐
 │ Payroll   │    │ Website   │    │ Database  │   ← apps
 │ Windows   │    │ Linux     │    │ Linux     │   ← guest OSes
 └───────────┘    └───────────┘    └───────────┘
 ┌───────────────────────────────────────────────┐
 │  HYPERVISOR (virtual machine monitor)         │   ← shares the real hardware
 └───────────────────────────────────────────────┘
 ┌───────────────────────────────────────────────┐
 │  ONE physical machine: CPU, RAM, disk, network│
 └───────────────────────────────────────────────┘
```

**The core idea:** the hypervisor does for whole OSes what the OS does for apps. The free OS textbook **OSTEP** says the monitor "gives the illusion to each running OS that it controls the machine", and calls it "an operating system for operating systems".

---

## 2. Why do we need it? 🟡

| Problem | How virtualization helps |
|---|---|
| A company runs 3 services on 3 separate servers. Each server is **mostly idle**, but all 3 must be bought, powered and managed | Put all 3 as VMs on **one** server: fewer machines, lower cost, easier to manage. OSTEP calls this **server consolidation** |
| You use Windows but need Linux for a college project | Run Linux **inside a VM** on your laptop. No second computer, no reinstall |
| A developer must test an app on many OS versions | Run many VMs with different OS versions on one machine (OSTEP: testing and debugging) |
| One app crashes or gets a virus | The damage stays **inside that VM**: "the problem is confined to that particular VM only" (Testbook UGC NET notes) |

---

## 3. How does it work?

### 3.1 Type 1 vs Type 2 hypervisor 🔴 (most asked part)
The question is simple: **where does the hypervisor itself run?**

```
      TYPE 1 (bare-metal)                 TYPE 2 (hosted)
   ┌──────┐ ┌──────┐                  ┌──────┐ ┌──────┐
   │ VM 1 │ │ VM 2 │                  │ VM 1 │ │ VM 2 │
   └──────┘ └──────┘          ┌──────┐┌──────────────────┐
   ┌────────────────┐         │Chrome││ Type 2 hypervisor│ ← just an app
   │ Type 1         │         └──────┘└──────────────────┘
   │ hypervisor     │         ┌──────────────────────────┐
   └────────────────┘         │ HOST OS (e.g. Windows 11)│
   ┌────────────────┐         └──────────────────────────┘
   │   HARDWARE     │         ┌──────────────────────────┐
   └────────────────┘         │        HARDWARE          │
                              └──────────────────────────┘
```

| Point | Type 1 (bare-metal / native) | Type 2 (hosted) |
|---|---|---|
| Runs on | **Directly on the hardware**, no OS underneath | **On top of a normal OS**, like any other app |
| Speed | Usually faster (no extra OS layer) | Usually slower (extra host OS layer) |
| Typical use | Data centres, company servers, cloud | Your laptop: learning, testing, running another OS |
| Examples | **VMware ESXi**, **Microsoft Hyper-V**, **KVM**, **Xen** | **Oracle VirtualBox**, **VMware Workstation** |

Where each classification comes from (all pages opened):
- **VMware ESXi:** IBM: "a data-center-focused Type 1 or 'bare metal' hypervisor".
- **Hyper-V:** Microsoft Learn: "As a type-1 hypervisor, Hyper-V runs directly on computing hardware." (It is built into Windows Server and Windows 11 Pro, Enterprise and Education.)
- **KVM** (Kernel-based Virtual Machine): Red Hat lists it as type 1; it "is built into the Linux kernel". 🟢 Honest note: Wikipedia says "the distinction between these two types is not always clear": KVM is a kernel module that effectively turns the host Linux into a type-1 hypervisor. For exams, say **Type 1**.
- **Xen:** Xen Project: "An open-source type-1 hypervisor".
- **VirtualBox:** its manual: "a so-called hosted hypervisor, sometimes referred to as a type 2 hypervisor". It "requires an existing OS to be installed".
- **VMware Workstation:** IBM: "VMware Workstation Pro and VMware Fusion Pro include Type 2 hypervisors."

### 3.2 How does the hypervisor keep control? (link to Lesson 3) 🟢
- Remember Lesson 3: privileged instructions (like talking to devices directly) are allowed only in **kernel mode**.
- With virtualization, the **hypervisor** must be the real boss. OSTEP: the guest OS "cannot be allowed to perform privileged instructions, because then it controls the machine rather than the VMM", so the guest OS runs "in some less privileged mode".
- When a guest OS tries a privileged instruction, the CPU **traps** (jumps) into the hypervisor, which does the work safely and returns.
- OSTEP also notes that Intel and AMD CPUs "now include direct support" for virtualization, which makes this easier and faster (**hardware-assisted virtualization**).

### 3.3 Containers 🔴
**The problem:** a VM per app is heavy. Every VM boots a whole OS. Often you only want: "run my app, with exactly the libraries it needs, isolated from other apps."

> **Library** = ready-made code that an app uses (for example the Node.js runtime and packages, or Python packages). "It works on my machine" bugs usually happen because another machine has different library versions.

**A container** packages the **app + its libraries + its settings**, but **no kernel of its own**.
- Docker docs: "A container is an ordinary process on your computer, such as a Node.js server, that runs in isolation." It gets "its own filesystem", "its own view of the system" (its own processes, network and hostname) and "limits you can set" (memory, CPU).
- Docker docs: "every container on a machine shares that machine's kernel. There is no operating system to boot, which is why a container starts in about a second and why one machine can run many of them."

```
 ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
 │ Web app+libs │ │ API + libs   │ │ Database+libs│   ← containers (no guest OS)
 └──────────────┘ └──────────────┘ └──────────────┘
 ┌──────────────────────────────────────────────────┐
 │ Container engine (Docker)                        │
 └──────────────────────────────────────────────────┘
 ┌──────────────────────────────────────────────────┐
 │ HOST OS: Linux kernel  ← SHARED by all containers│
 └──────────────────────────────────────────────────┘
 ┌──────────────────────────────────────────────────┐
 │ HARDWARE                                         │
 └──────────────────────────────────────────────────┘
```

**Docker** = the most popular tool to **build images and run containers**.

**Image vs container (one line each):** 🔴
- **Image** = the package a container starts from. Docker docs: "a package of everything a container needs to start: the operating system files, the language runtime, the app's dependencies and code, and settings such as which command to run." Images are **immutable** (never change once built) and **made of layers**.
- **Container** = a **running, isolated process started from an image**. Docker docs: when a container starts, it uses the image's layers and "adds one thin writable layer of its own on top". One image can start many containers.
- Easy way to remember: **image : container = program : process** (Lesson 7).

### 3.4 Which OS features make containers possible on Linux? 🟡
Two Linux kernel features (both from man7.org, the Linux manual pages):

| Feature | What it does | One-line definition |
|---|---|---|
| **Namespaces** | **Isolation** = what a container can **see** | "A namespace wraps a global system resource in an abstraction that makes it appear to the processes within the namespace that they have their own isolated instance of the global resource." man7 adds: "One use of namespaces is to implement containers." Types include PID, network, mount, UTS (hostname), IPC and user. |
| **Control groups (cgroups)** | **Limits** = how much a container can **use** | "a Linux kernel feature which allow processes to be organized into hierarchical groups whose usage of various types of resources can then be limited and monitored": CPU, memory, number of processes, disk I/O. |

- Docker docs: when you start a container, "behind the scenes Docker creates a set of namespaces and control groups for the container." Namespaces stop a container from seeing other containers' processes; cgroups stop one container from using up all the memory or CPU.
- Example of a namespace: man7 says "processes in different PID namespaces can have the same PID". That is why the main process in **each** container can be **PID 1**.
- 🟢 Link to Lesson 4: Docker's default **seccomp** profile (a Linux kernel feature) "disables around 44 system calls out of 300+" (Docker docs). So a container can also be limited in which **system calls** it may make.

---

## 4. Real-world example 🟡

| Where | What is really happening |
|---|---|
| **Cloud server (AWS EC2)** | You rent an "instance". AWS docs: "An EC2 instance is a virtual server in the AWS Cloud." So it is a **VM** on Amazon's hardware. You pick its OS from a template (an AMI, which packages "the operating system and additional software"). |
| **Containers inside cloud VMs** | Docker docs: "Cloud servers are usually VMs that run many containers each." So companies often use **both** together. |
| **Linux on your Windows laptop (WSL 2)** | Microsoft Learn: WSL 2 "uses ... virtualization technology to run a Linux kernel inside of a lightweight utility virtual machine (VM)". The VM is managed for you; the same page says "WSL 2 is running as a Hyper-V virtual machine". (The older WSL 1 used a "translation layer" instead of a real Linux kernel.) |
| **Docker on a developer laptop** | Linux containers need a **Linux** kernel to share. So on Windows and macOS, Docker Desktop "runs your Linux containers inside a small Linux VM that it manages for you" (Docker docs). On Windows it can use WSL 2. |
| **Many containers on many machines** | **Kubernetes**: "a portable, extensible, open source platform for managing containerized workloads and services" (kubernetes.io). It starts, restarts and scales containers across many machines. |

---

## 5. Practical relevance: why a software engineer cares
- In service companies, cloud and DevOps topics come up in interviews. Deloitte's and Accenture's pages on placementpreparation.io list: "What are Jenkins and Docker, and how are they used in DevOps workflows?" and "What role does Kubernetes play in managing containerized applications?" (**Jenkins** = "The leading open source automation server" (jenkins.io); the Deloitte page says it "automates CI/CD pipelines", meaning it builds, tests and deploys code automatically.)
- **Microservices** = one big app split into small independent services (login, payments, search). Each service usually runs in its **own container**, so it can be updated and scaled alone.
- You write a **Dockerfile**: Docker docs call it "a text document that contains all the commands a user could call on the command line to assemble an image". Build the image once and run the **same image** on your laptop, the test server and production. Because the libraries travel inside the image, "works on my machine" bugs become rare.
- If your project runs on cloud servers such as EC2 instances, those servers are **VMs**, and you will work on them with the Linux commands from Lesson 35.

---

## 6. Important differences

### 6.1 Virtual machine vs container 🔴 (most asked)
| Point | Virtual machine (VM) | Container |
|---|---|---|
| What is virtualised | The **whole computer** (hardware) | Only the **OS view**: it is an isolated process |
| OS per instance | **Own full guest OS + own kernel** | **No guest OS**: **shares the host kernel** |
| Runs on | A **hypervisor** | The host OS kernel, through a container engine (Docker) |
| Start-up time | Slower (must boot a whole OS) | Faster (Docker docs: "about a second") |
| Size | Bigger (a full OS inside) | Smaller (just the app and its files) |
| Isolation | **Stronger**: separated by "the hardware boundary the hypervisor creates" | **Weaker**: "separated by that kernel" (Docker docs) |
| How many per machine | Fewer | Many more |
| Different OS than the host? | **Yes** (a Windows VM on a Linux host) | **No** (Linux containers need a Linux kernel) |
| Typical use | Running different OSes, strong isolation, old apps, testing on many OS versions | Packaging and shipping apps, microservices, cloud-native apps |
| Examples | VirtualBox, VMware, Hyper-V, KVM VMs; an AWS EC2 instance | Docker containers (managed at scale by Kubernetes) |

Sizes and times above are **relative** ("bigger", "faster"). Exact numbers depend on the app and the OS, so don't quote fixed numbers in an interview.

### 6.2 Other pairs that confuse people 🟡
| Pair | Difference |
|---|---|
| **Host OS vs guest OS** | Host = OS of the physical machine; guest = OS inside a VM |
| **Image vs container** | Image = read-only package (template); container = a running instance of it |
| **Virtual machine vs virtual memory** | VM = a whole software computer. **Virtual memory** (Lesson 29) = a memory trick inside **one** OS that lets a process use more memory than RAM. Different ideas, same word "virtual" |
| **A VM vs the "OS as a virtual machine" view** | Lesson 1's GATE corner says the OS itself is sometimes called an "extended machine / virtual machine", because it hides the hardware behind a simpler interface. That is a way of **describing** an OS, not a VM made by a hypervisor |
| **System VM vs process VM** 🎯 | System VM = a whole computer with a guest OS (VirtualBox, Hyper-V). Process VM = runs **one program** in a platform-independent way, e.g. the **Java Virtual Machine (JVM)** (Testbook UGC NET notes) |

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Virtualization lets one physical machine run several virtual machines, each with its own operating system. A hypervisor, also called a virtual machine monitor, creates the VMs and shares the real CPU, memory and disk between them. A container is lighter: it packages an application with its libraries and runs it as an isolated process that shares the host's kernel."

### 🗣️ 30-second answer (VM vs container)
> "A virtual machine virtualizes the hardware. A hypervisor runs on the hardware, as Type 1 like VMware ESXi or Hyper-V, or on top of a host OS, as Type 2 like VirtualBox, and each VM boots its own full guest OS with its own kernel. So VMs are heavier and slower to start, but strongly isolated, and they can run a different OS from the host. A container, like a Docker container, does not have its own OS. It packages the app and its libraries and runs as an isolated process on the host's kernel. Linux makes this possible with namespaces, which isolate what a container can see, and cgroups, which limit how much CPU and memory it can use. So containers are lightweight and start in seconds, but share the kernel, so isolation is weaker. In the cloud, we usually run containers inside VMs."

### ❓ Most asked questions
**Q1. What is virtualization, and how does it benefit operating systems?** (placementpreparation.io freshers list)
Running several OSes at the same time on one physical machine, each in its own VM. Benefits: fewer servers and lower cost, isolation, run another OS without another computer, easy testing on many OS versions.

**Q2. What is a hypervisor in virtualization? / What is a hypervisor, and what are the two types?** (Unstop, Advanced; placementpreparation.io)
Software (or firmware/hardware) that creates and runs VMs and shares the hardware between them; also called a virtual machine monitor. Type 1 runs directly on hardware (ESXi, Hyper-V, KVM, Xen). Type 2 runs on a host OS (VirtualBox, VMware Workstation).

**Q3. What are containers, and how do they differ from virtual machines?** (placementpreparation.io)
A container packages an app with its libraries and runs as an isolated process sharing the host kernel. A VM has a full guest OS with its own kernel. Containers: lighter, faster, weaker isolation. VMs: heavier, slower, stronger isolation.

**Q4. What is Docker? Image vs container?**
Docker is a tool to build images and run containers. Image = immutable, layered package (template). Container = a running isolated instance of an image.

**Q5. Which Linux features make containers possible?**
Namespaces (isolation: own PID list, network, hostname, files) and cgroups (limits on CPU, memory, processes, disk I/O).

**Q6. Host OS vs guest OS?**
Host OS runs on the physical machine; guest OS runs inside a VM.

### 🔁 Follow-up questions interviewers may ask
- **Is a container a lightweight VM?** → Not really. It is an **isolated process** on the host kernel. It has no guest OS and no kernel of its own.
- **Can a Linux container run on Windows?** → Not directly on the Windows kernel. Docker Desktop runs it inside a small Linux VM (on Windows, it can use WSL 2).
- **Can you run containers inside a VM?** → Yes, and that is the usual cloud setup ("Cloud servers are usually VMs that run many containers each").
- **Why are VMs more secure / more isolated?** → Each VM has its own kernel, separated by the hypervisor's hardware boundary. Containers share one kernel, so a problem in that kernel affects all of them (like Lesson 3: a kernel crash brings down everything above it).
- **Is an AWS EC2 instance a VM or a container?** → A VM: AWS calls it "a virtual server".
- **What does Kubernetes do?** → Manages many containers across many machines (starts, restarts, scales them).

### ⚠️ Common mistakes
- "A container has its own OS kernel." ❌ It **shares** the host kernel.
- "VirtualBox is a Type 1 hypervisor." ❌ It is **Type 2** (hosted): it needs an existing OS.
- "Hyper-V is Type 2 because it comes with Windows." ❌ Microsoft calls it a **type-1** hypervisor.
- "Virtual memory and virtual machines are the same." ❌ Different ideas (Lesson 29 vs this lesson).
- "Docker image and container are the same thing." ❌ Image = template; container = running instance.
- Quoting exact sizes or boot times as facts. ❌ Say "smaller" and "faster"; it depends on the app.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- **GATE CS:** virtualization is **not** in the GATE CS operating-system syllabus listed in this course's research (00_RULES.md), and I found no GATE PYQ on it. Skip it for GATE.
- **IBPS SO IT Officer Mains 2023 (held 28 Jan 2024, memory-based paper, Adda247):** "Which primary function of a hypervisor (Virtual Machine Manager) involves ensuring efficient distribution and management of CPU, memory, and storage resources among virtual machines?" → **Resource Allocation**.
- **OSSC CGL 2022 (Testbook):** "In Virtualization, the operating system runs on a ____ instead of being under the direct control of the hardware." → **Hypervisor**.
- **UGC NET CS, June 2026 (Testbook):** the technology that "enables the creation of virtual servers in cloud computing environment" → **Hypervisor**.
- **NIC Scientist B 2020 (Testbook):** "In ___ VMs do not simulate the underlying hardware." → **Para Virtualization**.
- Three words, one line each:
  - **Full virtualization:** the guest OS runs **unmodified**; it doesn't know it is in a VM.
  - **Para-virtualization:** the guest OS is **modified** to cooperate with the hypervisor (OSTEP: "Running a modified OS to run on a VMM is generally called para-virtualization"). OSTEP points to the Xen paper as the classic example.
  - **Hardware-assisted virtualization:** the CPU itself has special support for VMs (Intel and AMD, OSTEP).
- ⚠️ One Testbook explanation for the NIC question says the para-virtualization hypervisor sits "over the host OS". That mixes it up with Type 2. Learn the OSTEP definition above instead.
- GK-style: **Hyper-V** is a **Microsoft** product; **VirtualBox** is **Oracle's**; **ESXi** and **Workstation** are **VMware's**; **KVM** is part of the **Linux** kernel.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/) | Three idle servers become VMs on one machine, Type 1 vs Type 2 stacks, containers on a shared kernel, VM vs container side by side, cloud and laptop examples. |
| [IBM Technology: Virtualization Explained (YouTube)](https://www.youtube.com/watch?v=FZR0rG3HKIk) | Short explainer on what virtualization is. (Video checked: YouTube confirms this title and channel; I did not check every minute of it.) |
| [IBM Technology: What is a Hypervisor? (YouTube)](https://www.youtube.com/watch?v=LMAEbB2a50M) | Short explainer on hypervisors. (Video checked: YouTube confirms this title and channel; I did not check every minute of it.) |
| [IBM Technology: Containers vs VMs: What's the difference? (YouTube)](https://www.youtube.com/watch?v=cjXI-yxqGTI) | Short explainer comparing containers and VMs. (Video checked: YouTube confirms this title and channel; I did not check every minute of it.) |
| [Fireship: Docker in 100 Seconds (YouTube)](https://www.youtube.com/watch?v=Gjnup-PuquQ) | A very short Docker overview. Optional. (Video checked: YouTube confirms this title and channel; I did not check every minute of it.) |
| [Docker docs: What is a container?](https://docs.docker.com/learn/content/what-is-a-container/) | Official beginner guide with a VM vs container diagram and the image explanation. |
| [Microsoft Learn: Comparing WSL versions](https://learn.microsoft.com/en-us/windows/wsl/compare-versions) | How WSL 2 runs a real Linux kernel in a lightweight VM. |

---

## 10. Quick revision
1. **Virtualization** = many OSes on one physical machine, each in a **VM**. The **hypervisor (VMM)** creates the VMs and shares the hardware: "an operating system for operating systems".
2. **Type 1 (bare-metal)** runs on the hardware: **ESXi, Hyper-V, KVM, Xen**. **Type 2 (hosted)** runs on a host OS: **VirtualBox, VMware Workstation**.
3. **Host OS** = the physical machine's OS; **guest OS** = the OS inside a VM.
4. **Container** = app + libraries as an **isolated process** that **shares the host kernel** (no guest OS). **Image** = immutable, layered template; **container** = running instance. Linux makes it possible with **namespaces** (what it sees) and **cgroups** (how much it uses).
5. **VM:** own kernel, stronger isolation, heavier, slower start, any OS. **Container:** shared kernel, weaker isolation, lighter, starts in seconds, same-kernel OS only. **Cloud = containers inside VMs.**

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.

Next: **Lesson 37: Windows vs Linux vs macOS, 32-bit vs 64-bit** 🟢
