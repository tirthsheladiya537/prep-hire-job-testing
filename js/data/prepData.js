window.PrepHire = window.PrepHire || {};
window.PrepHire.Data = window.PrepHire.Data || {};

window.PrepHire.Data.prep = {
  aptitude: {
    id: "aptitude",
    title: "Aptitude & Reasoning",
    subtitle: "Quantitative formulas, logical shortcuts, and timed placement MCQ drills",
    color: "#2563EB",
    notes: [
      {
        id: "apt-n1",
        title: "Percentages, Profit & Loss, SI/CI",
        tag: "Quantitative",
        readTime: "4 min",
        summary: "Core fraction-to-percentage tables and successive percentage change formulas.",
        points: [
          "Successive % change of a% and b%: Net % = a + b + (a × b) / 100.",
          "Fraction equivalents to memorize: 1/6 = 16.67%, 1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/11 = 9.09%, 1/12 = 8.33%.",
          "Profit % = ((SP - CP) / CP) × 100. Discount % is always calculated on Marked Price (MP).",
          "Dishonest dealer using false weight w instead of W: Gain % = ((W - w) / w) × 100.",
          "Difference between CI and SI for 2 years = P × (R / 100)²; for 3 years = P × (R / 100)² × (3 + R/100)."
        ]
      },
      {
        id: "apt-n2",
        title: "Time, Work, Pipes & Time-Speed-Distance",
        tag: "Quantitative",
        readTime: "5 min",
        summary: "LCM efficiency method, relative speed, and average speed shortcuts.",
        points: [
          "LCM Method: Assume Total Work = LCM of individual days. Efficiency = Work / Days.",
          "MDH Formula: (M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂.",
          "Average Speed for equal distances at speeds x and y = (2xy) / (x + y).",
          "Relative Speed: Same direction = |v₁ - v₂|; Opposite direction = v₁ + v₂. Convert km/h to m/s by multiplying by 5/18.",
          "Boats & Streams: Downstream (D) = u + v, Upstream (U) = u - v. Still water speed u = (D + U)/2, Stream v = (D - U)/2."
        ]
      },
      {
        id: "apt-n3",
        title: "Permutations, Combinations & Probability",
        tag: "Quantitative",
        readTime: "4 min",
        summary: "Counting rules, circular arrangements, and complementary probability.",
        points: [
          "nPr = n! / (n - r)! (order matters). nCr = n! / [r! (n - r)!] (selection only).",
          "Circular permutations of n distinct objects: (n - 1)! (divide by 2 if clockwise/anticlockwise are identical, e.g., necklaces).",
          "Number of ways to distribute n identical items into r distinct boxes (empty allowed) = (n + r - 1) C (r - 1).",
          "Complementary Probability: P(at least one) = 1 - P(none).",
          "Bayes' Theorem & Conditional Probability: P(A|B) = P(A ∩ B) / P(B)."
        ]
      },
      {
        id: "apt-n4",
        title: "Syllogisms, Seating & Blood Relations",
        tag: "Logical Reasoning",
        readTime: "4 min",
        summary: "Venn diagram rules and 'Either-Or' complementary pair traps.",
        points: [
          "Always draw the minimum overlapping Venn diagram first, then test 'All possible' conclusions.",
          "Either-Or condition applies ONLY when: (1) Both conclusions are individually false, (2) Both share the same subject & predicate, and (3) They form a complementary pair (Some + No, or All + Some Not).",
          "'Only A are B' translates to 'All B are A' (and B cannot be anything else).",
          "For circular seating facing center: Left = Clockwise, Right = Anticlockwise."
        ]
      }
    ],
    problems: [
      {
        id: "apt-q1",
        type: "mcq",
        difficulty: "Easy",
        topic: "Time & Work",
        question: "A can complete a job in 12 days and B can complete it in 18 days. They work together for 4 days, after which A leaves. In how many more days will B finish the remaining work?",
        options: ["6 days", "8 days", "10 days", "5 days"],
        answerIndex: 1,
        explanation: "Let Total Work = LCM(12, 18) = 36 units. A's rate = 3 u/day, B's rate = 2 u/day. Together = 5 u/day. In 4 days they complete 4 × 5 = 20 units. Remaining = 16 units. B finishes 16 units in 16 / 2 = 8 days."
      },
      {
        id: "apt-q2",
        type: "mcq",
        difficulty: "Medium",
        topic: "Percentages & Profit",
        question: "A shopkeeper marks his goods 40% above cost price and allows a discount of 25%. What is his net profit or loss percentage?",
        options: ["5% Profit", "10% Profit", "5% Loss", "15% Profit"],
        answerIndex: 0,
        explanation: "Using successive % formula: +40 + (-25) + (40 × -25)/100 = 15 - 10 = +5%. Or let CP = 100 → MP = 140 → SP = 140 × 0.75 = 105 → 5% Profit."
      },
      {
        id: "apt-q3",
        type: "mcq",
        difficulty: "Medium",
        topic: "Time, Speed & Distance",
        question: "A train 150m long running at 72 km/h crosses a platform in 20 seconds. What is the length of the platform?",
        options: ["200 m", "250 m", "300 m", "180 m"],
        answerIndex: 1,
        explanation: "Speed = 72 × (5/18) = 20 m/s. Total distance covered in 20s = 20 × 20 = 400 m. Platform length = 400 - 150 = 250 m."
      },
      {
        id: "apt-q4",
        type: "mcq",
        difficulty: "Medium",
        topic: "Probability",
        question: "Two dice are thrown simultaneously. What is the probability of getting a sum that is a prime number?",
        options: ["5/12", "7/18", "1/2", "13/36"],
        answerIndex: 0,
        explanation: "Possible prime sums: 2 (1 way), 3 (2 ways), 5 (4 ways), 7 (6 ways), 11 (2 ways). Total favorable outcomes = 1 + 2 + 4 + 6 + 2 = 15. Probability = 15/36 = 5/12."
      },
      {
        id: "apt-q5",
        type: "mcq",
        difficulty: "Hard",
        topic: "Permutations & Combinations",
        question: "In how many ways can the letters of the word 'PLACEMENT' be arranged so that all vowels always come together?",
        options: ["15,120", "30,240", "7,560", "45,360"],
        answerIndex: 0,
        explanation: "Word 'PLACEMENT' has 9 letters: P, L, C, M, N, T (6 consonants) and A, E, E (3 vowels, E repeats twice). Treat (AEE) as 1 block → 7 units total → 7! ways. Internal vowel arrangement = 3!/2! = 3. Total = 5040 × 3 = 15,120."
      },
      {
        id: "apt-q6",
        type: "mcq",
        difficulty: "Easy",
        topic: "Simple & Compound Interest",
        question: "The difference between compound interest and simple interest on ₹10,000 for 2 years at 10% per annum is:",
        options: ["₹50", "₹100", "₹200", "₹150"],
        answerIndex: 1,
        explanation: "CI - SI for 2 years = P × (R/100)² = 10000 × (10/100)² = 10000 × 0.01 = ₹100."
      }
    ]
  },

  dsa: {
    id: "dsa",
    title: "Data Structures & Algorithms",
    subtitle: "Complexity trade-offs, core algorithmic patterns, and dry-run interview MCQs",
    color: "#7C3AED",
    notes: [
      {
        id: "dsa-n1",
        title: "Time & Space Complexity Cheat Sheet",
        tag: "Foundations",
        readTime: "4 min",
        summary: "Constraint-to-complexity mapping to pick the right algorithm in OAs.",
        points: [
          "n ≤ 12: O(n!) or O(2ⁿ) — Backtracking, Bitmask permutations.",
          "n ≤ 20: O(2ⁿ) or O(n·2ⁿ) — Subset generation, TSP Bitmask DP.",
          "n ≤ 500: O(n³) — Floyd-Warshall, Matrix Chain Multiplication.",
          "n ≤ 5,000: O(n²) — 2D DP, Quadratic array pairs.",
          "n ≤ 10⁵: O(n log n) or O(n) — Sorting, Binary Search, Sliding Window, Heaps, Segment Tree.",
          "n ≥ 10⁸: O(log n) or O(1) — Binary Search, Math / Closed-form formulas."
        ]
      },
      {
        id: "dsa-n2",
        title: "Top 6 Patterns That Solve 80% of Coding Rounds",
        tag: "Patterns",
        readTime: "6 min",
        summary: "When to reach for Sliding Window, Monotonic Stack, Binary Search on Answer, Union-Find, or DP.",
        points: [
          "Sliding Window / Two Pointers: Contiguous subarrays/substrings with a constraint (longest/shortest/count).",
          "Monotonic Stack: Next Greater/Smaller element, Largest Rectangle in Histogram, Daily Temperatures.",
          "Binary Search on Answer: 'Minimize the maximum' or 'Maximize the minimum' over a monotonic search space (e.g., Koko Eating Bananas, Allocate Books).",
          "BFS vs DFS: BFS finds shortest path in unweighted graphs / level-order; DFS explores connected components, cycles, and tree recursion.",
          "Union-Find (DSU): Dynamic connectivity, cycle detection in undirected graphs, Kruskal's MST.",
          "Dynamic Programming: Overlapping subproblems + optimal substructure. Identify state variables first, then write recurrence."
        ]
      },
      {
        id: "dsa-n3",
        title: "Trees, Graphs & Heaps Quick Reference",
        tag: "Core Structures",
        readTime: "5 min",
        summary: "Traversal complexities, BST properties, and Dijkstra vs Bellman-Ford.",
        points: [
          "Inorder traversal of a Binary Search Tree (BST) always yields elements in sorted ascending order.",
          "Height-balanced Binary Tree (N nodes) has height O(log N); skewed tree degrades to O(N).",
          "Dijkstra's Algorithm uses a Min-Heap in O((V + E) log V) and fails on negative edge weights (use Bellman-Ford O(VE)).",
          "Topological Sort (Kahn's BFS with indegrees) works only on Directed Acyclic Graphs (DAGs) and detects cycles if processed nodes < V."
        ]
      }
    ],
    problems: [
      {
        id: "dsa-q1",
        type: "mcq",
        difficulty: "Easy",
        topic: "Complexity Analysis",
        question: "What is the worst-case time complexity of inserting N elements one by one into a Binary Max-Heap vs building a heap bottom-up (heapify) from an array of N elements?",
        options: [
          "O(N log N) and O(N log N)",
          "O(N log N) and O(N)",
          "O(N) and O(N)",
          "O(N²) and O(N log N)"
        ],
        answerIndex: 1,
        explanation: "Inserting N elements individually takes up to log i per step → O(N log N). Bottom-up heapify sums (N/2^h) × h over all heights h, which converges to O(N)."
      },
      {
        id: "dsa-q2",
        type: "mcq",
        difficulty: "Medium",
        topic: "Stacks & Queues",
        question: "Which data structure is optimal for finding the 'Next Greater Element' for every element in an array of size N in O(N) time?",
        options: ["Min-Heap", "Monotonic Decreasing Stack", "Queue", "Binary Search Tree"],
        answerIndex: 1,
        explanation: "A monotonic decreasing stack stores indices of unresolved elements. When a larger element arrives, it pops all smaller elements in O(N) amortized total operations."
      },
      {
        id: "dsa-q3",
        type: "mcq",
        difficulty: "Medium",
        topic: "Graphs",
        question: "In Kahn's algorithm for Topological Sort on a directed graph with V vertices, how do you detect if the graph contains a cycle?",
        options: [
          "Any vertex starts with in-degree > 1",
          "The number of vertices popped from the queue is less than V",
          "The queue grows larger than V/2",
          "A vertex has out-degree 0"
        ],
        answerIndex: 1,
        explanation: "Vertices inside or reachable from a cycle never reach an in-degree of 0, so fewer than V vertices get added to the topological order."
      },
      {
        id: "dsa-q4",
        type: "mcq",
        difficulty: "Medium",
        topic: "Dynamic Programming",
        question: "For the 0/1 Knapsack problem with N items and capacity W, what is the optimal space complexity using a 1D rolling DP array?",
        options: ["O(N × W)", "O(N)", "O(W)", "O(1)"],
        answerIndex: 2,
        explanation: "By iterating capacity w backwards from W down to weight[i], we only need a single 1D array of size W+1, reducing space from O(N×W) to O(W)."
      },
      {
        id: "dsa-q5",
        type: "mcq",
        difficulty: "Hard",
        topic: "Trees & LCA",
        question: "What is the time complexity to find the Lowest Common Ancestor (LCA) of two nodes in a general Binary Tree of N nodes using a single recursive DFS?",
        options: ["O(log N)", "O(N)", "O(N log N)", "O(h²)"],
        answerIndex: 1,
        explanation: "In a general binary tree (not necessarily a BST), a node can be anywhere, so DFS visits at most N nodes → O(N) time and O(H) recursion stack space."
      }
    ]
  },

  technical: {
    id: "technical",
    title: "Technical CS Core",
    subtitle: "OS, DBMS & SQL, Computer Networks, OOP, and System Design interview essentials",
    color: "#059669",
    notes: [
      {
        id: "tech-n1",
        title: "Operating Systems (OS) Essentials",
        tag: "Operating Systems",
        readTime: "5 min",
        summary: "Processes vs Threads, Deadlock Coffman conditions, Paging, and CPU Scheduling.",
        points: [
          "Process vs Thread: Processes have isolated virtual address spaces; threads of the same process share heap, code, and open files but have separate stacks & registers.",
          "4 Deadlock Conditions (Coffman): Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait. Breaking any one prevents deadlock.",
          "Virtual Memory & Thrashing: Page fault happens when a referenced page is not in RAM. Thrashing occurs when CPU spends more time swapping pages than executing.",
          "Mutex vs Semaphore: Mutex is an ownership-based locking mechanism (binary); Semaphore is a signaling mechanism (counting) where any thread can signal."
        ]
      },
      {
        id: "tech-n2",
        title: "DBMS, Normalization & SQL Query Order",
        tag: "DBMS & SQL",
        readTime: "5 min",
        summary: "ACID properties, Indexing (B+ Trees), Normal Forms, and SQL execution order.",
        points: [
          "ACID: Atomicity (all or nothing via undo/redo logs), Consistency (valid state invariants), Isolation (concurrency control), Durability (committed data survives crash).",
          "SQL Execution Order: FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.",
          "Normalization: 1NF (atomic values), 2NF (no partial dependency on composite key), 3NF (no transitive dependency), BCNF (every determinant is a superkey).",
          "Clustered vs Non-Clustered Index: Clustered determines physical row order (1 per table); Non-clustered stores pointers to rows (multiple allowed), typically via B+ Trees."
        ]
      },
      {
        id: "tech-n3",
        title: "Computer Networks & Web Architecture",
        tag: "Networks",
        readTime: "4 min",
        summary: "TCP 3-way handshake, HTTP vs HTTPS, DNS, and Load Balancing.",
        points: [
          "TCP vs UDP: TCP is connection-oriented (SYN → SYN-ACK → ACK), reliable, ordered; UDP is connectionless, faster, used for DNS, video streaming, gaming.",
          "HTTP Status Codes: 2xx (Success), 3xx (Redirect), 400 (Bad Request), 401 (Unauthorized), 403 (Forbidden), 404 (Not Found), 5xx (Server Error).",
          "HTTPS uses TLS handshake: asymmetric encryption (RSA/ECDHE) exchanges a symmetric session key (AES), then fast symmetric encryption protects data.",
          "OSI 7 Layers: Physical, Data Link, Network (IP), Transport (TCP/UDP), Session, Presentation, Application (HTTP, DNS, SMTP)."
        ]
      },
      {
        id: "tech-n4",
        title: "OOP & Low-Level Design Principles",
        tag: "OOP & Design",
        readTime: "4 min",
        summary: "4 Pillars of OOP, SOLID principles, and common Design Patterns.",
        points: [
          "4 Pillars: Encapsulation (bundling data + access control), Abstraction (hiding complexity), Inheritance (code reuse), Polymorphism (compile-time overloading vs runtime overriding).",
          "SOLID: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.",
          "Common Patterns: Singleton (single instance e.g. DB pool), Factory (object creation abstraction), Strategy (interchangeable algorithms), Observer (pub/sub notifications)."
        ]
      }
    ],
    problems: [
      {
        id: "tech-q1",
        type: "mcq",
        difficulty: "Easy",
        topic: "DBMS & SQL",
        question: "Which clause in SQL is evaluated AFTER `GROUP BY` to filter aggregated groups?",
        options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
        answerIndex: 1,
        explanation: "`WHERE` filters individual rows before grouping, whereas `HAVING` filters groups created by `GROUP BY` (e.g., `HAVING COUNT(*) > 5`)."
      },
      {
        id: "tech-q2",
        type: "mcq",
        difficulty: "Medium",
        topic: "Operating Systems",
        question: "Which of the following is NOT one of the four necessary Coffman conditions for a deadlock to occur?",
        options: ["Mutual Exclusion", "Circular Wait", "Preemption", "Hold and Wait"],
        answerIndex: 2,
        explanation: "The condition is 'No Preemption' (resources cannot be forcibly taken away). If preemption IS allowed, deadlock cannot persist."
      },
      {
        id: "tech-q3",
        type: "mcq",
        difficulty: "Medium",
        topic: "Computer Networks",
        question: "Which HTTP status code specifically indicates that the user IS authenticated, but lacks permission to access the requested resource?",
        options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "409 Conflict"],
        answerIndex: 1,
        explanation: "401 means unauthenticated (missing/invalid credentials), whereas 403 Forbidden means identity is known but authorization/role permission is denied."
      },
      {
        id: "tech-q4",
        type: "mcq",
        difficulty: "Medium",
        topic: "DBMS Indexing",
        question: "Why do relational databases like PostgreSQL and MySQL InnoDB prefer B+ Trees over standard Binary Search Trees or Hash Indexes for general table indexing?",
        options: [
          "B+ Trees minimize disk I/O with high fan-out and support fast range queries via linked leaf nodes",
          "B+ Trees have O(1) worst-case lookup for all queries",
          "B+ Trees do not require balancing on inserts",
          "Hash indexes cannot store strings"
        ],
        answerIndex: 0,
        explanation: "B+ Trees pack many keys per disk page (low tree height = fewer disk reads) and link leaf nodes sequentially for efficient `BETWEEN`, `>`, `<`, and `ORDER BY` range scans."
      },
      {
        id: "tech-q5",
        type: "mcq",
        difficulty: "Easy",
        topic: "OOP",
        question: "Runtime polymorphism in Java/C++ is achieved primarily through:",
        options: [
          "Method Overloading",
          "Operator Overloading",
          "Method Overriding (Dynamic Dispatch / Virtual Functions)",
          "Constructor Chaining"
        ],
        answerIndex: 2,
        explanation: "Method overloading is resolved at compile time (static polymorphism). Method overriding via inheritance/interfaces is resolved at runtime using vtable/dynamic dispatch."
      }
    ]
  },

  hr: {
    id: "hr",
    title: "HR & Behavioral Prep",
    subtitle: "STAR framework templates, tough behavioral questions, and model interview answers",
    color: "#D97706",
    notes: [
      {
        id: "hr-n1",
        title: "The STAR Method for Behavioral Interviews",
        tag: "Framework",
        readTime: "3 min",
        summary: "Structure crisp 90-second stories with measurable outcomes.",
        points: [
          "S — Situation (15%): Briefly set context (team size, project, constraint).",
          "T — Task (15%): What was YOUR specific responsibility or goal?",
          "A — Action (50%): Use 'I', not 'we'. Explain technical/interpersonal trade-offs you made.",
          "R — Result (20%): Quantify impact (e.g., 'reduced API latency by 42%', 'delivered 3 days early') + what you learned."
        ]
      },
      {
        id: "hr-n2",
        title: "Crafting 'Tell Me About Yourself' (60-Second Pitch)",
        tag: "Opening",
        readTime: "3 min",
        summary: "Present → Past → Future formula that hooks the interviewer.",
        points: [
          "Present: Who you are right now (degree/role, core stack, key strength).",
          "Past: 1–2 concrete highlights (an internship impact, hackathon win, or flagship project with metrics).",
          "Future: Why THIS company and role excite you specifically."
        ]
      },
      {
        id: "hr-n3",
        title: "Questions to Ask the Interviewer",
        tag: "Closing",
        readTime: "3 min",
        summary: "Show engineering curiosity and cultural awareness at the end of an interview.",
        points: [
          "'What does a successful first 90 days look like for someone joining this team?'",
          "'What is the biggest technical or scaling challenge your team is tackling right now?'",
          "'How does the team balance shipping new features vs paying down tech debt?'"
        ]
      }
    ],
    problems: [
      {
        id: "hr-q1",
        type: "prompt",
        difficulty: "Core",
        topic: "Self Introduction",
        question: "Tell me about yourself and walk me through your resume.",
        hint: "Follow Present → Past → Future in 60–90 seconds. Highlight 1–2 quantified achievements.",
        sampleAnswer:
          "I'm a final-year B.Tech Computer Science student specializing in backend systems and full-stack web engineering. Over the past year, I built a distributed URL shortener handling 5k req/sec in Go and Redis, and interned at a fintech startup where I optimized PostgreSQL queries to cut dashboard load times by 45%. I enjoy solving algorithmic and scalability challenges, which is why I'm excited about your SDE-1 role working on high-throughput commerce systems."
      },
      {
        id: "hr-q2",
        type: "prompt",
        difficulty: "Behavioral",
        topic: "Conflict Resolution",
        question: "Tell me about a time you disagreed with a teammate or manager. How did you handle it?",
        hint: "Show empathy, data-driven reasoning, and 'Disagree and Commit' without blaming anyone.",
        sampleAnswer:
          "Situation: During our capstone project, a teammate wanted to store large analytics logs directly in PostgreSQL, while I felt it would degrade transactional query latency. Action: Instead of arguing opinions, I ran a quick benchmark with 1M synthetic rows comparing query latency and proposed routing logs to an append-only S3/Parquet pipeline while keeping user metadata in Postgres. Result: The team adopted the hybrid approach, keeping API p95 latency under 40ms and cutting projected DB storage costs by 60%."
      },
      {
        id: "hr-q3",
        type: "prompt",
        difficulty: "Behavioral",
        topic: "Failure & Ownership",
        question: "Describe a mistake or failure in a project and what you learned from it.",
        hint: "Pick a real technical/process mistake, own it immediately without excuses, and show the safeguard you added afterward.",
        sampleAnswer:
          "During an internship, I pushed a database migration script without testing rollback behavior on a staging snapshot with production-like null values, which caused a 15-minute staging outage. I immediately owned the issue, wrote a hotfix script to backfill defaults, and added an automated CI check requiring both `up` and `down` migration dry-runs against seeded test data before any PR merge."
      },
      {
        id: "hr-q4",
        type: "prompt",
        difficulty: "HR Fit",
        topic: "Motivation",
        question: "Why do you want to join our company, and where do you see yourself in 3 years?",
        hint: "Connect the company's actual engineering/product focus to your skills and growth goals.",
        sampleAnswer:
          "I admire your engineering team's focus on reliability at scale and developer experience—especially your recent blog post on zero-downtime database migrations. Over the next 3 years, I want to grow from an individual contributor writing clean production services into a senior engineer who mentors interns, leads feature architecture, and takes ownership of critical system reliability."
      }
    ]
  }
};
