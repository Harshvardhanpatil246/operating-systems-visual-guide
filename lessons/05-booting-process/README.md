<!-- Folder: Lesson 5 -->
> ## ▶️ [OPEN THE INTERACTIVE ANIMATED LESSON](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/)
> Every concept below has a step-by-step animation with voice narration that plays like a video (Play / Pause / Prev / Next / Speed).

| 🎬 Animated scene | Direct link |
|---|---|
| 1. What is booting? Why does a computer need it? | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#what) |
| 2. The boot process step by step (power button → login) | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#steps) |
| 3. BIOS vs UEFI | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#bios-uefi) |
| 4. MBR vs GPT | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#mbr-gpt) |
| 5. Real-world example: switching on a Windows laptop | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#example) |
| 6. Cold boot, warm boot, dual boot, safe mode | [▶ Watch](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#types) |
| 📋 **Question bank: 60 questions** (interview, scenario, MCQ, true/false) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/questions.html) |
| ✍️ Practice quiz (interactive) | [Open](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/#practice) |

📄 Text versions: [questions.md](questions.md) (all 60 questions, no answers) · [practice.md](practice.md)

---

# Lesson 5: Booting Process (BIOS / UEFI, Bootloader) 🟡 IMPORTANT

## 0. In one line
**Booting** is the process of **starting a computer and loading the operating system from the disk into RAM**, so the OS can take control.

---

## 1. What is it? 🔴

### Words you need first
| Word | Meaning | Example |
|---|---|---|
| **RAM** (recap, Lesson 1) | Fast working memory. **Volatile**: it loses everything when power goes off | 8 GB RAM |
| **Disk / storage** (recap) | Permanent storage. The OS is installed here | SSD, hard disk |
| **ROM / flash chip** | A memory chip on the motherboard that **keeps its contents without power** | The chip that holds the BIOS/UEFI |
| **Firmware** (recap, Lesson 1) | Software stored permanently in that chip. It is the **first code the CPU runs** at power-on | BIOS, UEFI |
| **Kernel** (recap, Lesson 3) | The core part of the OS that stays in RAM and controls CPU, memory and devices | Linux kernel, Windows kernel |
| **Bootloader** | A small program whose only job is to **load the kernel into RAM and start it** | GRUB (Linux), Windows Boot Manager |
| **POST** | **Power-On Self-Test**: a quick hardware check done by the firmware | "Beep" codes when RAM is missing |

### Simple definition
**Booting** (short for **bootstrapping**) = starting the computer, from pressing the power button until the OS is running and you see the login screen.

### Bootstrap program 🟡 (this term appears in prep lists)
- The **bootstrap program** is the **first small program that runs when the computer is switched on**. It starts the chain that loads the OS.
- It is stored in **ROM / flash** (that is, it is firmware), because RAM is empty at power-on.
- ⚠️ Sources use the word slightly differently: textbooks often mean the **firmware's start-up code**; GeeksforGeeks says "a bootstrap program, also known as a **bootloader**". In an interview, say: *"It is the initial program, stored in firmware, that runs at power-on, initialises the hardware and loads the bootloader / kernel into memory."*
- Why the name? From the phrase "**pull yourself up by your own bootstraps**": a tiny program loads a bigger program, which loads the OS.

---

## 2. Why do we need it? 🔴

The problem at power-on:

```
  Power ON
     │
  RAM  = EMPTY  (volatile, forgot everything)
  Disk = has the OS, but the CPU can't run code directly from the disk
  CPU  = can only run instructions that are in memory
     │
  ❓ So who loads the OS into RAM?
```

**The answer:** the CPU is built to always start by running the **firmware** in the ROM/flash chip. That firmware is the "starter" that begins loading the OS. Without booting, the computer is just hardware with an empty memory.

> Think of it like starting a car: the battery (firmware) starts a small starter motor (bootloader), which starts the big engine (the OS).

---

## 3. How does it work? Step by step 🔴

This is the most asked part of this lesson: **"What happens when you turn on a computer?"**

```
 1. Power on        → power supply gives stable power; CPU wakes up
        │
 2. Firmware runs   → BIOS (older PCs) or UEFI (newer PCs), from ROM/flash
        │
 3. POST            → checks CPU, RAM, keyboard, disk (errors = beeps/messages)
        │
 4. Boot device     → firmware follows the BOOT ORDER (SSD, USB, network...)
        │
 5. Bootloader      → BIOS: code in the MBR (first sector of the disk)
        │             UEFI: a file in the EFI System Partition (ESP)
        │             e.g. GRUB (Linux), Windows Boot Manager (Windows)
        │
 6. Kernel loaded   → bootloader loads the OS kernel into RAM and hands over control
        │
 7. First process   → kernel sets up memory and drivers, then starts
        │             init (usually systemd on modern Linux)
        │
 8. Login screen    → services start (network, sound, display), you log in
```

| Step | Who does it | What happens |
|---|---|---|
| Power on | Power supply, CPU | Stable power reaches the motherboard. The CPU starts at a fixed address that points into the firmware |
| Firmware | BIOS / UEFI | Starts and configures basic hardware |
| POST | Firmware | **Power-On Self-Test**: checks critical hardware. Errors appear on screen or as beep codes |
| Boot device | Firmware | Goes through the saved **boot order** and picks the first bootable device |
| Bootloader | GRUB / Windows Boot Manager | Finds the OS and loads its kernel into RAM |
| Kernel | OS kernel | Takes control: sets up memory, devices, drivers |
| init / systemd | First process in user space | Starts all other services. On Linux, the kernel's last step is to start **init**; modern Linux usually uses **systemd** |
| Login | OS | The login screen appears |

> **Boot order** = a saved list in the firmware settings that says which device to try first (e.g. SSD, then USB). That's why you change the boot order to install Windows from a pen drive.
>
> **Partition** = a separate section of a disk that acts like its own drive (C:, D:). The **EFI System Partition (ESP)** is a small partition that holds bootloader files on UEFI systems (more in 6.2).
>
> **User space** = where normal programs run, outside the kernel (Lesson 3). **init / systemd** is the first program started there.

---

## 4. Real-world example: you switch on your Windows laptop 🔴

```
 Press power button
      │
 UEFI firmware starts → POST checks hardware → laptop maker's LOGO on screen
      │
 UEFI reads boot order → entry 1 = "Windows Boot Manager"
      │                  (a file in the EFI System Partition on the SSD)
      │
 Secure Boot (a UEFI safety check, see 6.1) checks its digital signature → trusted ✅
      │
 Windows Boot Manager (with the Windows loader) loads the Windows KERNEL into RAM
      │
 Kernel starts drivers + services → spinning Windows logo
      │
 🔐 Login screen
```

On a **Linux** laptop the same chain runs, but the bootloader is usually **GRUB** (it can show a menu of kernels/OSes), and the first process is **systemd**.

---

## 5. Practical relevance: why a software engineer cares
- **Installing an OS** (Windows from a pen drive, Ubuntu for practice): you change the **boot order** in the BIOS/UEFI setup.
- **Dual boot** Windows + Linux for development: you need to know what the bootloader (GRUB) and partitions are.
- Some Linux installs need **Secure Boot** settings checked in UEFI.
- **Servers and cloud VMs** also boot: when a VM "doesn't start", logs often show which boot step failed (bootloader, kernel, or a systemd service).
- "Laptop stuck on logo" = firmware/POST or bootloader problem; "Windows crashes after login" = a driver/app problem → **safe mode** helps.

---

## 6. Important differences

### 6.1 BIOS vs UEFI 🔴 (most common comparison in this lesson)
| BIOS (Basic Input/Output System) | UEFI (Unified Extensible Firmware Interface) |
|---|---|
| Older firmware, from early PCs | Modern replacement for BIOS |
| Uses **MBR** disks; finds bootloader code in the first sector | Uses **GPT** disks; loads the bootloader as a **file** from the **EFI System Partition** |
| Cannot boot from disks above about **2 TB** (MBR limit) | Can boot from disks **larger than 2 TB** |
| Text-only setup screen, keyboard | Setup can be **graphical**, may support a mouse |
| Runs in **16-bit** mode; starts hardware slowly | Runs in **32/64-bit** mode; starts hardware faster |
| No Secure Boot | **Secure Boot**: only runs bootloaders with a trusted digital signature |

> **Both are firmware.** Many UEFI systems also have a **CSM (Compatibility Support Module)**, which lets UEFI act like an old BIOS for old systems.

### 6.2 MBR vs GPT 🟡
First, **partition** = a separate section of a disk that acts like its own drive (C:, D:). The **partition table** remembers where each partition starts and ends.

| MBR (Master Boot Record) | GPT (GUID Partition Table) |
|---|---|
| Older style, used with BIOS | Newer style, part of the UEFI standard |
| Stored in the **first sector (512 bytes)** of the disk: boot code + partition table + signature | GPT header + partition table; **backup copy at the end** of the disk |
| Only **4 primary partitions** (more needs an "extended partition" workaround) | Many partitions: **Windows allows 128** |
| Disk size up to **2 TB** | Disks **far larger than 2 TB** |
| If the MBR is damaged, the computer may not boot | Backup table + checksum (a number used to detect damage) make it more reliable |

> GUID = Globally Unique Identifier. A GPT disk also keeps a **protective MBR** at the start so old tools don't think the disk is empty.

### 6.3 Cold boot vs Warm boot 🟡
| Cold boot (hard boot) | Warm boot (soft boot) |
|---|---|
| Starting the computer when it was **completely off** | **Restarting** while power stays on |
| Power button | Restart option (older: Ctrl+Alt+Del) |
| Full start-up from scratch; RAM starts empty | Usually quicker; some hardware checks may be skipped (depends on the machine) |

### 6.4 Firmware vs Bootloader vs Kernel 🟡
| Firmware (BIOS/UEFI) | Bootloader (GRUB, Windows Boot Manager) | Kernel |
|---|---|---|
| In a chip on the motherboard | On the disk (MBR / EFI System Partition) | On the disk, then loaded into RAM |
| Runs first: POST, picks boot device | Runs second: loads the kernel | Runs third: **is** the OS core, stays running |

### 6.5 Two awareness terms 🟢
- **Dual boot** = two operating systems on one computer (e.g. Windows + Linux). The bootloader (e.g. GRUB) shows a **menu** to choose one at start-up.
- **Safe mode** (Windows) = starts Windows "in a basic state, using a limited set of files and drivers" (Microsoft). Used to **troubleshoot**: if the problem disappears in safe mode, a normal driver/app is likely the cause.

---

## 7. Interview preparation 🎯

### ✅ Interview definition: say it like this
> "Booting is the process of starting a computer and loading the operating system into main memory. At power-on, the CPU runs the firmware (BIOS or UEFI) stored in ROM, which performs POST, finds a boot device and starts the bootloader. The bootloader loads the OS kernel into RAM, and the kernel then starts the first process and the rest of the system."

### 🗣️ 30-second answer ("What happens when you switch on a computer?")
> "When I press the power button, the power supply gives stable power and the CPU starts executing the firmware, BIOS on older machines or UEFI on newer ones, which is stored in a ROM or flash chip. The firmware runs POST, the power-on self-test, to check RAM, CPU and disks. Then it checks the boot order and picks a bootable device. On BIOS it runs the bootloader code from the MBR, the first sector of the disk; on UEFI it loads a bootloader file from the EFI system partition. The bootloader, like GRUB or Windows Boot Manager, loads the kernel into RAM. The kernel initialises memory and drivers and starts the first process, init or systemd on Linux, which starts services and finally the login screen."

### ❓ Most asked questions
**Q1. What is booting?**
Starting a computer and loading the OS from disk into RAM so it can take control.

**Q2. What is a bootstrap program?**
The first small program that runs at power-on. It is stored in firmware (ROM/flash), initialises the hardware and starts loading the OS (via the bootloader). Some sources use "bootstrap program" and "bootloader" as the same thing.

**Q3. What are the steps of the boot process?**
Power on → firmware (BIOS/UEFI) → POST → boot device chosen from boot order → bootloader → kernel loaded into RAM → init/systemd → login screen.

**Q4. What is BIOS?**
Basic Input/Output System: older firmware on the motherboard that runs first at power-on, does POST and starts the bootloader.

**Q5. What is the purpose of the Master Boot Record (MBR)?**
It is the first sector (512 bytes) of a disk. It holds the first bootloader code and the partition table, so the computer knows how to start loading the OS. If it is damaged, the computer may not boot.

**Q6. Difference between BIOS and UEFI?**
UEFI is the modern replacement: it uses GPT, boots disks larger than 2 TB, starts faster, can have a graphical setup, and has Secure Boot. BIOS uses MBR, 16-bit mode, text setup.

**Q7. Cold boot vs warm boot?**
Cold boot = start from power off. Warm boot = restart without cutting power.

**Q8. What is POST?**
Power-On Self-Test: the firmware checks critical hardware (CPU, RAM, storage, video) before loading the OS. Errors show as messages or beep codes.

### 🔁 Follow-up questions interviewers may ask
- **Where is the BIOS stored?** → In a ROM chip on the motherboard; modern systems use rewritable flash memory.
- **Why can't the OS just start from RAM?** → RAM is volatile; it is empty at power-on.
- **Name some bootloaders.** → GRUB (Linux), Windows Boot Manager (Windows).
- **What is the first process on Linux?** → init; on most modern distributions it is systemd.
- **What is Secure Boot?** → A UEFI feature that only lets bootloaders with a trusted digital signature run, so malware cannot start before the OS.
- **What is the boot order?** → A saved list in the firmware settings that decides which device (SSD, USB, network) to boot from first.
- **What is safe mode?** → Windows starts with only basic drivers and services, to troubleshoot.

### ⚠️ Common mistakes
- Saying "the OS starts the BIOS". ❌ It's the opposite: **firmware starts first**, then the bootloader, then the OS.
- Saying "the BIOS is part of the OS / stored on the hard disk". ❌ It is **firmware in a chip on the motherboard**.
- Mixing up **MBR** (partition style / first sector) and **BIOS** (firmware). They are different things that are often used together.
- Saying "the bootloader is the kernel". ❌ The bootloader only **loads** the kernel, then hands over control.
- Saying "MBR supports unlimited partitions". ❌ Only **4 primary** partitions, disk up to **2 TB**.

---

## 8. GATE / Govt exam corner 🎯 (read once)
- MBR layout (512 bytes): **446 bytes** bootstrap code + **64 bytes** partition table (4 entries × 16 bytes) + **2-byte signature 0x55AA**.
- The MBR limit of **2 TiB** comes from 32-bit sector addresses × 512-byte sectors.
- A classic BIOS loads the boot sector into memory at address **0x7C00** and jumps to it.
- **Two-stage boot loader**: the first stage is too small to load the OS, so it loads a bigger **second-stage loader** (e.g. GRUB), which loads the kernel.
- Linux uses a temporary **initrd / initramfs** (initial RAM disk) to help the kernel find the real root file system before starting init/systemd.
- The bootstrap program is kept in **ROM / flash memory** (firmware) because RAM is volatile.

---

## 9. Watch it visually
| Resource | What you'll see |
|---|---|
| [▶ Our animated lesson (voiced)](https://harshvardhanpatil246.github.io/operating-systems-visual-guide/lessons/05-booting-process/) | Step-by-step animations of everything above, with narration. |
| [What is Booting? - Windows Boot Process Explained (YouTube, Max's Tech)](https://www.youtube.com/watch?v=WN76aZqggPM) | A video on the steps from the power button to Windows loading. (Video checked: YouTube confirms this title and channel. Its content was not reviewed in detail.) |
| [GeeksforGeeks: What Happens When We Turn on Computer?](https://www.geeksforgeeks.org/operating-systems/what-happens-when-we-turn-on-computer/) | Text: power supply → POST → bootloader (MBR/GPT) → kernel → init/systemd → login. Matches section 3. |
| [GeeksforGeeks: UEFI and how is it different from BIOS](https://www.geeksforgeeks.org/operating-systems/uefiunified-extensible-firmware-interface-and-how-is-it-different-from-bios/) | Text + comparison of BIOS vs UEFI (partitions, Secure Boot, speed, 16-bit vs 32/64-bit). |
| [freeCodeCamp: The Linux Booting Process, 6 Steps](https://www.freecodecamp.org/news/the-linux-booting-process-6-steps-described-in-detail/) | Text + one diagram: BIOS → MBR → GRUB → kernel → init → runlevels (Linux view). Optional. |
| [Microsoft: Windows and GPT FAQ](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq) | Official text on MBR limits, GPT, 128 partitions, protective MBR and the EFI System Partition. Optional. |

---

## 10. Quick revision
1. **Booting** = loading the OS from disk into RAM at power-on. Needed because **RAM is empty** at start.
2. **Chain:** Power → **Firmware (BIOS/UEFI)** → **POST** → boot device → **bootloader** → **kernel** → **init/systemd** → login.
3. **Bootstrap program** = first program at power-on, stored in **ROM/firmware**.
4. **BIOS vs UEFI:** UEFI is modern: GPT, >2 TB, faster, Secure Boot. **MBR vs GPT:** MBR = 512-byte first sector, 4 primary partitions, 2 TB.
5. **Cold boot** = from power off; **warm boot** = restart. **Safe mode** = basic drivers for troubleshooting.

---

## 11. Practice
Open [`practice.md`](practice.md). Write your answers first. Answers are checked after you try.
