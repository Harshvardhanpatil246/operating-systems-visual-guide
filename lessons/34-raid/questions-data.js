/* Lesson 34 question bank: RAID Levels.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page): N = number of disks, B = size of one disk.
 *   RAID 0 = N × B · RAID 1 = B (same copy on every disk) · RAID 5 = (N − 1) × B · RAID 6 = (N − 2) × B · RAID 10 = (N ÷ 2) × B
 * Every numerical answer (capacities, XOR parity blocks) was checked with a small script and by hand.
 * Five-option pages (Adda247) are shown with four options here because the bank shows (a)–(d); the dropped option is named in src.
 */
const SRC_UNSTOP = 'Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q7)';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions" (Q19)';
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers" (Q35)';
const SRC_ADDA = 'Adda247 question page (Operating Systems, Storage Management; an IBPS-style 5-option practice question; the page does not name an exam)';
const SRC_TB = 'Testbook question page';
const QBANK = {
  lesson: 'Lesson 34: RAID Levels',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UNSTOP, scene: 'what', q: 'How does a RAID system work in an OS?',
        a: 'RAID groups several physical disks into one logical unit that the OS sees as a single drive. A RAID controller (hardware) or OS software decides which real disk each block goes to. Depending on the level it improves performance, redundancy or both: RAID 0 stripes data across disks for speed, RAID 1 mirrors data for redundancy, and RAID 5 and RAID 6 combine striping with parity, giving redundancy with less wasted space. Servers and data centers use it for reliability and less downtime.' },
      { type: 'w', tag: 'verified', src: SRC_PP, scene: 'levels', q: 'What is RAID, and what are its different levels?',
        a: 'RAID (Redundant Array of Independent Disks) combines multiple disks for redundancy, performance or both. Common levels: RAID 0 = striping (fast, no redundancy); RAID 1 = mirroring (exact copy); RAID 5 = block striping with distributed parity (survives 1 failure, min 3 disks); RAID 6 = double distributed parity (survives 2, min 4); RAID 10 = mirror pairs, then striping (fast and safe, half the space, min 4).' },
      { type: 'w', tag: 'verified', src: SRC_GFG, scene: 'oldlevels', q: 'Enumerate the different RAID levels?',
        a: 'RAID 0: data striping, no fault tolerance. RAID 1: disk mirroring. RAID 2: bit-level striping with Hamming code for error correction. RAID 3: byte-level striping with a dedicated parity disk. RAID 4: block-level striping with a dedicated parity disk. RAID 5: block-level striping with distributed parity. RAID 6: like RAID 5 but with double distributed parity. Nested: RAID 10 (1+0) = stripe of mirrors.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What does RAID stand for? What did the letter "I" mean originally? What do redundancy and fault tolerance mean?',
        a: 'Today: Redundant Array of Independent Disks. In the original 1988 Berkeley paper by Patterson, Gibson and Katz ("A Case for Redundant Arrays of Inexpensive Disks"), the I meant Inexpensive; the RAID Advisory Board later changed it to Independent. Redundancy = storing extra information (copies or parity) so lost data can be recovered. Fault tolerance = how many disks can fail without losing data.' },
      { type: 'w', tag: 'core', scene: 'blocks', q: 'What is striping?',
        a: 'Striping splits data into blocks and spreads them across several disks in turn (A1 on disk 1, A2 on disk 2, A3 on disk 1…), so the disks can read and write in parallel. It improves speed and uses all the space, but on its own (RAID 0) it gives no redundancy.' },
      { type: 'w', tag: 'core', scene: 'blocks', q: 'What is mirroring (also called disk shadowing)?',
        a: 'Mirroring writes an identical copy of every block to another disk (RAID 1). If one disk fails, the other still has all the data, and reads can be served from either copy. The cost is space: a 2-disk mirror keeps only 50% of the raw space for data.' },
      { type: 'w', tag: 'core', scene: 'parity', q: 'What is parity in RAID?',
        a: 'Parity is extra check data computed with XOR (exclusive OR) over the data blocks of a stripe: in each bit position, an even number of 1s gives 0 and an odd number gives 1. If any one block of the stripe is lost, XOR of the remaining blocks and the parity gives it back. It is used by RAID 3, 4, 5 (one parity) and RAID 6 (two parities).' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'core', scene: 'blocks', q: 'Why is RAID 0 said to be "not really RAID"? And why does adding more disks make a RAID 0 array LESS reliable?',
        a: 'RAID 0 has no redundancy at all (OSTEP: "not a RAID level at all, in that there is no redundancy"): every file is spread over all disks, so if any one disk fails the whole array is lost. Each extra disk is one more thing that can fail, so the chance that at least one fails goes up with every disk added.' },
      { type: 'w', tag: 'core', scene: 'parity', q: 'How can one parity block rebuild any one lost disk? Why can it not rebuild two?',
        a: 'Parity = XOR of all data blocks in the stripe, so XOR of all blocks plus parity is 0 in every position. If one block is missing, XOR of everything that survived (other data blocks + parity) gives exactly the missing block. With two missing blocks there are two unknowns but only one parity equation per position, so they cannot both be found. That needs a second, different parity (RAID 6).' },
      { type: 'w', tag: 'core', scene: 'levels', q: 'Why does RAID 5 distribute the parity across all disks instead of keeping it on one disk like RAID 4?',
        a: 'In RAID 4 every write must also update the single parity disk, so that disk is hit by all writes and becomes a bottleneck (OSTEP calls it the small-write problem). RAID 5 rotates the parity block to a different disk in each stripe, so the parity work is shared and different writes can use different disks.' },
      { type: 'w', tag: 'core', scene: 'parity', q: 'Why are small writes slower in RAID 5 than in RAID 10?',
        a: 'A small write in RAID 5 must keep the parity correct: read the old data, read the old parity, compute the new parity, then write the new data and the new parity. That is 4 disk operations for one logical write (the "write penalty"; OSTEP, Western Digital). RAID 10 has no parity: it simply writes the block to both disks of a mirror pair at the same time.' },
      { type: 'w', tag: 'core', scene: 'levels', q: 'Why do large arrays of big disks prefer RAID 6 over RAID 5?',
        a: 'A rebuild must read every surviving disk, and with big disks that takes many hours (Western Digital: 12 to 48+ hours for a four-drive RAID 5 of 10 TB disks). During that time RAID 5 has no protection left, so a second failure loses everything. RAID 6 can survive two failures, so it stays safe during a rebuild. Wikipedia: the larger the drives and the array, the more important it becomes to choose RAID 6 instead of RAID 5.' },
      { type: 'w', tag: 'core', scene: 'backup', q: 'Is RAID a backup? Why not?',
        a: 'No. RAID protects against a disk failing. All its copies are in the same machine and change at the same moment, so an accidental deletion, a ransomware-encrypted file or a software bug is copied to every disk, and a fire or theft destroys all disks together. Western Digital: "RAID is not a backup"; Wikipedia: it "cannot replace a backup plan". Use separate backups, for example the 3-2-1 rule (3 copies, 2 types of media, 1 off-site).' },
      { type: 'w', tag: 'core', scene: 'levels', q: 'What happens when one disk of a RAID 5 array fails? What is a rebuild?',
        a: 'The array keeps working: any block that was on the failed disk is computed on the fly from the other blocks of its stripe and the parity, so it is slower. When the failed disk is replaced, the rebuild recreates all its blocks on the new disk using XOR. Until the rebuild finishes there is no redundancy left: a second failure loses the data.' },
    ]},

    { title: 'C. Levels and comparisons', note: 'The "difference between" questions, and which level to pick.', qs: [
      { type: 'w', tag: 'core', scene: 'compare', q: 'What is the difference between RAID 0 and RAID 1?',
        a: 'RAID 0 = striping: blocks spread across disks, fastest reads and writes, 100% of the space usable, survives no failure. RAID 1 = mirroring: the same data on every disk, survives a disk failure, usable space = one disk (50% for 2 disks); reads can be faster (either copy), writes are not faster because every copy must be written. Both need at least 2 disks.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'What is the difference between RAID 5 and RAID 6?',
        a: 'Both use block-level striping with distributed parity. RAID 5: one parity block per stripe, minimum 3 disks, usable (N − 1) × B, survives 1 failure. RAID 6: two different parity blocks (P and Q) per stripe, minimum 4 disks, usable (N − 2) × B, survives any 2 failures, slower writes because two parities must be updated.' },
      { type: 'w', tag: 'core', scene: 'compare', q: 'RAID 5 or RAID 10 for a busy database server? Explain.',
        a: 'RAID 10. It has no parity, so writes are fast and a rebuild just copies from the surviving mirror partner, which is quicker and less risky. RAID 5 gives more space ((N − 1) disks instead of half) but has a write penalty (4 disk operations per small write) and slow rebuilds. Western Digital: RAID 10 is "the default recommendation for SQL Server, MySQL, and PostgreSQL deployments"; RAID 5 suits read-heavy work like file sharing and media.' },
      { type: 'w', tag: 'core', scene: 'levels', q: 'What is the difference between RAID 10 (1+0) and RAID 01 (0+1)?',
        a: 'RAID 10 = stripe of mirrors: disks are first mirrored in pairs, then data is striped across the pairs. RAID 01 = mirror of stripes: data is first striped across one set of disks, then that whole set is mirrored. Same usable space (half). RAID 10 handles multiple failures better: it survives one failure in every pair, while in RAID 01 one failure takes out a whole stripe set, and a second failure in the other set loses everything (UIC notes based on Silberschatz).' },
      { type: 'w', tag: 'core', scene: 'backup', q: 'What is the difference between hardware RAID and software RAID?',
        a: 'Hardware RAID: a dedicated RAID controller card does the work and the OS just sees one disk; set up in the card\'s BIOS before boot; faster, more features, costs more, and ties you to the card\'s vendor. Software RAID: the OS does the work with the main CPU and RAM (Linux md / mdadm, Windows dynamic disks); cheap or free and flexible, but uses some CPU. In between is firmware ("fake") RAID on motherboards, e.g. Intel Rapid Storage Technology.' },
      { type: 'w', tag: 'gate', scene: 'oldlevels', q: 'Describe RAID 2, RAID 3 and RAID 4 in one line each, with the textbook (Silberschatz) names used in MCQs.',
        a: 'RAID 2: bit-level striping + extra disks holding Hamming-code bits ("memory-style ECC organization"); no longer used. RAID 3: very fine striping (bytes in Wikipedia/GfG, bits in Silberschatz: "bit-interleaved parity") + one dedicated parity disk; good for big sequential transfers. RAID 4: block-level striping + one dedicated parity disk ("block-interleaved parity"); the parity disk is a write bottleneck. (RAID 5 = "block-interleaved distributed parity", RAID 6 = "P + Q redundancy".)' },
      { type: 'mcq', tag: 'mcq', scene: 'compare', q: 'What is the minimum number of disks needed for RAID 6?', opts: ['2', '3', '4', '5'], ans: 2,
        a: 'Each stripe needs at least two data blocks plus two parity blocks (P and Q) on different disks. Minimums: RAID 0: 2, RAID 1: 2, RAID 5: 3, RAID 6: 4, RAID 10: 4.' },
    ]},

    { title: 'D. Numericals: capacity and XOR parity', note: 'N = number of disks, B = size of one disk. Every answer was checked with a script and by hand.', qs: [
      { type: 'w', tag: 'new', scene: 'numerical', q: 'You have 4 disks of 2 TB each. Find the usable space, the percentage of raw space, and the number of failures each level is guaranteed to survive, for RAID 0, 1, 5, 6 and 10.',
        a: 'Raw = 4 × 2 = 8 TB. RAID 0: 4 × 2 = 8 TB (100%), survives 0. RAID 1 (same copy on every disk): 2 TB (25%), survives 3 (the classic 2-disk mirror keeps 50%). RAID 5: (4 − 1) × 2 = 6 TB (75%), survives 1. RAID 6: (4 − 2) × 2 = 4 TB (50%), survives any 2. RAID 10: (4 ÷ 2) × 2 = 4 TB (50%), survives 1 for sure, 2 if they are in different mirror pairs.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'Five 1 TB disks. Usable space and efficiency in RAID 0, RAID 5 and RAID 6?',
        a: 'RAID 0: 5 × 1 = 5 TB (100%). RAID 5: (5 − 1) × 1 = 4 TB (80%). RAID 6: (5 − 2) × 1 = 3 TB (60%). Efficiency formulas: RAID 5 = 1 − 1/N, RAID 6 = 1 − 2/N.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ': "Consider the truth value of the following statements regarding disk performance metrics and RAID storage characteristics" (the page does not name an exam)', scene: 'numerical',
        q: 'Consider the truth value of the following statements regarding disk performance metrics and RAID storage characteristics:<br>Statement 1: The average rotational latency of a hard disk drive is defined as the time required for one full rotation of the disk platter, calculated using the formula 60/RPM.<br>Statement 2: In a storage array consisting of five disks, a RAID 5 configuration provides a storage efficiency of 80%, whereas a RAID 6 configuration with the same number of disks provides 60% efficiency.',
        opts: ['Statement 1 is false, but Statement 2 is true.', 'Both statements are true.', 'Both statements are false.', 'Statement 1 is true, but Statement 2 is false.'], ans: 0,
        a: 'Statement 1 is false: average rotational latency is HALF a rotation (30/RPM seconds); 60/RPM is one full rotation, the maximum (Lesson 33). Statement 2 is true: RAID 5 = (5 − 1)/5 = 80%, RAID 6 = (5 − 2)/5 = 60%.' },
      { type: 'w', tag: 'new', scene: 'numerical', q: 'You need 20 TB of usable space and you buy 4 TB disks. What is the smallest number of disks for RAID 0, RAID 5, RAID 6 and RAID 10?',
        a: 'RAID 0: N × 4 ≥ 20 → N = 5. RAID 5: (N − 1) × 4 ≥ 20 → N − 1 ≥ 5 → N = 6. RAID 6: (N − 2) × 4 ≥ 20 → N = 7. RAID 10: (N ÷ 2) × 4 ≥ 20 → N ÷ 2 ≥ 5 → N = 10 (always an even number of disks).' },
      { type: 'mcq', tag: 'new', scene: 'compare', q: 'A 120 GB disk and a 320 GB disk are striped together as RAID 0. What is the size of the array?', opts: ['120 GB', '240 GB', '320 GB', '440 GB'], ans: 1,
        a: 'Each disk counts as the size of the smallest one: 120 GB × 2 = 240 GB (this is Wikipedia\'s own example). Some systems can use the leftover 200 GB separately, but the RAID 0 array itself is 240 GB.' },
      { type: 'w', tag: 'new', scene: 'parity', q: 'Data disks hold Disk 1 = 1100, Disk 2 = 1010, Disk 3 = 0110. (a) Compute the parity block. (b) Disk 1 fails: rebuild it.',
        a: '(a) Position by position: (1,1,0) → two 1s → 0; (1,0,1) → two → 0; (0,1,1) → two → 0; (0,0,0) → zero → 0. Parity = 0000 (every position already has an even number of 1s). (b) Disk 1 = 1010 XOR 0110 XOR 0000 = 1100 ✔.' },
      { type: 'mcq', tag: 'new', scene: 'parity', q: 'A stripe has data blocks 1001 and 0111 on two disks, a third data block on a failed disk, and parity 1010. What was the lost block?', opts: ['0100', '1010', '0110', '1110'], ans: 0,
        a: 'Lost block = 1001 XOR 0111 XOR 1010. First 1001 XOR 0111 = 1110, then 1110 XOR 1010 = 0100. Check: 1001 XOR 0111 XOR 0100 = 1010 = the parity ✔. (1110 is the trap: it forgets the parity.)' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'Three equal disks are used in RAID 5. What fraction of the raw space is usable (approximately)?', opts: ['33.3%', '50%', '66.7%', '100%'], ans: 2,
        a: 'Efficiency = 1 − 1/N = 1 − 1/3 = 2/3 ≈ 66.7%. Wikipedia\'s example: three 250 GB disks → 750 GB raw, 500 GB usable.' },
      { type: 'w', tag: 'new', scene: 'levels', q: 'Eight 1 TB disks are set up as RAID 10 (4 mirror pairs). (a) Usable space? (b) How many failures are guaranteed to be survived? (c) What is the most failures it can survive, and when?',
        a: '(a) (8 ÷ 2) × 1 = 4 TB. (b) 1: if the second failure hits the partner of the first, that pair is gone. (c) Up to 4, one in every mirror pair, as long as no pair loses both of its disks.' },
      { type: 'mcq', tag: 'new', scene: 'numerical', q: 'Four 10 TB disks. What is the usable space in RAID 5 and in RAID 10?', opts: ['30 TB and 20 TB', '40 TB and 20 TB', '30 TB and 30 TB', '20 TB and 10 TB'], ans: 0,
        a: 'RAID 5: (4 − 1) × 10 = 30 TB. RAID 10: (4 ÷ 2) × 10 = 20 TB. (Western Digital uses this same example.)' },
      { type: 'w', tag: 'new', scene: 'parity', q: 'In the lesson example (Disk 1 = 1011, Disk 2 = 0110, Disk 3 = 1100, parity = 0001), the block on Disk 2 changes to 0011. (a) What is the new parity? (b) Which disk operations does RAID 5 need for this small write?',
        a: '(a) New parity = old parity XOR old data XOR new data = 0001 XOR 0110 XOR 0011 = 0111 XOR 0011 = 0100. Check: 1011 XOR 0011 XOR 1100 = 1000 XOR 1100 = 0100 ✔. (b) 4 operations: read old data, read old parity, write new data, write new parity. That is the RAID 5 write penalty.' },
      { type: 'mcq', tag: 'gate', scene: 'blocks', q: 'Each disk fails during a year with probability 0.1, independently of the others. What is the probability that a 2-disk RAID 0 array survives the year?', opts: ['0.9', '0.81', '0.19', '0.99'], ans: 1,
        a: 'RAID 0 survives only if every disk survives: (1 − p)^n = 0.9 × 0.9 = 0.81 (Wikipedia gives the formula (1 − p)^n). With 4 disks it drops to 0.9^4 ≈ 0.656. More disks → less reliable.' },
    ]},

    { title: 'E. Scenarios: which level, and what can go wrong?', note: 'Real-world thinking questions, like an interviewer\'s follow-up.', qs: [
      { type: 'w', tag: 'new', scene: 'relevance', q: 'A bank\'s core database does many small writes and must keep running if a disk fails. Which RAID level would you pick, and what else is still needed?',
        a: 'RAID 10: no parity, so small writes are fast; it survives a disk failure, and a rebuild just copies from the mirror partner. Cost: half the space. Still needed: regular backups kept outside the server (RAID is not a backup), ideally following the 3-2-1 rule.' },
      { type: 'w', tag: 'new', scene: 'relevance', q: 'A family wants a storage box (NAS) with 3 disks to keep photos. Mostly reading, space matters. Which level? Is that enough to keep the photos safe?',
        a: 'RAID 5: it keeps (3 − 1) = 2 disks of space and survives one disk failure, and the workload is mostly reads, where RAID 5 is fine. Not enough on its own: a deletion, ransomware or a fire would still lose the photos, so keep a separate backup, e.g. an external disk plus a cloud copy (3-2-1).' },
      { type: 'w', tag: 'new', scene: 'blocks', q: 'A student builds RAID 0 with two SSDs because it is "twice as fast", and keeps the only copy of the final-year project on it. What is the risk?',
        a: 'RAID 0 has no redundancy: if either SSD fails, every file loses half its blocks and the whole project is gone. With two disks the chance of losing everything is higher than with one disk. RAID 0 is fine for temporary data that can be re-created; the project needs RAID 1 and/or a backup.' },
      { type: 'w', tag: 'new', scene: 'backup', q: 'Ransomware encrypts all the files on a server that uses RAID 6. Can RAID 6 help recover them? What would?',
        a: 'No. RAID 6 faithfully writes the encrypted data (and its parity) to every disk; it only protects against disks failing. Recovery needs a backup kept separately, with older versions, ideally offline or off-site (3-2-1 rule), so that yesterday\'s clean copy can be restored.' },
      { type: 'w', tag: 'new', scene: 'levels', q: 'A disk in a RAID 5 array fails on Friday evening. The admin says, "The server still works, I will replace it on Monday." What is the risk?',
        a: 'Until the disk is replaced and the rebuild finishes, the array has no redundancy left and runs slower. If any second disk fails during the weekend, the data is lost. The failed disk should be replaced and rebuilt as soon as possible (and backups checked). RAID 6 would still survive one more failure.' },
    ]},

    { title: 'F. Quick checks: MCQ and true/false', note: 'Govt-exam style one-liners. Several are copied from opened question pages (source shown).', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_ADDA + '; the page has a fifth option, "None of the above"', scene: 'blocks', q: 'Which type of disk drive redundancy uses separate controller cards for each disk and duplicates the contents of one disk to a second disk?', opts: ['Disk Mirroring', 'Disk Hybrid', 'Drive Striping', 'Both (a) and (c)'], ans: 0,
        a: 'Duplicating one disk onto another is disk mirroring (RAID 1). Separate controllers for each disk avoid a single point of failure in the controller too. Striping only spreads data; it does not duplicate it.' },
      { type: 'mcq', tag: 'verified', src: SRC_ADDA + '; the page has a fifth option, "RAID 6"', scene: 'oldlevels', q: 'Which of the following RAID levels does not use parity for data redundancy?', opts: ['RAID 0', 'RAID 3', 'RAID 4', 'RAID 5'], ans: 0,
        a: 'RAID 0 uses striping only: no parity and no redundancy. RAID 3, 4, 5 and 6 all use parity.' },
      { type: 'mcq', tag: 'verified', src: SRC_ADDA + '; the page has a fifth option, "None of the above"', scene: 'what', q: 'Consider the following statements regarding RAID (Redundant Array of Independent Disks) technology:<br>I. RAID provides greater data reliability through redundancy by storing data across multiple hard drives.<br>II. RAID helps eliminate single points of failure and reduces the risk of data loss.<br>III. RAID system can increase read/write throughput and overall storage capacity by distributing data across multiple drives.<br>Which of the above statements are correct?', opts: ['II and III only', 'I and II only', 'I, II and III', 'I and III only'], ans: 2,
        a: 'All three: redundancy (mirroring/parity) gives reliability, a single disk is no longer a single point of failure, and striping across disks raises throughput and gives a bigger logical disk. (Not every level does all three: RAID 0 has no redundancy.)' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ': "The redundancy in the RAID can be achieved by" (the page does not name an exam)', scene: 'blocks', q: 'The redundancy in the RAID can be achieved by', opts: ['Parity scheme', 'Shadowing', 'Both 1 and 2', 'None of the above'], ans: 2,
        a: 'Both: parity (RAID 5, 6) and shadowing, which is another name for mirroring (RAID 1).' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ': "RAID is related to" (the page does not name an exam)', scene: 'what', q: 'RAID is related to', opts: ['Storage', 'File format', 'Data Retrieval', 'Web service'], ans: 0,
        a: 'RAID is a storage technology: it combines several disks into one logical unit.' },
      { type: 'mcq', tag: 'verified', src: SRC_TB + ': "Match the RAID (Redundant Array of Independent Disks) levels in LIST-I…" (the page does not name an exam)', scene: 'compare',
        q: 'Match the RAID (Redundant Array of Independent Disks) levels in LIST-I with their architectural characteristics or performance features in LIST-II.<br>LIST-I (RAID Level): A. RAID 0 · B. RAID 1 · C. RAID 4 · D. RAID 6<br>LIST-II (Key Characteristic):<br>I. Employs double distributed parity to ensure the array can tolerate the simultaneous failure of two disks.<br>II. Utilizes block-level striping without redundancy, providing maximal performance but zero fault tolerance.<br>III. Uses a mirroring technique to duplicate data on separate disks, resulting in a 50% storage efficiency.<br>IV. Implements block-level striping with a single dedicated parity disk, which often acts as a write bottleneck.',
        opts: ['A-I, B-II, C-III, D-IV', 'A-II, B-III, C-IV, D-I', 'A-III, B-IV, C-I, D-II', 'A-II, B-IV, C-III, D-I'], ans: 1,
        a: 'RAID 0 = striping without redundancy (II); RAID 1 = mirroring, 50% with 2 disks (III); RAID 4 = dedicated parity disk, a write bottleneck (IV); RAID 6 = double distributed parity (I).' },
      { type: 'tf', tag: 'core', scene: 'levels', q: 'RAID 5 can survive two disk failures at the same time.', ans: false,
        a: 'False. RAID 5 has one parity block per stripe, so it survives only one failure. Two failures need RAID 6 (two parities).' },
    ]},

    { title: 'G. GATE / Govt exam previous-year questions', note: 'Copied exactly from the pages that show the accepted answer (source under each question). Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: 'GATE CS 1999 (Q2.18), also ISRO 2008 (Q46). Accepted answer D on GATE Overflow: gateoverflow.in/1496', scene: 'gate', q: 'Raid configurations of the disks are used to provide', opts: ['Fault-tolerance', 'High speed', 'High data density', '(A) & (B)'], ans: 3,
        a: 'Striping spreads blocks across disks so they are read and written in parallel → high speed. Mirroring (RAID 1) or parity (RAID 5) keeps the data available when a disk fails → fault tolerance. RAID does not make a disk store more bits per area, so not "high data density". (examside lists the same GATE 1999 question as multiple-correct with option (d) "None of the above"; its answer is A and B, which matches.)' },
      { type: 'mcq', tag: 'verified', src: 'ISRO Scientist CS 2017 (Paper I). Accepted answer: Testbook question page (option 4) and GATE Overflow gateoverflow.in/128687 ("Answer: D")', scene: 'gate', q: 'Which one of these is characteristic of RAID 5?', opts: ['Dedicated parity', 'Double parity', 'Hamming code parity', 'Distributed parity'], ans: 3,
        a: 'RAID 5 = block-level striping with distributed parity. Dedicated parity = RAID 3/4, double parity = RAID 6, Hamming code = RAID 2. (GATE Overflow words it "Which of these is characteristic of RAID 5?")' },
      { type: 'mcq', tag: 'verified', src: 'ISRO CS 2007 (Q56). Accepted answer A on GATE Overflow: gateoverflow.in/49539', scene: 'gate', q: 'Which of the following RAID level provides the highest Data Transfer Rate (Read/Write)', opts: ['RAID 1', 'RAID 3', 'RAID 4', 'RAID 5'], ans: 0,
        a: 'Keyed answer: RAID 1. The reasoning given on GATE Overflow: RAID 3, 4 and 5 must compute and write parity on every write, while RAID 1 just writes copies and can serve reads from either disk. RAID 0 (which would be fastest) is not an option. This is an old, debatable question: learn the reasoning, not just the letter.' },
      { type: 'mcq', tag: 'verified', src: 'UGC NET Computer Science (Paper 2), 17 June 2023. Accepted answer: Testbook question page (option 2)', scene: 'gate',
        q: 'Match List I with List II<br>LIST I: A. RAID level 2 · B. RAID level 4 · C. RAID level 5 · D. RAID level 3<br>LIST II: I. Bit interleaved parity · II. Block interleaved distributed parity · III. Error correcting parity · IV. Block interleaved parity<br>Choose the correct answer from the options given below:',
        opts: ['A - IV, B - III, C - I, D - II', 'A - III, B - IV, C - II, D - I', 'A - III, B - I, C - II, D - IV', 'A - I, B - III, C - IV, D - I'], ans: 1,
        a: 'RAID 2 = error-correcting (Hamming) parity (III); RAID 4 = block-interleaved parity on a dedicated disk (IV); RAID 5 = block-interleaved distributed parity (II); RAID 3 = bit-interleaved parity (I). (Option (d) repeats "D - I" exactly as on the page.)' },
      { type: 'mcq', tag: 'verified', src: 'UGC NET Paper 2: Computer Science, 6 Jan 2025 Shift 1. Accepted answer: Testbook question page (option 2)', scene: 'gate',
        q: 'Match the LIST-I with LIST-II<br>LIST - I: A. RAID level 1 · B. RAID level 2 · C. RAID level 3 · D. RAID level 4<br>LIST - II: I. bit-interleaved parity organization · II. disk mirroring · III. block-interleaved parity organization · IV. ECC organization<br>Choose the correct answer from the options given below:',
        opts: ['A - II, B - I, C - IV, D - III', 'A - II, B - IV, C - I, D - III', 'A - III, B - IV, C - I, D - II', 'A - IV, B - III, C - II, D - I'], ans: 1,
        a: 'RAID 1 = disk mirroring (II); RAID 2 = ECC organization (IV); RAID 3 = bit-interleaved parity (I); RAID 4 = block-interleaved parity (III).' },
      { type: 'mcq', tag: 'verified', src: 'UGC NET Paper 2: Computer Science and Application, 26 June 2025 Shift 1. Accepted answer: Testbook question page (option 1)', scene: 'gate',
        q: 'Match List I with List II<br>List I: A. RAID Level 2 · B. RAID Level 3 · C. RAID Level 5 · D. RAID Level 6<br>List II: I. Block interleaved distribution parity · II. Also known as P+Q redundancy Scheme · III. Bit interleaved parity · IV. Also known as Memory style error correcting code organization<br>Choose the correct answer from the options given below:',
        opts: ['A→IV, B→III, C→I, D→II', 'A→III, B→IV, C→I, D→II', 'A→I, B→III, C→IV, D→I', 'A→II, B→IV, C→I, D→III'], ans: 0,
        a: 'RAID 2 = memory-style ECC (IV); RAID 3 = bit-interleaved parity (III); RAID 5 = block-interleaved distributed parity (I); RAID 6 = P + Q redundancy (II).' },
      { type: 'mcq', tag: 'verified', src: 'DFCCIL Jr. Executive S&T, 27 Sept 2021. Accepted answer: Testbook question page (option 2)', scene: 'gate', q: 'Which of the following RAID (Redundant Array of Independent Disks) levels uses large stripes meaning that one can read records from any single drive and allows to use of overlapped I/O for read operations?', opts: ['RAID 0', 'RAID 4', 'RAID 3', 'RAID 2'], ans: 1,
        a: 'RAID 4 uses large (block-level) stripes, so one record can be read from a single drive and several reads can overlap. Writes cannot overlap much, because every write must update the one dedicated parity drive.' },
      { type: 'mcq', tag: 'verified', src: 'UPPCL AE CS 2016 (held on 12 Nov 2016). Accepted answer: Testbook question page (option 3)', scene: 'gate', q: 'RAID implements a combination of which of the following processes?<br>A. Redundancy<br>B. Data stripping', opts: ['Only A', 'Only B', 'A and B both', 'Neither A nor B'], ans: 2,
        a: 'Both: RAID uses redundancy (mirroring/parity) and data striping. ("Data stripping" is the page\'s spelling of "data striping".)' },
      { type: 'mcq', tag: 'verified', src: 'OSSC BSSO 2022 (held on 7 Nov 2022, Shift 2). Accepted answer: Testbook question page (option 1)', scene: 'gate', q: 'The computer storage concept RAID stands for __________.', opts: ['Redundant Array of Independent Disks', 'Redundant Array of Input Disks', 'Random Array of Independent Disks', 'Random Array of Independent Devices'], ans: 0,
        a: 'Redundant Array of Independent Disks. (The original 1988 name was Redundant Array of Inexpensive Disks.)' },
    ]},
  ],
};
