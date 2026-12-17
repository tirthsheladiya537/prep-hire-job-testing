window.PrepHire = window.PrepHire || {};
window.PrepHire.Data = window.PrepHire.Data || {};

window.PrepHire.Data.companies = [
  {
    id: "tcs",
    name: "TCS (Tata Consultancy Services)",
    shortTag: "Mass + Elite Hiring (NQT / Digital / Prime)",
    logoBg: "#0F172A",
    logoText: "TCS",
    tier: "Service & Consulting",
    roles: ["Ninja (₹3.36–3.6 LPA)", "Digital (₹7.0 LPA)", "Prime (₹9.0–11.5 LPA)"],
    eligibility: {
      cgpa: "60% or 6.0 CGPA throughout 10th, 12th, Diploma, and Graduation",
      backlogs: "Maximum 1 pending backlog at interview; 0 at joining",
      gap: "Maximum 24 months (2 years) academic gap with valid reason",
      branches: "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc (All branches eligible for NQT)"
    },
    examPattern: {
      platform: "TCS iON (In-Center / Remote Proctored)",
      negativeMarking: "No negative marking",
      totalDuration: "190 Minutes (Foundation + Advanced)",
      sections: [
        { name: "Part A: Numerical Ability", questions: "20 Qs", duration: "25 mins", notes: "Percentages, Profit/Loss, Time & Work, PnC, Probability" },
        { name: "Part A: Verbal Ability", questions: "25 Qs", duration: "25 mins", notes: "Reading Comprehension, Para-jumbles, Error Spotting" },
        { name: "Part A: Reasoning Ability", questions: "20 Qs", duration: "25 mins", notes: "Syllogisms, Seating Arrangement, Blood Relations, Data Sufficiency" },
        { name: "Part B: Advanced Quant & Reasoning", questions: "15 Qs", duration: "25 mins", notes: "Mandatory for Digital & Prime shortlisting" },
        { name: "Part B: Advanced Coding", questions: "2–3 Coding Qs", duration: "90 mins", notes: "1 Easy-Medium (Arrays/Strings) + 1–2 Medium-Hard (DP/Graphs/Sliding Window)" }
      ]
    },
    syllabus: {
      "Quantitative Aptitude": ["Number System & Divisibility", "Percentages, Profit & Loss, SI/CI", "Time, Speed & Distance, Boats & Streams", "Time & Work, Pipes & Cisterns", "Permutations, Combinations & Probability", "Data Interpretation (Bar, Pie, Tables)"],
      "Reasoning & Verbal": ["Syllogisms & Venn Diagrams", "Number & Letter Series", "Circular & Linear Seating Arrangement", "Cloze Test & Para Completion", "Sentence Correction & Vocabulary"],
      "Coding & Technical": ["Arrays, Strings & Matrix Manipulation", "Hashing & Sliding Window", "Recursion, Stacks & Queues", "Basic Dynamic Programming & BFS/DFS", "OOPs, DBMS (Joins, Normalization), OS & CN Basics"]
    },
    rounds: [
      { title: "Round 1: TCS NQT Integrated Test", desc: "Foundation section determines Ninja eligibility; Advanced Quant + Coding scores unlock Digital & Prime interviews." },
      { title: "Round 2: Technical Interview", desc: "Live coding questions, resume project deep-dive, SQL queries, OOP concepts, and emerging tech awareness." },
      { title: "Round 3: Managerial & HR Interview", desc: "Scenario-based teamwork questions, willingness to relocate/work in shifts, and cultural fit." }
    ],
    tips: [
      "Solve both Advanced Coding questions cleanly with edge-case handling to get shortlisted for Prime (₹9+ LPA).",
      "Be prepared to explain every project on your resume—architecture, database schema, and your exact contribution.",
      "Part A has strict per-section timers with no jumping back—practice timed drills."
    ]
  },
  {
    id: "amazon",
    name: "Amazon",
    shortTag: "Product & Cloud Giant (SDE-1 / Intern)",
    logoBg: "#FF9900",
    logoText: "AMZ",
    tier: "FAANG / Product",
    roles: ["SDE Intern (₹1.1L/mo)", "SDE-1 (₹20–28 LPA CTC / ₹16–19 Base)"],
    eligibility: {
      cgpa: "Usually 6.5+ CGPA (No strict cutoff for off-campus, 7.0+ for campus drives)",
      backlogs: "0 active backlogs at the time of application",
      gap: "No strict restriction if skills and experience align",
      branches: "CS, IT, ECE, EE, or strong coding background across engineering"
    },
    examPattern: {
      platform: "HackerRank / Mettl + Work Simulation",
      negativeMarking: "No",
      totalDuration: "105 – 120 Minutes",
      sections: [
        { name: "Coding Assessment", questions: "2 Medium-Hard Qs", duration: "70 mins", notes: "Focus on Trees, Graphs, Greedy, Sliding Window, Heaps" },
        { name: "Work Style & Work Simulation", questions: "Scenario-based", duration: "20–30 mins", notes: "Tested strictly against Amazon's 16 Leadership Principles" },
        { name: "Coding Approach Explanation", questions: "Text Justification", duration: "10 mins", notes: "Explain time & space complexity of both coding solutions" }
      ]
    },
    syllabus: {
      "DSA Heavy Topics": ["Trees (LCA, Diameter, Vertical Order, Serialization)", "Graphs (BFS, DFS, Topological Sort, Dijkstra, Number of Islands)", "Heaps / Priority Queue (Merge K Lists, Top K Frequent)", "Sliding Window & Two Pointers", "Dynamic Programming (LIS, Knapsack, House Robber, Word Break)", "Trie & LRU Cache Design"],
      "CS Fundamentals & LLD": ["Object-Oriented Design (Parking Lot, Splitwise, Elevator)", "OS Concurrency (Deadlocks, Semaphores, Threads)", "DBMS Indexing & ACID Properties"],
      "Leadership Principles": ["Customer Obsession", "Ownership", "Dive Deep", "Bias for Action", "Have Backbone; Disagree and Commit", "Deliver Results"]
    },
    rounds: [
      { title: "Round 1: Online Assessment (OA)", desc: "2 DSA problems + Work Style Assessment. Passing all test cases in both problems is strongly recommended." },
      { title: "Round 2: Technical Interview 1 (DSA)", desc: "60 mins: 2 live DSA problems on an online editor. Must write bug-free code, dry-run, and analyze Big-O." },
      { title: "Round 3: Technical Interview 2 (DSA + LLD)", desc: "60 mins: 1–2 DSA questions + Object-Oriented Design / CS fundamentals + 15 mins Leadership Principles." },
      { title: "Round 4: Bar Raiser Round", desc: "Senior engineer tests architectural thinking, edge cases, and deep STAR-format behavioral stories." }
    ],
    tips: [
      "Prepare 2–3 concrete STAR stories for major Amazon Leadership Principles—they carry equal weight to coding!",
      "Always clarify constraints (input size, duplicates, negative values) before writing code.",
      "Practice writing clean modular code without relying on IDE auto-complete."
    ]
  },
  {
    id: "google",
    name: "Google",
    shortTag: "STEP / SWE Intern & SWE-L3",
    logoBg: "#1A73E8",
    logoText: "GOOG",
    tier: "FAANG / Product",
    roles: ["SWE Intern (₹1.1L/mo)", "SWE University Grad L3 (₹30–45 LPA CTC)"],
    eligibility: {
      cgpa: "No rigid cutoff off-campus; 7.5+ CGPA preferred on campus",
      backlogs: "0 active backlogs",
      gap: "No restriction",
      branches: "B.Tech / M.Tech / Dual Degree in CS or allied branches"
    },
    examPattern: {
      platform: "Google Coding Environment / HackerEarth",
      negativeMarking: "No",
      totalDuration: "90 Minutes",
      sections: [
        { name: "Online Coding Challenge", questions: "2 Hard-leaning Medium Qs", duration: "90 mins", notes: "Heavy on Graphs, DP, Trees, Strings, Binary Search on Answer" }
      ]
    },
    syllabus: {
      "Core Algorithmic Focus": ["Graph Algorithms (Shortest Path, Union-Find, SCC, DAG DP)", "Dynamic Programming (Intervals, Bitmask, Tree DP, Grid DP)", "Binary Search on Answer & Monotonic Stack/Queue", "Tries, Segment Trees / Fenwick Trees (occasionally)", "String Algorithms (KMP, Rolling Hash) & Backtracking"]
    },
    rounds: [
      { title: "Round 1: Online Assessment / Recruiter Screen", desc: "2 challenging algorithmic problems testing optimal time & space complexity." },
      { title: "Round 2–4: 3 Technical Coding Interviews", desc: "45 mins each in Google Docs-style plain editor. Often 1 core problem with 2 progressive follow-up twists." },
      { title: "Round 5: Googleyness & Leadership", desc: "Tests ambiguity handling, collaboration, ethical judgment, and inclusive teamwork." }
    ],
    tips: [
      "Think out loud continuously; Google interviewers evaluate your thought process and how you respond to hints.",
      "Expect follow-ups that change constraints (e.g., streaming input, distributed memory, or K-th variant).",
      "Write clean helper functions and verify edge cases by walking through a small example line by line."
    ]
  },
  {
    id: "infosys",
    name: "Infosys",
    shortTag: "SE / DSE / Specialist Programmer",
    logoBg: "#007CC3",
    logoText: "INFY",
    tier: "Service & Consulting",
    roles: ["System Engineer (₹3.6 LPA)", "DSE (₹6.25 LPA)", "Specialist Programmer (₹9.5 LPA)"],
    eligibility: {
      cgpa: "60% or 6.0 CGPA in 10th, 12th, and Graduation (65% for some campus drives)",
      backlogs: "No active backlogs",
      gap: "Max 1–2 years permitted",
      branches: "B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc (CS/IT)"
    },
    examPattern: {
      platform: "Infosys Assessment Platform (InfyTQ / HackWithInfy)",
      negativeMarking: "No",
      totalDuration: "100 Mins (SE) | 180 Mins (HackWithInfy/SP)",
      sections: [
        { name: "Reasoning Ability (SE)", questions: "15 Qs", duration: "25 mins", notes: "Data Sufficiency, Syllogisms, Visual Reasoning" },
        { name: "Mathematical Ability (SE)", questions: "10 Qs", duration: "35 mins", notes: "PnC, Probability, Ratio, Cryptarithmetic" },
        { name: "Verbal Ability (SE)", questions: "20 Qs", duration: "20 mins", notes: "RC, Critical Reasoning, Grammar" },
        { name: "Pseudocode & Puzzle Solving (SE)", questions: "9 Qs", duration: "20 mins", notes: "Bitwise ops, recursion tracing, logic puzzles" },
        { name: "SP / DSE Coding Round", questions: "3 Coding Qs", duration: "180 mins", notes: "1 Easy, 1 Medium (Greedy/Two Pointers), 1 Hard (DP/Graphs)" }
      ]
    },
    syllabus: {
      "SE Track": ["Cryptarithmetic & Number Puzzles", "Pseudocode Tracing (Pointers, Bitwise, Recursion)", "Permutation & Probability", "Verbal Critical Reasoning"],
      "DSE & SP Track": ["Greedy & Interval Scheduling", "Dynamic Programming (1D/2D, Bitmask)", "Graph Traversals & Shortest Paths", "SQL Queries & System Design Basics"]
    },
    rounds: [
      { title: "Round 1: Online Test (SE) or HackWithInfy (DSE/SP)", desc: "Solving 1.5–2+ problems in HackWithInfy unlocks DSE/SP interview tracks." },
      { title: "Round 2: Technical + HR Interview", desc: "For SE: resume, OOPs, DBMS, basic coding. For SP: live hard DSA problem + architecture discussion." }
    ],
    tips: [
      "For SE test, practice pseudocode bitwise/recursion tracing questions—they have high weightage per minute.",
      "For SP role via HackWithInfy, focus heavily on DP, Greedy, and Graph optimizations."
    ]
  },
  {
    id: "accenture",
    name: "Accenture",
    shortTag: "ASE & Advanced ASE Hiring",
    logoBg: "#A100FF",
    logoText: "ACN",
    tier: "Consulting & Tech",
    roles: ["Associate Software Engineer (₹4.5 LPA)", "Advanced ASE (₹6.5 LPA)"],
    eligibility: {
      cgpa: "6.5 CGPA or 60% in Graduation",
      backlogs: "No active backlogs",
      gap: "Max 1 year educational gap",
      branches: "All B.E./B.Tech, MCA, M.Sc (CS/IT) streams"
    },
    examPattern: {
      platform: "HirePro / CoCubes (Elimination at Round 1)",
      negativeMarking: "No",
      totalDuration: "90 mins (Cognitive & Tech) + 45 mins (Coding)",
      sections: [
        { name: "Cognitive Assessment", questions: "50 Qs", duration: "50 mins", notes: "English Ability, Critical Reasoning, Abstract Reasoning" },
        { name: "Technical Assessment", questions: "40 Qs", duration: "40 mins", notes: "Pseudocode, Cloud, Networking, MS Office/Security" },
        { name: "Coding Assessment (Non-mandatory -> Mandatory for AASE)", questions: "2 Qs", duration: "45 mins", notes: "Arrays, Strings, Basic Math/Hashing" },
        { name: "Communication Assessment", questions: "Speaking/Listening", duration: "20 mins", notes: "Pronunciation, fluency, reading & sentence repetition" }
      ]
    },
    syllabus: {
      "Cognitive & Technical": ["Abstract Pattern Sequences", "Flowcharts & Pseudocode", "Cloud Computing Basics (IaaS/PaaS/SaaS)", "Computer Networks & Cyber Security Basics"],
      "Coding": ["String Palindromes/Anagrams", "Array Subarray Sums & Sorting", "Number Conversions & Bitwise Logic"]
    },
    rounds: [
      { title: "Round 1: Cognitive & Technical Test", desc: "Strict sectional elimination; clearing unlocks Coding immediately." },
      { title: "Round 2: Coding Round", desc: "2 coding questions (45 mins). Clearing both boosts chances for ₹6.5 LPA AASE." },
      { title: "Round 3: Communication Test", desc: "AI-evaluated spoken English test (find a quiet room with a clear mic!)." },
      { title: "Round 4: Combined Tech + HR Interview", desc: "Project explanation, situational judgment, and teamwork questions." }
    ],
    tips: [
      "Technical MCQs test Cloud & Networking fundamentals alongside Pseudocode—revise OSI layers and Cloud models.",
      "Do not skip the Communication round prep; background noise can hurt AI scoring."
    ]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    shortTag: "SWE Intern & SDE-1 (L59)",
    logoBg: "#00A4EF",
    logoText: "MSFT",
    tier: "FAANG / Product",
    roles: ["SWE Intern (₹1.25L/mo)", "SDE-1 L59 (₹22–44 LPA CTC)"],
    eligibility: {
      cgpa: "7.0+ CGPA typically for campus drives",
      backlogs: "0 active backlogs",
      gap: "No rigid restriction",
      branches: "CS, IT, ECE, EE, Mathematics & Computing"
    },
    examPattern: {
      platform: "Codility",
      negativeMarking: "No",
      totalDuration: "90 – 110 Minutes",
      sections: [
        { name: "Coding Problems", questions: "2–3 Qs", duration: "90–110 mins", notes: "Focus on clean edge-case handling, Trees, Strings, Arrays, DP" }
      ]
    },
    syllabus: {
      "Key Focus Areas": ["Linked Lists & Trees (BST validation, Zigzag, Morris Traversal)", "Arrays, Hashing & Matrix Rotations", "Dynamic Programming & Memoization", "Operating Systems (Processes vs Threads, Virtual Memory)", "Low-Level Design & Clean Code"]
    },
    rounds: [
      { title: "Round 1: Codility Online Test", desc: "Codility does not show all hidden edge cases—you must write your own custom test cases!" },
      { title: "Round 2 & 3: Technical Rounds", desc: "DSA + debugging + resume projects + CS Core (OS/DBMS)." },
      { title: "Round 4: AA (As Appropriate) / Hiring Manager", desc: "Design discussion, ownership mindset, and alignment with Microsoft's growth mindset." }
    ],
    tips: [
      "Always test empty inputs, single elements, negative numbers, and integer overflow on Codility.",
      "Microsoft values Growth Mindset—show curiosity and ability to learn from past project failures."
    ]
  },
  {
    id: "zoho",
    name: "Zoho",
    shortTag: "Core Programming & System Design",
    logoBg: "#E42527",
    logoText: "ZOHO",
    tier: "Product SaaS",
    roles: ["Member of Technical Staff (₹7–10 LPA)", "QA Engineer (₹5.5–7 LPA)"],
    eligibility: {
      cgpa: "No strict CGPA cutoff; skills & logic take priority",
      backlogs: "Depends on drive; off-campus open to strong coders",
      gap: "Open to career switchers and gap candidates with proof of skill",
      branches: "Any degree with strong C/C++/Java fundamentals"
    },
    examPattern: {
      platform: "Offline / Zoho Custom Platform",
      negativeMarking: "No",
      totalDuration: "90 mins (Round 1) + 180 mins (Round 2 & 3)",
      sections: [
        { name: "Round 1: General Aptitude + C Output", questions: "20–30 Qs", duration: "90 mins", notes: "Pointer arithmetic, recursion, loops, aptitude puzzles" },
        { name: "Round 2: Basic & Medium Programming", questions: "5–7 Qs", duration: "150 mins", notes: "No STL/Collections shortcuts often—solve with raw arrays/strings!" },
        { name: "Round 3: Advanced LLD / Console App", questions: "1 Large App", duration: "180 mins", notes: "Build Railway Reservation, Taxi Booking, Splitwise, or Dungeon Game in console" }
      ]
    },
    syllabus: {
      "C/Java Core": ["Pointers, Recursion, Bitwise, String Manipulation without built-ins", "Matrix Patterns & Spiral/Diagonal Traversals"],
      "Low-Level Design": ["OOP Class Design, Modular Functions, State Management in Console Apps"]
    },
    rounds: [
      { title: "Round 1: Aptitude & C Output Tracing", desc: "Heavy focus on tricky C pointer & loop outputs." },
      { title: "Round 2: Problem Solving (5–6 Coding Qs)", desc: "Pattern printing, array manipulation, string compression without built-in library helpers." },
      { title: "Round 3: Console Application Design", desc: "Build a clean, extensible console application in 2–3 hours (e.g., Call Taxi Booking)." },
      { title: "Round 4 & 5: Technical + HR", desc: "Code walkthrough, SQL queries, and willingness to build long-term products." }
    ],
    tips: [
      "Practice solving string and array problems without using `.split()`, `HashMap`, or STL helpers for Round 2.",
      "For Round 3, focus on clean class separation, input validation, and readable console menus."
    ]
  },
  {
    id: "flipkart",
    name: "Flipkart",
    shortTag: "Flipkart GRiD & Campus SDE-1",
    logoBg: "#2874F0",
    logoText: "FK",
    tier: "Indian Unicorn Product",
    roles: ["SDE Intern (₹1L/mo)", "SDE-1 (₹18–24 LPA + ESOPs)"],
    eligibility: {
      cgpa: "7.0+ CGPA typically",
      backlogs: "0 active backlogs",
      gap: "No strict restriction",
      branches: "CS, IT, ECE, EE"
    },
    examPattern: {
      platform: "SHL / HackerEarth (or GRiD Quiz + Coding)",
      negativeMarking: "No",
      totalDuration: "90 Minutes",
      sections: [
        { name: "Coding Problems", questions: "3 Qs", duration: "90 mins", notes: "1 Easy-Medium, 2 Medium-Hard (Graphs, DP, Greedy, Binary Search)" }
      ]
    },
    syllabus: {
      "DSA & Machine Coding": ["Machine Coding Round: Parking Lot, Snake & Ladder, Cab Booking, Cache", "Graphs (BFS/DFS, Shortest Paths), DP, Greedy, Sliding Window", "High-Level Design Basics (Caching, Load Balancing, DB Sharding)"]
    },
    rounds: [
      { title: "Round 1: Online Coding Test", desc: "3 DSA problems; solving 2.5+ cleanly usually advances." },
      { title: "Round 2: Machine Coding (90 mins)", desc: "Build a working, extensible OOP solution on your local IDE with a demo!" },
      { title: "Round 3: Problem Solving & DSA", desc: "Live coding of 2 medium-hard DSA problems." },
      { title: "Round 4: Hiring Manager", desc: "Deep-dive into projects, ownership, and system architecture." }
    ],
    tips: [
      "Flipkart is famous for its Machine Coding round—practice SOLID principles, Strategy/Factory patterns, and working demos.",
      "Keep your machine-coded solution modular with clear interfaces and a driver class."
    ]
  }
];
