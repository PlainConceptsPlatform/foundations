"use client";

import { cn } from "../lib/utils";
import { DocumentTable } from "./document-table";
import { CreateButtons, FilterBar, QuickChips } from "./filter-bar";
import { FolderPane } from "./folder-pane";
import { useDocumentQuery, useFolders, useSelection } from "./library-hooks";
import {
  DEFAULT_PAGE_SIZE,
  activeFilters,
  pageCount,
  resolveColumns,
  toggleSort,
  visibleCreateActions,
  withQueryChange,
} from "./library-state";
import { DEFAULT_TEXTS, type DocumentLibraryTexts } from "./texts";
import type {
  DocumentColumn,
  DocumentEditTarget,
  DocumentFilter,
  DocumentLibrarySource,
  DocumentQuery,
  DocumentRow,
  FilterChoice,
  QuickChip,
} from "./types";

export type { DocumentLibraryTexts };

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

function Pager({
  query,
  pages,
  onPage,
  texts,
}: {
  query: DocumentQuery;
  pages: number;
  onPage: (page: number) => void;
  texts: DocumentLibraryTexts;
}) {
  if (pages <= 1) return null;
  const button = "rounded-md border border-border px-2 py-1 disabled:opacity-50";
  return (
    <span className="inline-flex items-center gap-2">
      <button
        type="button"
        disabled={query.page <= 1}
        onClick={() => onPage(query.page - 1)}
        className={button}
      >
        {texts.previous}
      </button>
      <span>{texts.pageOf(query.page, pages)}</span>
      <button
        type="button"
        disabled={query.page >= pages}
        onClick={() => onPage(query.page + 1)}
        className={button}
      >
        {texts.next}
      </button>
    </span>
  );
}

function Status({
  state,
  texts,
  describeError,
}: {
  state: ReturnType<typeof useDocumentQuery>["state"];
  texts: DocumentLibraryTexts;
  describeError: ((error: unknown) => string) | undefined;
}) {
  if (state === null) return <p className="p-4 text-sm text-muted-foreground">{texts.loading}</p>;
  if (state.status === "error") {
    return (
      <p
        role="alert"
        className="m-3 rounded-sm border border-destructive/30 bg-destructive/10 px-2.5 py-2 text-sm text-destructive"
      >
        {describeError ? describeError(state.error) : texts.loadError}
      </p>
    );
  }
  if (state.page.items.length === 0) {
    return <p className="p-4 text-sm text-muted-foreground">{texts.empty}</p>;
  }
  return null;
}

export function DocumentLibrary(props: DocumentLibraryProps) {
  const {
    source,
    mode = "view",
    showFolders = true,
    rootPath,
    pageSize = DEFAULT_PAGE_SIZE,
    chips = [],
    className,
  } = props;
  const texts = { ...DEFAULT_TEXTS, ...props.texts };
  const folders = useFolders(source, rootPath, showFolders);
  const { query, setQuery, searchText, setSearchText, state } = useDocumentQuery(
    source,
    rootPath,
    pageSize,
  );
  const { selected, toggle } = useSelection(props.onSelectionChange);
  const change = (patch: Partial<Omit<DocumentQuery, "page">>) =>
    setQuery((q) => withQueryChange(q, patch));
  const page = state?.status === "ready" ? state.page : null;
  const create = visibleCreateActions(mode, props);

  return (
    <div
      data-slot="document-library"
      className={cn(
        "flex min-h-0 rounded-lg border border-border bg-card text-card-foreground",
        className,
      )}
    >
      {showFolders && (
        <FolderPane
          folders={folders ?? []}
          rootPath={rootPath}
          selectedId={query.folderId}
          onSelect={(folder) => change({ folderId: folder ? folder.id : null })}
          texts={texts}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-3">
        <div className="flex flex-wrap items-center gap-2">
          <FilterBar
            filters={activeFilters(props.filters)}
            query={query}
            onChange={change}
            searchText={searchText}
            onSearchText={setSearchText}
            typeOptions={props.typeOptions ?? []}
            statusOptions={props.statusOptions ?? []}
            approvalOptions={
              props.approvalOptions ?? [
                { value: "approved", label: texts.approved },
                { value: "in-review", label: texts.inReview },
                { value: "none", label: texts.notApproved },
              ]
            }
            texts={texts}
          />
          <CreateButtons visible={create} handlers={props} texts={texts} />
        </div>
        <QuickChips chips={chips} active={query.chip} onToggle={(chip) => change({ chip })} />
        <div className="min-h-0 flex-1 overflow-auto rounded-md border border-border">
          <DocumentTable
            rows={page?.items ?? []}
            columns={resolveColumns(props.columns)}
            mode={mode}
            sort={query.sort}
            onSort={(key) => change({ sort: toggleSort(query.sort, key) })}
            selected={selected}
            onToggleRow={toggle}
            resolveEdit={props.resolveEdit}
            onOpen={props.onOpen}
            onEdit={props.onEdit}
            texts={texts}
          />
          <Status state={state} texts={texts} describeError={props.describeError} />
        </div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {page ? texts.documentsCount(page.items.length, page.total) : ""}
            {mode === "view" ? ` · ${texts.viewOnly}` : ""}
          </span>
          <Pager
            query={query}
            pages={page ? pageCount(page.total, query.pageSize) : 1}
            onPage={(next) => setQuery((q) => ({ ...q, page: next }))}
            texts={texts}
          />
        </div>
      </div>
    </div>
  );
}
