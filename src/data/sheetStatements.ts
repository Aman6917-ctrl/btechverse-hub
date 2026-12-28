import type { QuestionDescription } from "@/data/dsaQuestionDescriptions";

/** Statements for the DSA sheet problems that no company list has. Written for Btechverse. */
export const SHEET_STATEMENTS: Record<string, QuestionDescription> = {
  "Move Zeroes": {
    "problem": "Move every 0 in nums to the end while keeping the order of the other numbers.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [0, 1, 0, 3, 12]\nOutput: [1, 3, 12, 0, 0]",
    "approach": "• Write each non-zero value at the next free position, then fill the rest with zeroes. O(n)."
  },
  "Majority Element": {
    "problem": "Return the value that appears more than n/2 times. It is guaranteed to exist.",
    "constraints": "• 1 ≤ n ≤ 5·10^4",
    "examples": "Input: nums = [2, 2, 1, 1, 1, 2, 2]\nOutput: 2",
    "approach": "• Boyer-Moore voting: keep a candidate and a counter. O(n) time, O(1) space."
  },
  "Missing Number": {
    "problem": "nums holds n distinct numbers from the range 0..n. Return the one that is missing.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [3, 0, 1]\nOutput: 2",
    "approach": "• Subtract the array sum from n(n+1)/2, or XOR all indices with all values."
  },
  "Rotate Array": {
    "problem": "Rotate nums to the right by k steps.",
    "constraints": "• 1 ≤ n ≤ 10^5\n• 0 ≤ k ≤ 10^5",
    "examples": "Input: nums = [1, 2, 3, 4, 5, 6, 7], k = 3\nOutput: [5, 6, 7, 1, 2, 3, 4]",
    "approach": "• Reverse the whole array, then reverse the first k and the remaining part."
  },
  "Subarray Sum Equals K": {
    "problem": "Count the contiguous subarrays whose sum is exactly k.",
    "constraints": "• 1 ≤ n ≤ 2·10^4\n• -1000 ≤ nums[i] ≤ 1000",
    "examples": "Input: nums = [1, 1, 1], k = 2\nOutput: 2",
    "approach": "• Keep a map of prefix sums seen so far and add the count of (prefix - k)."
  },
  "Longest Consecutive Sequence": {
    "problem": "Return the length of the longest run of consecutive integers present in nums, in any order.",
    "constraints": "• 0 ≤ n ≤ 10^5",
    "examples": "Input: nums = [100, 4, 200, 1, 3, 2]\nOutput: 4",
    "approach": "• Put values in a set and start counting only from numbers whose predecessor is absent. O(n)."
  },
  "Sort Colors": {
    "problem": "nums contains only 0, 1 and 2. Sort it in place without using a library sort.",
    "constraints": "• 1 ≤ n ≤ 300",
    "examples": "Input: nums = [2, 0, 2, 1, 1, 0]\nOutput: [0, 0, 1, 1, 2, 2]",
    "approach": "• Dutch national flag: three pointers for the low, current and high regions."
  },
  "Merge Intervals": {
    "problem": "Merge all overlapping intervals and return them sorted by start.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]\nOutput: [[1, 6], [8, 10], [15, 18]]",
    "approach": "• Sort by start, then extend the last merged interval or add a new one."
  },
  "Set Matrix Zeroes": {
    "problem": "If a cell is 0, set its whole row and column to 0.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: matrix = [[1, 1, 1], [1, 0, 1], [1, 1, 1]]\nOutput: [[1, 0, 1], [0, 0, 0], [1, 0, 1]]",
    "approach": "• Use the first row and column as markers to get O(1) extra space."
  },
  "Spiral Matrix": {
    "problem": "Return the elements of the matrix in clockwise spiral order.",
    "constraints": "• 1 ≤ rows, cols ≤ 10",
    "examples": "Input: matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nOutput: [1, 2, 3, 6, 9, 8, 7, 4, 5]",
    "approach": "• Keep four boundaries and shrink one after walking each side."
  },
  "Container With Most Water": {
    "problem": "Pick two lines from height so that the water held between them is as large as possible. Return that area.",
    "constraints": "• 2 ≤ n ≤ 10^5",
    "examples": "Input: height = [1, 8, 6, 2, 5, 4, 8, 3, 7]\nOutput: 49",
    "approach": "• Start at both ends and move the shorter line inward."
  },
  "Two Sum II (sorted array)": {
    "problem": "numbers is sorted. Return the 1-based positions of the two values that add up to target.",
    "constraints": "• 2 ≤ n ≤ 3·10^4\n• Exactly one answer",
    "examples": "Input: numbers = [2, 7, 11, 15], target = 9\nOutput: [1, 2]",
    "approach": "• Two pointers from the ends; move left up if the sum is small, else right down."
  },
  "Minimum Size Subarray Sum": {
    "problem": "Return the smallest length of a subarray with sum at least target, or 0 if none exists.",
    "constraints": "• 1 ≤ n ≤ 10^5\n• All values positive",
    "examples": "Input: target = 7, nums = [2, 3, 1, 2, 4, 3]\nOutput: 2",
    "approach": "• Grow the window on the right and shrink it from the left while the sum is enough."
  },
  "Longest Repeating Character Replacement": {
    "problem": "You may change at most k letters. Return the longest substring of one repeated letter you can get.",
    "constraints": "• 1 ≤ s.length ≤ 10^5",
    "examples": "Input: s = \"AABABBA\", k = 1\nOutput: 4",
    "approach": "• Sliding window: valid while length minus the most frequent count is at most k."
  },
  "Permutation in String": {
    "problem": "Return true if s2 contains a rearrangement of s1 as a substring.",
    "constraints": "• 1 ≤ lengths ≤ 10^4",
    "examples": "Input: s1 = \"ab\", s2 = \"eidbaooo\"\nOutput: true",
    "approach": "• Slide a window of length s1 over s2 and compare letter counts."
  },
  "Minimum Window Substring": {
    "problem": "Return the shortest substring of s that contains every character of t, counting repeats. Return \"\" if none.",
    "constraints": "• 1 ≤ lengths ≤ 10^5",
    "examples": "Input: s = \"ADOBECODEBANC\", t = \"ABC\"\nOutput: \"BANC\"",
    "approach": "• Expand until the window covers t, then shrink from the left while it still does."
  },
  "Sliding Window Maximum": {
    "problem": "Return the maximum of every window of size k.",
    "constraints": "• 1 ≤ k ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3\nOutput: [3, 3, 5, 5, 6, 7]",
    "approach": "• Keep a deque of indices with decreasing values. O(n)."
  },
  "Valid Anagram": {
    "problem": "Return true if t uses exactly the same letters as s.",
    "constraints": "• 1 ≤ lengths ≤ 5·10^4",
    "examples": "Input: s = \"anagram\", t = \"nagaram\"\nOutput: true",
    "approach": "• Compare letter counts."
  },
  "Longest Common Prefix": {
    "problem": "Return the longest prefix shared by every word, or \"\".",
    "constraints": "• 1 ≤ words ≤ 200",
    "examples": "Input: words = [\"flower\", \"flow\", \"flight\"]\nOutput: \"fl\"",
    "approach": "• Compare column by column until one word differs."
  },
  "Next Greater Element": {
    "problem": "For each value, return the next larger value to its right, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [4, 5, 2, 25]\nOutput: [5, 25, 25, -1]",
    "approach": "• Scan from the right with a decreasing stack."
  },
  "Evaluate Reverse Polish Notation": {
    "problem": "Evaluate an expression written in postfix form. Division truncates toward zero.",
    "constraints": "• 1 ≤ tokens ≤ 10^4",
    "examples": "Input: tokens = [\"2\", \"1\", \"+\", \"3\", \"*\"]\nOutput: 9",
    "approach": "• Push numbers; on an operator pop two values and push the result."
  },
  "Daily Temperatures": {
    "problem": "For each day, return how many days you wait for a warmer one (0 if never).",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: temperatures = [73, 74, 75, 71, 69, 72, 76, 73]\nOutput: [1, 1, 4, 2, 1, 1, 0, 0]",
    "approach": "• Stack of indices still waiting for a warmer day."
  },
  "Decode String": {
    "problem": "Expand strings like 3[a2[c]], where k[part] means part repeated k times.",
    "constraints": "• 1 ≤ length ≤ 30",
    "examples": "Input: s = \"3[a2[c]]\"\nOutput: \"accaccacc\"",
    "approach": "• Use a stack of (previous string, repeat count) at each '['."
  },
  "Generate Parentheses": {
    "problem": "Return all well-formed strings of n pairs of brackets, in lexicographic order.",
    "constraints": "• 1 ≤ n ≤ 8",
    "examples": "Input: n = 3\nOutput: [\"((()))\", \"(()())\", \"(())()\", \"()(())\", \"()()()\"]",
    "approach": "• Backtrack: add '(' while any remain, add ')' only when it closes an open one."
  },
  "Largest Rectangle in Histogram": {
    "problem": "Return the area of the largest rectangle that fits inside the histogram.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: heights = [2, 1, 5, 6, 2, 3]\nOutput: 10",
    "approach": "• Keep an increasing stack; when a bar is popped its width is known."
  },
  "Middle of the Linked List": {
    "problem": "Return the list starting from its middle node. With two middles, use the second.",
    "constraints": "• 1 ≤ nodes ≤ 100",
    "examples": "Input: head = [1, 2, 3, 4, 5, 6]\nOutput: [4, 5, 6]",
    "approach": "• Slow pointer moves one step, fast pointer two."
  },
  "Palindrome Linked List": {
    "problem": "Return true if the list reads the same both ways.",
    "constraints": "• 1 ≤ nodes ≤ 10^5",
    "examples": "Input: head = [1, 2, 2, 1]\nOutput: true",
    "approach": "• Reverse the second half and compare it with the first."
  },
  "Remove Nth Node From End": {
    "problem": "Delete the n-th node counted from the end and return the head.",
    "constraints": "• 1 ≤ n ≤ nodes ≤ 30",
    "examples": "Input: head = [1, 2, 3, 4, 5], n = 2\nOutput: [1, 2, 3, 5]",
    "approach": "• Move one pointer n steps ahead, then advance both together."
  },
  "Intersection of Two Linked Lists": {
    "problem": "Two lists share a tail. Given listA, listB and the number of shared nodes, return the first shared value.",
    "constraints": "• 1 ≤ nodes ≤ 3·10^4",
    "examples": "Input: listA = [4, 1, 8, 4, 5], listB = [5, 6, 1, 8, 4, 5], shared = 3\nOutput: 8",
    "approach": "• Walk both lists and switch to the other head at the end; the pointers meet at the join."
  },
  "Odd Even Linked List": {
    "problem": "Put all nodes at odd positions first, then those at even positions, keeping order.",
    "constraints": "• 0 ≤ nodes ≤ 10^4",
    "examples": "Input: head = [1, 2, 3, 4, 5]\nOutput: [1, 3, 5, 2, 4]",
    "approach": "• Build the odd and even chains in one pass, then join them."
  },
  "Reorder List": {
    "problem": "Rearrange L0, L1, ..., Ln into L0, Ln, L1, Ln-1, and so on.",
    "constraints": "• 1 ≤ nodes ≤ 5·10^4",
    "examples": "Input: head = [1, 2, 3, 4, 5]\nOutput: [1, 5, 2, 4, 3]",
    "approach": "• Find the middle, reverse the second half, then interleave."
  },
  "Reverse Nodes in k-Group": {
    "problem": "Reverse the list k nodes at a time. A shorter last group stays as it is.",
    "constraints": "• 1 ≤ k ≤ nodes ≤ 5000",
    "examples": "Input: head = [1, 2, 3, 4, 5], k = 2\nOutput: [2, 1, 4, 3, 5]",
    "approach": "• Check that k nodes remain, reverse them, and connect to the previous group."
  },
  "Binary Search": {
    "problem": "Return the index of target in the sorted array, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [-1, 0, 3, 5, 9, 12], target = 9\nOutput: 4",
    "approach": "• Halve the search range each step. O(log n)."
  },
  "Search Insert Position": {
    "problem": "Return the index of target, or where it should be inserted to keep the array sorted.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [1, 3, 5, 6], target = 2\nOutput: 1",
    "approach": "• Lower-bound binary search."
  },
  "First and Last Position of Element": {
    "problem": "Return the first and last index of target in a sorted array, or [-1,-1].",
    "constraints": "• 0 ≤ n ≤ 10^5",
    "examples": "Input: nums = [5, 7, 7, 8, 8, 10], target = 8\nOutput: [3, 4]",
    "approach": "• Run a lower bound for target and for target+1."
  },
  "Find Minimum in Rotated Sorted Array": {
    "problem": "A sorted array of distinct values was rotated. Return its smallest value.",
    "constraints": "• 1 ≤ n ≤ 5000",
    "examples": "Input: nums = [3, 4, 5, 1, 2]\nOutput: 1",
    "approach": "• Compare the middle with the right end to decide which half holds the minimum."
  },
  "Search a 2D Matrix": {
    "problem": "Each row is sorted and starts after the previous row ends. Return true if target is present.",
    "constraints": "• 1 ≤ rows, cols ≤ 100",
    "examples": "Input: matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3\nOutput: true",
    "approach": "• Treat the matrix as one sorted array of rows × cols items."
  },
  "Koko Eating Bananas": {
    "problem": "Eating k bananas an hour from one pile at a time, return the smallest k that finishes all piles within h hours.",
    "constraints": "• 1 ≤ piles ≤ 10^4\n• piles ≤ h ≤ 10^9",
    "examples": "Input: piles = [3, 6, 7, 11], h = 8\nOutput: 4",
    "approach": "• Binary search on k; hours needed is the sum of ceil(pile/k)."
  },
  "Capacity to Ship Packages": {
    "problem": "Ship the weights in order within days days. Return the smallest ship capacity that works.",
    "constraints": "• 1 ≤ days ≤ n ≤ 5·10^4",
    "examples": "Input: weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5\nOutput: 15",
    "approach": "• Binary search the capacity and greedily count the days."
  },
  "Subsets": {
    "problem": "Return every subset of the distinct numbers, smallest subsets first.",
    "constraints": "• 1 ≤ n ≤ 10",
    "examples": "Input: nums = [1, 2, 3]\nOutput: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]",
    "approach": "• At each index choose to take the value or skip it."
  },
  "Permutations": {
    "problem": "Return all orderings of the distinct numbers.",
    "constraints": "• 1 ≤ n ≤ 6",
    "examples": "Input: nums = [1, 2, 3]\nOutput: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
    "approach": "• Pick an unused value for each position and undo the choice afterwards."
  },
  "Combination Sum": {
    "problem": "Return the combinations of candidates that add up to target. A value may be reused.",
    "constraints": "• 1 ≤ candidates ≤ 30\n• 1 ≤ target ≤ 40",
    "examples": "Input: candidates = [2, 3, 6, 7], target = 7\nOutput: [[2, 2, 3], [7]]",
    "approach": "• Backtrack with a start index so each combination appears once."
  },
  "Letter Combinations of a Phone Number": {
    "problem": "Return all letter strings the digits 2-9 could spell on a phone keypad.",
    "constraints": "• 0 ≤ digits ≤ 4",
    "examples": "Input: digits = \"23\"\nOutput: [\"ad\", \"ae\", \"af\", \"bd\", \"be\", \"bf\", \"cd\", \"ce\", \"cf\"]",
    "approach": "• Add one letter per digit and recurse."
  },
  "Word Search": {
    "problem": "Return true if the word can be traced through neighbouring cells without reusing a cell.",
    "constraints": "• 1 ≤ rows, cols ≤ 6",
    "examples": "Input: board = [\"ABCE\", \"SFCS\", \"ADEE\"], word = \"ABCCED\"\nOutput: true",
    "approach": "• DFS from every cell, marking cells as visited and restoring them."
  },
  "N-Queens (count solutions)": {
    "problem": "Count the ways to place n queens on an n×n board so that none attack each other.",
    "constraints": "• 1 ≤ n ≤ 9",
    "examples": "Input: n = 4\nOutput: 2",
    "approach": "• Place one queen per row, tracking used columns and both diagonals."
  },
  "Maximum Depth of Binary Tree": {
    "problem": "Return the number of nodes on the longest path from the root to a leaf. Trees are given level by level.",
    "constraints": "• 0 ≤ nodes ≤ 10^4",
    "examples": "Input: root = [3, 9, 20, null, null, 15, 7]\nOutput: 3",
    "approach": "• 1 + the larger depth of the two children."
  },
  "Invert Binary Tree": {
    "problem": "Mirror the tree and return it level by level.",
    "constraints": "• 0 ≤ nodes ≤ 100",
    "examples": "Input: root = [4, 2, 7, 1, 3, 6, 9]\nOutput: [4, 7, 2, 9, 6, 3, 1]",
    "approach": "• Swap the children of every node."
  },
  "Binary Tree Inorder Traversal": {
    "problem": "Return the values in left, node, right order.",
    "constraints": "• 0 ≤ nodes ≤ 100",
    "examples": "Input: root = [1, null, 2, 3]\nOutput: [1, 3, 2]",
    "approach": "• Recurse, or use an explicit stack."
  },
  "Symmetric Tree": {
    "problem": "Return true if the tree is a mirror of itself.",
    "constraints": "• 1 ≤ nodes ≤ 1000",
    "examples": "Input: root = [1, 2, 2, 3, 4, 4, 3]\nOutput: true",
    "approach": "• Compare left-of-left with right-of-right, and the inner pair."
  },
  "Diameter of Binary Tree": {
    "problem": "Return the number of edges on the longest path between any two nodes.",
    "constraints": "• 1 ≤ nodes ≤ 10^4",
    "examples": "Input: root = [1, 2, 3, 4, 5]\nOutput: 3",
    "approach": "• While computing depth, track left depth + right depth."
  },
  "Balanced Binary Tree": {
    "problem": "Return true if the two subtrees of every node differ in height by at most 1.",
    "constraints": "• 0 ≤ nodes ≤ 5000",
    "examples": "Input: root = [3, 9, 20, null, null, 15, 7]\nOutput: true",
    "approach": "• Return height, or -1 once a subtree is unbalanced."
  },
  "Path Sum": {
    "problem": "Return true if some root-to-leaf path adds up to targetSum.",
    "constraints": "• 0 ≤ nodes ≤ 5000",
    "examples": "Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2], targetSum = 22\nOutput: true",
    "approach": "• Subtract each node from the target and check at leaves."
  },
  "Binary Tree Right Side View": {
    "problem": "Return the values visible when looking at the tree from the right, top to bottom.",
    "constraints": "• 0 ≤ nodes ≤ 100",
    "examples": "Input: root = [1, 2, 3, null, 5, null, 4]\nOutput: [1, 3, 4]",
    "approach": "• Level order traversal, keep the last value of each level."
  },
  "Construct Tree from Preorder and Inorder": {
    "problem": "Rebuild the tree with distinct values and return it level by level, skipping empty places.",
    "constraints": "• 1 ≤ nodes ≤ 3000",
    "examples": "Input: preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]\nOutput: [3, 9, 20, 15, 7]",
    "approach": "• The first preorder value is the root; it splits inorder into left and right."
  },
  "Binary Tree Maximum Path Sum": {
    "problem": "Return the largest sum along any path in the tree. A path may start and end anywhere.",
    "constraints": "• 1 ≤ nodes ≤ 3·10^4",
    "examples": "Input: root = [-10, 9, 20, null, null, 15, 7]\nOutput: 42",
    "approach": "• For each node, join the best non-negative branches; return one branch upward."
  },
  "Search in a BST": {
    "problem": "Return the values of the subtree rooted at val, level by level.",
    "constraints": "• 1 ≤ nodes ≤ 5000",
    "examples": "Input: root = [4, 2, 7, 1, 3], val = 2\nOutput: [2, 1, 3]",
    "approach": "• Go left or right by comparing with the node."
  },
  "Validate Binary Search Tree": {
    "problem": "Return true if every node is larger than all values on its left and smaller than all on its right.",
    "constraints": "• 1 ≤ nodes ≤ 10^4",
    "examples": "Input: root = [5, 1, 4, null, null, 3, 6]\nOutput: false",
    "approach": "• Pass down the allowed (low, high) range."
  },
  "Kth Smallest Element in a BST": {
    "problem": "Return the k-th smallest value.",
    "constraints": "• 1 ≤ k ≤ nodes ≤ 10^4",
    "examples": "Input: root = [3, 1, 4, null, 2], k = 1\nOutput: 1",
    "approach": "• Inorder traversal visits values in sorted order."
  },
  "Lowest Common Ancestor of a BST": {
    "problem": "Return the value of the lowest node that has both p and q in its subtree.",
    "constraints": "• 2 ≤ nodes ≤ 10^5",
    "examples": "Input: root = [6, 2, 8, 0, 4, 7, 9], p = 2, q = 8\nOutput: 6",
    "approach": "• Walk down while both values are on the same side."
  },
  "Convert Sorted Array to BST": {
    "problem": "Build a height-balanced BST, using the lower middle as each root, and return it level by level.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [-10, -3, 0, 5, 9]\nOutput: [0, -10, 5, -3, 9]",
    "approach": "• Make the middle the root and recurse on both halves."
  },
  "Last Stone Weight": {
    "problem": "Smash the two heaviest stones; the difference goes back. Return the last weight, or 0.",
    "constraints": "• 1 ≤ stones ≤ 30",
    "examples": "Input: stones = [2, 7, 4, 1, 8, 1]\nOutput: 1",
    "approach": "• Use a max-heap."
  },
  "K Closest Points to Origin": {
    "problem": "Return the k points nearest to (0,0), nearest first.",
    "constraints": "• 1 ≤ k ≤ n ≤ 10^4",
    "examples": "Input: points = [[3, 3], [5, -1], [-2, 4]], k = 2\nOutput: [[3, 3], [-2, 4]]",
    "approach": "• Keep a max-heap of size k by squared distance."
  },
  "Task Scheduler": {
    "problem": "Equal tasks need n slots of gap between them. Return the fewest time slots to finish all.",
    "constraints": "• 1 ≤ tasks ≤ 10^4",
    "examples": "Input: tasks = [\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], n = 2\nOutput: 8",
    "approach": "• The most frequent task sets the frame: (max-1)·(n+1) + tasks with that count."
  },
  "Find Median from Data Stream": {
    "problem": "Given the numbers as they arrive, return the median after each one.",
    "constraints": "• 1 ≤ n ≤ 5·10^4",
    "examples": "Input: stream = [5, 15, 1, 3]\nOutput: [5, 10, 5, 4]",
    "approach": "• Keep a max-heap for the lower half and a min-heap for the upper half."
  },
  "Assign Cookies": {
    "problem": "Each child needs a cookie at least as big as their greed. Return the most children you can satisfy.",
    "constraints": "• 1 ≤ children ≤ 3·10^4",
    "examples": "Input: greed = [1, 2, 3], cookies = [1, 1]\nOutput: 1",
    "approach": "• Sort both and give the smallest cookie that fits."
  },
  "Jump Game": {
    "problem": "nums[i] is the longest jump from index i. Return true if you can reach the last index.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [2, 3, 1, 1, 4]\nOutput: true",
    "approach": "• Track the farthest index reachable so far."
  },
  "Jump Game II": {
    "problem": "Return the fewest jumps to reach the last index. It is always reachable.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [2, 3, 1, 1, 4]\nOutput: 2",
    "approach": "• Treat reachable ranges like BFS levels."
  },
  "Gas Station": {
    "problem": "Return the start station from which you can drive the full circle, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]\nOutput: 3",
    "approach": "• If the total is enough, restart after every point where the tank goes negative."
  },
  "Non-overlapping Intervals": {
    "problem": "Return the fewest intervals to remove so that the rest do not overlap.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]\nOutput: 1",
    "approach": "• Sort by end and keep every interval that starts after the last kept one ends."
  },
  "Partition Labels": {
    "problem": "Cut the string into as many parts as possible so that each letter stays in one part. Return the part lengths.",
    "constraints": "• 1 ≤ length ≤ 500",
    "examples": "Input: s = \"ababcbacadefegdehijhklij\"\nOutput: [9, 7, 8]",
    "approach": "• Extend the current part to the last position of each letter in it."
  },
  "Flood Fill": {
    "problem": "Recolour the connected area of the same colour that contains cell (sr, sc).",
    "constraints": "• 1 ≤ rows, cols ≤ 50",
    "examples": "Input: image = [[1, 1, 1], [1, 1, 0], [1, 0, 1]], sr = 1, sc = 1, color = 2\nOutput: [[2, 2, 2], [2, 2, 0], [2, 0, 1]]",
    "approach": "• DFS or BFS from the start cell."
  },
  "Max Area of Island": {
    "problem": "Return the size of the largest group of connected 1s.",
    "constraints": "• 1 ≤ rows, cols ≤ 50",
    "examples": "Input: grid = [[1, 1, 0], [0, 1, 0], [1, 0, 1]]\nOutput: 3",
    "approach": "• DFS each unvisited land cell and count."
  },
  "Rotting Oranges": {
    "problem": "Each minute a rotten orange (2) spoils its fresh neighbours (1). Return the minutes until none are fresh, or -1.",
    "constraints": "• 1 ≤ rows, cols ≤ 10",
    "examples": "Input: grid = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]\nOutput: 4",
    "approach": "• BFS starting from every rotten orange at once."
  },
  "Number of Provinces": {
    "problem": "isConnected[i][j] = 1 means cities i and j are linked. Count the connected groups.",
    "constraints": "• 1 ≤ n ≤ 200",
    "examples": "Input: isConnected = [[1, 1, 0], [1, 1, 0], [0, 0, 1]]\nOutput: 2",
    "approach": "• DFS or union-find over the matrix."
  },
  "Detect Cycle in an Undirected Graph": {
    "problem": "Given n nodes and a list of edges, return true if the graph contains a cycle.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: n = 4, edges = [[0, 1], [1, 2], [2, 0], [2, 3]]\nOutput: true",
    "approach": "• Union-find: an edge joining two already connected nodes closes a cycle."
  },
  "Network Delay Time": {
    "problem": "A signal starts at node k. times holds [from, to, delay]. Return when every node has it, or -1.",
    "constraints": "• 1 ≤ n ≤ 100 (nodes numbered from 1)",
    "examples": "Input: times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2\nOutput: 2",
    "approach": "• Dijkstra with a min-heap."
  },
  "Cheapest Flights Within K Stops": {
    "problem": "flights holds [from, to, price]. Return the cheapest fare from src to dst with at most k stops, or -1.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: n = 4, flights = [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], src = 0, dst = 3, k = 1\nOutput: 700",
    "approach": "• Relax all edges k+1 times using the previous round's costs."
  },
  "Min Cost to Connect All Points": {
    "problem": "Return the least total Manhattan distance needed to connect every point.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: points = [[0, 0], [2, 2], [3, 10], [5, 2], [7, 0]]\nOutput: 20",
    "approach": "• Minimum spanning tree with Prim or Kruskal."
  },
  "Word Ladder": {
    "problem": "Change one letter at a time, using only listed words. Return the number of words in the shortest chain, or 0.",
    "constraints": "• 1 ≤ words ≤ 5000",
    "examples": "Input: beginWord = \"hit\", endWord = \"cog\", wordList = [\"hot\", \"dot\", \"dog\", \"lot\", \"log\", \"cog\"]\nOutput: 5",
    "approach": "• BFS where neighbours differ by one letter."
  },
  "Implement Trie (Prefix Tree)": {
    "problem": "Insert the words, then answer for each query whether some word starts with it.",
    "constraints": "• 1 ≤ words ≤ 3·10^4",
    "examples": "Input: words = [\"apple\", \"bat\"], queries = [\"app\", \"ba\", \"cat\"]\nOutput: [true, true, false]",
    "approach": "• Each node holds its children by letter."
  },
  "Climbing Stairs": {
    "problem": "You climb 1 or 2 steps at a time. Count the ways to reach step n.",
    "constraints": "• 1 ≤ n ≤ 45",
    "examples": "Input: n = 5\nOutput: 8",
    "approach": "• ways(n) = ways(n-1) + ways(n-2)."
  },
  "House Robber": {
    "problem": "You cannot take from two neighbouring houses. Return the most money you can take.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: nums = [2, 7, 9, 3, 1]\nOutput: 12",
    "approach": "• At each house keep the better of skipping it or taking it."
  },
  "House Robber II": {
    "problem": "Same as House Robber, but the houses form a circle.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: nums = [2, 3, 2]\nOutput: 3",
    "approach": "• Solve twice: once without the first house and once without the last."
  },
  "Coin Change": {
    "problem": "Return the fewest coins that make amount, or -1.",
    "constraints": "• 1 ≤ coins ≤ 12\n• 0 ≤ amount ≤ 10^4",
    "examples": "Input: coins = [1, 2, 5], amount = 11\nOutput: 3",
    "approach": "• dp[a] = 1 + min over coins of dp[a - coin]."
  },
  "Coin Change II": {
    "problem": "Count the combinations of coins that make amount. Order does not matter.",
    "constraints": "• 0 ≤ amount ≤ 5000",
    "examples": "Input: amount = 5, coins = [1, 2, 5]\nOutput: 4",
    "approach": "• Loop over coins on the outside so each combination counts once."
  },
  "Unique Paths": {
    "problem": "Moving only right or down, count the paths from the top-left to the bottom-right of an m×n grid.",
    "constraints": "• 1 ≤ m, n ≤ 100",
    "examples": "Input: m = 3, n = 7\nOutput: 28",
    "approach": "• Each cell is the sum of the cell above and the cell to the left."
  },
  "Minimum Path Sum": {
    "problem": "Moving only right or down, return the smallest sum from the top-left to the bottom-right.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: grid = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]\nOutput: 7",
    "approach": "• Add the smaller of the top and left totals to each cell."
  },
  "Word Break": {
    "problem": "Return true if s can be split into words from wordDict.",
    "constraints": "• 1 ≤ s.length ≤ 300",
    "examples": "Input: s = \"leetcode\", wordDict = [\"leet\", \"code\"]\nOutput: true",
    "approach": "• dp[i] is true if some word ends at i and dp at its start is true."
  },
  "Decode Ways": {
    "problem": "With A=1 ... Z=26, count the ways to read the digit string as letters.",
    "constraints": "• 1 ≤ length ≤ 100",
    "examples": "Input: s = \"226\"\nOutput: 3",
    "approach": "• Add the ways after one digit and, if it is 10-26, after two."
  },
  "Partition Equal Subset Sum": {
    "problem": "Return true if nums can be split into two groups with equal sum.",
    "constraints": "• 1 ≤ n ≤ 200",
    "examples": "Input: nums = [1, 5, 11, 5]\nOutput: true",
    "approach": "• 0/1 knapsack for half of the total."
  },
  "Longest Common Subsequence": {
    "problem": "Return the length of the longest sequence of letters found in order in both strings.",
    "constraints": "• 1 ≤ lengths ≤ 1000",
    "examples": "Input: text1 = \"abcde\", text2 = \"ace\"\nOutput: 3",
    "approach": "• Table over both strings: extend on a match, else take the better neighbour."
  },
  "Maximum Product Subarray": {
    "problem": "Return the largest product of a contiguous subarray.",
    "constraints": "• 1 ≤ n ≤ 2·10^4",
    "examples": "Input: nums = [2, 3, -2, 4]\nOutput: 6",
    "approach": "• Track both the largest and smallest product ending here."
  },
  "Edit Distance": {
    "problem": "Return the fewest insertions, deletions and replacements that turn word1 into word2.",
    "constraints": "• 0 ≤ lengths ≤ 500",
    "examples": "Input: word1 = \"horse\", word2 = \"ros\"\nOutput: 3",
    "approach": "• dp over prefixes: insert, delete or replace."
  },
  "Single Number": {
    "problem": "Every value appears twice except one. Return it.",
    "constraints": "• 1 ≤ n ≤ 3·10^4",
    "examples": "Input: nums = [4, 1, 2, 1, 2]\nOutput: 4",
    "approach": "• XOR all values; pairs cancel out."
  },
  "Number of 1 Bits": {
    "problem": "Count the 1 bits in the binary form of n.",
    "constraints": "• 0 ≤ n ≤ 2^31 - 1",
    "examples": "Input: n = 11\nOutput: 3",
    "approach": "• n & (n-1) removes the lowest set bit."
  },
  "Counting Bits": {
    "problem": "Return the number of 1 bits for every number from 0 to n.",
    "constraints": "• 0 ≤ n ≤ 10^5",
    "examples": "Input: n = 5\nOutput: [0, 1, 1, 2, 1, 2]",
    "approach": "• bits[i] = bits[i >> 1] + (i & 1)."
  },
  "Power of Two": {
    "problem": "Return true if n is a power of two.",
    "constraints": "• -2^31 ≤ n ≤ 2^31 - 1",
    "examples": "Input: n = 16\nOutput: true",
    "approach": "• A power of two has exactly one set bit."
  },
  "Count Primes": {
    "problem": "Count the primes smaller than n.",
    "constraints": "• 0 ≤ n ≤ 5·10^6",
    "examples": "Input: n = 10\nOutput: 4",
    "approach": "• Sieve of Eratosthenes."
  },
  "Pow(x, n)": {
    "problem": "Compute x raised to the integer power n without the built-in power function.",
    "constraints": "• -100 < x < 100",
    "examples": "Input: x = 2, n = 10\nOutput: 1024",
    "approach": "• Square the base and halve the exponent."
  }
};
