import type {
  DocumentColumn,
  DocumentEditTarget,
  DocumentFilter,
  DocumentQuery,
  DocumentRow,
  DocumentSort,
  DocumentSortKey,
  FolderNode,
} from "./types";

export const DEFAULT_COLUMNS: DocumentColumn[] = ["title", "folder", "approval", "date"];

export const DEFAULT_FILTERS: DocumentFilter[] = ["search", "type", "status", "approval"];

export const DEFAULT_PAGE_SIZE = 25;

export function initialQuery(rootPath: string | undefined, pageSize: number): DocumentQuery {
  return {
    rootPath,
    folderId: null,
    search: "",
    type: "",
    status: "",
    approval: "",
    chip: null,
    sort: { key: "date", direction: "desc" },
    page: 1,
    pageSize,
  };
}

export function normalizePath(path: string | undefined): string {
  return (path ?? "").replace(/^\/+|\/+$/g, "");
}

export function findFolderByPath(folders: FolderNode[], path: string): FolderNode | null {
  const wanted = normalizePath(path);
  for (const folder of folders) {
    if (normalizePath(folder.path) === wanted) return folder;
    const inner = folder.children ? findFolderByPath(folder.children, wanted) : null;
    if (inner) return inner;
  }
  return null;
}

export type ScopedFolders = { root: FolderNode | null; folders: FolderNode[]; total: number };

export function scopeFolders(folders: FolderNode[], rootPath: string | undefined): ScopedFolders {
  if (!normalizePath(rootPath)) {
    return { root: null, folders, total: folders.reduce((sum, f) => sum + f.count, 0) };
  }
  const root = findFolderByPath(folders, rootPath ?? "");
  if (!root) return { root: null, folders: [], total: 0 };
  return { root, folders: root.children ?? [], total: root.count };
}

export function filterFolders(folders: FolderNode[], text: string): FolderNode[] {
  const needle = text.trim().toLowerCase();
  if (!needle) return folders;
  const keep = (folder: FolderNode): FolderNode | null => {
    const children = (folder.children ?? []).map(keep).filter((f): f is FolderNode => f !== null);
    if (folder.name.toLowerCase().includes(needle) || children.length > 0) {
      return { ...folder, children };
    }
    return null;
  };
  return folders.map(keep).filter((f): f is FolderNode => f !== null);
}

export function folderIdsWithChildren(folders: FolderNode[]): string[] {
  return folders.flatMap((f) =>
    f.children && f.children.length > 0 ? [f.id, ...folderIdsWithChildren(f.children)] : [],
  );
}

export function toggleSort(current: DocumentSort, key: DocumentSortKey): DocumentSort {
  if (current.key !== key) return { key, direction: "asc" };
  return { key, direction: current.direction === "asc" ? "desc" : "asc" };
}

export function withQueryChange(
  query: DocumentQuery,
  change: Partial<Omit<DocumentQuery, "page">>,
): DocumentQuery {
  return { ...query, ...change, page: 1 };
}

export function pageCount(total: number, pageSize: number): number {
  return Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
}

export function resolveColumns(columns: DocumentColumn[] | undefined): DocumentColumn[] {
  const wanted = columns && columns.length > 0 ? columns : DEFAULT_COLUMNS;
  return wanted.includes("title") ? wanted : ["title", ...wanted];
}

export type RowActions = { open: boolean; edit: DocumentEditTarget; select: boolean };

export function rowActions(
  mode: "view" | "manage",
  row: DocumentRow,
  resolveEdit: ((row: DocumentRow) => DocumentEditTarget) | undefined,
  hasOpen: boolean,
): RowActions {
  const target = resolveEdit ? resolveEdit(row) : ({ kind: "none" } as DocumentEditTarget);
  const edit: DocumentEditTarget =
    target.kind === "local" && mode !== "manage" ? { kind: "none" } : target;
  return { open: hasOpen, edit, select: mode === "manage" };
}

export function visibleCreateActions(
  mode: "view" | "manage",
  handlers: { onCreate?: unknown; onRegister?: unknown; onCreateFolder?: unknown },
): { create: boolean; register: boolean; folder: boolean } {
  const manage = mode === "manage";
  return {
    create: manage && Boolean(handlers.onCreate),
    register: manage && Boolean(handlers.onRegister),
    folder: manage && Boolean(handlers.onCreateFolder),
  };
}

export function activeFilters(filters: DocumentFilter[] | undefined): DocumentFilter[] {
  return filters ?? DEFAULT_FILTERS;
}
