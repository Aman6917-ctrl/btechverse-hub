import { buildSheet, type Level, type Topics } from "@/data/dsaSheet";

/** How to recognise a pattern, how it works, a skeleton to start from and the usual mistake. */
export type PatternGuide = { spot: string; idea: string; code: string; trap: string };

const E = (name: string): [string, Level] => [name, "easy"];
const M = (name: string): [string, Level] => [name, "medium"];
const H = (name: string): [string, Level] => [name, "hard"];

type Pattern = [string, PatternGuide, [string, Level][]];

/**
 * The Premium Sheet, for Plus and Pro: patterns in study order, each from basic to advanced.
 * A new problem also needs its statement in sheetStatements.ts or premiumStatements.ts.
 */
const PATTERNS: Pattern[] = [
  ["Basic maths", {
    spot: "The question is about digits, divisors, primes or a simple formula.",
    idea: "n % 10 gives the last digit and dividing by 10 removes it. Divisors come in pairs, so √n is enough.",
    code: "let x = n;\nwhile (x > 0) {\n  const digit = x % 10;\n  x = Math.floor(x / 10);\n}",
    trap: "In JavaScript / does not drop decimals. Use Math.floor.",
  }, [E("Count Digits"), E("Sum of Digits"), E("Palindrome Number"), E("Armstrong Number"), E("Print All Divisors"), E("Check Prime Number"), E("GCD of Two Numbers"), E("LCM of Two Numbers"), E("Fizz Buzz"), E("Factorial of a Number"), E("Fibonacci Number"), E("Add Digits"), E("Power of Three"), E("Excel Sheet Column Number"), M("Reverse Integer"), M("Prime Factors"), M("Factorial Trailing Zeroes"), M("Integer Square Root"), M("Power Function"), M("Count Primes")]],

  ["Array basics", {
    spot: "Your first array questions: find, count, reverse or remove.",
    idea: "An index runs from 0 to length - 1. One loop answers most of these.",
    code: "for (let i = 0; i < nums.length; i++) {\n  // nums[i] is the current value\n}",
    trap: "i <= nums.length reads one past the end.",
  }, [E("Largest Element in an Array"), E("Linear Search"), E("Reverse an Array"), E("Count Even and Odd Numbers"), E("Frequency of Each Element"), E("Remove Element")]],

  ["Recursion basics", {
    spot: "A problem that contains a smaller copy of itself.",
    idea: "Write the base case first, then trust the call on the smaller input.",
    code: "function solve(n) {\n  if (n === 0) return 0;       // base case\n  return n + solve(n - 1);     // smaller problem\n}",
    trap: "A missing base case ends in a stack overflow.",
  }, [E("Sum of First N Numbers"), E("Print 1 to N using Recursion"), E("Sum of Array using Recursion"), E("Reverse a String using Recursion"), E("Palindrome String using Recursion")]],

  ["Sorting basics", {
    spot: "You are asked how sorting works, or order makes the rest of the question easy.",
    idea: "Learn the three simple O(n²) sorts first, then merge and quick sort in O(n log n).",
    code: "function merge(a, b) {\n  const out = [];\n  let i = 0, j = 0;\n  while (i < a.length && j < b.length)\n    out.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  return out.concat(a.slice(i), b.slice(j));\n}",
    trap: "Quick sort falls to O(n²) if the pivot is always the smallest or largest.",
  }, [E("Selection Sort"), E("Bubble Sort"), E("Insertion Sort"), M("Merge Sort"), M("Quick Sort"), H("Count Inversions")]],

  ["Arrays: one pass", {
    spot: "You need a total, a best value or a count, and each element matters only once.",
    idea: "Walk the array once and carry the few values you need: a best, a second best, a running count.",
    code: "let best = -Infinity;\nfor (const x of nums) {\n  best = Math.max(best, x);\n}",
    trap: "Starting the best at 0 breaks on arrays that are all negative.",
  }, [E("Running Sum of Array"), E("Max Consecutive Ones"), E("Second Largest Element"), E("Check if Array Is Sorted and Rotated"), E("Best Time to Buy and Sell Stock"), M("Best Time to Buy and Sell Stock II"), M("Leaders in an Array"), M("Next Permutation")]],

  ["Hashing and counting", {
    spot: "You keep asking 'have I seen this before?' or 'how many times does it occur?'.",
    idea: "Trade memory for speed: store what you saw in a Map or Set and look it up in O(1).",
    code: "const seen = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];\n  seen.set(nums[i], i);\n}",
    trap: "Adding the element before checking lets it pair with itself.",
  }, [E("Two Sum"), E("Contains Duplicate"), E("Valid Anagram"), E("First Unique Character in a String"), E("Intersection of Two Arrays"), M("Group Anagrams"), M("Top K Frequent Elements"), M("Longest Consecutive Sequence"), H("First Missing Positive")]],

  ["Prefix sum", {
    spot: "Many range sums, or 'count the subarrays whose sum is ...'.",
    idea: "Keep the sum of everything so far. A subarray sum is the difference of two prefix sums.",
    code: "const count = new Map([[0, 1]]);\nlet sum = 0, answer = 0;\nfor (const x of nums) {\n  sum += x;\n  answer += count.get(sum - k) ?? 0;\n  count.set(sum, (count.get(sum) ?? 0) + 1);\n}",
    trap: "Forgetting the empty prefix (sum 0, seen once) loses subarrays that start at index 0.",
  }, [E("Range Sum Query"), E("Find Pivot Index"), M("Subarray Sum Equals K"), M("Contiguous Array"), M("Subarray Sums Divisible by K"), M("Product of Array Except Self"), M("Range Sum Query 2D")]],

  ["Two pointers", {
    spot: "A sorted array or a string, and you look for a pair, a triplet or a symmetry.",
    idea: "Put one pointer at each end (or both at the start) and move the one that can improve the answer.",
    code: "let l = 0, r = a.length - 1;\nwhile (l < r) {\n  const sum = a[l] + a[r];\n  if (sum === target) return [l, r];\n  if (sum < target) l++; else r--;\n}",
    trap: "On triplets, skip equal neighbours or the same answer appears twice.",
  }, [E("Valid Palindrome"), E("Move Zeroes"), E("Squares of a Sorted Array"), E("Remove duplicates from sorted array"), M("Two Sum II (sorted array)"), M("Sort Colors"), M("Container With Most Water"), M("3Sum"), M("4Sum"), H("Trapping Rain Water")]],

  ["Sliding window", {
    spot: "'Longest', 'shortest' or 'size k' together with subarray or substring.",
    idea: "Grow the window on the right. While it breaks the rule, shrink it from the left.",
    code: "let l = 0;\nfor (let r = 0; r < s.length; r++) {\n  add(s[r]);\n  while (broken()) remove(s[l++]);\n  best = Math.max(best, r - l + 1);\n}",
    trap: "Sum windows need non-negative numbers. With negatives, use prefix sums.",
  }, [E("Maximum Average Subarray"), M("Longest Substring Without Repeating Characters"), M("Max Consecutive Ones III"), M("Fruit Into Baskets"), M("Minimum Size Subarray Sum"), M("Longest Repeating Character Replacement"), M("Permutation in String"), M("Find All Anagrams in a String"), H("Subarrays with K Different Integers"), H("Minimum Window Substring")]],

  ["Kadane and subarrays", {
    spot: "Best sum or product of a contiguous part, with negative numbers allowed.",
    idea: "At each element decide: extend the previous run, or start again here.",
    code: "let run = nums[0], best = nums[0];\nfor (let i = 1; i < nums.length; i++) {\n  run = Math.max(nums[i], run + nums[i]);\n  best = Math.max(best, run);\n}",
    trap: "For products keep both the largest and the smallest run: a negative swaps them.",
  }, [M("Kadane's algorithm (max subarray sum)"), M("Maximum Product Subarray"), M("Maximum Sum Circular Subarray"), M("Maximum Absolute Sum of Any Subarray")]],

  ["Sorting and intervals", {
    spot: "Ranges that may overlap: meetings, bookings, arrivals and departures.",
    idea: "Sort by start (to merge) or by end (to keep the most), then compare with the last one kept.",
    code: "a.sort((x, y) => x[0] - y[0]);\nconst out = [a[0]];\nfor (const [s, e] of a.slice(1)) {\n  const last = out[out.length - 1];\n  if (s <= last[1]) last[1] = Math.max(last[1], e);\n  else out.push([s, e]);\n}",
    trap: "JavaScript's sort() compares as text. Always pass a comparator for numbers.",
  }, [E("Meeting Rooms"), M("Merge Intervals"), M("Insert Interval"), M("Non-overlapping Intervals"), M("Minimum Number of Arrows to Burst Balloons"), M("Meeting Rooms II"), M("Largest Number")]],

  ["Matrix", {
    spot: "A grid you must traverse in a special order, rotate or update in place.",
    idea: "Name the boundaries (top, bottom, left, right) or use the first row and column as notes.",
    code: "for (let r = 0; r < n; r++)\n  for (let c = r + 1; c < n; c++)\n    [m[r][c], m[c][r]] = [m[c][r], m[r][c]];\nfor (const row of m) row.reverse(); // rotated 90°",
    trap: "After moving a boundary in a spiral, check it again before the next side.",
  }, [E("Transpose Matrix"), M("Spiral Matrix"), M("Rotate Image"), M("Set Matrix Zeroes"), M("Game of Life"), M("Search a 2D Matrix")]],

  ["Binary search", {
    spot: "Sorted or rotated data and you want O(log n).",
    idea: "Look at the middle and throw away the half that cannot hold the answer.",
    code: "let l = 0, r = a.length; // first index with a[i] >= x\nwhile (l < r) {\n  const m = (l + r) >> 1;\n  if (a[m] < x) l = m + 1; else r = m;\n}",
    trap: "Mixing the two loop styles (r = n-1 with l < r) is the classic infinite loop or missed element.",
  }, [E("Binary Search"), E("Search Insert Position"), M("First and Last Position of Element"), M("Search in Rotated Sorted Array"), M("Find Minimum in Rotated Sorted Array"), M("Single Element in a Sorted Array"), M("Find peak element"), H("Median of Two Sorted Arrays")]],

  ["Binary search on the answer", {
    spot: "'Minimum speed', 'smallest capacity' or 'largest minimum distance' that satisfies a condition.",
    idea: "If a value works, every bigger one works too. Binary search the value and test it with a helper.",
    code: "let l = low, r = high;\nwhile (l < r) {\n  const m = Math.floor((l + r) / 2);\n  if (possible(m)) r = m; else l = m + 1;\n}\nreturn l;",
    trap: "Choose the range so the answer is surely inside it: often max element to total sum.",
  }, [M("Koko Eating Bananas"), M("Capacity To Ship Packages Within D Days"), M("Smallest Divisor Given a Threshold"), M("Minimum Days to Make m Bouquets"), M("Magnetic Force Between Two Balls"), H("Split Array Largest Sum"), H("Book Allocation")]],

  ["Strings", {
    spot: "Reversing, matching, parsing or finding palindromes in text.",
    idea: "Work on an array of characters. For palindromes, grow outwards from every centre.",
    code: "function grow(s, l, r) {\n  while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n  return s.slice(l + 1, r);\n}",
    trap: "Building a string inside a loop can cost O(n²). Push to an array and join once.",
  }, [E("Longest Common Prefix"), E("Roman to Integer"), M("Integer to Roman"), M("Reverse Words in a String"), M("Longest Palindromic Substring"), M("Palindromic Substrings"), M("String to Integer (atoi)"), M("Multiply Strings")]],

  ["Linked list", {
    spot: "Nodes joined by next: reverse, merge, reorder or delete without extra arrays.",
    idea: "Use a dummy head, and move prev, current and next carefully.",
    code: "let prev = null, cur = head;\nwhile (cur) {\n  const next = cur.next;\n  cur.next = prev;\n  prev = cur;\n  cur = next;\n}\nreturn prev;",
    trap: "Save the next node before you change cur.next.",
  }, [E("Reverse linked list"), E("Merge Two Sorted Lists"), M("Remove Nth Node From End"), M("Add Two Numbers (linked list)"), M("Swap Nodes in Pairs"), M("Reverse Linked List II"), M("Reorder List"), M("Clone linked list with next and random pointer"), H("Reverse Nodes in k-Group")]],

  ["Fast and slow pointers", {
    spot: "Cycles, the middle of a list, or a duplicate found with O(1) space.",
    idea: "One pointer moves one step, the other two. In a cycle they must meet.",
    code: "let slow = head, fast = head;\nwhile (fast && fast.next) {\n  slow = slow.next;\n  fast = fast.next.next;\n  if (slow === fast) return true;\n}\nreturn false;",
    trap: "Check both fast and fast.next before jumping two steps.",
  }, [E("Middle of the Linked List"), E("Detect cycle in linked list"), E("Happy Number"), E("Palindrome Linked List"), M("Linked List Cycle II"), M("Find the Duplicate Number")]],

  ["Stack", {
    spot: "Brackets, undo, nested structure: the latest thing opened closes first.",
    idea: "Push while things are open and pop when the matching one arrives.",
    code: "const stack = [];\nfor (const c of s) {\n  if (c in close) stack.push(close[c]);\n  else if (stack.pop() !== c) return false;\n}\nreturn stack.length === 0;",
    trap: "A leftover element in the stack at the end still means invalid.",
  }, [E("Valid Parentheses"), E("Backspace String Compare"), M("Design Min Stack"), M("Evaluate Reverse Polish Notation"), M("Decode String"), M("Simplify Path"), M("Asteroid Collision"), M("Minimum Remove to Make Valid Parentheses"), H("Basic Calculator")]],

  ["Monotonic stack", {
    spot: "'Next greater', 'previous smaller', spans, or the largest area between bars.",
    idea: "Keep indexes in increasing or decreasing order. Each pop answers the question for that index.",
    code: "const res = Array(n).fill(-1), st = [];\nfor (let i = 0; i < n; i++) {\n  while (st.length && a[st.at(-1)] < a[i]) res[st.pop()] = a[i];\n  st.push(i);\n}",
    trap: "Store indexes, not values: you usually need the distance.",
  }, [E("Next Greater Element"), M("Next Greater Element II"), M("Daily Temperatures"), M("Online Stock Span"), M("Remove K Digits"), M("Sum of Subarray Minimums"), H("Largest Rectangle in Histogram"), H("Maximal Rectangle")]],

  ["Queue and deque", {
    spot: "Process in arrival order, or keep the maximum of a moving window.",
    idea: "A deque holds only candidates that can still win; drop the rest from the back.",
    code: "const dq = [];\nfor (let i = 0; i < n; i++) {\n  while (dq.length && a[dq.at(-1)] <= a[i]) dq.pop();\n  dq.push(i);\n  if (dq[0] === i - k) dq.shift();\n}",
    trap: "Remove the index that left the window before reading the front.",
  }, [E("Number of Recent Calls"), E("Implement Queue using Stacks"), M("Design Circular Queue"), M("Time Needed to Buy Tickets"), H("Sliding Window Maximum"), H("Shortest Subarray with Sum at Least K")]],

  ["Recursion and backtracking", {
    spot: "'All subsets', 'all arrangements', 'every way to ...' with a small n.",
    idea: "Choose, explore, undo. Cut a branch as soon as it cannot lead to an answer.",
    code: "function go(start, path) {\n  out.push([...path]);\n  for (let i = start; i < nums.length; i++) {\n    path.push(nums[i]);\n    go(i + 1, path);\n    path.pop();\n  }\n}",
    trap: "Push a copy of the path, not the path itself.",
  }, [M("Subsets"), M("Subsets II"), M("Permutations"), M("Combination Sum"), M("Combination Sum II"), M("Letter Combinations of a Phone Number"), M("Generate Parentheses"), M("Palindrome Partitioning"), M("Word Search"), H("N-Queens"), H("Sudoku Solver")]],

  ["Binary tree traversal", {
    spot: "Anything computed from children: height, balance, path sum, symmetry.",
    idea: "Solve the left and right subtrees, then combine. Decide what each call returns.",
    code: "function height(node) {\n  if (!node) return 0;\n  const l = height(node.left), r = height(node.right);\n  best = Math.max(best, l + r);\n  return 1 + Math.max(l, r);\n}",
    trap: "The value you return to the parent is often different from the answer you record.",
  }, [E("Inorder Traversal"), E("Maximum Depth of Binary Tree"), E("Same Tree"), E("Invert Binary Tree"), E("Symmetric Tree"), E("Diameter of Binary Tree"), E("Balanced Binary Tree"), M("Path Sum II"), M("Lowest Common Ancestor of a Binary Tree"), M("Construct Binary Tree from Preorder and Inorder"), H("Binary Tree Maximum Path Sum"), H("Serialize and Deserialize Binary Tree")]],

  ["Tree level order", {
    spot: "Level by level, views from one side, or the shortest depth.",
    idea: "BFS with a queue; handle one whole level in each round.",
    code: "let level = [root];\nwhile (level.length) {\n  out.push(level.map((n) => n.val));\n  level = level.flatMap((n) => [n.left, n.right]).filter(Boolean);\n}",
    trap: "Handle the empty tree before starting.",
  }, [M("Binary Tree Level Order Traversal"), M("Binary Tree Zigzag Level Order Traversal"), M("Binary Tree Right Side View"), E("Minimum Depth of Binary Tree"), M("Maximum Width of Binary Tree"), H("Vertical Order Traversal")]],

  ["Binary search tree", {
    spot: "A tree where left is smaller and right is bigger.",
    idea: "Go one way only, or use the fact that inorder gives sorted order.",
    code: "function valid(node, low = -Infinity, high = Infinity) {\n  if (!node) return true;\n  if (node.val <= low || node.val >= high) return false;\n  return valid(node.left, low, node.val) && valid(node.right, node.val, high);\n}",
    trap: "Comparing only with the parent does not validate a BST.",
  }, [E("Search in a Binary Search Tree"), E("Convert Sorted Array to Binary Search Tree"), M("Validate Binary Search Tree"), M("Insert into a Binary Search Tree"), M("Delete Node in a BST"), M("Kth Smallest Element in a BST"), M("Lowest Common Ancestor of a BST")]],

  ["Heap and top K", {
    spot: "'K largest', 'K closest', 'next smallest again and again'.",
    idea: "A heap of size K keeps the best K seen so far in O(n log K).",
    code: "for (const x of nums) {\n  minHeap.push(x);\n  if (minHeap.size() > k) minHeap.pop();\n}\nreturn minHeap.peek(); // kth largest",
    trap: "For the K largest use a min-heap, not a max-heap.",
  }, [E("Last Stone Weight"), M("Kth Largest Element in an Array"), M("K Closest Points to Origin"), M("Sort Characters By Frequency"), M("Task Scheduler"), M("Reorganize String"), H("Merge K Sorted Lists"), H("Find Median from Data Stream")]],

  ["Greedy", {
    spot: "A choice that looks best now never hurts later: reaching, scheduling, distributing.",
    idea: "Sort or scan, always take the locally best option, and be able to say why it is safe.",
    code: "let reach = 0;\nfor (let i = 0; i < nums.length; i++) {\n  if (i > reach) return false;\n  reach = Math.max(reach, i + nums[i]);\n}\nreturn true;",
    trap: "Try a small counter-example first. If greedy fails, it is usually DP.",
  }, [E("Assign Cookies"), E("Lemonade Change"), M("Jump Game"), M("Jump Game II"), M("Gas Station"), M("Partition Labels"), M("Boats to Save People"), H("Candy")]],

  ["Graph BFS and DFS", {
    spot: "Connected things: islands, provinces, rooms, spreading or the fewest steps.",
    idea: "Visit each node once. BFS gives the fewest steps in an unweighted graph.",
    code: "const q = [start], seen = new Set([start]);\nfor (let i = 0; i < q.length; i++) {\n  for (const next of graph[q[i]]) {\n    if (!seen.has(next)) { seen.add(next); q.push(next); }\n  }\n}",
    trap: "Mark a node when you add it to the queue, not when you take it out.",
  }, [E("Flood Fill"), M("Number of Islands"), M("Max Area of Island"), M("Number of Provinces"), M("Rotting Oranges"), M("01 Matrix"), M("Surrounded Regions"), M("Pacific Atlantic Water Flow"), M("Is Graph Bipartite"), H("Word Ladder")]],

  ["Topological sort", {
    spot: "Order with prerequisites, or 'is there a cycle in this directed graph?'.",
    idea: "Repeatedly take a node with no incoming edges (Kahn's algorithm).",
    code: "const q = nodes.filter((v) => indeg[v] === 0);\nfor (let i = 0; i < q.length; i++)\n  for (const w of graph[q[i]])\n    if (--indeg[w] === 0) q.push(w);\nreturn q.length === nodes.length ? q : [];",
    trap: "If fewer than n nodes come out, there is a cycle.",
  }, [M("Course Schedule"), M("Course Schedule II"), M("Find Eventual Safe States"), M("Minimum Height Trees"), H("Alien Dictionary"), H("Longest Increasing Path in a Matrix")]],

  ["Union find", {
    spot: "Groups that keep merging: 'are these two connected?'.",
    idea: "Each group has one leader. Join leaders; compress paths so lookups stay fast.",
    code: "const p = [...Array(n).keys()];\nconst find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\nconst union = (a, b) => { p[find(a)] = find(b); };",
    trap: "Union the leaders, not the two nodes.",
  }, [M("Redundant Connection"), M("Number of Operations to Make Network Connected"), M("Accounts Merge"), M("Most Stones Removed with Same Row or Column"), H("Making A Large Island")]],

  ["Shortest path and MST", {
    spot: "Weighted edges: cheapest route, delay, or connecting everything at minimum cost.",
    idea: "Dijkstra for non-negative weights, Bellman-Ford with a stop limit, Kruskal or Prim for a spanning tree.",
    code: "dist[src] = 0; heap.push([0, src]);\nwhile (heap.size()) {\n  const [d, v] = heap.pop();\n  if (d > dist[v]) continue;\n  for (const [w, c] of graph[v])\n    if (d + c < dist[w]) { dist[w] = d + c; heap.push([d + c, w]); }\n}",
    trap: "Dijkstra gives wrong answers with negative weights.",
  }, [M("Network Delay Time"), M("Path With Minimum Effort"), M("Cheapest Flights Within K Stops"), M("Min Cost to Connect All Points"), M("Find the City With the Smallest Number of Neighbors"), H("Swim in Rising Water")]],

  ["DP: one dimension", {
    spot: "Count the ways or find the best, where today's answer depends on a few earlier ones.",
    idea: "Write the recurrence first, then keep only the values it needs.",
    code: "let two = 0, one = 0; // house robber\nfor (const x of nums) [two, one] = [one, Math.max(one, two + x)];\nreturn one;",
    trap: "Define in one sentence what dp[i] means before writing code.",
  }, [E("Climbing Stairs"), E("Min Cost Climbing Stairs"), M("House Robber"), M("House Robber II"), M("Decode Ways"), M("Word Break"), M("Coin Change"), M("Longest Increasing Subsequence"), M("Number of Longest Increasing Subsequence")]],

  ["DP: grids", {
    spot: "Paths in a grid moving right or down, or the largest shape of ones.",
    idea: "Each cell is built from its top, left or diagonal neighbour.",
    code: "const row = Array(cols).fill(0);\nrow[0] = 1;\nfor (let r = 0; r < rows; r++)\n  for (let c = 1; c < cols; c++) row[c] += row[c - 1];",
    trap: "Fill the first row and column correctly; most bugs live there.",
  }, [M("Unique Paths"), M("Unique Paths II"), M("Minimum Path Sum"), M("Triangle"), M("Maximal Square"), H("Dungeon Game")]],

  ["DP: knapsack", {
    spot: "Pick items to reach a target or capacity.",
    idea: "For each item, update the sums it can help reach. Backwards if each item is used once.",
    code: "const can = Array(target + 1).fill(false);\ncan[0] = true;\nfor (const x of nums)\n  for (let s = target; s >= x; s--)\n    can[s] = can[s] || can[s - x];",
    trap: "Looping forwards reuses the same item.",
  }, [M("0/1 Knapsack"), M("Partition Equal Subset Sum"), M("Target Sum"), M("Coin Change II"), M("Perfect Squares"), M("Last Stone Weight II")]],

  ["DP: strings", {
    spot: "Two strings compared: common part, edits or pattern matching.",
    idea: "dp[i][j] answers the question for the first i and first j characters.",
    code: "for (let i = 1; i <= m; i++)\n  for (let j = 1; j <= n; j++)\n    dp[i][j] = a[i-1] === b[j-1]\n      ? dp[i-1][j-1] + 1\n      : Math.max(dp[i-1][j], dp[i][j-1]);",
    trap: "The table needs one extra row and column for the empty string.",
  }, [M("Longest Common Subsequence"), M("Longest Palindromic Subsequence"), M("Delete Operation for Two Strings"), M("Edit Distance"), H("Distinct Subsequences"), H("Wildcard Matching"), H("Regular Expression Matching")]],

  ["DP: stocks and intervals", {
    spot: "A few states such as holding or free, or splitting a range at the best point.",
    idea: "Track one value per state, or try every split k inside [i, j].",
    code: "let hold = -Infinity, free = 0;\nfor (const p of prices) {\n  hold = Math.max(hold, free - p);\n  free = Math.max(free, hold + p);\n}",
    trap: "In interval DP, loop by length so smaller ranges are ready first.",
  }, [M("Best Time to Buy and Sell Stock with Cooldown"), M("Best Time to Buy and Sell Stock with Transaction Fee"), H("Best Time to Buy and Sell Stock III"), H("Burst Balloons"), H("Minimum Cost to Cut a Stick")]],

  ["Trie", {
    spot: "Many words and questions about prefixes.",
    idea: "A tree of letters: words that start the same share the path.",
    code: "let node = root;\nfor (const c of word) node = node[c] ??= {};\nnode.end = true;",
    trap: "A path existing does not mean the word exists: check the end mark.",
  }, [M("Implement Trie"), M("Replace Words"), M("Design Add and Search Words"), M("Maximum XOR of Two Numbers"), H("Word Search II")]],

  ["Bit manipulation", {
    spot: "'Appears once while others appear twice', powers of two, or subsets of a tiny set.",
    idea: "x ^ x is 0, and x & (x - 1) removes the lowest set bit.",
    code: "let x = 0;\nfor (const v of nums) x ^= v;\nreturn x; // the single number",
    trap: "Bit operators in JavaScript work on 32-bit signed integers.",
  }, [E("Single Number"), E("Number of 1 Bits"), E("Counting Bits"), E("Power of Two"), M("Single Number II"), M("Single Number III"), M("Bitwise AND of Numbers Range"), E("Reverse Bits")]],

  ["Design", {
    spot: "'Design a class' with operations that must all be fast.",
    idea: "Combine two structures, each covering what the other is slow at.",
    code: "// LRU: a Map keeps insertion order\nif (map.has(key)) map.delete(key);\nmap.set(key, value);\nif (map.size > capacity) map.delete(map.keys().next().value);",
    trap: "Reading also counts as using: move the key to the newest position on get.",
  }, [E("Design HashMap"), M("LRU Cache"), M("Insert Delete GetRandom O(1)"), M("Time Based Key Value Store"), M("Design Twitter"), H("LFU Cache")]],
];

/** The study order. Every pattern belongs to one level. */
export const LEVEL_PLAN = [
  { title: "Basics", note: "Start from zero: maths, loops, recursion and sorting",
    patterns: ["Basic maths", "Array basics", "Recursion basics", "Sorting basics", "Bit manipulation"] },
  { title: "Arrays and hashing", note: "The patterns every first round uses",
    patterns: ["Arrays: one pass", "Hashing and counting", "Prefix sum", "Two pointers", "Sliding window", "Kadane and subarrays", "Sorting and intervals", "Matrix"] },
  { title: "Searching and linear structures", note: "Binary search, strings, linked lists, stacks and queues",
    patterns: ["Binary search", "Binary search on the answer", "Strings", "Linked list", "Fast and slow pointers", "Stack", "Monotonic stack", "Queue and deque"] },
  { title: "Recursion and trees", note: "Backtracking, trees, heaps and tries",
    patterns: ["Recursion and backtracking", "Binary tree traversal", "Tree level order", "Binary search tree", "Heap and top K", "Trie"] },
  { title: "Greedy and graphs", note: "What product companies add on top",
    patterns: ["Greedy", "Graph BFS and DFS", "Topological sort", "Union find", "Shortest path and MST"] },
  { title: "Dynamic programming and design", note: "The hardest rounds",
    patterns: ["DP: one dimension", "DP: grids", "DP: knapsack", "DP: strings", "DP: stocks and intervals", "Design"] },
];

const byName = new Map(PATTERNS.map((pattern) => [pattern[0], pattern]));
const rank: Record<Level, number> = { easy: 0, medium: 1, hard: 2 };
const ORDERED = LEVEL_PLAN.flatMap((level) => level.patterns.map((name) => byName.get(name)!));
// Inside a pattern: easy first, then medium, then hard.
const TOPICS: Topics = ORDERED.map(([name, , problems]) => [name, [...problems].sort((a, b) => rank[a[1]] - rank[b[1]])]);

export const PATTERN_GUIDES: Record<string, PatternGuide> = Object.fromEntries(PATTERNS.map(([name, guide]) => [name, guide]));
export const PREMIUM_SHEET = buildSheet(TOPICS, "/dsa-sheet/premium");
export const PREMIUM_PROBLEMS = PREMIUM_SHEET.flatMap((t) => t.problems);
