"use client";

import { ChevronDown, ChevronRight, ExternalLink, FileText, Folder, Lock } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../lib/utils";
import {
  DEFAULT_PAGE_SIZE,
  activeFilters,
  filterFolders,
  initialQuery,
  pageCount,
  resolveColumns,
  rowActions,
  scopeFolders,
  toggleSort,
  visibleCreateActions,
  withQueryChange,
} from "./library-state";
import type {
  DocumentColumn,
  DocumentEditTarget,
  DocumentFilter,
  DocumentLibrarySource,
  DocumentPage,
  DocumentQuery,
  DocumentRow,
  DocumentSortKey,
  FilterChoice,
  FolderNode,
  QuickChip,
} from "./types";

export type DocumentLibraryTexts = {
  allDocuments: string;
  folders: string;
  filterFolders: string;
  search: string;
  allTypes: string;
  allStatuses: string;
  anyApproval: string;
  document: string;
  folder: string;
  approval: string;
  date: string;
  open: string;
  edit: string;
  editExternal: string;
  newDocument: string;
  register: string;
  newFolder: string;
  loading: string;
  empty: string;
  loadError: string;
  previous: string;
  next: string;
  approved: string;
  inReview: string;
  notApproved: string;
  viewOnly: string;
  documentsCount: (shown: number, total: number) => string;
  pageOf: (page: number, pages: number) => string;
  rootScope: (name: string) => string;
};

const DEFAULT_TEXTS: DocumentLibraryTexts = {
  allDocuments: "All documents",
  folders: "Folders",
  filterFolders: "Filter folders…",
  search: "Search by title…",
  allTypes: "All types",
  allStatuses: "All statuses",
  anyApproval: "Any approval",
  document: "Document",
  folder: "Folder",
  approval: "Approval",
  date: "Date",
  open: "Open",
  edit: "Edit",
  editExternal: "Edit in source app",
  newDocument: "New document",
  register: "Register",
  newFolder: "New folder",
  loading: "Loading documents…",
  empty: "No documents match these filters.",
  loadError: "The documents could not be loaded.",
  previous: "Previous",
  next: "Next",
  approved: "Approved",
  inReview: "In review",
  notApproved: "Not approved",
  viewOnly: "view only",
  documentsCount: (shown, total) => `${shown} of ${total} documents`,
  pageOf: (page, pages) => `Page ${page} of ${pages}`,
  rootScope: (name) => `Showing only ${name}`,
};

export type DocumentLibraryProps = {
  source: DocumentLibrarySource;
  mode?: "view" | "manage";
  showFolders?: boolean;
  rootPath?: string;
  columns?: DocumentColumn[];
  filters?: DocumentFilter[];
  typeOptions?: FilterChoice[];
  statusOptions?: FilterChoice[];
  approvalOptions?: FilterChoice[];
  chips?: QuickChip[];
  pageSize?: number;
  resolveEdit?: (row: DocumentRow) => DocumentEditTarget;
  onOpen?: (row: DocumentRow) => void;
  onEdit?: (row: DocumentRow) => void;
  onCreate?: () => void;
  onRegister?: () => void;
  onCreateFolder?: () => void;
  onSelectionChange?: (ids: string[]) => void;
  describeError?: (error: unknown) => string;
  texts?: Partial<DocumentLibraryTexts>;
  className?: string;
};

type Loaded =
  | { key: string; status: "ready"; page: DocumentPage }
  | { key: string; status: "error"; error: unknown };

const SORT_COLUMNS: Record<DocumentColumn, DocumentSortKey> = {
  title: "title",
  folder: "folder",
  approval: "approval",
  date: "date",
};

function queryKey(query: DocumentQuery): string {
  return JSON.stringify(query);
}

function FolderTree({
  folders,
  selectedId,
  onSelect,
  expanded,
  onToggle,
  depth,
}: {
  folders: FolderNode[];
  selectedId: string | null;
  onSelect: (folder: FolderNode) => void;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  depth: number;
}) {
  return (
    <ul className="m-0 list-none p-0">
      {folders.map((folder) => {
        const hasChildren = Boolean(folder.children && folder.children.length > 0);
        const open = expanded.has(folder.id);
        return (
          <li key={folder.id}>
            <div
              className={cn(
                "flex items-center gap-1 rounded-md pr-2 text-sm",
                selectedId === folder.id
                  ? "bg-accent font-medium text-accent-foreground"
                  : "text-foreground hover:bg-muted",
              )}
              style={{ paddingLeft: `${depth * 12 + 4}px` }}
            >
              <button
                type="button"
                aria-label={folder.name}
                aria-expanded={hasChildren ? open : undefined}
                onClick={() => (hasChildren ? onToggle(folder.id) : onSelect(folder))}
                className="flex size-6 shrink-0 items-center justify-center text-muted-foreground"
              >
                {hasChildren ? (
                  open ? (
                    <ChevronDown className="size-4" />
                  ) : (
                    <ChevronRight className="size-4" />
                  )
                ) : (
                  <Folder className="size-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onSelect(folder)}
                className="flex min-w-0 flex-1 items-center justify-between gap-2 py-1.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="truncate">{folder.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{folder.count}</span>
              </button>
            </div>
            {hasChildren && open && (
              <FolderTree
                folders={folder.children ?? []}
                selectedId={selectedId}
                onSelect={onSelect}
                expanded={expanded}
                onToggle={onToggle}
                depth={depth + 1}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function FilterSelect({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  options: FilterChoice[];
  placeholder: string;
}) {
  return (
    <select
      aria-label={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-9 rounded-md border border-input bg-card px-2.5 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function DocumentLibrary({
  source,
  mode = "view",
  showFolders = true,
  rootPath,
  columns,
  filters,
  typeOptions = [],
  statusOptions = [],
  approvalOptions,
  chips = [],
  pageSize = DEFAULT_PAGE_SIZE,
  resolveEdit,
  onOpen,
  onEdit,
  onCreate,
  onRegister,
  onCreateFolder,
  onSelectionChange,
  describeError,
  texts,
  className,
}: DocumentLibraryProps) {
  const t = { ...DEFAULT_TEXTS, ...texts };
  const visibleColumns = resolveColumns(columns);
  const visibleFilters = activeFilters(filters);
  const create = visibleCreateActions(mode, { onCreate, onRegister, onCreateFolder });
  const approvalChoices = approvalOptions ?? [
    { value: "approved", label: t.approved },
    { value: "in-review", label: t.inReview },
    { value: "none", label: t.notApproved },
  ];

  const [folders, setFolders] = useState<FolderNode[] | null>(null);
  const [folderFilter, setFolderFilter] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState<DocumentQuery>(() => initialQuery(rootPath, pageSize));
  const [searchText, setSearchText] = useState("");
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const sourceRef = useRef(source);

  useEffect(() => {
    sourceRef.current = source;
  });

  useEffect(() => {
    setQuery((q) => ({ ...initialQuery(rootPath, pageSize), sort: q.sort }));
    setSearchText("");
  }, [rootPath, pageSize]);

  useEffect(() => {
    if (!showFolders) return;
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
  }, [rootPath, showFolders]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery((q) => (q.search === searchText ? q : withQueryChange(q, { search: searchText })));
    }, 250);
    return () => clearTimeout(timer);
  }, [searchText]);

  const key = queryKey(query);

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
  }, [key, query]);

  const scoped = useMemo(() => scopeFolders(folders ?? [], rootPath), [folders, rootPath]);
  const shownFolders = useMemo(
    () => filterFolders(scoped.folders, folderFilter),
    [scoped.folders, folderFilter],
  );

  const state = loaded && loaded.key === key ? loaded : null;
  const page = state?.status === "ready" ? state.page : null;
  const pages = page ? pageCount(page.total, query.pageSize) : 1;

  const toggleFolder = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      onSelectionChange?.([...next]);
      return next;
    });
  };

  const headerLabel: Record<DocumentColumn, string> = {
    title: t.document,
    folder: t.folder,
    approval: t.approval,
    date: t.date,
  };

  const renderEdit = (row: DocumentRow, target: DocumentEditTarget) => {
    if (target.kind === "external") {
      return (
        <a
          href={target.url}
          className="inline-flex items-center gap-1 rounded-full border border-warning/60 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-warning/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {t.editExternal}
          <ExternalLink className="size-3" />
        </a>
      );
    }
    if (target.kind === "local") {
      return (
        <button
          type="button"
          onClick={() => onEdit?.(row)}
          className="rounded-md border border-border px-2.5 py-1 text-xs font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {t.edit}
        </button>
      );
    }
    return null;
  };

  const renderApproval = (row: DocumentRow) => {
    const approval = row.approval;
    if (!approval || approval.status === "none") {
      return <span className="text-muted-foreground">—</span>;
    }
    return (
      <span className="inline-flex items-center gap-1.5">
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            approval.status === "approved"
              ? "bg-success/15 text-foreground"
              : "bg-info/15 text-foreground",
          )}
        >
          {approval.status === "approved" ? t.approved : t.inReview}
        </span>
        {approval.approvers?.map((a) => (
          <span
            key={a.name}
            title={a.name}
            className="flex size-6 items-center justify-center rounded-full bg-muted text-[10px] font-semibold text-muted-foreground"
          >
            {a.initials}
          </span>
        ))}
        {approval.locked && <Lock aria-label="Locked" className="size-3.5 text-warning" />}
      </span>
    );
  };

  const renderCell = (row: DocumentRow, column: DocumentColumn) => {
    switch (column) {
      case "title":
        return (
          <span className="flex min-w-0 items-center gap-2 font-medium">
            <FileText className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate">{row.title}</span>
          </span>
        );
      case "folder":
        return <span className="text-muted-foreground">{row.folderName ?? "—"}</span>;
      case "approval":
        return renderApproval(row);
      case "date":
        return <span className="text-muted-foreground tabular-nums">{row.date}</span>;
    }
  };

  return (
    <div
      data-slot="document-library"
      className={cn(
        "flex min-h-0 gap-4 rounded-lg border border-border bg-card text-card-foreground",
        className,
      )}
    >
      {showFolders && (
        <nav
          aria-label={t.folders}
          className="flex w-64 shrink-0 flex-col gap-2 border-r border-border bg-muted/40 p-3"
        >
          <input
            type="search"
            value={folderFilter}
            onChange={(e) => setFolderFilter(e.target.value)}
            placeholder={t.filterFolders}
            aria-label={t.filterFolders}
            className="h-9 rounded-md border border-input bg-card px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="button"
            onClick={() => setQuery((q) => withQueryChange(q, { folderId: null }))}
            className={cn(
              "flex items-center justify-between rounded-md px-2 py-1.5 text-left text-sm",
              query.folderId === null
                ? "bg-accent font-medium text-accent-foreground"
                : "hover:bg-muted",
            )}
          >
            <span>{t.allDocuments}</span>
            <span className="text-xs text-muted-foreground tabular-nums">{scoped.total}</span>
          </button>
          <FolderTree
            folders={shownFolders}
            selectedId={query.folderId}
            onSelect={(folder) => setQuery((q) => withQueryChange(q, { folderId: folder.id }))}
            expanded={expanded}
            onToggle={toggleFolder}
            depth={0}
          />
          {scoped.root && (
            <p className="px-2 text-xs text-muted-foreground">{t.rootScope(scoped.root.name)}</p>
          )}
        </nav>
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <div className="flex flex-wrap items-center gap-2">
          {visibleFilters.includes("search") && (
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder={t.search}
              aria-label={t.search}
              className="h-9 min-w-48 flex-1 rounded-md border border-input bg-card px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          )}
          {visibleFilters.includes("type") && typeOptions.length > 0 && (
            <FilterSelect
              value={query.type}
              onChange={(type) => setQuery((q) => withQueryChange(q, { type }))}
              options={typeOptions}
              placeholder={t.allTypes}
            />
          )}
          {visibleFilters.includes("status") && statusOptions.length > 0 && (
            <FilterSelect
              value={query.status}
              onChange={(status) => setQuery((q) => withQueryChange(q, { status }))}
              options={statusOptions}
              placeholder={t.allStatuses}
            />
          )}
          {visibleFilters.includes("approval") && (
            <FilterSelect
              value={query.approval}
              onChange={(approval) => setQuery((q) => withQueryChange(q, { approval }))}
              options={approvalChoices}
              placeholder={t.anyApproval}
            />
          )}
          {create.folder && (
            <button
              type="button"
              onClick={onCreateFolder}
              className="h-9 rounded-md border border-border px-3 text-sm font-medium hover:bg-muted"
            >
              {t.newFolder}
            </button>
          )}
          {create.register && (
            <button
              type="button"
              onClick={onRegister}
              className="h-9 rounded-md border border-border px-3 text-sm font-medium hover:bg-muted"
            >
              {t.register}
            </button>
          )}
          {create.create && (
            <button
              type="button"
              onClick={onCreate}
              className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              {t.newDocument}
            </button>
          )}
        </div>

        {chips.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                aria-pressed={query.chip === chip.id}
                onClick={() =>
                  setQuery((q) => withQueryChange(q, { chip: q.chip === chip.id ? null : chip.id }))
                }
                className={cn(
                  "rounded-full border px-3 py-1 text-sm",
                  query.chip === chip.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card hover:bg-muted",
                )}
              >
                {chip.label}
                {chip.count !== undefined && (
                  <span className="ml-1.5 tabular-nums">{chip.count}</span>
                )}
              </button>
            ))}
          </div>
        )}

        <div className="min-h-0 flex-1 overflow-auto rounded-md border border-border">
          <table className="w-full border-collapse text-sm">
            <thead className="sticky top-0 bg-muted text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                {create.create || mode === "manage" ? <th className="w-8 p-2" /> : null}
                {visibleColumns.map((column) => {
                  const sorted = query.sort.key === SORT_COLUMNS[column];
                  return (
                    <th
                      key={column}
                      aria-sort={
                        sorted
                          ? query.sort.direction === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                      className="p-2 font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setQuery((q) =>
                            withQueryChange(q, { sort: toggleSort(q.sort, SORT_COLUMNS[column]) }),
                          )
                        }
                        className="uppercase"
                      >
                        {headerLabel[column]}
                        {sorted && (query.sort.direction === "asc" ? " ▲" : " ▼")}
                      </button>
                    </th>
                  );
                })}
                <th className="p-2" />
              </tr>
            </thead>
            <tbody>
              {page?.items.map((row) => {
                const actions = rowActions(mode, row, resolveEdit, Boolean(onOpen));
                return (
                  <tr key={row.id} className="border-t border-border hover:bg-muted/40">
                    {mode === "manage" && (
                      <td className="p-2">
                        <input
                          type="checkbox"
                          aria-label={row.title}
                          checked={selected.has(row.id)}
                          onChange={() => toggleRow(row.id)}
                        />
                      </td>
                    )}
                    {visibleColumns.map((column) => (
                      <td key={column} className="max-w-0 p-2">
                        {renderCell(row, column)}
                      </td>
                    ))}
                    <td className="p-2 text-right whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        {actions.open && (
                          <button
                            type="button"
                            onClick={() => onOpen?.(row)}
                            className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-muted"
                          >
                            {t.open}
                          </button>
                        )}
                        {renderEdit(row, actions.edit)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {state === null && <p className="p-4 text-sm text-muted-foreground">{t.loading}</p>}
          {state?.status === "error" && (
            <p
              role="alert"
              className="m-3 rounded-sm border border-destructive/30 bg-destructive/10 px-2.5 py-2 text-sm text-destructive"
            >
              {describeError ? describeError(state.error) : t.loadError}
            </p>
          )}
          {page && page.items.length === 0 && (
            <p className="p-4 text-sm text-muted-foreground">{t.empty}</p>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {page ? t.documentsCount(page.items.length, page.total) : ""}
            {mode === "view" ? ` · ${t.viewOnly}` : ""}
          </span>
          {pages > 1 && (
            <span className="inline-flex items-center gap-2">
              <button
                type="button"
                disabled={query.page <= 1}
                onClick={() => setQuery((q) => ({ ...q, page: q.page - 1 }))}
                className="rounded-md border border-border px-2 py-1 disabled:opacity-50"
              >
                {t.previous}
              </button>
              <span>{t.pageOf(query.page, pages)}</span>
              <button
                type="button"
                disabled={query.page >= pages}
                onClick={() => setQuery((q) => ({ ...q, page: q.page + 1 }))}
                className="rounded-md border border-border px-2 py-1 disabled:opacity-50"
              >
                {t.next}
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
