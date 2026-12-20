import { describe, expect, it } from "vitest";
import type { ChangelogEntry } from "../src/changelog/types";
import {
  type ChangelogUnreadStorage,
  countUnread,
  readSeenIds,
  writeSeenIds,
} from "../src/changelog/unread-store";

const entry = (id: string, date = "2026-01-01"): ChangelogEntry => ({
  id,
  title: id,
  type: "feature",
  date,
  text: "",
});

const memory = (): ChangelogUnreadStorage & { data: Map<string, string> } => {
  const data = new Map<string, string>();
  return {
    data,
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
  };
};

const failing: ChangelogUnreadStorage = {
  getItem: () => {
    throw new Error("blocked");
  },
  setItem: () => {
    throw new Error("full");
  },
};

describe("changelog unread store", () => {
  it("counts every entry as unread on the first visit, unreleased ones included", () => {
    const storage = memory();
    const entries = [entry("1"), entry("2", "")];
    expect(readSeenIds("app:first", storage)).toBeNull();
    expect(countUnread(entries, readSeenIds("app:first", storage))).toBe(2);
  });

  it("counts only entries shipped after the last markAllSeen", () => {
    const storage = memory();
    writeSeenIds("app:seen", ["1", "2"], storage);
    expect(storage.data.get("app:seen")).toBe('["1","2"]');
    const seen = readSeenIds("app:seen", storage);
    expect(countUnread([entry("1"), entry("2")], seen)).toBe(0);
    expect(countUnread([entry("3"), entry("1"), entry("2")], seen)).toBe(1);
  });

  it("keeps the seen set in memory when storage fails, and never throws", () => {
    expect(() => writeSeenIds("app:failing", ["1"], failing)).not.toThrow();
    expect(readSeenIds("app:failing", failing)).toEqual(["1"]);
    expect(readSeenIds("app:missing", undefined)).toBeNull();
  });

  it("treats a corrupt stored value as nothing seen", () => {
    const storage = memory();
    storage.setItem("app:corrupt", "{not json");
    expect(readSeenIds("app:corrupt", storage)).toBeNull();
  });
});
