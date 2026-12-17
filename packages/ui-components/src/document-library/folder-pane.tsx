"use client";

import { ChevronDown, ChevronRight, Folder } from "lucide-react";
import { useMemo, useState } from "react";
import { cn } from "../lib/utils";
import { filterFolders, scopeFolders } from "./library-state";
import type { DocumentLibraryTexts } from "./texts";
import type { FolderNode } from "./types";

type TreeProps = {
  folders: FolderNode[];
  selectedId: string | null;
  onSelect: (folder: FolderNode) => void;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  depth: number;
};

function FolderIcon({ hasChildren, open }: { hasChildren: boolean; open: boolean }) {
  if (!hasChildren) return <Folder className="size-4" />;
  return open ? <ChevronDown className="size-4" /> : <ChevronRight className="size-4" />;
}

function FolderRow({ folder, ...tree }: TreeProps & { folder: FolderNode }) {
  const hasChildren = Boolean(folder.children && folder.children.length > 0);
  const open = tree.expanded.has(folder.id);
  const selected = tree.selectedId === folder.id;
  return (
    <li>
      <div
        className={cn(
          "flex items-center gap-1 rounded-md pr-2 text-sm",
          selected ? "bg-accent font-medium text-accent-foreground" : "hover:bg-muted",
        )}
        style={{ paddingLeft: `${tree.depth * 12 + 4}px` }}
      >
        <button
          type="button"
          aria-label={folder.name}
          aria-expanded={hasChildren ? open : undefined}
          onClick={() => (hasChildren ? tree.onToggle(folder.id) : tree.onSelect(folder))}
          className="flex size-6 shrink-0 items-center justify-center text-muted-foreground"
        >
          <FolderIcon hasChildren={hasChildren} open={open} />
        </button>
        <button
          type="button"
          onClick={() => tree.onSelect(folder)}
          className="flex min-w-0 flex-1 items-center justify-between gap-2 py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="truncate">{folder.name}</span>
          <span className="text-xs text-muted-foreground tabular-nums">{folder.count}</span>
        </button>
      </div>
      {hasChildren && open && (
        <FolderTree {...tree} folders={folder.children ?? []} depth={tree.depth + 1} />
      )}
    </li>
  );
}

function FolderTree(props: TreeProps) {
  return (
    <ul className="m-0 list-none p-0">
      {props.folders.map((folder) => (
        <FolderRow key={folder.id} folder={folder} {...props} />
      ))}
    </ul>
  );
}

export function FolderPane({
  folders,
  rootPath,
  selectedId,
  onSelect,
  texts,
}: {
  folders: FolderNode[];
  rootPath: string | undefined;
  selectedId: string | null;
  onSelect: (folder: FolderNode | null) => void;
  texts: DocumentLibraryTexts;
}) {
  const [filter, setFilter] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const scoped = useMemo(() => scopeFolders(folders, rootPath), [folders, rootPath]);
  const shown = useMemo(() => filterFolders(scoped.folders, filter), [scoped.folders, filter]);

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <nav
      aria-label={texts.folders}
      className="flex w-64 shrink-0 flex-col gap-2 border-r border-border bg-muted/40 p-3"
    >
      <input
        type="search"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        placeholder={texts.filterFolders}
        aria-label={texts.filterFolders}
        className="h-9 rounded-md border border-input bg-card px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <button
        type="button"
        onClick={() => onSelect(null)}
        className={cn(
          "flex items-center justify-between rounded-md px-2 py-1.5 text-left text-sm",
          selectedId === null ? "bg-accent font-medium text-accent-foreground" : "hover:bg-muted",
        )}
      >
        <span>{texts.allDocuments}</span>
        <span className="text-xs text-muted-foreground tabular-nums">{scoped.total}</span>
      </button>
      <FolderTree
        folders={shown}
        selectedId={selectedId}
        onSelect={onSelect}
        expanded={expanded}
        onToggle={toggle}
        depth={0}
      />
      {scoped.root && (
        <p className="px-2 text-xs text-muted-foreground">{texts.rootScope(scoped.root.name)}</p>
      )}
    </nav>
  );
}
