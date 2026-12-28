/**
 * Turns the first "Input: a = 1, b = [2]" line of a statement into the JSON the editor passes to `solve`.
 * One value is passed as it is, several as an object. Returns "" when the line is not plain JSON.
 */
export function sampleInput(examples: string): string {
  const line = /^Input: (.+)$/m.exec(examples)?.[1];
  if (!line) return "";
  try {
    const pairs = line.split(/, (?=[A-Za-z_]\w* = )/).map((part) => {
      const [, name, value] = /^([A-Za-z_]\w*) = (.+)$/.exec(part) ?? [];
      return [name, JSON.parse(value) as unknown] as const;
    });
    return JSON.stringify(pairs.length === 1 ? pairs[0][1] : Object.fromEntries(pairs));
  } catch {
    return "";
  }
}
