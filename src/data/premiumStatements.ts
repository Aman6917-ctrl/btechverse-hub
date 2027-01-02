import type { QuestionDescription } from "@/data/dsaQuestionDescriptions";

/** Statements for Premium Sheet problems that no other list has. Written for Btechverse. */
export const PREMIUM_STATEMENTS: Record<string, QuestionDescription> = {
  "Running Sum of Array": {
    "problem": "Return an array where position i holds the sum of nums[0..i].",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [1, 2, 3, 4]\nOutput: [1, 3, 6, 10]",
    "approach": "• Keep one running total. O(n)."
  },
  "Max Consecutive Ones": {
    "problem": "Return the length of the longest run of 1s in a binary array.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 1, 0, 1, 1, 1]\nOutput: 3",
    "approach": "• Count the current run, reset on 0."
  },
  "Second Largest Element": {
    "problem": "Return the second largest distinct value, or -1 if there is none.",
    "constraints": "• 2 ≤ n ≤ 10^5",
    "examples": "Input: nums = [12, 35, 1, 10, 34, 1]\nOutput: 34",
    "approach": "• Track the best and second best in one pass."
  },
  "Check if Array Is Sorted and Rotated": {
    "problem": "Return true if nums was sorted in non-decreasing order and then rotated by some amount (possibly zero).",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: nums = [3, 4, 5, 1, 2]\nOutput: true",
    "approach": "• Count places where a value drops, including last to first. At most one drop is allowed."
  },
  "Best Time to Buy and Sell Stock II": {
    "problem": "prices[i] is the price on day i. You may buy and sell many times but hold at most one share. Return the maximum profit.",
    "constraints": "• 1 ≤ n ≤ 3·10^4",
    "examples": "Input: prices = [7, 1, 5, 3, 6, 4]\nOutput: 7",
    "approach": "• Add every upward step between two days."
  },
  "Leaders in an Array": {
    "problem": "A leader is greater than every element to its right; the last element is always one. Return the leaders in their original order.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [16, 17, 4, 3, 5, 2]\nOutput: [17, 5, 2]",
    "approach": "• Scan from the right keeping the maximum seen."
  },
  "Next Permutation": {
    "problem": "Rearrange nums into the next lexicographically greater order. If it is already the largest, return the smallest order.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: nums = [1, 3, 2]\nOutput: [2, 1, 3]",
    "approach": "• Find the last rise, swap it with the next bigger value on the right, reverse the tail."
  },
  "First Unique Character in a String": {
    "problem": "Return the index of the first character that occurs only once, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: s = \"loveleetcode\"\nOutput: 2",
    "approach": "• Count all characters, then scan again."
  },
  "Intersection of Two Arrays": {
    "problem": "Return the distinct values present in both arrays, in increasing order.",
    "constraints": "• 1 ≤ n, m ≤ 1000",
    "examples": "Input: a = [4, 9, 5], b = [9, 4, 9, 8, 4]\nOutput: [4, 9]",
    "approach": "• Put one array in a Set and test the other."
  },
  "First Missing Positive": {
    "problem": "Return the smallest positive integer that does not appear in nums. Aim for O(n) time and O(1) extra space.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [3, 4, -1, 1]\nOutput: 2",
    "approach": "• Swap each value v in 1..n to index v-1, then find the first wrong slot."
  },
  "Range Sum Query": {
    "problem": "Given nums and queries [l, r], return the sum of nums[l..r] for each query.",
    "constraints": "• 1 ≤ n, q ≤ 10^4",
    "examples": "Input: nums = [-2, 0, 3, -5, 2, -1], queries = [[0, 2], [2, 5], [0, 5]]\nOutput: [1, -1, -3]",
    "approach": "• Precompute prefix sums; each query is one subtraction."
  },
  "Find Pivot Index": {
    "problem": "Return the leftmost index where the sum on its left equals the sum on its right, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [1, 7, 3, 6, 5, 6]\nOutput: 3",
    "approach": "• Compare the left sum with total - left - nums[i]."
  },
  "Contiguous Array": {
    "problem": "Return the length of the longest subarray with equal numbers of 0s and 1s.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [0, 1, 0, 0, 1, 1, 0]\nOutput: 6",
    "approach": "• Treat 0 as -1 and remember the first index of each prefix sum."
  },
  "Subarray Sums Divisible by K": {
    "problem": "Count the subarrays whose sum is divisible by k.",
    "constraints": "• 1 ≤ n ≤ 3·10^4\n• 2 ≤ k ≤ 10^4",
    "examples": "Input: nums = [4, 5, 0, -2, -3, 1], k = 5\nOutput: 7",
    "approach": "• Two prefix sums with the same remainder form such a subarray."
  },
  "Range Sum Query 2D": {
    "problem": "For each query [r1, c1, r2, c2], return the sum of that rectangle of the matrix.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: matrix = [[3, 0, 1], [5, 6, 3], [1, 2, 0]], queries = [[0, 0, 1, 1], [1, 1, 2, 2]]\nOutput: [14, 11]",
    "approach": "• Build a 2D prefix table; each query uses four cells."
  },
  "Squares of a Sorted Array": {
    "problem": "nums is sorted. Return the squares of its values in sorted order in O(n).",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [-4, -1, 0, 3, 10]\nOutput: [0, 1, 9, 16, 100]",
    "approach": "• The largest square is at one of the two ends; fill the result from the back."
  },
  "4Sum": {
    "problem": "Return all unique quadruplets with sum equal to target, each sorted, in increasing order.",
    "constraints": "• 4 ≤ n ≤ 200",
    "examples": "Input: nums = [1, 0, -1, 0, -2, 2], target = 0\nOutput: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]",
    "approach": "• Sort, fix two values, then use two pointers."
  },
  "Maximum Average Subarray": {
    "problem": "Return the largest average of any subarray of length exactly k.",
    "constraints": "• 1 ≤ k ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 12, -5, -6, 50, 3], k = 4\nOutput: 12.75",
    "approach": "• Slide a window of size k and keep its sum."
  },
  "Max Consecutive Ones III": {
    "problem": "In a binary array you may flip at most k zeros. Return the longest run of 1s possible.",
    "constraints": "• 1 ≤ n ≤ 10^5\n• 0 ≤ k ≤ n",
    "examples": "Input: nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2\nOutput: 6",
    "approach": "• Keep a window with at most k zeros."
  },
  "Fruit Into Baskets": {
    "problem": "fruits[i] is the type of tree i. With two baskets, each for one type, pick from consecutive trees. Return the most fruits you can collect.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: fruits = [1, 2, 3, 2, 2]\nOutput: 4",
    "approach": "• Longest window with at most two distinct values."
  },
  "Find All Anagrams in a String": {
    "problem": "Return every start index in s where an anagram of p begins.",
    "constraints": "• 1 ≤ |s|, |p| ≤ 3·10^4",
    "examples": "Input: s = \"cbaebabacd\", p = \"abc\"\nOutput: [0, 6]",
    "approach": "• Slide a window of length |p| and compare letter counts."
  },
  "Subarrays with K Different Integers": {
    "problem": "Count the subarrays that contain exactly k distinct integers.",
    "constraints": "• 1 ≤ k ≤ n ≤ 2·10^4",
    "examples": "Input: nums = [1, 2, 1, 2, 3], k = 2\nOutput: 7",
    "approach": "• exactly(k) = atMost(k) - atMost(k - 1)."
  },
  "Maximum Sum Circular Subarray": {
    "problem": "The array is circular. Return the largest sum of a non-empty subarray that uses each element at most once.",
    "constraints": "• 1 ≤ n ≤ 3·10^4",
    "examples": "Input: nums = [5, -3, 5]\nOutput: 10",
    "approach": "• Best of normal Kadane and total minus the smallest subarray (unless all are negative)."
  },
  "Maximum Absolute Sum of Any Subarray": {
    "problem": "Return the largest absolute value of any subarray sum (the empty subarray counts as 0).",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, -3, 2, 3, -4]\nOutput: 5",
    "approach": "• Largest prefix sum minus smallest prefix sum."
  },
  "Meeting Rooms": {
    "problem": "Each meeting is [start, end]. Return true if one person can attend all of them.",
    "constraints": "• 0 ≤ n ≤ 10^4",
    "examples": "Input: intervals = [[0, 30], [5, 10], [15, 20]]\nOutput: false",
    "approach": "• Sort by start and check each against the previous end."
  },
  "Insert Interval": {
    "problem": "intervals are sorted and do not overlap. Insert newInterval and merge where needed.",
    "constraints": "• 0 ≤ n ≤ 10^4",
    "examples": "Input: intervals = [[1, 3], [6, 9]], newInterval = [2, 5]\nOutput: [[1, 5], [6, 9]]",
    "approach": "• Copy those ending before it, merge the overlapping ones, copy the rest."
  },
  "Minimum Number of Arrows to Burst Balloons": {
    "problem": "Each balloon covers [start, end] on a line. A vertical arrow at x bursts every balloon containing x. Return the fewest arrows.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: points = [[10, 16], [2, 8], [1, 6], [7, 12]]\nOutput: 2",
    "approach": "• Sort by end; shoot at the end of the first balloon not yet burst."
  },
  "Meeting Rooms II": {
    "problem": "Return the minimum number of rooms needed to hold all meetings.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: intervals = [[0, 30], [5, 10], [15, 20]]\nOutput: 2",
    "approach": "• Sort starts and ends separately, or keep a min-heap of end times."
  },
  "Largest Number": {
    "problem": "Arrange the non-negative integers to form the largest number and return it as a string.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: nums = [3, 30, 34, 5, 9]\nOutput: \"9534330\"",
    "approach": "• Sort so that a comes first when a+b > b+a."
  },
  "Transpose Matrix": {
    "problem": "Return the transpose of the matrix (rows become columns).",
    "constraints": "• 1 ≤ rows, cols ≤ 1000",
    "examples": "Input: matrix = [[1, 2, 3], [4, 5, 6]]\nOutput: [[1, 4], [2, 5], [3, 6]]",
    "approach": "• result[c][r] = matrix[r][c]."
  },
  "Rotate Image": {
    "problem": "Rotate an n x n matrix 90 degrees clockwise, in place, and return it.",
    "constraints": "• 1 ≤ n ≤ 20",
    "examples": "Input: matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nOutput: [[7, 4, 1], [8, 5, 2], [9, 6, 3]]",
    "approach": "• Transpose, then reverse every row."
  },
  "Game of Life": {
    "problem": "Apply one step of Conway's Game of Life: a live cell stays with 2 or 3 live neighbours, a dead cell comes alive with exactly 3. Return the new board.",
    "constraints": "• 1 ≤ rows, cols ≤ 25",
    "examples": "Input: board = [[0, 1, 0], [0, 0, 1], [1, 1, 1], [0, 0, 0]]\nOutput: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [0, 1, 0]]",
    "approach": "• Encode old and new state in two bits to update in place."
  },
  "Single Element in a Sorted Array": {
    "problem": "In a sorted array every value appears twice except one. Find it in O(log n).",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]\nOutput: 2",
    "approach": "• Before the single value pairs start at even indexes; after it, at odd ones."
  },
  "Capacity To Ship Packages Within D Days": {
    "problem": "Packages ship in the given order. Return the smallest ship capacity that delivers all of them within days days.",
    "constraints": "• 1 ≤ days ≤ n ≤ 5·10^4",
    "examples": "Input: weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5\nOutput: 15",
    "approach": "• Binary search the capacity between max weight and total weight."
  },
  "Smallest Divisor Given a Threshold": {
    "problem": "Divide every number by a divisor, rounding up, and add the results. Return the smallest divisor whose sum is at most threshold.",
    "constraints": "• 1 ≤ n ≤ 5·10^4\n• n ≤ threshold",
    "examples": "Input: nums = [1, 2, 5, 9], threshold = 6\nOutput: 5",
    "approach": "• Binary search the divisor."
  },
  "Minimum Days to Make m Bouquets": {
    "problem": "Flower i blooms on day bloomDay[i]. A bouquet needs k adjacent bloomed flowers. Return the first day you can make m bouquets, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: bloomDay = [1, 10, 3, 10, 2], m = 3, k = 1\nOutput: 3",
    "approach": "• Binary search the day and count runs of bloomed flowers."
  },
  "Magnetic Force Between Two Balls": {
    "problem": "Place m balls in baskets at the given positions so that the minimum distance between any two is as large as possible. Return that distance.",
    "constraints": "• 2 ≤ m ≤ n ≤ 10^5",
    "examples": "Input: position = [1, 2, 3, 4, 7], m = 3\nOutput: 3",
    "approach": "• Binary search the distance; place greedily to test it."
  },
  "Split Array Largest Sum": {
    "problem": "Split nums into k non-empty contiguous parts so that the largest part sum is as small as possible. Return that sum.",
    "constraints": "• 1 ≤ k ≤ n ≤ 1000",
    "examples": "Input: nums = [7, 2, 5, 10, 8], k = 2\nOutput: 18",
    "approach": "• Binary search the largest sum and count the parts needed."
  },
  "Book Allocation": {
    "problem": "pages[i] is the size of book i. Give each of students students a contiguous block of books (at least one) so the largest total is minimal. Return it, or -1 if there are fewer books than students.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: pages = [12, 34, 67, 90], students = 2\nOutput: 113",
    "approach": "• Same idea as splitting an array: binary search the page limit."
  },
  "Integer to Roman": {
    "problem": "Convert an integer to its Roman numeral.",
    "constraints": "• 1 ≤ num ≤ 3999",
    "examples": "Input: num = 1994\nOutput: \"MCMXCIV\"",
    "approach": "• Subtract the largest value that fits, including 900, 400, 90, 40, 9 and 4."
  },
  "Reverse Words in a String": {
    "problem": "Return the words in reverse order, separated by single spaces, with no leading or trailing spaces.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: s = \"  the sky  is blue \"\nOutput: \"blue is sky the\"",
    "approach": "• Split on spaces, drop empties, reverse, join."
  },
  "Palindromic Substrings": {
    "problem": "Count the substrings that are palindromes (same text at different positions counts separately).",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: s = \"aaa\"\nOutput: 6",
    "approach": "• Expand around all 2n - 1 centres."
  },
  "String to Integer (atoi)": {
    "problem": "Skip leading spaces, read an optional sign and then digits until a non-digit. Clamp to the 32-bit signed range. No digits means 0.",
    "constraints": "• 0 ≤ n ≤ 200",
    "examples": "Input: s = \"   -042abc\"\nOutput: -42",
    "approach": "• Handle the steps in order and clamp while reading."
  },
  "Multiply Strings": {
    "problem": "Multiply two non-negative integers given as strings, without converting them to numbers directly. Return a string.",
    "constraints": "• 1 ≤ length ≤ 200",
    "examples": "Input: a = \"123\", b = \"456\"\nOutput: \"56088\"",
    "approach": "• Multiply digit by digit into an array of size m+n, then carry."
  },
  "Swap Nodes in Pairs": {
    "problem": "Swap every two adjacent nodes of a linked list (given as an array) without changing values.",
    "constraints": "• 0 ≤ n ≤ 100",
    "examples": "Input: head = [1, 2, 3, 4, 5]\nOutput: [2, 1, 4, 3, 5]",
    "approach": "• Use a dummy head and relink two nodes at a time."
  },
  "Happy Number": {
    "problem": "Replace n by the sum of the squares of its digits, again and again. Return true if it reaches 1.",
    "constraints": "• 1 ≤ n < 2^31",
    "examples": "Input: n = 19\nOutput: true",
    "approach": "• The sequence either reaches 1 or loops: detect the loop with fast and slow pointers."
  },
  "Linked List Cycle II": {
    "problem": "The list is given as values plus pos, the index the tail links back to (-1 for none). Return the index where the cycle starts, or -1.",
    "constraints": "• 0 ≤ n ≤ 10^4",
    "examples": "Input: head = [3, 2, 0, -4], pos = 1\nOutput: 1",
    "approach": "• After fast and slow meet, move one pointer to the head; they meet again at the start."
  },
  "Find the Duplicate Number": {
    "problem": "nums has n+1 integers in 1..n and one value repeats. Find it without changing the array, using O(1) space.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 3, 4, 2, 2]\nOutput: 2",
    "approach": "• Treat nums[i] as a next pointer and find the cycle entrance."
  },
  "Backspace String Compare": {
    "problem": "'#' means backspace. Return true if both strings read the same after typing.",
    "constraints": "• 1 ≤ n ≤ 200",
    "examples": "Input: s = \"ab#c\", t = \"ad#c\"\nOutput: true",
    "approach": "• Use a stack, or compare from the end with skip counters."
  },
  "Simplify Path": {
    "problem": "Turn an absolute Unix path into its simplest form.",
    "constraints": "• 1 ≤ n ≤ 3000",
    "examples": "Input: path = \"/home//user/./docs/../pics/\"\nOutput: \"/home/user/pics\"",
    "approach": "• Split on '/', push names, pop on '..', ignore '.' and empty parts."
  },
  "Asteroid Collision": {
    "problem": "Each value is an asteroid: size is the absolute value, sign is direction (positive moves right). In a collision the smaller explodes; equal sizes both explode. Return the survivors.",
    "constraints": "• 2 ≤ n ≤ 10^4",
    "examples": "Input: asteroids = [10, 2, -5]\nOutput: [10]",
    "approach": "• Stack the right movers; a left mover destroys smaller ones on top."
  },
  "Basic Calculator": {
    "problem": "Evaluate an expression with non-negative integers, '+', '-', parentheses and spaces, without eval.",
    "constraints": "• 1 ≤ n ≤ 3·10^5",
    "examples": "Input: s = \"(1+(4+5+2)-3)+(6+8)\"\nOutput: 23",
    "approach": "• Keep a running result and sign; push both on '(' and combine on ')'."
  },
  "Next Greater Element II": {
    "problem": "The array is circular. For each element return the next greater value, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [1, 2, 1]\nOutput: [2, -1, 2]",
    "approach": "• Monotonic stack over the indexes twice (use i % n)."
  },
  "Online Stock Span": {
    "problem": "For each day's price, return its span: how many consecutive days up to today had a price not above today's.",
    "constraints": "• 1 ≤ days ≤ 10^4",
    "examples": "Input: prices = [100, 80, 60, 70, 60, 75, 85]\nOutput: [1, 1, 1, 2, 1, 4, 6]",
    "approach": "• Keep a stack of (price, span) with decreasing prices."
  },
  "Remove K Digits": {
    "problem": "Remove k digits from the number string so that the result is as small as possible.",
    "constraints": "• 1 ≤ k ≤ n ≤ 10^5",
    "examples": "Input: num = \"1432219\", k = 3\nOutput: \"1219\"",
    "approach": "• While the top of the stack is bigger than the next digit, pop it. Strip leading zeros."
  },
  "Sum of Subarray Minimums": {
    "problem": "Return the sum of the minimum of every subarray, modulo 10^9 + 7.",
    "constraints": "• 1 ≤ n ≤ 3·10^4",
    "examples": "Input: arr = [3, 1, 2, 4]\nOutput: 17",
    "approach": "• For each element count the subarrays where it is the minimum, using a monotonic stack."
  },
  "Maximal Rectangle": {
    "problem": "Return the area of the largest rectangle made only of 1s in a binary matrix.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]\nOutput: 6",
    "approach": "• Treat each row as the base of a histogram and solve Largest Rectangle."
  },
  "Number of Recent Calls": {
    "problem": "Each call has a time t in milliseconds, strictly increasing. For each one return how many calls happened in [t - 3000, t].",
    "constraints": "• 1 ≤ calls ≤ 10^4",
    "examples": "Input: times = [1, 100, 3001, 3002]\nOutput: [1, 2, 3, 3]",
    "approach": "• Queue of times; drop those older than t - 3000."
  },
  "Implement Queue using Stacks": {
    "problem": "Build a FIFO queue with two stacks. Run the operations and return the result of each (null for push).",
    "constraints": "• 1 ≤ operations ≤ 100",
    "examples": "Input: operations = [\"push\", \"push\", \"peek\", \"pop\", \"empty\"], values = [1, 2, null, null, null]\nOutput: [null, null, 1, 1, false]",
    "approach": "• Move from the in-stack to the out-stack only when the out-stack is empty."
  },
  "Design Circular Queue": {
    "problem": "A queue of fixed size k. enQueue and deQueue return true or false; Front and Rear return -1 when empty.",
    "constraints": "• 1 ≤ k ≤ 1000",
    "examples": "Input: k = 3, operations = [\"enQueue\", \"enQueue\", \"enQueue\", \"enQueue\", \"Rear\", \"deQueue\", \"enQueue\", \"Rear\"], values = [1, 2, 3, 4, null, null, 4, null]\nOutput: [true, true, true, false, 3, true, true, 4]",
    "approach": "• Keep an array, a head index and the current size; wrap with % k."
  },
  "Time Needed to Buy Tickets": {
    "problem": "tickets[i] is how many person i wants. Each takes 1 second per ticket and goes to the back of the line. Return the time until person k is done.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: tickets = [2, 3, 2], k = 2\nOutput: 6",
    "approach": "• Simulate with a queue, or sum min(tickets[i], tickets[k]) (one less for those behind k)."
  },
  "Shortest Subarray with Sum at Least K": {
    "problem": "Return the length of the shortest subarray with sum at least k, or -1. Values may be negative.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [2, -1, 2], k = 3\nOutput: 3",
    "approach": "• Prefix sums with a deque of increasing prefixes."
  },
  "Subsets II": {
    "problem": "nums may contain duplicates. Return all distinct subsets, each sorted, listed in sorted order.",
    "constraints": "• 1 ≤ n ≤ 10",
    "examples": "Input: nums = [1, 2, 2]\nOutput: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]]",
    "approach": "• Sort, and skip a value equal to the previous one at the same depth."
  },
  "Combination Sum II": {
    "problem": "Each number may be used once. Return the unique combinations that add up to target, in sorted order.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: candidates = [10, 1, 2, 7, 6, 1, 5], target = 8\nOutput: [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]]",
    "approach": "• Backtrack on the sorted array and skip equal values at the same depth."
  },
  "Palindrome Partitioning": {
    "problem": "Return every way to cut s into pieces that are all palindromes, trying shorter first pieces first.",
    "constraints": "• 1 ≤ n ≤ 16",
    "examples": "Input: s = \"aab\"\nOutput: [[\"a\", \"a\", \"b\"], [\"aa\", \"b\"]]",
    "approach": "• Backtrack over the next palindrome prefix."
  },
  "N-Queens": {
    "problem": "Place n queens on an n x n board so none attack each other. Return all boards ('Q' and '.'), trying columns left to right.",
    "constraints": "• 1 ≤ n ≤ 9",
    "examples": "Input: n = 4\nOutput: [[\".Q..\", \"...Q\", \"Q...\", \"..Q.\"], [\"..Q.\", \"Q...\", \"...Q\", \".Q..\"]]",
    "approach": "• One queen per row; track used columns and both diagonals."
  },
  "Sudoku Solver": {
    "problem": "Fill the empty cells ('.') so every row, column and 3x3 box has 1-9 once. Return the board as 9 strings.",
    "constraints": "• Exactly one solution",
    "examples": "Input: board = [\"53..7....\", \"6..195...\", \".98....6.\", \"8...6...3\", \"4..8.3..1\", \"7...2...6\", \".6....28.\", \"...419..5\", \"....8..79\"]\nOutput: [\"534678912\", \"672195348\", \"198342567\", \"859761423\", \"426853791\", \"713924856\", \"961537284\", \"287419635\", \"345286179\"]",
    "approach": "• Backtrack on the empty cell with the fewest choices."
  },
  "Inorder Traversal": {
    "problem": "Trees are level-order arrays with null for a missing child. Return the inorder (left, node, right) values.",
    "constraints": "• 0 ≤ nodes ≤ 100",
    "examples": "Input: root = [1, null, 2, 3]\nOutput: [1, 3, 2]",
    "approach": "• Recursion, or a stack that walks left first."
  },
  "Same Tree": {
    "problem": "Trees are level-order arrays with null for a missing child. Return true if the two trees have the same shape and values.",
    "constraints": "• 0 ≤ nodes ≤ 100",
    "examples": "Input: p = [1, 2, 3], q = [1, 2, 3]\nOutput: true",
    "approach": "• Compare roots, then both left and both right subtrees."
  },
  "Path Sum II": {
    "problem": "Trees are level-order arrays with null for a missing child. Return every root-to-leaf path whose values add up to targetSum, left to right.",
    "constraints": "• 0 ≤ nodes ≤ 5000",
    "examples": "Input: root = [5, 4, 8, 11, null, 13, 4, 7, 2, null, null, 5, 1], targetSum = 22\nOutput: [[5, 4, 11, 2], [5, 8, 4, 5]]",
    "approach": "• DFS with the current path; record it at a leaf."
  },
  "Construct Binary Tree from Preorder and Inorder": {
    "problem": "Values are unique. Rebuild the tree and return it as a level-order array with null for a missing child.",
    "constraints": "• 1 ≤ n ≤ 3000",
    "examples": "Input: preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]\nOutput: [3, 9, 20, null, null, 15, 7]",
    "approach": "• The first preorder value is the root; split inorder around it."
  },
  "Binary Tree Zigzag Level Order Traversal": {
    "problem": "Trees are level-order arrays with null for a missing child. Return the levels, alternating left-to-right and right-to-left.",
    "constraints": "• 0 ≤ nodes ≤ 2000",
    "examples": "Input: root = [3, 9, 20, null, null, 15, 7]\nOutput: [[3], [20, 9], [15, 7]]",
    "approach": "• BFS level by level and reverse every second level."
  },
  "Minimum Depth of Binary Tree": {
    "problem": "Trees are level-order arrays with null for a missing child. Return the number of nodes on the shortest path from the root to a leaf.",
    "constraints": "• 0 ≤ nodes ≤ 10^5",
    "examples": "Input: root = [3, 9, 20, null, null, 15, 7]\nOutput: 2",
    "approach": "• BFS and stop at the first leaf."
  },
  "Maximum Width of Binary Tree": {
    "problem": "Trees are level-order arrays with null for a missing child. The width of a level is the distance between its end nodes, counting the gaps. Return the largest width.",
    "constraints": "• 1 ≤ nodes ≤ 3000",
    "examples": "Input: root = [1, 3, 2, 5, 3, null, 9]\nOutput: 4",
    "approach": "• Number children 2i and 2i+1; width = last - first + 1."
  },
  "Search in a Binary Search Tree": {
    "problem": "Trees are level-order arrays with null for a missing child. Return the subtree rooted at val as a level-order array, or [] if it is absent.",
    "constraints": "• 1 ≤ nodes ≤ 5000",
    "examples": "Input: root = [4, 2, 7, 1, 3], val = 2\nOutput: [2, 1, 3]",
    "approach": "• Go left or right depending on val."
  },
  "Convert Sorted Array to Binary Search Tree": {
    "problem": "Build a height-balanced BST, always taking the left middle as root. Return it as a level-order array.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: nums = [-10, -3, 0, 5, 9]\nOutput: [0, -10, 5, null, -3, null, 9]",
    "approach": "• Recursively pick the middle element."
  },
  "Insert into a Binary Search Tree": {
    "problem": "Trees are level-order arrays with null for a missing child. Insert val as a new leaf and return the tree.",
    "constraints": "• 0 ≤ nodes ≤ 10^4",
    "examples": "Input: root = [4, 2, 7, 1, 3], val = 5\nOutput: [4, 2, 7, 1, 3, 5]",
    "approach": "• Walk down until you find the empty spot."
  },
  "Delete Node in a BST": {
    "problem": "Trees are level-order arrays with null for a missing child. Delete key. A node with two children takes its inorder successor's value. Return the tree.",
    "constraints": "• 0 ≤ nodes ≤ 10^4",
    "examples": "Input: root = [5, 3, 6, 2, 4, null, 7], key = 3\nOutput: [5, 4, 6, 2, null, null, 7]",
    "approach": "• Find the node, then handle zero, one or two children."
  },
  "Sort Characters By Frequency": {
    "problem": "Sort the characters by how often they occur, most frequent first; ties in character order.",
    "constraints": "• 1 ≤ n ≤ 5·10^5",
    "examples": "Input: s = \"tree\"\nOutput: \"eert\"",
    "approach": "• Count, then use buckets or sort the counts."
  },
  "Reorganize String": {
    "problem": "Rearrange s so that no two adjacent characters are equal. Return any valid string, or \"\" if impossible.",
    "constraints": "• 1 ≤ n ≤ 500",
    "examples": "Input: s = \"aab\"\nOutput: \"aba\"",
    "approach": "• Always place the most frequent remaining letter that differs from the last one."
  },
  "Lemonade Change": {
    "problem": "Lemonade costs 5. Customers pay with 5, 10 or 20 in order. Return true if you can always give change, starting with none.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: bills = [5, 5, 5, 10, 20]\nOutput: true",
    "approach": "• Prefer giving a 10 and a 5 for a 20."
  },
  "Boats to Save People": {
    "problem": "A boat carries at most two people with total weight at most limit. Return the fewest boats.",
    "constraints": "• 1 ≤ n ≤ 5·10^4",
    "examples": "Input: people = [3, 2, 2, 1], limit = 3\nOutput: 3",
    "approach": "• Sort; pair the heaviest with the lightest if they fit."
  },
  "Candy": {
    "problem": "Children stand in a line. Each gets at least one candy, and a higher rating than a neighbour means more candies than them. Return the minimum total.",
    "constraints": "• 1 ≤ n ≤ 2·10^4",
    "examples": "Input: ratings = [1, 0, 2]\nOutput: 5",
    "approach": "• One pass from the left and one from the right."
  },
  "01 Matrix": {
    "problem": "For each cell return its distance to the nearest 0 (moving up, down, left or right).",
    "constraints": "• 1 ≤ cells ≤ 10^4\n• At least one 0",
    "examples": "Input: mat = [[0, 0, 0], [0, 1, 0], [1, 1, 1]]\nOutput: [[0, 0, 0], [0, 1, 0], [1, 2, 1]]",
    "approach": "• Start a BFS from all zeroes at once."
  },
  "Surrounded Regions": {
    "problem": "Capture every region of 'O' that does not touch the border by turning it into 'X'. Rows are strings.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: board = [\"XXXX\", \"XOOX\", \"XXOX\", \"XOXX\"]\nOutput: [\"XXXX\", \"XXXX\", \"XXXX\", \"XOXX\"]",
    "approach": "• Mark everything reachable from border O cells; flip the rest."
  },
  "Pacific Atlantic Water Flow": {
    "problem": "Water flows to neighbours of equal or lower height. The Pacific touches the top and left edges, the Atlantic the bottom and right. Return cells [r, c] that can reach both, in row order.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: heights = [[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]\nOutput: [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]]",
    "approach": "• Search uphill from each ocean and intersect."
  },
  "Is Graph Bipartite": {
    "problem": "graph[i] lists the neighbours of node i. Return true if the nodes can be split into two groups with every edge going across.",
    "constraints": "• 1 ≤ n ≤ 100",
    "examples": "Input: graph = [[1, 2, 3], [0, 2], [0, 1, 3], [0, 2]]\nOutput: false",
    "approach": "• Colour with two colours by BFS; a same-colour edge means no."
  },
  "Find Eventual Safe States": {
    "problem": "graph[i] lists where node i points. A node is safe if every path from it ends at a node with no outgoing edges. Return safe nodes in increasing order.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: graph = [[1, 2], [2, 3], [5], [0], [5], [], []]\nOutput: [2, 4, 5, 6]",
    "approach": "• DFS with three colours, or topological sort on reversed edges."
  },
  "Minimum Height Trees": {
    "problem": "In a tree of n nodes, return the roots that give the smallest height, in increasing order.",
    "constraints": "• 1 ≤ n ≤ 2·10^4",
    "examples": "Input: n = 6, edges = [[3, 0], [3, 1], [3, 2], [3, 4], [5, 4]]\nOutput: [3, 4]",
    "approach": "• Remove leaves layer by layer until one or two nodes remain."
  },
  "Alien Dictionary": {
    "problem": "words are sorted in an unknown alphabet. Return its letter order (smallest letter first when there is a choice), or \"\" if impossible.",
    "constraints": "• 1 ≤ words ≤ 100",
    "examples": "Input: words = [\"wrt\", \"wrf\", \"er\", \"ett\", \"rftt\"]\nOutput: \"wertf\"",
    "approach": "• Compare neighbours to get edges, then topological sort."
  },
  "Longest Increasing Path in a Matrix": {
    "problem": "Return the length of the longest path of strictly increasing values, moving in four directions.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: matrix = [[9, 9, 4], [6, 6, 8], [2, 1, 1]]\nOutput: 4",
    "approach": "• DFS with memo from every cell."
  },
  "Redundant Connection": {
    "problem": "A tree got one extra edge. Nodes are 1..n. Return the last edge that closes a cycle.",
    "constraints": "• 3 ≤ n ≤ 1000",
    "examples": "Input: edges = [[1, 2], [1, 3], [2, 3]]\nOutput: [2, 3]",
    "approach": "• Union find: the edge whose ends already share a leader."
  },
  "Number of Operations to Make Network Connected": {
    "problem": "You may move a cable from one place to another. Return the fewest moves to connect all n computers, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: n = 4, connections = [[0, 1], [0, 2], [1, 2]]\nOutput: 1",
    "approach": "• Need at least n-1 cables; the answer is components - 1."
  },
  "Accounts Merge": {
    "problem": "Each account is [name, email, ...]. Accounts sharing an email belong to one person. Return merged accounts with sorted emails, in sorted order.",
    "constraints": "• 1 ≤ accounts ≤ 1000",
    "examples": "Input: accounts = [[\"Asha\", \"a@x.in\", \"b@x.in\"], [\"Asha\", \"b@x.in\", \"c@x.in\"], [\"Ravi\", \"r@x.in\"]]\nOutput: [[\"Asha\", \"a@x.in\", \"b@x.in\", \"c@x.in\"], [\"Ravi\", \"r@x.in\"]]",
    "approach": "• Union accounts that share an email."
  },
  "Most Stones Removed with Same Row or Column": {
    "problem": "A stone can be removed if another stone shares its row or column. Return the most stones you can remove.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: stones = [[0, 0], [0, 1], [1, 0], [1, 2], [2, 1], [2, 2]]\nOutput: 5",
    "approach": "• Answer = stones - connected groups."
  },
  "Making A Large Island": {
    "problem": "You may turn at most one 0 into 1. Return the area of the largest island.",
    "constraints": "• 1 ≤ n ≤ 500 (n x n grid)",
    "examples": "Input: grid = [[1, 0], [0, 1]]\nOutput: 3",
    "approach": "• Label islands with sizes, then try every 0 and add the distinct neighbours."
  },
  "Path With Minimum Effort": {
    "problem": "The effort of a path is its largest height difference between neighbouring cells. Return the smallest effort from top-left to bottom-right.",
    "constraints": "• 1 ≤ rows, cols ≤ 100",
    "examples": "Input: heights = [[1, 2, 2], [3, 8, 2], [5, 3, 5]]\nOutput: 2",
    "approach": "• Dijkstra on effort, or binary search plus BFS."
  },
  "Find the City With the Smallest Number of Neighbors": {
    "problem": "Edges are [a, b, weight]. Return the city that reaches the fewest others within distanceThreshold; on a tie, the larger number.",
    "constraints": "• 2 ≤ n ≤ 100",
    "examples": "Input: n = 4, edges = [[0, 1, 3], [1, 2, 1], [1, 3, 4], [2, 3, 1]], distanceThreshold = 4\nOutput: 3",
    "approach": "• Floyd-Warshall, or Dijkstra from every city."
  },
  "Swim in Rising Water": {
    "problem": "At time t you may swim between neighbours whose heights are both at most t. Return the earliest time to get from top-left to bottom-right.",
    "constraints": "• 1 ≤ n ≤ 50",
    "examples": "Input: grid = [[0, 2], [1, 3]]\nOutput: 3",
    "approach": "• Dijkstra on the highest cell seen, or binary search plus BFS."
  },
  "Min Cost Climbing Stairs": {
    "problem": "cost[i] is paid when you step on stair i; climb 1 or 2 at a time, starting at stair 0 or 1. Return the cheapest way past the top.",
    "constraints": "• 2 ≤ n ≤ 1000",
    "examples": "Input: cost = [10, 15, 20]\nOutput: 15",
    "approach": "• dp[i] = cost[i] + min(dp[i-1], dp[i-2])."
  },
  "Unique Paths II": {
    "problem": "Count paths from top-left to bottom-right moving right or down; 1 is an obstacle.",
    "constraints": "• 1 ≤ rows, cols ≤ 100",
    "examples": "Input: grid = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]\nOutput: 2",
    "approach": "• Paths to a cell = from above + from the left, 0 on obstacles."
  },
  "Triangle": {
    "problem": "Move from the top to the bottom of the triangle, each step to an adjacent number below. Return the smallest sum.",
    "constraints": "• 1 ≤ rows ≤ 200",
    "examples": "Input: triangle = [[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]\nOutput: 11",
    "approach": "• Work upwards from the last row."
  },
  "Maximal Square": {
    "problem": "Return the area of the largest square made only of 1s.",
    "constraints": "• 1 ≤ rows, cols ≤ 300",
    "examples": "Input: matrix = [[1, 0, 1, 0, 0], [1, 0, 1, 1, 1], [1, 1, 1, 1, 1], [1, 0, 0, 1, 0]]\nOutput: 4",
    "approach": "• dp = 1 + min(top, left, diagonal)."
  },
  "Dungeon Game": {
    "problem": "A knight goes right or down from top-left to bottom-right; cells add or remove health. Return the least starting health that keeps it at least 1.",
    "constraints": "• 1 ≤ rows, cols ≤ 200",
    "examples": "Input: dungeon = [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]\nOutput: 7",
    "approach": "• Fill the table from the bottom-right backwards."
  },
  "0/1 Knapsack": {
    "problem": "Each item has a weight and a value and can be taken once. Return the largest value within the capacity.",
    "constraints": "• 1 ≤ n ≤ 1000\n• 1 ≤ capacity ≤ 1000",
    "examples": "Input: weights = [1, 3, 4, 5], values = [1, 4, 5, 7], capacity = 7\nOutput: 9",
    "approach": "• One array over capacity, looped backwards for each item."
  },
  "Target Sum": {
    "problem": "Put + or - before every number. Count the ways to reach target.",
    "constraints": "• 1 ≤ n ≤ 20",
    "examples": "Input: nums = [1, 1, 1, 1, 1], target = 3\nOutput: 5",
    "approach": "• It becomes counting subsets with sum (total + target) / 2."
  },
  "Perfect Squares": {
    "problem": "Return the fewest perfect squares that add up to n.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: n = 12\nOutput: 3",
    "approach": "• dp[i] = 1 + min(dp[i - j*j])."
  },
  "Last Stone Weight II": {
    "problem": "Smash any two stones; the difference remains. Return the smallest possible final weight (0 if none).",
    "constraints": "• 1 ≤ n ≤ 30",
    "examples": "Input: stones = [2, 7, 4, 1, 8, 1]\nOutput: 1",
    "approach": "• Split into two groups with sums as close as possible (subset sum)."
  },
  "Longest Palindromic Subsequence": {
    "problem": "Return the length of the longest subsequence that reads the same both ways.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: s = \"bbbab\"\nOutput: 4",
    "approach": "• It is the LCS of the string and its reverse."
  },
  "Delete Operation for Two Strings": {
    "problem": "One step deletes one character from either word. Return the fewest steps to make them equal.",
    "constraints": "• 1 ≤ length ≤ 500",
    "examples": "Input: a = \"sea\", b = \"eat\"\nOutput: 2",
    "approach": "• m + n - 2 × LCS."
  },
  "Distinct Subsequences": {
    "problem": "Count the ways t appears in s as a subsequence.",
    "constraints": "• 1 ≤ length ≤ 1000",
    "examples": "Input: s = \"rabbbit\", t = \"rabbit\"\nOutput: 3",
    "approach": "• dp over t, updated backwards for each character of s."
  },
  "Wildcard Matching": {
    "problem": "'?' matches one character and '*' any sequence (also empty). Return true if the pattern matches all of s.",
    "constraints": "• 0 ≤ length ≤ 2000",
    "examples": "Input: s = \"adceb\", pattern = \"*a*b\"\nOutput: true",
    "approach": "• DP on positions, or two pointers that remember the last '*'."
  },
  "Regular Expression Matching": {
    "problem": "'.' matches any character and 'x*' zero or more x. Return true if the pattern matches all of s.",
    "constraints": "• 1 ≤ |s|, |p| ≤ 20",
    "examples": "Input: s = \"aab\", pattern = \"c*a*b\"\nOutput: true",
    "approach": "• DP: with '*', either skip the pair or consume one character."
  },
  "Burst Balloons": {
    "problem": "Bursting balloon i earns left × nums[i] × right of its current neighbours (1 beyond the ends). Return the most coins.",
    "constraints": "• 1 ≤ n ≤ 300",
    "examples": "Input: nums = [3, 1, 5, 8]\nOutput: 167",
    "approach": "• Interval DP: choose which balloon bursts last."
  },
  "Minimum Cost to Cut a Stick": {
    "problem": "A stick of length n must be cut at the given positions. Each cut costs the current piece length. Return the least total.",
    "constraints": "• 2 ≤ n ≤ 10^6\n• 1 ≤ cuts ≤ 100",
    "examples": "Input: n = 7, cuts = [1, 3, 4, 5]\nOutput: 16",
    "approach": "• Interval DP over sorted cut points."
  },
  "Implement Trie": {
    "problem": "Support insert, search (whole word) and startsWith (prefix). Return each result (null for insert).",
    "constraints": "• 1 ≤ operations ≤ 3·10^4",
    "examples": "Input: operations = [\"insert\", \"search\", \"search\", \"startsWith\", \"insert\", \"search\"], words = [\"apple\", \"apple\", \"app\", \"app\", \"app\", \"app\"]\nOutput: [null, true, false, true, null, true]",
    "approach": "• A map of children per node plus an end-of-word flag."
  },
  "Replace Words": {
    "problem": "Replace every word in the sentence by the shortest dictionary root that starts it.",
    "constraints": "• 1 ≤ roots ≤ 1000",
    "examples": "Input: dictionary = [\"cat\", \"bat\", \"rat\"], sentence = \"the cattle was rattled by the battery\"\nOutput: \"the cat was rat by the bat\"",
    "approach": "• Insert the roots in a trie and stop at the first end mark."
  },
  "Design Add and Search Words": {
    "problem": "addWord stores a word; search may use '.' for any letter. Return each result (null for addWord).",
    "constraints": "• 1 ≤ operations ≤ 10^4",
    "examples": "Input: operations = [\"addWord\", \"addWord\", \"search\", \"search\", \"search\"], words = [\"bad\", \"dad\", \"pad\", \".ad\", \"b..\"]\nOutput: [null, null, false, true, true]",
    "approach": "• Trie search that branches on '.'."
  },
  "Maximum XOR of Two Numbers": {
    "problem": "Return the largest nums[i] XOR nums[j].",
    "constraints": "• 1 ≤ n ≤ 2·10^5",
    "examples": "Input: nums = [3, 10, 5, 25, 2, 8]\nOutput: 28",
    "approach": "• Binary trie: for each number prefer the opposite bit."
  },
  "Single Number II": {
    "problem": "Every value appears three times except one. Find it with O(1) extra space.",
    "constraints": "• 1 ≤ n ≤ 3·10^4",
    "examples": "Input: nums = [2, 2, 3, 2]\nOutput: 3",
    "approach": "• Count each bit modulo 3."
  },
  "Single Number III": {
    "problem": "Exactly two values appear once and the rest twice. Return the two in increasing order.",
    "constraints": "• 2 ≤ n ≤ 3·10^4",
    "examples": "Input: nums = [1, 2, 1, 3, 2, 5]\nOutput: [3, 5]",
    "approach": "• XOR all, then split by the lowest set bit."
  },
  "Bitwise AND of Numbers Range": {
    "problem": "Return the AND of all integers from left to right, inclusive.",
    "constraints": "• 0 ≤ left ≤ right < 2^31",
    "examples": "Input: left = 5, right = 7\nOutput: 4",
    "approach": "• Keep only the common binary prefix of left and right."
  },
  "Reverse Bits": {
    "problem": "Reverse the 32 bits of an unsigned integer.",
    "constraints": "• 0 ≤ n < 2^32",
    "examples": "Input: n = 43261596\nOutput: 964176192",
    "approach": "• Shift the result left and take n's lowest bit, 32 times."
  },
  "Design HashMap": {
    "problem": "Build put, get and remove without a built-in map. get returns -1 for a missing key. Return each result (null for put and remove).",
    "constraints": "• 0 ≤ key, value ≤ 10^6",
    "examples": "Input: operations = [\"put\", \"put\", \"get\", \"get\", \"put\", \"get\", \"remove\", \"get\"], args = [[1, 1], [2, 2], [1], [3], [2, 1], [2], [2], [2]]\nOutput: [null, null, 1, -1, null, 1, null, -1]",
    "approach": "• An array of buckets with chaining."
  },
  "Insert Delete GetRandom O(1)": {
    "problem": "insert and remove return true if the set changed; all operations and getRandom must be O(1). Return the results of these calls.",
    "constraints": "• At most 2·10^5 calls",
    "examples": "Input: operations = [\"insert\", \"remove\", \"insert\", \"insert\", \"remove\", \"insert\"], values = [1, 2, 2, 1, 1, 2]\nOutput: [true, false, true, false, true, false]",
    "approach": "• An array plus a map from value to index; swap with the last to remove."
  },
  "Time Based Key Value Store": {
    "problem": "set(key, value, time) stores a value; get(key, time) returns the value with the latest time not after it, or \"\". Times only increase.",
    "constraints": "• At most 2·10^5 calls",
    "examples": "Input: operations = [\"set\", \"get\", \"get\", \"set\", \"get\", \"get\"], args = [[\"a\", \"x\", 1], [\"a\", 1], [\"a\", 3], [\"a\", \"y\", 4], [\"a\", 4], [\"a\", 0]]\nOutput: [null, \"x\", \"x\", null, \"y\", \"\"]",
    "approach": "• Keep a list per key and binary search on time."
  },
  "Design Twitter": {
    "problem": "postTweet(user, id), follow(a, b), unfollow(a, b) and getNewsFeed(user): the 10 latest tweet ids from the user and those followed. Return each result.",
    "constraints": "• At most 3·10^4 calls",
    "examples": "Input: operations = [\"postTweet\", \"getNewsFeed\", \"follow\", \"postTweet\", \"getNewsFeed\", \"unfollow\", \"getNewsFeed\"], args = [[1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]\nOutput: [null, [5], null, null, [6, 5], null, [5]]",
    "approach": "• Store tweets with a time stamp and merge the followed lists with a heap."
  },
  "LFU Cache": {
    "problem": "A cache that evicts the least frequently used key (oldest use on a tie). get returns -1 if missing. Return each result (null for put).",
    "constraints": "• 0 ≤ capacity ≤ 10^4",
    "examples": "Input: capacity = 2, operations = [\"put\", \"put\", \"get\", \"put\", \"get\", \"get\", \"put\", \"get\", \"get\", \"get\"], args = [[1, 1], [2, 2], [1], [3, 3], [2], [3], [4, 4], [1], [3], [4]]\nOutput: [null, null, 1, null, -1, 3, null, -1, 3, 4]",
    "approach": "• Map keys to counts and keep an ordered list per count."
  },
  "Reverse Linked List II": {
    "problem": "Reverse the nodes from position left to right (1-based) of a linked list given as an array.",
    "constraints": "• 1 ≤ left ≤ right ≤ n ≤ 500",
    "examples": "Input: head = [1, 2, 3, 4, 5], left = 2, right = 4\nOutput: [1, 4, 3, 2, 5]",
    "approach": "• Move each following node to the front of the section."
  },
  "Number of Longest Increasing Subsequence": {
    "problem": "Count the strictly increasing subsequences that have the maximum length.",
    "constraints": "• 1 ≤ n ≤ 2000",
    "examples": "Input: nums = [1, 3, 5, 4, 7]\nOutput: 2",
    "approach": "• Keep the length and the count ending at every index."
  },
  "Best Time to Buy and Sell Stock with Cooldown": {
    "problem": "Buy and sell many times, one share at a time, but after selling you must wait one day. Return the maximum profit.",
    "constraints": "• 1 ≤ n ≤ 5000",
    "examples": "Input: prices = [1, 2, 3, 0, 2]\nOutput: 3",
    "approach": "• Three states: holding, just sold, free."
  },
  "Best Time to Buy and Sell Stock with Transaction Fee": {
    "problem": "Buy and sell many times, paying fee on each sale. Return the maximum profit.",
    "constraints": "• 1 ≤ n ≤ 5·10^4",
    "examples": "Input: prices = [1, 3, 2, 8, 4, 9], fee = 2\nOutput: 8",
    "approach": "• Two states: holding and free; subtract the fee when selling."
  },
  "Best Time to Buy and Sell Stock III": {
    "problem": "You may complete at most two transactions. Return the maximum profit.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: prices = [3, 3, 5, 0, 0, 3, 1, 4]\nOutput: 6",
    "approach": "• Track buy1, sell1, buy2 and sell2 in one pass."
  },
  "Count Digits": {
    "problem": "Return how many digits the number n has.",
    "constraints": "• 0 ≤ n ≤ 10^9",
    "examples": "Input: n = 7789\nOutput: 4",
    "approach": "• Divide by 10 until nothing is left; 0 has one digit."
  },
  "Sum of Digits": {
    "problem": "Return the sum of the digits of n.",
    "constraints": "• 0 ≤ n ≤ 10^9",
    "examples": "Input: n = 4592\nOutput: 20",
    "approach": "• Take n % 10, add it, then drop that digit."
  },
  "Reverse Integer": {
    "problem": "Reverse the digits of a signed integer. Return 0 if the result leaves the 32-bit signed range.",
    "constraints": "• -2^31 ≤ x ≤ 2^31 - 1",
    "examples": "Input: x = -1230\nOutput: -321",
    "approach": "• Build the result digit by digit and check the limit."
  },
  "Palindrome Number": {
    "problem": "Return true if the integer reads the same from both sides.",
    "constraints": "• -2^31 ≤ x ≤ 2^31 - 1",
    "examples": "Input: x = 1221\nOutput: true",
    "approach": "• Negative numbers are not palindromes; reverse half the digits."
  },
  "Armstrong Number": {
    "problem": "A number is Armstrong if the sum of its digits, each raised to the number of digits, equals the number. Return true or false.",
    "constraints": "• 1 ≤ n ≤ 10^9",
    "examples": "Input: n = 153\nOutput: true",
    "approach": "• Count the digits first, then add the powers."
  },
  "Print All Divisors": {
    "problem": "Return all divisors of n in increasing order.",
    "constraints": "• 1 ≤ n ≤ 10^9",
    "examples": "Input: n = 36\nOutput: [1, 2, 3, 4, 6, 9, 12, 18, 36]",
    "approach": "• Loop only to √n and collect both i and n / i."
  },
  "Check Prime Number": {
    "problem": "Return true if n is a prime number.",
    "constraints": "• 1 ≤ n ≤ 10^9",
    "examples": "Input: n = 29\nOutput: true",
    "approach": "• Try divisors up to √n only."
  },
  "GCD of Two Numbers": {
    "problem": "Return the greatest common divisor of a and b.",
    "constraints": "• 1 ≤ a, b ≤ 10^9",
    "examples": "Input: a = 48, b = 18\nOutput: 6",
    "approach": "• Euclid: gcd(a, b) = gcd(b, a % b)."
  },
  "LCM of Two Numbers": {
    "problem": "Return the least common multiple of a and b.",
    "constraints": "• 1 ≤ a, b ≤ 10^4",
    "examples": "Input: a = 12, b = 18\nOutput: 36",
    "approach": "• a / gcd(a, b) × b."
  },
  "Fizz Buzz": {
    "problem": "For 1..n return \"Fizz\" for multiples of 3, \"Buzz\" for 5, \"FizzBuzz\" for both, else the number as a string.",
    "constraints": "• 1 ≤ n ≤ 10^4",
    "examples": "Input: n = 15\nOutput: [\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\", \"Fizz\", \"7\", \"8\", \"Fizz\", \"Buzz\", \"11\", \"Fizz\", \"13\", \"14\", \"FizzBuzz\"]",
    "approach": "• Check 15 first, or build the word from both parts."
  },
  "Factorial of a Number": {
    "problem": "Return n!.",
    "constraints": "• 0 ≤ n ≤ 12",
    "examples": "Input: n = 5\nOutput: 120",
    "approach": "• Multiply from 2 to n; 0! is 1."
  },
  "Fibonacci Number": {
    "problem": "F(0) = 0, F(1) = 1 and each next term is the sum of the previous two. Return F(n).",
    "constraints": "• 0 ≤ n ≤ 30",
    "examples": "Input: n = 10\nOutput: 55",
    "approach": "• Keep only the last two terms."
  },
  "Add Digits": {
    "problem": "Add the digits of num again and again until one digit is left. Return it.",
    "constraints": "• 0 ≤ num ≤ 2^31 - 1",
    "examples": "Input: num = 38\nOutput: 2",
    "approach": "• Simulate, or use 1 + (num - 1) % 9."
  },
  "Power of Three": {
    "problem": "Return true if n is a power of three.",
    "constraints": "• -2^31 ≤ n ≤ 2^31 - 1",
    "examples": "Input: n = 27\nOutput: true",
    "approach": "• Keep dividing by 3 while it divides exactly."
  },
  "Excel Sheet Column Number": {
    "problem": "Return the column number of an Excel title (A = 1, Z = 26, AA = 27).",
    "constraints": "• 1 ≤ length ≤ 7",
    "examples": "Input: title = \"AB\"\nOutput: 28",
    "approach": "• It is base 26 with digits 1 to 26."
  },
  "Factorial Trailing Zeroes": {
    "problem": "Return the number of zeroes at the end of n!.",
    "constraints": "• 0 ≤ n ≤ 10^4",
    "examples": "Input: n = 100\nOutput: 24",
    "approach": "• Count factors of 5: n/5 + n/25 + ..."
  },
  "Count Primes": {
    "problem": "Return how many primes are strictly less than n.",
    "constraints": "• 0 ≤ n ≤ 5·10^6",
    "examples": "Input: n = 50\nOutput: 15",
    "approach": "• Sieve of Eratosthenes."
  },
  "Integer Square Root": {
    "problem": "Return the square root of x rounded down, without a sqrt function.",
    "constraints": "• 0 ≤ x ≤ 2^31 - 1",
    "examples": "Input: x = 40\nOutput: 6",
    "approach": "• Binary search the largest m with m × m ≤ x."
  },
  "Power Function": {
    "problem": "Return x raised to the power n.",
    "constraints": "• -10 ≤ x ≤ 10\n• -30 ≤ n ≤ 30",
    "examples": "Input: x = 2, n = 10\nOutput: 1024",
    "approach": "• Square the base and halve the exponent: O(log n)."
  },
  "Prime Factors": {
    "problem": "Return the prime factors of n in increasing order, repeats included.",
    "constraints": "• 2 ≤ n ≤ 10^9",
    "examples": "Input: n = 360\nOutput: [2, 2, 2, 3, 3, 5]",
    "approach": "• Divide out each i up to √n; what remains is prime."
  },
  "Largest Element in an Array": {
    "problem": "Return the largest value in nums.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [8, 3, 21, 7, 14]\nOutput: 21",
    "approach": "• Keep the best seen so far."
  },
  "Linear Search": {
    "problem": "Return the first index of target in nums, or -1.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [4, 9, 2, 7], target = 2\nOutput: 2",
    "approach": "• Check the elements one by one."
  },
  "Reverse an Array": {
    "problem": "Reverse nums in place and return it.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]",
    "approach": "• Swap the two ends and move inwards."
  },
  "Count Even and Odd Numbers": {
    "problem": "Return [number of even values, number of odd values].",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [3, 8, 5, 12, 7]\nOutput: [2, 3]",
    "approach": "• Test value % 2."
  },
  "Frequency of Each Element": {
    "problem": "Return [value, count] pairs in increasing order of value.",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [5, 2, 5, 3, 2, 5]\nOutput: [[2, 2], [3, 1], [5, 3]]",
    "approach": "• Count in a map, then sort the keys."
  },
  "Remove Element": {
    "problem": "Remove every occurrence of val and return the remaining values in their original order.",
    "constraints": "• 0 ≤ n ≤ 100",
    "examples": "Input: nums = [3, 2, 2, 3, 4], val = 3\nOutput: [2, 2, 4]",
    "approach": "• Write each kept value at the next free position."
  },
  "Sum of First N Numbers": {
    "problem": "Return 1 + 2 + ... + n using recursion.",
    "constraints": "• 0 ≤ n ≤ 1000",
    "examples": "Input: n = 10\nOutput: 55",
    "approach": "• sum(n) = n + sum(n - 1), with sum(0) = 0."
  },
  "Print 1 to N using Recursion": {
    "problem": "Return the numbers 1..n in order, without a loop.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: n = 5\nOutput: [1, 2, 3, 4, 5]",
    "approach": "• Recurse on n - 1 first, then add n."
  },
  "Sum of Array using Recursion": {
    "problem": "Return the sum of nums without a loop.",
    "constraints": "• 0 ≤ n ≤ 1000",
    "examples": "Input: nums = [2, 4, 6, 8]\nOutput: 20",
    "approach": "• First element plus the sum of the rest."
  },
  "Reverse a String using Recursion": {
    "problem": "Return s reversed, without a loop or reverse().",
    "constraints": "• 0 ≤ n ≤ 1000",
    "examples": "Input: s = \"hello\"\nOutput: \"olleh\"",
    "approach": "• Reverse the rest, then add the first character at the end."
  },
  "Palindrome String using Recursion": {
    "problem": "Return true if s reads the same both ways, using recursion.",
    "constraints": "• 0 ≤ n ≤ 1000",
    "examples": "Input: s = \"racecar\"\nOutput: true",
    "approach": "• Compare the two ends, then recurse on the middle."
  },
  "Selection Sort": {
    "problem": "Sort nums by repeatedly moving the smallest remaining value to the front. Return the sorted array.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
    "approach": "• Find the minimum of the unsorted part and swap it in. O(n²)."
  },
  "Bubble Sort": {
    "problem": "Sort nums by swapping neighbours that are out of order. Return the sorted array.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
    "approach": "• After each pass the largest value reaches the end; stop if nothing moved."
  },
  "Insertion Sort": {
    "problem": "Sort nums by inserting each value into the sorted part on its left. Return the sorted array.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
    "approach": "• Shift bigger values right. Fast on nearly sorted input."
  },
  "Merge Sort": {
    "problem": "Sort nums with divide and conquer in O(n log n). Return the sorted array.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
    "approach": "• Sort both halves, then merge them."
  },
  "Quick Sort": {
    "problem": "Sort nums by partitioning around a pivot. Return the sorted array.",
    "constraints": "• 1 ≤ n ≤ 1000",
    "examples": "Input: nums = [64, 25, 12, 22, 11]\nOutput: [11, 12, 22, 25, 64]",
    "approach": "• Put smaller values left of the pivot and recurse on both sides."
  },
  "Count Inversions": {
    "problem": "Count the pairs i < j with nums[i] > nums[j].",
    "constraints": "• 1 ≤ n ≤ 10^5",
    "examples": "Input: nums = [5, 3, 2, 4, 1]\nOutput: 8",
    "approach": "• Count during the merge step of merge sort."
  }
};
