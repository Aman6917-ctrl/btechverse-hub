import { INTERVIEW_COMPANIES } from "@/data/companies";
import { getCompanyDsaQuestions } from "@/data/companyDsaQuestions";

export type Level = "easy" | "medium" | "hard";

/** The order to study in. A bare name comes from a company list; the others carry their own level. */
const TOPICS: Topics = [
  ["Arrays and hashing", [
    "Two Sum",
    "Contains Duplicate",
    "Best Time to Buy and Sell Stock",
    "Product of Array Except Self",
    "Group Anagrams",
    "Top K Frequent Elements",
    "Kadane's algorithm (max subarray sum)",
    "Remove duplicates from sorted array",
    ["Move Zeroes", "easy"],
    ["Majority Element", "easy"],
    ["Missing Number", "easy"],
    ["Rotate Array", "medium"],
    ["Subarray Sum Equals K", "medium"],
    ["Longest Consecutive Sequence", "medium"],
    ["Sort Colors", "medium"],
    ["Merge Intervals", "medium"],
    ["Set Matrix Zeroes", "medium"],
    ["Spiral Matrix", "medium"],
  ]],
  ["Two pointers and sliding window", [
    "Valid Palindrome",
    "Merge Sorted Array",
    "3Sum",
    "3Sum Closest",
    "Longest Substring Without Repeating Characters",
    "Trapping Rain Water",
    ["Container With Most Water", "medium"],
    ["Two Sum II (sorted array)", "medium"],
    ["Minimum Size Subarray Sum", "medium"],
    ["Longest Repeating Character Replacement", "medium"],
    ["Permutation in String", "medium"],
    ["Minimum Window Substring", "hard"],
    ["Sliding Window Maximum", "hard"],
  ]],
  ["Strings and stacks", [
    "Roman to Integer",
    "Longest Palindromic Substring",
    "Valid Parentheses",
    "Minimum Remove to Make Valid Parentheses",
    "Design Min Stack",
    "The Celebrity Problem",
    ["Valid Anagram", "easy"],
    ["Longest Common Prefix", "easy"],
    ["Next Greater Element", "easy"],
    ["Evaluate Reverse Polish Notation", "medium"],
    ["Daily Temperatures", "medium"],
    ["Decode String", "medium"],
    ["Generate Parentheses", "medium"],
    ["Largest Rectangle in Histogram", "hard"],
  ]],
  ["Linked lists", [
    "Reverse linked list",
    "Merge Two Sorted Lists",
    "Detect cycle in linked list",
    "Add Two Numbers (linked list)",
    "Clone linked list with next and random pointer",
    "Merge K Sorted Lists",
    ["Middle of the Linked List", "easy"],
    ["Palindrome Linked List", "easy"],
    ["Remove Nth Node From End", "medium"],
    ["Intersection of Two Linked Lists", "easy"],
    ["Odd Even Linked List", "medium"],
    ["Reorder List", "medium"],
    ["Reverse Nodes in k-Group", "hard"],
  ]],
  ["Binary search", [
    "Find peak element",
    "Search in Rotated Sorted Array",
    "Median of Two Sorted Arrays",
    ["Binary Search", "easy"],
    ["Search Insert Position", "easy"],
    ["First and Last Position of Element", "medium"],
    ["Find Minimum in Rotated Sorted Array", "medium"],
    ["Search a 2D Matrix", "medium"],
    ["Koko Eating Bananas", "medium"],
    ["Capacity to Ship Packages", "medium"],
  ]],
  ["Recursion and backtracking", [
    ["Subsets", "medium"],
    ["Permutations", "medium"],
    ["Combination Sum", "medium"],
    ["Letter Combinations of a Phone Number", "medium"],
    ["Word Search", "medium"],
    ["N-Queens (count solutions)", "hard"],
  ]],
  ["Trees", [
    "Binary Tree Level Order Traversal",
    "Lowest Common Ancestor of a Binary Tree",
    "Binary Tree Vertical Order Traversal",
    "Serialize and Deserialize Binary Tree",
    ["Maximum Depth of Binary Tree", "easy"],
    ["Invert Binary Tree", "easy"],
    ["Binary Tree Inorder Traversal", "easy"],
    ["Symmetric Tree", "easy"],
    ["Diameter of Binary Tree", "easy"],
    ["Balanced Binary Tree", "easy"],
    ["Path Sum", "easy"],
    ["Binary Tree Right Side View", "medium"],
    ["Construct Tree from Preorder and Inorder", "medium"],
    ["Binary Tree Maximum Path Sum", "hard"],
  ]],
  ["Binary search trees", [
    ["Search in a BST", "easy"],
    ["Validate Binary Search Tree", "medium"],
    ["Kth Smallest Element in a BST", "medium"],
    ["Lowest Common Ancestor of a BST", "medium"],
    ["Convert Sorted Array to BST", "easy"],
  ]],
  ["Heaps", [
    "Kth Largest Element in an Array",
    ["Last Stone Weight", "easy"],
    ["K Closest Points to Origin", "medium"],
    ["Task Scheduler", "medium"],
    ["Find Median from Data Stream", "hard"],
  ]],
  ["Greedy", [
    ["Assign Cookies", "easy"],
    ["Jump Game", "medium"],
    ["Jump Game II", "medium"],
    ["Gas Station", "medium"],
    ["Non-overlapping Intervals", "medium"],
    ["Partition Labels", "medium"],
  ]],
  ["Graphs and tries", [
    "Number of Islands",
    "Course Schedule",
    "Topological Sort",
    "Word Search II (Trie + DFS)",
    ["Flood Fill", "easy"],
    ["Max Area of Island", "medium"],
    ["Rotting Oranges", "medium"],
    ["Number of Provinces", "medium"],
    ["Detect Cycle in an Undirected Graph", "medium"],
    ["Network Delay Time", "medium"],
    ["Cheapest Flights Within K Stops", "medium"],
    ["Min Cost to Connect All Points", "medium"],
    ["Word Ladder", "hard"],
    ["Implement Trie (Prefix Tree)", "medium"],
  ]],
  ["Heaps, design and DP", [
    "LRU Cache",
    "Longest Increasing Subsequence",
    ["Climbing Stairs", "easy"],
    ["House Robber", "medium"],
    ["House Robber II", "medium"],
    ["Coin Change", "medium"],
    ["Coin Change II", "medium"],
    ["Unique Paths", "medium"],
    ["Minimum Path Sum", "medium"],
    ["Word Break", "medium"],
    ["Decode Ways", "medium"],
    ["Partition Equal Subset Sum", "medium"],
    ["Longest Common Subsequence", "medium"],
    ["Maximum Product Subarray", "medium"],
    ["Edit Distance", "hard"],
  ]],
  ["Bits and math", [
    ["Single Number", "easy"],
    ["Number of 1 Bits", "easy"],
    ["Counting Bits", "easy"],
    ["Power of Two", "easy"],
    ["Count Primes", "medium"],
    ["Pow(x, n)", "medium"],
  ]],
];

export type SheetProblem = { name: string; level: Level; href: string };
export type Topics = [string, (string | [string, Level])[]][];

/** A bare name takes its level from the company lists. */
function companyLevel(name: string): Level {
  for (const { id } of INTERVIEW_COMPANIES) {
    const set = getCompanyDsaQuestions(id);
    const level = (["easy", "medium", "hard"] as const).find((l) => set[l].includes(name));
    if (level) return level;
  }
  return "medium";
}

/** Numbers the problems top to bottom, so each has its own practice address under `base`. */
export function buildSheet(topics: Topics, base: string) {
  let position = 0;
  return topics.map(([topic, entries]) => ({
    topic,
    problems: entries.map((entry): SheetProblem => {
      const [name, level] = typeof entry === "string" ? [entry, companyLevel(entry)] : entry;
      return { name, level, href: `${base}/practice/${position++}` };
    }),
  }));
}

/** The free sheet: every problem is open to everyone. */
export const DSA_SHEET = buildSheet(TOPICS, "/dsa-sheet");
export const SHEET_PROBLEMS = DSA_SHEET.flatMap((t) => t.problems);
export const SHEET_NAMES = SHEET_PROBLEMS.map((p) => p.name);
