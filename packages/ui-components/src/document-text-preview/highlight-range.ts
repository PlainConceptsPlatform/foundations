import { type PassageRange, locatePassage } from "./passage-locator";

export type DocumentHighlight = {
  clauseRef?: string | null;
  text?: string | null;
  sourceCharStart?: number | null;
  sourceCharEnd?: number | null;
} | null;

export function highlightRange(text: string, highlight: DocumentHighlight): PassageRange | null {
  if (!highlight) return null;
  const { sourceCharStart: start, sourceCharEnd: end } = highlight;
  if (typeof start === "number" && typeof end === "number" && end > start && end <= text.length) {
    return { start, end };
  }
  const needles = [highlight.text, highlight.clauseRef]
    .map((n) => (n ?? "").trim())
    .filter((n) => n.length > 1);
  return locatePassage(text, needles)?.range ?? null;
}
