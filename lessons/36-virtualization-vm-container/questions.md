# Lesson 36 Question Bank: Virtualization: VM vs Container

> **Questions only, so you can solve them on paper first.** For model answers, open the interactive version: **[▶ Question bank on the website](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/questions.html)**. There, a model answer opens only after you write your own.

Each question links to the animation that explains it. Total: 55 questions.

## A. Definitions: say these in 1–2 lines

The basic interview questions. Know each one in 1–2 lines.

**Q1.** What is virtualization, and how does it benefit operating systems?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#why)</sub>

**Q2.** What is a hypervisor in virtualization?  
<sub>✅ Seen in a prep list · Source: Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q14) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q3.** What is a hypervisor, and what are the two types?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q4.** What are containers, and how do they differ from virtual machines?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q5.** What is a virtual machine (VM)?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#why)</sub>

**Q6.** What is a host OS and what is a guest OS?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q7.** What is Docker?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q8.** What is the difference between a Docker image and a container?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q9.** What are namespaces and cgroups in Linux?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q10.** What role does Kubernetes play in managing containerized applications?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Deloitte interview questions page (Topic 5: Cloud and DevOps); also placementpreparation.io: Accenture interview questions page (Topic 4: Cloud and DevOps) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>


## B. Concepts: the "why" questions

These check whether you really understand, not just memorised.

**Q11.** How is a hypervisor similar to an operating system? (Link to Lesson 1)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#why)</sub>

**Q12.** How does the hypervisor stop a guest OS from taking over the real hardware? (Link to Lesson 3)  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q13.** Why does a container start much faster than a virtual machine?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q14.** Why are virtual machines more strongly isolated than containers?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q15.** Your friend says "A container is just a small virtual machine." Is that correct?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q16.** Virtual memory and virtual machine both use the word "virtual". Are they the same?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q17.** Is the Java Virtual Machine (JVM) a virtual machine like VirtualBox?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>


## C. Hypervisors: Type 1 vs Type 2

Know where each one runs, two examples of each, and host vs guest.

**Q18.** Compare Type 1 and Type 2 hypervisors.  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q19.** Classify each as Type 1 or Type 2: VMware ESXi, Microsoft Hyper-V, KVM, Xen, Oracle VirtualBox, VMware Workstation.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q20.** You install VirtualBox on your Windows 11 laptop and create a VM that runs Ubuntu. Name the host OS, the guest OS and the hypervisor type.  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q21.** Is KVM a Type 1 or a Type 2 hypervisor?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>


## D. Containers, Docker and the Linux features behind them

Images, containers, namespaces, cgroups and the DevOps questions that service companies list.

**Q22.** What are Jenkins and Docker, and how are they used in DevOps workflows?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Deloitte interview questions page (Topic 5: Cloud and DevOps); also placementpreparation.io: Accenture interview questions page (Topic 4: Cloud and DevOps) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q23.** How do you implement microservices using Docker and Kubernetes?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: Cognizant GenC interview questions page (Topic 4: Cloud and DevOps) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q24.** What are microservices, and how are they related to operating systems?  
<sub>✅ Seen in a prep list · Source: placementpreparation.io: "Operating System Interview Questions for Freshers" · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q25.** Which Linux kernel features make containers possible?  
<sub>📚 Core basic · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q26.** Two different containers both show their main process as PID 1. How is that possible?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q27.** One container has a memory leak and starts slowing down the other containers on the same server. Which kernel feature should be used, and how does it help?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q28.** Lesson 4 said containers can be limited in the system calls they make. How does Docker do it?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q29.** Why do Docker images solve the "it works on my machine" problem?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>


## E. Scenarios and follow-up questions

Interviewers ask these after the definition to see if you can apply it.

**Q30.** A bank must run an old Windows-only application on its Linux servers. Container or VM? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q31.** A team wants to run 20 copies of the same Node.js web service and start new copies within seconds when traffic grows. Container or VM? Why?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q32.** A cloud provider runs code from many unrelated customers on the same physical machines. Why does it usually put each customer in a separate VM, even if the customer uses containers?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q33.** You start an Amazon EC2 instance. Is it a VM or a container?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q34.** How does WSL 2 let you run Linux on Windows? How is it different from WSL 1?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q35.** Why does Docker Desktop on Windows and macOS need a virtual machine to run Linux containers?  
<sub>✨ New practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>


## F. MCQs and True/False (placement test style)

Click an option. The correct answer is shown after you choose.

**Q36.** Which type of hypervisor runs directly on the hardware, without a host operating system?  
(a) Type 1 (bare-metal) · (b) Type 2 (hosted) · (c) Both · (d) Neither: every hypervisor needs a host OS  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q37.** Oracle VirtualBox is an example of a:  
(a) Type 1 hypervisor · (b) Type 2 hypervisor · (c) Container engine · (d) Guest operating system  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q38.** Which of these is NOT a Type 1 hypervisor?  
(a) VMware ESXi · (b) Microsoft Hyper-V · (c) Xen · (d) VMware Workstation  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q39.** Containers running on the same host share the host's:  
(a) Guest operating systems · (b) Hypervisor · (c) Operating system kernel · (d) Virtual CPUs  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q40.** Which Linux kernel feature limits and monitors how much CPU and memory a group of processes (such as a container) can use?  
(a) Namespaces · (b) Control groups (cgroups) · (c) Pipes · (d) Semaphores  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q41.** Which Linux kernel feature gives a container its own view of process IDs, network and hostname?  
(a) cgroups · (b) Namespaces · (c) Paging · (d) Spooling  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q42.** In Docker, a read-only package from which containers are started is called a(n):  
(a) Image · (b) Volume · (c) Hypervisor · (d) Kernel module  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#containers)</sub>

**Q43.** WSL 2 runs Linux on Windows by:  
(a) Translating every Linux system call into a Windows system call · (b) Running a real Linux kernel inside a lightweight utility virtual machine · (c) Replacing the Windows kernel with Linux · (d) Running Linux inside a Docker container on the Windows kernel  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q44.** An Amazon EC2 instance is best described as a:  
(a) Physical server rented to one customer only · (b) Virtual server (virtual machine) in the AWS Cloud · (c) Docker image · (d) Type 2 hypervisor  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#relevance)</sub>

**Q45.** Each Docker container boots its own operating system kernel. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>

**Q46.** Microsoft Hyper-V is a Type 1 hypervisor. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#hypervisor)</sub>

**Q47.** A virtual machine can run a different operating system from the host, for example Windows on a Linux server. *(True / False)*  
<sub>📝 MCQ practice · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#differences)</sub>


## G. GATE / Govt corner

Government IT exam questions (IBPS SO, OSSC, UGC NET, NIC) copied from pages that show the answer. Virtualization is not in the GATE CS OS syllabus, and no GATE question was found.

**Q48.** IBPS SO IT Officer Mains 2023 (memory-based). Which primary function of a hypervisor (Virtual Machine Manager) involves ensuring efficient distribution and management of CPU, memory, and storage resources among virtual machines? (a) Virtual Machine Isolation (b) Hardware Emulation (c) Resource Allocation (d) Network Virtualization (e) Snapshot Management  
<sub>✅ Seen in a prep list · Source: IBPS SO IT Officer Mains 2023 (held 28 January 2024), memory-based paper, Q22 (Adda247 PDF; answer key on the paper: (c)) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q49.** OSSC CGL 2022. In Virtualization, the operating system runs on a ____________ instead of being under the direct control of the hardware.  
(a) GPU · (b) Hypervisor · (c) SSD · (d) Docker  
<sub>✅ Seen in a prep list · Source: OSSC CGL 2022 Official Paper (Held on: 18th Oct, Shift 2), Testbook question page (answer: Option 2, Hypervisor; the paper is bilingual, the Odia text next to GPU and SSD is left out) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q50.** UGC NET CS, June 2026. Which of the following technologies enables the creation of virtual servers in cloud computing environment?  
(a) DNS Server · (b) Hypervisor · (c) Firewall · (d) Load Balancer  
<sub>✅ Seen in a prep list · Source: UGC NET Paper 2: Computer Science and Applications (held 22 Jun 2026, Shift II), Testbook question page (answer: Option 2, Hypervisor) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q51.** NIC Scientist B 2020. In _____ VMs do not simulate the underlying hardware.  
(a) Para Virtualization · (b) Full Virtualization · (c) Hardware-Assisted Virtualization · (d) Network Virtualization  
<sub>✅ Seen in a prep list · Source: NIC Scientist B Official Paper (held 22 Nov 2020), Testbook question page (answer: Option 1, Para Virtualization) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q52.** Hyper-V is a product of which of the following? (A) VMware (B) Oracle (C) Microsoft (D) Red Hat (E) Google  
<sub>✅ Seen in a prep list · Source: Adda247 question page "Hyper-V is a product of which of the following?" (no exam label shown; answer: C. Microsoft) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q53.** Which is a computer software, firmware, or hardware, that creates and runs virtual machine? (A) Hypervisor (B) Uninterruptible OS (C) Parser (D) Network OS (E) None of these  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Operating System Questions – Set 13" (a practice set for IBPS SO IT officer; the site's own practice questions, not a past paper), Q5 (answer: A. Hypervisor) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q54.** Which is a virtual machine (VM) that is installed under the host operating system? (A) Guest OS (B) Network OS (C) Common OS (D) Shared OS (E) None of these  
<sub>✅ Seen in a prep list · Source: AffairsCloud: "Operating System Questions – Set 13" (a practice set for IBPS SO IT officer; the site's own practice questions, not a past paper), Q3 (answer: A. Guest OS) · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

**Q55.** In one line each: full virtualization, para-virtualization, hardware-assisted virtualization.  
<sub>🎯 GATE / Govt · [▶ watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/36-virtualization-vm-container/#gate)</sub>

