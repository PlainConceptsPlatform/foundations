import type { ChangelogEntry } from "./types";

export type ChangelogUnreadStorage = Pick<Storage, "getItem" | "setItem">;

const memory = new Map<string, string[]>();

function defaultStorage(): ChangelogUnreadStorage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

function parseIds(raw: string | null): string[] | null {
  if (raw === null) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : null;
  } catch {
    return null;
  }
}

export function readSeenIds(
  storageKey: string,
  storage: ChangelogUnreadStorage | undefined = defaultStorage(),
): string[] | null {
  try {
    const stored = parseIds(storage?.getItem(storageKey) ?? null);
    if (stored !== null) return stored;
  } catch {
    return memory.get(storageKey) ?? null;
  }
  return memory.get(storageKey) ?? null;
}

export function writeSeenIds(
  storageKey: string,
  ids: string[],
  storage: ChangelogUnreadStorage | undefined = defaultStorage(),
): void {
  memory.set(storageKey, ids);
  // nosemgrep: platform-hygiene-ts-empty-catch -- best effort: the in-memory copy keeps the seen set for this page load
  try {
    storage?.setItem(storageKey, JSON.stringify(ids));
  } catch {}
}

export function countUnread(entries: ChangelogEntry[], seenIds: string[] | null): number {
  if (seenIds === null) return entries.length;
  const seen = new Set(seenIds);
  return entries.filter((entry) => !seen.has(entry.id)).length;
}
