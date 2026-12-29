/* Lesson 32 question bank: File Systems & Allocation Methods.
 * type: 'w' = write your answer, 'mcq' = multiple choice, 'tf' = true/false
 * tag:  'verified' = found on an opened interview / exam question page (src = where)
 *       'core'   = core basic definition/concept (standard, not tied to one source)
 *       'mcq'    = MCQ practice in standard textbook pattern
 *       'new'    = new practice question (relevant, written for this lesson)
 *       'gate'   = mainly GATE / Govt exams
 * scene: anchor of the section on the lesson page that explains it
 * Conventions used in every numerical (stated on the lesson page):
 *   - K = 2^10, M = 2^20, G = 2^30, T = 2^40 unless the question says otherwise
 *   - pointers per block n = block size / pointer size; max file = (direct + n + n^2 + n^3) x block size
 *   - bit vector: 1 = free, 0 = allocated (Silberschatz) unless the question says otherwise
 * Every numerical answer was checked with a small Node script and by hand.
 */
const SRC_UN_B = 'Unstop: "Top 50 Operating System Interview Questions And Answers" (Basic, Q13)';
const SRC_UN_A = 'Unstop: "Top 50 Operating System Interview Questions And Answers" (Advanced, Q16)';
const SRC_COG = 'placementpreparation.io: "Cognizant GenC Interview Questions 2026" (Technical round, Advanced Technical Questions)';
const SRC_PP = 'placementpreparation.io: "Operating System Interview Questions for Freshers"';
const SRC_GFG = 'GeeksforGeeks: "Operating Systems Interview Questions"';
const SRC_TBA = 'Testbook: "File Allocation MCQ Quiz" page';
const SRC_TBF = 'Testbook: "File System MCQ Quiz" page';
const SRC_EX = 'questions.examside.com: GATE CSE ';
const SRC_ADDA = 'Adda247: "IBPS SO IT Officer Mains Memory Based ';
const QBANK = {
  lesson: 'Lesson 32: File Systems & Allocation Methods',
  lessonUrl: 'index.html',
  sections: [
    { title: 'A. Definitions: say these in 1–2 lines', note: 'The basic interview questions. Know each one in 1–2 lines.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UN_B + '; also ' + SRC_GFG + ' (Q91 "Write down the basic concept of the File System.")', scene: 'what', q: 'What is a file system in an OS?',
        a: 'The part of the OS that organises, stores, finds and protects files on a storage device (HDD, SSD, pen drive, memory card). It keeps each file\'s metadata in a file control block (Unix: inode), arranges names in directories, decides which disk blocks each file gets, and tracks free space. Examples: NTFS (Windows), ext4 (Linux), FAT32 (pen drives).' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q29)', scene: 'why', q: 'What are file systems, and why are they important in an operating system?',
        a: 'They manage how data is stored, organised and retrieved on storage devices. Important because users get names and folders instead of block numbers, thousands of files share one disk, free space is tracked, permissions protect files, and journaling keeps the disk consistent after a crash.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a file? What are its attributes?',
        a: 'A file is a named collection of related data kept on secondary storage; for the OS it is a sequence of bytes. Attributes (metadata): name, identifier (e.g. inode number), type, location (which blocks), size, protection (permissions), time and date (created, modified, accessed) and owner.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q30)', scene: 'directory', q: 'What is the difference between a file and a directory in a file system?',
        a: 'A file stores data (text, image, program). A directory is a special file whose content is a list of entries, each mapping a name to a file or to another directory (to its inode). Directories organise files hierarchically.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q31)', scene: 'what', q: 'What are inodes, and what information do they store?',
        a: 'An inode (index node) is the Unix/Linux file control block: one per file, identified by an inode number. It stores the file type and permissions (mode), owner and group IDs, size, timestamps (access, modify, change), the link count, the number of blocks, and the pointers to the data blocks (direct, single, double and triple indirect). It does NOT store the file name: the directory maps names to inode numbers.' },
      { type: 'w', tag: 'core', scene: 'what', q: 'What is a file control block (FCB)?',
        a: 'The per-file record kept by the file system: ownership, permissions, size, dates and the location of the data blocks. It is created with the file, and open() copies it into memory (the open-file table). Unix calls it an inode; NTFS keeps such records in its Master File Table (MFT).' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q93)', scene: 'what', q: 'Write the names of different operations on a File.',
        a: 'Create, Open, Read, Write, Append, Rename, Delete, Truncate and Close, plus Seek (reposition). Each is done through a system call (Lesson 4), e.g. open, read, write, lseek, close and unlink in Linux.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q28)', scene: 'access', q: 'What is the Direct Access Method?',
        a: 'A file access method that lets a program read or write any record or block directly by its number ("read n"), without reading the ones before it. Example: a database jumping straight to record 5000, or Java\'s RandomAccessFile.seek(). The opposite is sequential access ("read next").' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q95)', scene: 'allocation', q: 'What is a File Allocation Table (FAT)?',
        a: 'A table at the start of the disk with one entry per block (cluster). For each block of a file, the entry holds the number of the next block of that file, or an end marker; the directory holds the first block. It is linked allocation with all the links kept in one table, which can be cached in RAM for fast random access. Used by MS-DOS and FAT32.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q94)', scene: 'freespace', q: 'Define the Term Bit Vector.',
        a: 'A free-space management technique where each disk block is represented by one bit. In the Silberschatz convention 1 = free and 0 = allocated (OSTEP uses the opposite). The bitmap needs as many bits as there are blocks; finding a free block = finding the first 1.' },
    ]},

    { title: 'B. Concepts: the "why" questions', note: 'These check whether you really understand, not just memorised.', qs: [
      { type: 'w', tag: 'verified', src: SRC_UN_A, scene: 'journaling', q: 'What are the benefits of journaling in file systems?',
        a: 'Journaling records the intended changes in a log (the journal) before applying them. Benefits: (1) consistency: after a crash, committed changes are replayed and uncommitted ones are skipped, so the file system is never left half-updated; (2) fast recovery: only the journal is read, no whole-disk scan with fsck or CHKDSK; (3) reliability and integrity of the file system. Examples: ext4 and NTFS.' },
      { type: 'w', tag: 'verified', src: SRC_COG, scene: 'journaling', q: 'Explain the concept of journaling in file systems and its benefits.',
        a: 'Concept (write-ahead logging): 1. Journal write: write the transaction (a begin record + all the changes) into the journal. 2. Commit: write a commit record; now it is safe. 3. Checkpoint: write the changes to their real places. 4. Free the journal space. Recovery: committed → replay (redo); not committed → skip. Benefits: consistent file system after a power failure, fast recovery, reliability. Cost: extra writes, so most systems journal only metadata (NTFS; ext4 in its usual ordered mode). Used by ext3, ext4, NTFS, XFS, JFS.' },
      { type: 'w', tag: 'verified', src: SRC_GFG + ' (Q77)', scene: 'journaling', q: 'How does the OS ensure data consistency in a multi-user environment with simultaneous I/O requests?',
        a: 'Several processes may open the same file at the same time. The OS (1) uses file locking to control concurrent access: a shared lock for readers, an exclusive lock for a writer, so updates do not mix (Lessons 18–19 ideas applied to files); and (2) uses journaling / write-ahead logging, so a crash in the middle of an update can be recovered to a consistent state.' },
      { type: 'w', tag: 'core', scene: 'allocation', q: 'Why does contiguous allocation suffer from external fragmentation, and why is it hard for a file to grow?',
        a: 'Each file needs one unbroken run of blocks. As files are created and deleted, free space breaks into small gaps; a new file may not fit even when the total free space is enough (external fragmentation). A file cannot grow if the block after it belongs to another file; then the whole file must be moved, or space must be reserved in advance (over-estimating wastes space). Fix: compaction (defragmentation), which is slow.' },
      { type: 'w', tag: 'core', scene: 'allocation', q: 'Why is random access slow in linked allocation? How does FAT fix it?',
        a: 'The address of block k is stored inside block k − 1, so to reach block k the system must read all the blocks before it (k disk reads). FAT moves all the next-pointers into one table at the start of the disk. The table can be cached in RAM, so the chain is followed in memory and only the wanted block is read from disk.' },
      { type: 'w', tag: 'new', scene: 'inode', q: 'Why does the Unix inode mix 12 direct pointers with single, double and triple indirect pointers, instead of using one big index?',
        a: 'Most files are small (OSTEP), so their blocks are reached directly from the inode with no extra reads (up to 48 KB with 4 KB blocks). Large files are still possible through the indirect levels (4 MB, 4 GB, 4 TB more). One big index for every file would waste space for small files, and a single index block alone limits the size (4 MB with 4 KB blocks and 4-byte pointers).' },
      { type: 'w', tag: 'new', scene: 'journaling', q: 'What can go wrong if the power fails in the middle of a file update? How was this fixed before journaling?',
        a: 'One update writes several blocks (inode, bitmap, data block). If only some reach the disk, the structures disagree: e.g. the inode points to a block that the bitmap still calls free (inconsistency, and the file may show garbage), or the bitmap marks a block used that no inode points to (space leak). Before journaling, a checker (fsck on Unix/Linux, CHKDSK on Windows) scanned the whole disk at boot, which can take minutes or hours on large disks.' },
      { type: 'w', tag: 'core', scene: 'allocation', q: 'What is internal fragmentation in a file system? Does it happen with all three allocation methods?',
        a: 'Space wasted inside the last block of a file, because a file rarely fills its last block exactly. Example: an 18 KB file with 4 KB blocks uses 5 blocks (20 KB) and wastes 2 KB. Yes: contiguous, linked and indexed allocation all use fixed-size blocks, so all have it. Larger blocks mean more internal fragmentation but better throughput (GATE 2003).' },
    ]},

    { title: 'C. Comparisons', note: 'Difference questions are the most common follow-ups. Learn table 6.1 of the lesson perfectly.', qs: [
      { type: 'w', tag: 'core', scene: 'differences', q: 'Compare contiguous, linked and indexed allocation.',
        a: 'Contiguous: one run of blocks, directory stores (start, length); fast sequential and direct access (start + i); external fragmentation; files hard to grow. Linked: blocks anywhere, each points to the next, directory stores the first block; no external fragmentation, grows easily; slow random access, a pointer in every block, a broken pointer loses the rest (FAT = links kept in a table). Indexed: an index block lists all blocks; direct access and no external fragmentation; overhead of an index block per file and a size limit per index block (fixed by multi-level index / the Unix inode). Reads to reach the 10th block: 1, 10, 2.' },
      { type: 'w', tag: 'verified', src: SRC_PP + ' (Q32)', scene: 'directory', q: 'What is the difference between hard links and soft links in a file system?',
        a: 'Hard link: another directory entry pointing to the same inode (same inode number). Deleting the original name does not delete the data (freed only when the link count is 0). Cannot point to a directory or cross file systems. Linux: ln target name. Soft (symbolic) link: a separate small file that stores the path of the target, like a shortcut. It has its own inode, breaks ("dangling") if the target is deleted, but can point to directories and cross file systems. Linux: ln -s target name.' },
      { type: 'w', tag: 'core', scene: 'access', q: 'Sequential vs direct vs indexed access: explain each with an example.',
        a: 'Sequential: read the records in order, one after another ("read next"), e.g. processing a log file or playing a song from the start. Direct (random): jump to any record by its number ("read n"), e.g. a database reading customer record 5000. Indexed: look the key up in an index first, then jump directly to that place, e.g. finding a student\'s record by roll number, like using a book\'s index.' },
      { type: 'w', tag: 'core', scene: 'directory', q: 'Compare single-level, two-level, tree and acyclic-graph directory structures.',
        a: 'Single-level: one directory for everyone; simple, but every name must be unique. Two-level: a master directory with one directory per user; same names allowed for different users, but no sub-folders and hard to share. Tree: folders inside folders with absolute and relative paths; what Windows and Linux use; but one file cannot be in two places. Acyclic graph: a tree plus links, so files and folders can be shared in two places; cycles are not allowed.' },
      { type: 'w', tag: 'core', scene: 'filesystems', q: 'FAT32 vs NTFS: give four differences.',
        a: 'FAT32: no journaling, no file permissions, one file at most 4 GB minus 1 byte, very compatible (pen drives, memory cards), links kept in the FAT. NTFS: the default file system of modern Windows, metadata journaling ($LogFile), permissions (access control lists), encryption and compression, hard and soft links, very large files, metadata in the Master File Table.' },
    ]},

    { title: 'D. Numericals (inode, allocation, bitmap)', note: 'Units: K = 2^10, M = 2^20, G = 2^30. Pointers per block n = block size ÷ pointer size; max file = (direct + n + n² + n³) × block size. Bitmaps: 1 = free. Every answer was checked with a script and by hand.', qs: [
      { type: 'w', tag: 'new', scene: 'inode', q: 'An inode has 12 direct pointers, one single, one double and one triple indirect pointer. The block size is 4 KB and a pointer is 4 bytes. Find the data reachable at each level and the maximum file size.',
        a: 'n = 4096 ÷ 4 = 1024. Direct: 12 × 4 KB = 48 KB. Single: 1024 × 4 KB = 4 MB. Double: 1024² × 4 KB = 4 GB. Triple: 1024³ × 4 KB = 4 TB. Total = (12 + 1024 + 1024² + 1024³) × 4096 = 4,402,345,721,856 bytes ≈ 4 TB (the triple level dominates).' },
      { type: 'w', tag: 'new', scene: 'inode', q: 'A small file system\'s inode has 8 direct pointers and 1 single indirect pointer. Blocks are 1 KB and block addresses are 4 bytes. What is the maximum file size?',
        a: 'n = 1024 ÷ 4 = 256. Max = (8 + 256) × 1 KB = 264 KB (8 KB direct + 256 KB through the single indirect block).' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'inode', q: 'A file system uses 1 KB blocks and 32-bit block addresses. A single indirect block contains only block pointers. How many data blocks can be addressed through one single-indirect pointer?', opts: ['256 blocks', '512 blocks', '1024 blocks', '2048 blocks'], ans: 0,
        a: '32 bits = 4 bytes, so one 1 KB block holds 1024 ÷ 4 = 256 pointers → 256 data blocks.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBF, scene: 'allocation', q: 'A file system uses a block size of 4 KB. A file has a size of 18 KB. How many blocks are required, and how much internal fragmentation occurs?', opts: ['4 blocks and 2 KB', '5 blocks and 2 KB', '5 blocks and 1 KB', '6 blocks and 2 KB'], ans: 1,
        a: '18 ÷ 4 = 4.5 → round up to 5 blocks = 20 KB. Wasted in the last block = 20 − 18 = 2 KB of internal fragmentation.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'allocation', q: 'A file system uses linked allocation with one pointer stored inside every 4 KB data block. Each pointer occupies 4 bytes. What is the maximum useful data capacity of a 100-block file?', opts: ['399,600 bytes', '409,200 bytes', '409,600 bytes', '409,900 bytes'], ans: 1,
        a: 'Each block carries 4096 − 4 = 4092 bytes of data. 100 × 4092 = 409,200 bytes.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'allocation', q: 'A file starts at physical block 500 and contains 40 blocks using contiguous allocation. What is the physical block corresponding to logical block 25?', opts: ['Block 523', 'Block 524', 'Block 525', 'Block 526'], ans: 2,
        a: 'Logical blocks are counted from 0, so logical block i is at start + i = 500 + 25 = 525. (The file occupies blocks 500 to 539.)' },
      { type: 'w', tag: 'new', scene: 'freespace', q: 'A 64 GB disk uses 4 KB blocks and a bit vector for free space. How big is the bitmap?',
        a: 'Blocks = 2³⁶ ÷ 2¹² = 2²⁴ = 16,777,216. One bit each → 2²⁴ bits = 2²¹ bytes = 2 MB.' },
      { type: 'w', tag: 'new', scene: 'freespace', q: 'A 16-block disk has the bit vector 0011 1100 1111 1100 (block 0 on the left, 1 = free). (a) Which blocks are free? (b) Which is the first free block? (c) Write the free space with the counting method.',
        a: '(a) Blocks 2, 3, 4, 5, 8, 9, 10, 11, 12, 13 (10 free). (b) Block 2 (position of the first 1). (c) (2, 4) and (8, 6): 4 free blocks starting at 2, and 6 free blocks starting at 8.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'The directory entry / file control block is already in memory. How many disk reads are needed to read the 10th block of a file with (a) contiguous, (b) linked, (c) FAT with the table cached in RAM, (d) indexed allocation?',
        a: '(a) 1: address = start + 9. (b) 10: blocks 1 to 9 must be read to follow their pointers, then block 10. (c) 1: the chain is followed in the table in RAM, then the block is read. (d) 2: the index block, then the data block (1 if the index block is already in memory).' },
      { type: 'w', tag: 'new', scene: 'allocation', q: 'A 2 GB FAT partition uses 4 KB clusters and 4-byte FAT entries. How big is the FAT (one copy)?',
        a: 'Clusters = 2³¹ ÷ 2¹² = 2¹⁹ = 524,288. One 4-byte entry each → 524,288 × 4 = 2,097,152 bytes = 2 MB. (Microsoft notes FAT volumes keep two copies of the table.)' },
    ]},

    { title: 'E. Scenarios and follow-up questions', note: 'Interviewers ask these after the definition to see if you can apply it.', qs: [
      { type: 'w', tag: 'new', scene: 'filesystems', q: 'You try to copy a 5 GB movie to a pen drive that has 16 GB free, but the copy fails. What is the most likely reason, and how do you fix it?',
        a: 'The pen drive is formatted as FAT32, where a single file can be at most 4 GB minus 1 byte (2³² − 1 bytes). Free space is not the problem. Fix: back up the drive and reformat it as exFAT (made for flash drives, very large files) or NTFS.' },
      { type: 'w', tag: 'new', scene: 'differences', q: 'A video player reads movies from start to end, while a banking database jumps to random records all day. Which allocation method suits each, and why?',
        a: 'Video (sequential, large, rarely changed): contiguous is ideal, because reading in order needs almost no disk-arm movement; linked also works for sequential reading. Database (random access, growing): indexed (or the inode\'s multi-level index), because any block is found through the index in a couple of reads, there is no external fragmentation, and the file can grow. Linked would be slow for random jumps.' },
      { type: 'w', tag: 'new', scene: 'directory', q: 'You run ln report.txt r2 and ln -s report.txt r3, then delete report.txt. What happens to r2 and r3? Why?',
        a: 'r2 is a hard link: another name for the same inode, so the data is still there and r2 works (the link count dropped from 2 to 1). r3 is a soft link: it only stores the path "report.txt", which no longer exists, so r3 is now a dangling (broken) link.' },
      { type: 'w', tag: 'new', scene: 'journaling', q: 'The power fails while a file is being saved on an ext4 disk. Walk through what happens on reboot.',
        a: 'On mount, the file system reads its journal. Each transaction that has a commit record is replayed: its changes are written again to their real places (redo), which is safe even if some were already written. Transactions without a commit record are skipped, because the real structures were never touched for them. The file system is consistent without a whole-disk scan. (Changes that were not yet committed at the moment of the crash are lost, but the structure is consistent.)' },
      { type: 'w', tag: 'new', scene: 'allocation', q: 'Is FAT an example of linked or indexed allocation? Explain.',
        a: 'Linked. Each file is still a chain of blocks: the directory gives the first block, and each FAT entry gives the next block of the file or an end marker. FAT only moves the links out of the data blocks into one table at the start of the disk, which can be cached in RAM for faster random access.' },
      { type: 'w', tag: 'new', scene: 'what', q: 'Where is a file\'s name stored in Unix, and why does that make hard links possible?',
        a: 'In the directory entry, as a pair (name, inode number); the inode itself has no name. So two directory entries, even in different directories, can hold the same inode number: two names for one file. The inode\'s link count records how many names it has.' },
      { type: 'w', tag: 'new', scene: 'inode', q: 'Does Linux ext4 use the direct / single / double / triple indirect scheme?',
        a: 'Classic ext2 and ext3 use that multi-level index. ext4 uses extents: one entry = a start block plus a length, describing a whole contiguous run of blocks (OSTEP; Wikipedia: "Extents replace the traditional block mapping scheme used by ext2 and ext3"). The inode numericals in exams still use the classic scheme.' },
    ]},

    { title: 'F. MCQs (placement test / IBPS style)', note: 'Click an option. The correct answer is shown after you choose.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'indexed', q: 'Which file allocation method uses a separate index block to store addresses of file blocks?', opts: ['Linked allocation', 'Contiguous allocation', 'Indexed allocation', 'Sequential allocation'], ans: 2,
        a: 'Indexed allocation keeps all block addresses of a file in its index block.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'allocation', q: 'Which table is used in MS DOS for linked list allocation?', opts: ['TLB', 'Page Table', 'FAT', 'Index Table'], ans: 2,
        a: 'The File Allocation Table (FAT). TLB and page table belong to memory management (Lesson 27).' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'allocation', q: 'The FAT is used much as a _______.', opts: ['stack', 'linked list', 'data', 'pointer'], ans: 1,
        a: 'Linked list: each FAT entry points to the next block of the file.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'allocation', q: 'Which of the following is not a type of file allocation system.', opts: ['Linked allocation', 'Contiguous system allocation', 'Non-contiguous system allocation', 'Indexed allocation'], ans: 2,
        a: 'The three methods are contiguous, linked and indexed. "Non-contiguous system allocation" is not one of them.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'journaling', q: 'What is called Journaling in Linux operating system?', opts: ['Process scheduling', 'File saving as transaction', 'A type of thread', 'An editor'], ans: 1,
        a: 'Journaling writes each change as a transaction in a log first, then applies it.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBA, scene: 'directory', q: 'The sequence of directory names leading to a file is called a _________.', opts: ['User files', 'Path', 'Root', 'Partition'], ans: 1,
        a: 'A path, e.g. /home/asha/resume.pdf.' },
      { type: 'mcq', tag: 'verified', src: SRC_TBF, scene: 'allocation', q: 'Fragmentation of the file system', opts: ['occurs only if the file system is used improperly', 'can always be prevented', 'can be temporarily removed by compaction', 'is a characteristic of all file systems'], ans: 2,
        a: 'Compaction (defragmentation) moves files together to remove the gaps, until new deletions create gaps again.' },
      { type: 'mcq', tag: 'mcq', scene: 'differences', q: 'Which allocation method supports direct access AND has no external fragmentation?', opts: ['Contiguous', 'Linked', 'Indexed', 'None of these'], ans: 2,
        a: 'Indexed. Contiguous has direct access but external fragmentation; linked has no external fragmentation but no fast direct access.' },
      { type: 'tf', tag: 'mcq', scene: 'what', q: 'An inode stores the name of the file.', ans: false,
        a: 'False. The directory stores (name, inode number) pairs; the inode stores type, permissions, owner, size, timestamps, link count and block pointers.' },
      { type: 'tf', tag: 'mcq', scene: 'filesystems', q: 'A FAT32 pen drive can store a single 6 GB file.', ans: false,
        a: 'False. A FAT32 file can be at most 4 GB minus 1 byte. Use exFAT or NTFS for bigger files.' },
      { type: 'mcq', tag: 'mcq', scene: 'freespace', q: 'In a bit vector where 1 = free and 0 = allocated, the map of an 8-block disk is 0001 1011 (block 0 on the left). Which is the first free block?', opts: ['0', '3', '4', '7'], ans: 1,
        a: 'The first 1 is at position 3 (positions 0, 1, 2 are 0), so block 3 is the first free block.' },
    ]},

    { title: 'G. GATE / Govt corner', note: 'Previous-year questions copied from pages that show the accepted answer. Mainly for GATE / IBPS SO / RBI / NABARD / SEBI. Read once.', qs: [
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2004 (examside explanation: option C)', scene: 'gate', q: 'GATE CS 2004. A Unix-style i-node has 10 direct pointers and one single, one double and one triple indirect pointer. Disk block size is 1 Kbyte, disk block address is 32 bits, and 48-bit integers are used. What is the maximum possible file size?', opts: ['2^24 bytes', '2^32 bytes', '2^34 bytes', '2^48 bytes'], ans: 2,
        a: 'n = 1024 ÷ 4 = 256. Max = (10 + 256 + 256² + 256³) × 1024 = 17,247,250,432 bytes ≈ 2²⁴ × 2¹⁰ = 2³⁴ bytes (the triple level dominates). The 48-bit size field can hold this, so it is not the limit.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2019 (correct answer 4)', scene: 'gate', q: 'GATE CS 2019. The index node (inode) of a Unix-like file system has 12 direct, one single-indirect and one double-indirect pointers. The disk block size is 4 kB, and the disk block address is 32-bits long. The maximum possible file size is (rounded off to 1 decimal place) ___________ GB.',
        a: '4.0. n = 4096 ÷ 4 = 1024. Max = (12 + 1024 + 1024²) × 4096 = 49,152 + 4,194,304 + 4,294,967,296 = 4,299,210,752 bytes. ÷ 2³⁰ = 4.004 → 4.0 GB. (Dividing by 10⁹ would give 4.3, which is not the key.)' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2012 (examside explanation: option B)', scene: 'gate', q: 'GATE CS 2012. A file system with 300 G Byte disk uses a file descriptor with 8 direct block addresses, 1 indirect block address and 1 doubly indirect block address. The size of each disk block is 128 Bytes and the size of each disk block address is 8 Bytes. The maximum possible file size in this file system is', opts: ['3 K Bytes', '35 K Bytes', '280 K Bytes', 'dependent on the size of the disk'], ans: 1,
        a: 'n = 128 ÷ 8 = 16. Max = (8 + 16 + 16²) × 128 = 280 × 128 = 35,840 bytes = 35 KB. The 300 GB disk is not the limit; the descriptor structure is.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2014 Set 2 (correct answer 99.55 to 99.65)', scene: 'gate', q: 'GATE CS 2014 (Set 2). A FAT (file allocation table) based file system is being used and the total overhead of each entry in the FAT is 4 bytes in size. Given a 100 × 10<sup>6</sup> bytes disk on which the file system is stored and data block size is 10<sup>3</sup> bytes, the maximum size of a file that can be stored on this disk in units of 10<sup>6</sup> bytes is __________.',
        a: '99.6. Blocks = 100 × 10⁶ ÷ 10³ = 10⁵. FAT = 10⁵ × 4 = 0.4 × 10⁶ bytes, stored on the same disk. Space left for one file = 100 × 10⁶ − 0.4 × 10⁶ = 99.6 × 10⁶ bytes.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2017 Set 2 (correct option D)', scene: 'gate', q: 'GATE CS 2017 (Set 2). In a file allocation system, which of the following allocation scheme(s) can be used if no external fragmentation is allowed? I. Contiguous &nbsp; II. Linked &nbsp; III. Indexed', opts: ['I and III only', 'II only', 'III only', 'II and III only'], ans: 3,
        a: 'II and III only. Contiguous allocation needs runs of adjacent free blocks, so it suffers external fragmentation. Linked and indexed can use any free block anywhere.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2008 (examside explanation: option D)', scene: 'gate', q: 'GATE CS 2008. The data blocks of a very large file in the Unix file system are allocated using', opts: ['contiguous allocation', 'linked allocation', 'indexed allocation', 'an extension of indexed allocation.'], ans: 3,
        a: 'An extension of indexed allocation: the inode\'s combined / multi-level index with single, double and triple indirect blocks.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2003 (examside explanation: option A)', scene: 'gate', q: 'GATE CS 2003. Using a larger block size in a fixed block size file system leads to', opts: ['better disk throughput but poorer disk space utilization', 'better disk throughput and better disk space utilization', 'poorer disk throughput but better disk space utilization', 'poorer disk throughput and poorer disk space utilization'], ans: 0,
        a: 'Bigger blocks → more data per disk access (better throughput), but more space wasted in each file\'s last block (internal fragmentation → poorer space utilisation).' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '2002 (examside explanation: option C)', scene: 'gate', q: 'GATE CS 2002. In the index allocation scheme of blocks to a file, the maximum possible size of the file depends on', opts: ['The size of the blocks, and the size of the address of the blocks.', 'The number of blocks used for the index, and the size of the blocks.', 'The size of the blocks, the number of blocks used for the index, and the size of the address of the blocks.', 'None of the above.'], ans: 2,
        a: 'Max size = (number of index blocks × block size ÷ address size) × block size, so all three matter: block size, number of index blocks and address size.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2022 (correct answer 153)', scene: 'gate', q: 'GATE CS 2022. Consider two file systems A and B, that use contiguous allocation and linked allocation, respectively. A file of size 100 blocks is already stored in A and also in B. Now, consider inserting a new block in the middle of the file (between 50<sup>th</sup> and 51<sup>st</sup> block), whose data is already available in the memory. Assume that there are enough free blocks at the end of the file and that the file control blocks are already in memory. Let the number of disk accesses required to insert a block in the middle of the file in A and B are n<sub>A</sub> and n<sub>B</sub>, respectively, then the value of n<sub>A</sub> + n<sub>B</sub> is _____________.',
        a: '153. A (contiguous): blocks 51 to 100 each move one place down: 50 reads + 50 writes, then 1 write for the new block → n<sub>A</sub> = 101. B (linked): read blocks 1 to 50 to reach the 50th (50 reads), write the new block with its pointer set to the old 51st block (1 write), rewrite block 50 so it points to the new block (1 write) → n<sub>B</sub> = 52. Total = 101 + 52 = 153.' },
      { type: 'w', tag: 'verified', src: SRC_EX + '2026 Set 2 (correct answer 16417)', scene: 'gate', q: 'GATE CS 2026 (Set 2). To keep track of free blocks in a file system, one of the two approaches is generally used - using bitmaps (bit vectors) or using linked lists. Consider that the linked list approach is used to keep track of free blocks in a file system. Assume that the disk size is 16 GB, block size is 2 KB, and block numbers used are 32-bit long. A single pointer of size 4 bytes is used in each block of the list to point to the next block of the list. The number of blocks required to hold the free disk block numbers is ____ (answer in integer) Note: 1 K = 2<sup>10</sup> and 1 G = 2<sup>30</sup>',
        a: '16417. Blocks on the disk = 2³⁴ ÷ 2¹¹ = 2²³ = 8,388,608 (the key lists all of them). Each list block keeps 4 bytes for the next pointer, so it holds (2048 − 4) ÷ 4 = 511 block numbers. 8,388,608 ÷ 511 = 16416.06… → round up to 16417 (511 × 16416 = 8,388,576, leaving 32 numbers for one more block). This is the grouping idea from the lesson.' },
      { type: 'mcq', tag: 'verified', src: SRC_EX + '1993 (examside explanation: option B)', scene: 'gate', q: 'GATE CS 1993. The root directory of a disk should be placed:', opts: ['At a fixed address in main memory', 'At a fixed location on the disk', 'Any where on the disk', 'At a fixed location on the system disk'], ans: 1,
        a: 'At a fixed location on the disk: when the disk is mounted, the file system must find its root without any other directory to look it up in (e.g. the root directory area after the FAT, or inode 2 in Unix file systems, per examside\'s explanation).' },
      { type: 'w', tag: 'verified', src: SRC_ADDA + '2024 Held on 14 December 2024" PDF (Q7, Ans. (d))', scene: 'gate', q: 'IBPS SO IT Officer Mains 2024 (held 14 December 2024; memory-based paper). Which of the following is NOT a valid file system format used in operating systems? (a) NTFS (b) exFAT (c) FAT32 (d) FAT84 (e) ReFS',
        a: '(d) FAT84. NTFS, exFAT and FAT32 are Microsoft file systems, and ReFS (Resilient File System) is a newer Microsoft file system for servers (Microsoft Learn). There is no FAT84.' },
      { type: 'w', tag: 'verified', src: SRC_ADDA + '2022 Held on 29 January 2023" PDF (Q44, Ans. (d))', scene: 'gate', q: 'IBPS SO IT Officer Mains 2022 (held 29 January 2023; memory-based paper). What are the partitioning styles available in Windows operating systems? (a) NTFS and FAT32 (b) Primary and Extended (c) Logical and Physical (d) MBR and GPT (e) BIOS and UEFI',
        a: '(d) MBR and GPT (Lesson 5). Trap: NTFS and FAT32 are file systems that live inside a partition, not partition styles; BIOS and UEFI are firmware.' },
      { type: 'w', tag: 'verified', src: SRC_ADDA + '2023 Held on 28 January 2024" PDF (Q16, Ans. (a))', scene: 'gate', q: 'IBPS SO IT Officer Mains 2023 (held 28 January 2024; memory-based paper). What is the maximum file size supported by the original Macintosh Hierarchical File System (HFS)? (a) 2 GB (b) 4 GB (c) 8 GB (d) 16 GB (e) 32 GB',
        a: '(a) 2 GB. Wikipedia\'s HFS page also gives a maximum file size of 2 GB. Awareness only: it shows that govt exams ask file-system limits, so also remember FAT32 = 4 GB minus 1 byte.' },
    ]},
  ],
};
