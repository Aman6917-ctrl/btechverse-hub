/** The steps of the three algorithms shown on the home page, worked out for real. */
export type Frame = {
  /** Line of the code being run (0-based). */
  line: number;
  note: string;
  /** Labels drawn under bars, by index. */
  marks: Record<number, string>;
  /** Bars still in play; the rest are dimmed. */
  from: number;
  to: number;
  found?: number[];
};

export function binarySearch(a: number[], target: number): Frame[] {
  let lo = 0;
  let hi = a.length - 1;
  const frames: Frame[] = [{ line: 0, note: `Find ${target}. The array is sorted, so every step can drop half.`, marks: { [lo]: "lo", [hi]: "hi" }, from: lo, to: hi }];
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const marks = { [lo]: "lo", [hi]: "hi", [mid]: "mid" };
    frames.push({ line: 2, note: `Look at the middle: ${a[mid]}.`, marks, from: lo, to: hi });
    if (a[mid] === target) {
      frames.push({ line: 3, note: `${a[mid]} is the target. Done.`, marks: { [mid]: "mid" }, from: mid, to: mid, found: [mid] });
      return frames;
    }
    const right = a[mid] < target;
    frames.push({ line: right ? 4 : 5, note: `${a[mid]} is too ${right ? "small" : "big"}. Drop the ${right ? "left" : "right"} half.`, marks, from: lo, to: hi });
    if (right) lo = mid + 1;
    else hi = mid - 1;
  }
  return frames;
}

export function slidingWindow(a: number[], k: number): Frame[] {
  let sum = a.slice(0, k).reduce((s, x) => s + x, 0);
  let best = sum;
  let bestStart = 0;
  const window = (i: number) => ({ [i]: "in", [i + k - 1]: "in" });
  const frames: Frame[] = [{ line: 0, note: `Largest sum of ${k} in a row. The first window is ${sum}.`, marks: window(0), from: 0, to: k - 1 }];
  for (let i = k; i < a.length; i++) {
    sum += a[i] - a[i - k];
    const start = i - k + 1;
    frames.push({ line: 3, note: `Slide: add ${a[i]}, remove ${a[i - k]}. Sum is ${sum}.`, marks: window(start), from: start, to: i });
    if (sum > best) {
      best = sum;
      bestStart = start;
      frames.push({ line: 4, note: `New best: ${best}.`, marks: window(start), from: start, to: i });
    }
  }
  const found = Array.from({ length: k }, (_, j) => bestStart + j);
  frames.push({ line: 6, note: `Answer: ${best}. One pass, no nested loop.`, marks: window(bestStart), from: bestStart, to: bestStart + k - 1, found });
  return frames;
}

export function pairSum(a: number[], target: number): Frame[] {
  let l = 0;
  let r = a.length - 1;
  const frames: Frame[] = [{ line: 0, note: `Two numbers that add to ${target}. Start at both ends.`, marks: { [l]: "l", [r]: "r" }, from: l, to: r }];
  while (l < r) {
    const sum = a[l] + a[r];
    const marks = { [l]: "l", [r]: "r" };
    frames.push({ line: 2, note: `${a[l]} + ${a[r]} = ${sum}.`, marks, from: l, to: r });
    if (sum === target) {
      frames.push({ line: 3, note: `Found it: ${a[l]} and ${a[r]}.`, marks, from: l, to: r, found: [l, r] });
      return frames;
    }
    const small = sum < target;
    frames.push({ line: small ? 4 : 5, note: small ? "Too small, so move the left pointer up." : "Too big, so move the right pointer down.", marks, from: l, to: r });
    if (small) l++;
    else r--;
  }
  return frames;
}
