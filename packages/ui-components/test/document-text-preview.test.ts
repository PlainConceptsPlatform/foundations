import { describe, expect, it } from "vitest";
import { highlightRange } from "../src/document-text-preview/highlight-range";
import { locatePassage } from "../src/document-text-preview/passage-locator";

describe("locatePassage", () => {
  it("finds a passage across different whitespace and case and returns the original offsets", () => {
    const flat = "NOVENA.- VIOLACIONES\nEl Encargado   notificará al Responsable";
    const found = locatePassage(flat, ["el encargado notificará al responsable"]);
    expect(found).not.toBeNull();
    expect(flat.slice(found?.range.start, found?.range.end)).toBe(
      "El Encargado   notificará al Responsable",
    );
  });

  it("falls back to the next needle in priority order", () => {
    const found = locatePassage("Cláusula NOVENA del anexo", ["not in the text at all", "NOVENA"]);
    expect(found?.needle).toBe("NOVENA");
  });

  it("returns null when no needle occurs", () => {
    expect(locatePassage("texto del documento", ["not here at all"])).toBeNull();
  });
});

describe("highlightRange", () => {
  it("uses valid offsets before any search", () => {
    const text = "Clause 7: notice within 24 hours.";
    expect(
      highlightRange(text, { sourceCharStart: 17, sourceCharEnd: 32, text: "Clause 7" }),
    ).toEqual({
      start: 17,
      end: 32,
    });
  });

  it("searches for the snippet and then the clause reference when offsets are not valid", () => {
    const text = "Intro. Section 7.2 Termination applies.";
    const range = highlightRange(text, {
      sourceCharStart: 5,
      sourceCharEnd: 999,
      clauseRef: "Section 7.2",
    });
    expect(text.slice(range?.start, range?.end)).toBe("Section 7.2");
  });

  it("returns null without a highlight", () => {
    expect(highlightRange("any text", null)).toBeNull();
  });
});
