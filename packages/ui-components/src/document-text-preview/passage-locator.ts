export type PassageRange = { start: number; end: number };

function normalize(source: string): { text: string; map: number[] } {
  let text = "";
  const map: number[] = [];
  let lastSpace = false;
  for (let i = 0; i < source.length; i++) {
    const ch = source[i] as string;
    if (/\s/.test(ch)) {
      if (lastSpace) continue;
      text += " ";
      map.push(i);
      lastSpace = true;
    } else {
      text += ch.toLowerCase();
      map.push(i);
      lastSpace = false;
    }
  }
  return { text, map };
}

function candidatesFor(needle: string): string[] {
  const n = normalize(needle).text.trim();
  if (n.length < 3) return [];
  const out = [n];
  for (const len of [80, 40]) if (n.length > len) out.push(n.slice(0, len).trimEnd());
  return out;
}

export function locatePassage(
  flat: string,
  needles: string[],
): { needle: string; range: PassageRange } | null {
  const hay = normalize(flat);
  for (const needle of needles) {
    for (const candidate of candidatesFor(needle)) {
      const at = hay.text.indexOf(candidate);
      if (at < 0) continue;
      return {
        needle,
        range: {
          start: hay.map[at] as number,
          end: (hay.map[at + candidate.length - 1] as number) + 1,
        },
      };
    }
  }
  return null;
}
