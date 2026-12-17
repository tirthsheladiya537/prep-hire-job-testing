window.PrepHire = window.PrepHire || {};
window.PrepHire.Data = window.PrepHire.Data || {};

window.PrepHire.Data.dsaSheet = [
  {
    id: "arrays-hashing",
    topic: "Arrays & Hashing",
    description: "Prefix sums, hash maps, sorting invariants, and in-place array tricks.",
    targetCount: 8,
    problems: [
      { id: "dsa-1", title: "Two Sum", difficulty: "Easy", pattern: "Hash Map Complement", companies: ["Google", "Amazon", "TCS"], complexity: "O(N) Time | O(N) Space", approach: "Store each visited value→index in a hash map; check if (target - nums[i]) already exists.", url: "https://leetcode.com/problems/two-sum/" },
      { id: "dsa-2", title: "Maximum Subarray (Kadane's Algorithm)", difficulty: "Medium", pattern: "Kadane / Greedy", companies: ["Amazon", "Microsoft", "Flipkart"], complexity: "O(N) Time | O(1) Space", approach: "Maintain running curSum = max(num, curSum + num) and update global bestSum.", url: "https://leetcode.com/problems/maximum-subarray/" },
      { id: "dsa-3", title: "Product of Array Except Self", difficulty: "Medium", pattern: "Prefix & Suffix Products", companies: ["Amazon", "Atlassian", "Apple"], complexity: "O(N) Time | O(1) Extra", approach: "First pass stores prefix products in result array; second pass multiplies by running suffix product.", url: "https://leetcode.com/problems/product-of-array-except-self/" },
      { id: "dsa-4", title: "Subarray Sum Equals K", difficulty: "Medium", pattern: "Prefix Sum + Map", companies: ["Google", "Flipkart", "Meta"], complexity: "O(N) Time | O(N) Space", approach: "Track prefixSum frequencies; add map[prefixSum - k] to count at every step (seed map[0] = 1).", url: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { id: "dsa-5", title: "Longest Consecutive Sequence", difficulty: "Medium", pattern: "HashSet Sequence Start", companies: ["Google", "Amazon", "Zoho"], complexity: "O(N) Time | O(N) Space", approach: "Put all numbers in a Set; only expand upward when (num - 1) is NOT in the Set.", url: "https://leetcode.com/problems/longest-consecutive-sequence/" },
      { id: "dsa-6", title: "Merge Intervals", difficulty: "Medium", pattern: "Sorting + Interval Sweep", companies: ["Google", "Microsoft", "CRED"], complexity: "O(N log N) Time | O(N) Space", approach: "Sort intervals by start time; merge current interval with previous if curr.start <= prev.end.", url: "https://leetcode.com/problems/merge-intervals/" },
      { id: "dsa-7", title: "Sort Colors (Dutch National Flag)", difficulty: "Medium", pattern: "3-Way Partition", companies: ["Microsoft", "TCS", "Infosys"], complexity: "O(N) Time | O(1) Space", approach: "Maintain low, mid, high pointers; swap 0s to low++, 2s to high--, leave 1s at mid++.", url: "https://leetcode.com/problems/sort-colors/" },
      { id: "dsa-8", title: "First Missing Positive", difficulty: "Hard", pattern: "Cyclic Index Placement", companies: ["Amazon", "Google", "Flipkart"], complexity: "O(N) Time | O(1) Space", approach: "Place each number x in [1..N] at index x-1 via swaps, then return first index i where nums[i] != i+1.", url: "https://leetcode.com/problems/first-missing-positive/" }
    ]
  },
  {
    id: "two-pointers-sliding",
    topic: "Two Pointers & Sliding Window",
    description: "Fixed and variable windows, opposite-end pointers, and frequency tracking.",
    targetCount: 6,
    problems: [
      { id: "dsa-9", title: "3Sum", difficulty: "Medium", pattern: "Sort + Two Pointers", companies: ["Amazon", "Google", "Zoho"], complexity: "O(N²) Time | O(1) Extra", approach: "Sort array, fix i (skip duplicates), then run left/right two pointers for -nums[i].", url: "https://leetcode.com/problems/3sum/" },
      { id: "dsa-10", title: "Container With Most Water", difficulty: "Medium", pattern: "Greedy Two Pointers", companies: ["Amazon", "Flipkart", "Microsoft"], complexity: "O(N) Time | O(1) Space", approach: "Start pointers at both ends; always move the pointer with the smaller height inward.", url: "https://leetcode.com/problems/container-with-most-water/" },
      { id: "dsa-11", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", pattern: "Variable Sliding Window", companies: ["Amazon", "Google", "TCS"], complexity: "O(N) Time | O(min(N,Σ))", approach: "Track last seen index of each char; jump left pointer to max(left, lastSeen[c] + 1).", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { id: "dsa-12", title: "Longest Repeating Character Replacement", difficulty: "Medium", pattern: "Sliding Window + MaxFreq", companies: ["Google", "Atlassian"], complexity: "O(N) Time | O(26) Space", approach: "Window is valid while (windowLen - maxCharFreq) <= k; shrink left when exceeded.", url: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
      { id: "dsa-13", title: "Trapping Rain Water", difficulty: "Hard", pattern: "Two Pointers / Prefix Max", companies: ["Amazon", "Google", "Flipkart"], complexity: "O(N) Time | O(1) Space", approach: "Track leftMax & rightMax; process the smaller boundary side because it bounds trapped water.", url: "https://leetcode.com/problems/trapping-rain-water/" },
      { id: "dsa-14", title: "Minimum Window Substring", difficulty: "Hard", pattern: "Frequency Match Window", companies: ["Google", "Microsoft", "Amazon"], complexity: "O(N + M) Time | O(Σ) Space", approach: "Expand right until all required chars are satisfied, then greedily shrink left to minimize length.", url: "https://leetcode.com/problems/minimum-window-substring/" }
    ]
  },
  {
    id: "binary-search",
    topic: "Binary Search",
    description: "Rotated arrays, lower/upper bounds, and Binary Search on monotonic answers.",
    targetCount: 5,
    problems: [
      { id: "dsa-15", title: "Search in Rotated Sorted Array", difficulty: "Medium", pattern: "Half-Sorted Check", companies: ["Amazon", "Microsoft", "Flipkart"], complexity: "O(log N) Time | O(1) Space", approach: "At least one half [lo..mid] or [mid..hi] is sorted; check if target falls inside the sorted half.", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { id: "dsa-16", title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", pattern: "Boundary Binary Search", companies: ["Amazon", "Infosys"], complexity: "O(log N) Time | O(1) Space", approach: "Compare nums[mid] with nums[hi]; if nums[mid] > nums[hi], min lies in [mid+1..hi].", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { id: "dsa-17", title: "Koko Eating Bananas", difficulty: "Medium", pattern: "BS on Answer", companies: ["Google", "Amazon"], complexity: "O(N log M) Time | O(1) Space", approach: "Binary search speed k in [1..max(piles)]; check feasibility sum(ceil(p/k)) <= h.", url: "https://leetcode.com/problems/koko-eating-bananas/" },
      { id: "dsa-18", title: "Allocate Minimum Number of Pages / Split Array Largest Sum", difficulty: "Hard", pattern: "BS on Answer (Minimax)", companies: ["Google", "Flipkart", "Amazon"], complexity: "O(N log S) Time | O(1) Space", approach: "Binary search max allowed pages in [max(arr)..sum(arr)] and greedily count students needed.", url: "https://leetcode.com/problems/split-array-largest-sum/" },
      { id: "dsa-19", title: "Median of Two Sorted Arrays", difficulty: "Hard", pattern: "Partition Binary Search", companies: ["Google", "Microsoft", "Amazon"], complexity: "O(log min(M,N)) Time", approach: "Binary search partition cut i on smaller array so maxLeft <= minRight across both arrays.", url: "https://leetcode.com/problems/median-of-two-sorted-arrays/" }
    ]
  },
  {
    id: "stack-queue",
    topic: "Stack & Queue",
    description: "Monotonic stacks, expression evaluation, sliding window max, and LRU Cache.",
    targetCount: 5,
    problems: [
      { id: "dsa-20", title: "Valid Parentheses", difficulty: "Easy", pattern: "Bracket Matching Stack", companies: ["TCS", "Accenture", "Amazon"], complexity: "O(N) Time | O(N) Space", approach: "Push expected closing brackets or opening brackets; verify top matches each closing bracket.", url: "https://leetcode.com/problems/valid-parentheses/" },
      { id: "dsa-21", title: "Min Stack", difficulty: "Medium", pattern: "Auxiliary State Stack", companies: ["Amazon", "Flipkart", "Zoho"], complexity: "O(1) All Ops", approach: "Store pairs (value, currentMin) or maintain a parallel monotonic min stack.", url: "https://leetcode.com/problems/min-stack/" },
      { id: "dsa-22", title: "Daily Temperatures", difficulty: "Medium", pattern: "Monotonic Decreasing Stack", companies: ["Google", "Atlassian"], complexity: "O(N) Time | O(N) Space", approach: "Push indices; whenever T[i] > T[stack.top()], pop and record i - poppedIdx.", url: "https://leetcode.com/problems/daily-temperatures/" },
      { id: "dsa-23", title: "Largest Rectangle in Histogram", difficulty: "Hard", pattern: "Monotonic Increasing Stack", companies: ["Google", "Amazon", "Microsoft"], complexity: "O(N) Time | O(N) Space", approach: "When a shorter bar arrives, pop taller bars and compute width using new stack top as left boundary.", url: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
      { id: "dsa-24", title: "Sliding Window Maximum", difficulty: "Hard", pattern: "Monotonic Deque", companies: ["Amazon", "Flipkart", "Google"], complexity: "O(N) Time | O(K) Space", approach: "Maintain decreasing deque of indices; evict out-of-window front and smaller back elements.", url: "https://leetcode.com/problems/sliding-window-maximum/" }
    ]
  },
  {
    id: "linked-list",
    topic: "Linked List",
    description: "Fast & slow pointers, in-place reversals, and LRU/LFU design.",
    targetCount: 5,
    problems: [
      { id: "dsa-25", title: "Reverse Linked List", difficulty: "Easy", pattern: "3-Pointer Iterative / Recursive", companies: ["TCS", "Infosys", "Amazon"], complexity: "O(N) Time | O(1) Space", approach: "Maintain prev=null, curr=head; save next, reverse curr.next = prev, advance both.", url: "https://leetcode.com/problems/reverse-linked-list/" },
      { id: "dsa-26", title: "Linked List Cycle II (Find Cycle Start)", difficulty: "Medium", pattern: "Floyd's Tortoise & Hare", companies: ["Amazon", "Microsoft", "Zoho"], complexity: "O(N) Time | O(1) Space", approach: "Detect meeting point with slow/fast; reset one pointer to head and move both 1 step to meet at entry.", url: "https://leetcode.com/problems/linked-list-cycle-ii/" },
      { id: "dsa-27", title: "Merge Two Sorted Lists", difficulty: "Easy", pattern: "Dummy Head Pointer", companies: ["Microsoft", "TCS", "Accenture"], complexity: "O(N+M) Time | O(1) Space", approach: "Use a sentinel dummy node and attach the smaller node iteratively.", url: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { id: "dsa-28", title: "LRU Cache", difficulty: "Medium", pattern: "HashMap + Doubly Linked List", companies: ["Amazon", "Flipkart", "Google"], complexity: "O(1) get & put", approach: "HashMap maps key→DLL node for O(1) lookup; DLL tracks recency with O(1) move-to-front & evict-tail.", url: "https://leetcode.com/problems/lru-cache/" },
      { id: "dsa-29", title: "Reverse Nodes in k-Group", difficulty: "Hard", pattern: "Group Pointer Rewiring", companies: ["Amazon", "Microsoft", "CRED"], complexity: "O(N) Time | O(1) Space", approach: "Check k nodes exist, reverse k segment cleanly, and reconnect previous group's tail.", url: "https://leetcode.com/problems/reverse-nodes-in-k-group/" }
    ]
  },
  {
    id: "trees-bst",
    topic: "Trees & BST",
    description: "DFS recursion, BFS level order, LCA, tree construction, and BST invariants.",
    targetCount: 6,
    problems: [
      { id: "dsa-30", title: "Binary Tree Level Order Traversal", difficulty: "Medium", pattern: "BFS Queue", companies: ["Amazon", "Microsoft", "TCS"], complexity: "O(N) Time | O(N) Space", approach: "Process queue snapshot size at each level to group nodes by depth.", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { id: "dsa-31", title: "Diameter of Binary Tree", difficulty: "Easy", pattern: "Post-order Height + Global Max", companies: ["Amazon", "Google", "Flipkart"], complexity: "O(N) Time | O(H) Space", approach: "At each node, update diameter = max(diameter, leftH + rightH) and return 1 + max(leftH, rightH).", url: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { id: "dsa-32", title: "Validate Binary Search Tree", difficulty: "Medium", pattern: "Min/Max Range Bounds", companies: ["Amazon", "Microsoft", "Zoho"], complexity: "O(N) Time | O(H) Space", approach: "Pass valid (minBound, maxBound) down recursion rather than only checking immediate children.", url: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { id: "dsa-33", title: "Lowest Common Ancestor of a Binary Tree", difficulty: "Medium", pattern: "Post-order Search", companies: ["Google", "Amazon", "Flipkart"], complexity: "O(N) Time | O(H) Space", approach: "If root matches p or q, return root; if both left & right return non-null, current root is LCA.", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { id: "dsa-34", title: "Construct Binary Tree from Preorder & Inorder", difficulty: "Medium", pattern: "Divide & Conquer + HashMap", companies: ["Microsoft", "Amazon"], complexity: "O(N) Time | O(N) Space", approach: "Preorder's next element is root; locate root in Inorder map to split left and right subtrees.", url: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
      { id: "dsa-35", title: "Binary Tree Maximum Path Sum", difficulty: "Hard", pattern: "Post-order Gain Clipping", companies: ["Google", "Amazon", "Microsoft"], complexity: "O(N) Time | O(H) Space", approach: "Clamp negative child gains to 0; update global answer with node.val + leftGain + rightGain.", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" }
    ]
  },
  {
    id: "heaps",
    topic: "Heaps & Priority Queue",
    description: "Top-K patterns, K-way merges, and two-heap streaming median.",
    targetCount: 4,
    problems: [
      { id: "dsa-36", title: "Kth Largest Element in an Array", difficulty: "Medium", pattern: "Min-Heap of Size K / Quickselect", companies: ["Amazon", "Google", "Flipkart"], complexity: "O(N log K) Time | O(K) Space", approach: "Maintain a Min-Heap of size K; top of heap after scanning N items is the Kth largest.", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { id: "dsa-37", title: "Top K Frequent Elements", difficulty: "Medium", pattern: "Bucket Sort / Min-Heap", companies: ["Amazon", "Atlassian", "CRED"], complexity: "O(N) Bucket / O(N log K) Heap", approach: "Count frequencies with HashMap, then bucket by frequency [1..N] or push to size-K Min-Heap.", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { id: "dsa-38", title: "Merge k Sorted Lists", difficulty: "Hard", pattern: "K-Way Min-Heap Merge", companies: ["Google", "Amazon", "Microsoft"], complexity: "O(N log K) Time | O(K) Space", approach: "Push all K list heads into a Min-Heap; pop smallest, attach to result, and push its `.next`.", url: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { id: "dsa-39", title: "Find Median from Data Stream", difficulty: "Hard", pattern: "Max-Heap (Left) + Min-Heap (Right)", companies: ["Google", "Amazon", "Razorpay"], complexity: "O(log N) add | O(1) find", approach: "Balance sizes so maxHeap.size() >= minHeap.size() and maxHeap.top() <= minHeap.top().", url: "https://leetcode.com/problems/find-median-from-data-stream/" }
    ]
  },
  {
    id: "graphs",
    topic: "Graphs",
    description: "BFS/DFS grids, Topological Sort, Union-Find (DSU), and Shortest Paths.",
    targetCount: 6,
    problems: [
      { id: "dsa-40", title: "Number of Islands", difficulty: "Medium", pattern: "Grid DFS / BFS", companies: ["Amazon", "Microsoft", "Google"], complexity: "O(M×N) Time | O(M×N) Space", approach: "Iterate grid; on '1', increment island count and flood-fill connected '1's to '0'.", url: "https://leetcode.com/problems/number-of-islands/" },
      { id: "dsa-41", title: "Rotting Oranges", difficulty: "Medium", pattern: "Multi-Source BFS", companies: ["Amazon", "Flipkart", "Microsoft"], complexity: "O(M×N) Time | O(M×N) Space", approach: "Enqueue all initially rotten oranges at t=0 and expand level-by-level to count minutes.", url: "https://leetcode.com/problems/rotting-oranges/" },
      { id: "dsa-42", title: "Course Schedule II", difficulty: "Medium", pattern: "Kahn's Topological Sort", companies: ["Google", "Amazon", "Flipkart"], complexity: "O(V + E) Time | O(V + E) Space", approach: "Build adjacency list & indegree array; BFS from 0-indegree nodes; check result length == V.", url: "https://leetcode.com/problems/course-schedule-ii/" },
      { id: "dsa-43", title: "Number of Provinces / Redundant Connection", difficulty: "Medium", pattern: "Union-Find (DSU)", companies: ["Google", "Infosys"], complexity: "O(V + E·α(V)) Time", approach: "Use Union-Find with path compression & union by rank; redundant edge connects already-united nodes.", url: "https://leetcode.com/problems/redundant-connection/" },
      { id: "dsa-44", title: "Network Delay Time (Dijkstra)", difficulty: "Medium", pattern: "Dijkstra Min-Heap", companies: ["Google", "Amazon"], complexity: "O((V+E) log V) Time", approach: "Relax shortest distances from source k using Min-Heap; answer is max distance among all nodes.", url: "https://leetcode.com/problems/network-delay-time/" },
      { id: "dsa-45", title: "Word Ladder", difficulty: "Hard", pattern: "Shortest Path BFS", companies: ["Amazon", "Google", "Microsoft"], complexity: "O(N × L²) Time", approach: "BFS from beginWord trying a–z at every position (or wildcard pattern buckets) to reach endWord.", url: "https://leetcode.com/problems/word-ladder/" }
    ]
  },
  {
    id: "dynamic-programming",
    topic: "Dynamic Programming",
    description: "1D/2D DP, Knapsack, LIS, Grid paths, and String DP patterns.",
    targetCount: 7,
    problems: [
      { id: "dsa-46", title: "House Robber", difficulty: "Medium", pattern: "1D Linear DP", companies: ["Amazon", "Google", "TCS"], complexity: "O(N) Time | O(1) Space", approach: "dp[i] = max(dp[i-1], dp[i-2] + nums[i]); compress to two variables.", url: "https://leetcode.com/problems/house-robber/" },
      { id: "dsa-47", title: "Coin Change", difficulty: "Medium", pattern: "Unbounded Knapsack", companies: ["Amazon", "Flipkart", "Infosys"], complexity: "O(N × Amount) Time | O(Amount)", approach: "dp[a] = min(dp[a], 1 + dp[a - coin]) for every coin <= a.", url: "https://leetcode.com/problems/coin-change/" },
      { id: "dsa-48", title: "Longest Increasing Subsequence", difficulty: "Medium", pattern: "Patience Sorting / Binary Search", companies: ["Google", "Microsoft", "Amazon"], complexity: "O(N log N) Time | O(N) Space", approach: "Maintain tails array; binary search (lower_bound) to replace first element >= num or append.", url: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { id: "dsa-49", title: "Partition Equal Subset Sum", difficulty: "Medium", pattern: "0/1 Subset Sum Knapsack", companies: ["Amazon", "Infosys", "Flipkart"], complexity: "O(N × Sum/2) Time | O(Sum/2)", approach: "If total sum is even, run 1D backward boolean DP to check if sum/2 is achievable.", url: "https://leetcode.com/problems/partition-equal-subset-sum/" },
      { id: "dsa-50", title: "Longest Common Subsequence", difficulty: "Medium", pattern: "2D String DP", companies: ["Google", "Amazon", "TCS"], complexity: "O(M × N) Time | O(min(M,N))", approach: "If s1[i]==s2[j]: 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1]).", url: "https://leetcode.com/problems/longest-common-subsequence/" },
      { id: "dsa-51", title: "Edit Distance", difficulty: "Medium", pattern: "2D String Transformation", companies: ["Google", "Microsoft", "Amazon"], complexity: "O(M × N) Time | O(N) Space", approach: "Take 1 + min(insert, delete, replace) when characters differ.", url: "https://leetcode.com/problems/edit-distance/" },
      { id: "dsa-52", title: "Burst Balloons", difficulty: "Hard", pattern: "Interval / Partition DP", companies: ["Google", "Amazon"], complexity: "O(N³) Time | O(N²) Space", approach: "Think backwards: pick which balloon k is burst LAST inside range (l, r).", url: "https://leetcode.com/problems/burst-balloons/" }
    ]
  },
  {
    id: "backtracking-greedy",
    topic: "Backtracking & Greedy",
    description: "Subsets, permutations, N-Queens, and optimal greedy scheduling.",
    targetCount: 5,
    problems: [
      { id: "dsa-53", title: "Subsets / Combination Sum", difficulty: "Medium", pattern: "Pick / Not-Pick Recursion", companies: ["Amazon", "Zoho", "Microsoft"], complexity: "O(2^N × N) Time", approach: "Explore including current index (stay at i for reuse in Combination Sum) and skipping to i+1.", url: "https://leetcode.com/problems/combination-sum/" },
      { id: "dsa-54", title: "Permutations", difficulty: "Medium", pattern: "Swap / Used-Array Backtracking", companies: ["Microsoft", "TCS", "Amazon"], complexity: "O(N! × N) Time", approach: "Swap index idx with every j >= idx, recurse on idx+1, then swap back.", url: "https://leetcode.com/problems/permutations/" },
      { id: "dsa-55", title: "Jump Game II", difficulty: "Medium", pattern: "Greedy BFS Range", companies: ["Amazon", "Flipkart", "Google"], complexity: "O(N) Time | O(1) Space", approach: "Track current jump's farthest reach; increment jumps when i reaches currentEnd.", url: "https://leetcode.com/problems/jump-game-ii/" },
      { id: "dsa-56", title: "N-Queens", difficulty: "Hard", pattern: "Constraint Backtracking", companies: ["Google", "Microsoft", "Amazon"], complexity: "O(N!) Time", approach: "Track occupied columns, (r-c) diagonals, and (r+c) anti-diagonals using sets or bitmasks.", url: "https://leetcode.com/problems/n-queens/" },
      { id: "dsa-57", title: "Minimum Number of Platforms / Meeting Rooms II", difficulty: "Medium", pattern: "Sweep Line / Two Pointers", companies: ["Amazon", "Flipkart", "Infosys"], complexity: "O(N log N) Time | O(1) Space", approach: "Sort arrivals and departures separately; sweep with two pointers tracking concurrent overlap.", url: "https://leetcode.com/problems/meeting-rooms-ii/" }
    ]
  }
];
