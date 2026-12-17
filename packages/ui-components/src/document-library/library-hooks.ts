import { useEffect, useRef, useState } from "react";
import { initialQuery, withQueryChange } from "./library-state";
import type { DocumentLibrarySource, DocumentPage, DocumentQuery, FolderNode } from "./types";

export type LoadedPage =
  | { key: string; status: "ready"; page: DocumentPage }
  | { key: string; status: "error"; error: unknown };

function useLatest<T>(value: T) {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
  return ref;
}

export function useFolders(
  source: DocumentLibrarySource,
  rootPath: string | undefined,
  enabled: boolean,
): FolderNode[] | null {
  const [folders, setFolders] = useState<FolderNode[] | null>(null);
  const sourceRef = useLatest(source);

  useEffect(() => {
    if (!enabled) return;
    let current = true;
    sourceRef.current.loadFolders(rootPath).then(
      (result) => {
        if (current) setFolders(result);
      },
      () => {
        if (current) setFolders([]);
      },
    );
    return () => {
      current = false;
    };
  }, [rootPath, enabled, sourceRef]);

  return folders;
}

export function useDocumentQuery(
  source: DocumentLibrarySource,
  rootPath: string | undefined,
  pageSize: number,
) {
  const [query, setQuery] = useState<DocumentQuery>(() => initialQuery(rootPath, pageSize));
  const [searchText, setSearchText] = useState("");
  const [loaded, setLoaded] = useState<LoadedPage | null>(null);
  const sourceRef = useLatest(source);

  useEffect(() => {
    setQuery((q) => ({ ...initialQuery(rootPath, pageSize), sort: q.sort }));
    setSearchText("");
  }, [rootPath, pageSize]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery((q) => (q.search === searchText ? q : withQueryChange(q, { search: searchText })));
    }, 250);
    return () => clearTimeout(timer);
  }, [searchText]);

  const key = JSON.stringify(query);

  useEffect(() => {
    let current = true;
    sourceRef.current.loadDocuments(query).then(
      (page) => {
        if (current) setLoaded({ key, status: "ready", page });
      },
      (error: unknown) => {
        if (current) setLoaded({ key, status: "error", error });
      },
    );
    return () => {
      current = false;
    };
  }, [key, query, sourceRef]);

  const state = loaded && loaded.key === key ? loaded : null;
  return { query, setQuery, searchText, setSearchText, state };
}

export function useSelection(onChange: ((ids: string[]) => void) | undefined) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      onChange?.([...next]);
      return next;
    });
  };
  return { selected, toggle };
}
