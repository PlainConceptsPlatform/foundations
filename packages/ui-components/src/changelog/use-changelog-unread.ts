"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ChangelogEntry } from "./types";
import { countUnread, readSeenIds, writeSeenIds } from "./unread-store";

export type ChangelogUnreadOptions = {
  storageKey: string;
};

export type ChangelogUnread = {
  unreadCount: number;
  hasUnread: boolean;
  markAllSeen: () => void;
};

type SeenState = { key: string; ids: string[] | null };

export function useChangelogUnread(
  entries: ChangelogEntry[],
  options: ChangelogUnreadOptions,
): ChangelogUnread {
  const { storageKey } = options;
  const [seen, setSeen] = useState<SeenState | undefined>(undefined);

  useEffect(() => {
    setSeen({ key: storageKey, ids: readSeenIds(storageKey) });
  }, [storageKey]);

  const loaded = seen?.key === storageKey;
  const seenIds = loaded ? seen.ids : null;

  const unreadCount = useMemo(
    () => (loaded ? countUnread(entries, seenIds) : 0),
    [entries, loaded, seenIds],
  );

  const markAllSeen = useCallback(() => {
    const ids = entries.map((entry) => entry.id);
    writeSeenIds(storageKey, ids);
    setSeen({ key: storageKey, ids });
  }, [entries, storageKey]);

  return { unreadCount, hasUnread: unreadCount > 0, markAllSeen };
}
