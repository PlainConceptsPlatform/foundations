"use client";

import { ExternalLink, FileText, Lock } from "lucide-react";
import { cn } from "../lib/utils";
import { rowActions } from "./library-state";
import type { DocumentLibraryTexts } from "./texts";
import type {
  DocumentApproval,
  DocumentColumn,
  DocumentEditTarget,
  DocumentQuery,
  DocumentRow,
  DocumentSortKey,
} from "./types";

const SORT_KEY: Record<DocumentColumn, DocumentSortKey> = {
  title: "title",
  folder: "folder",
  approval: "approval",
  date: "date",
};

function ApprovalCell({
  approval,
  texts,
}: {
  approval: DocumentApproval | undefined;
  texts: DocumentLibraryTexts;
}) {
  if (!approval || approval.status === "none") {
    return <span className="text-muted-foreground">—</span>;
  }
  const approved = approval.status === "approved";
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={cn(
          "rounded-full px-2 py-0.5 text-xs font-medium",
          approved ? "bg-success/15 text-foreground" : "bg-info/15 text-foreground",
        )}
      >
        {approved ? texts.approved : texts.inReview}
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
      {approval.locked && <Lock aria-label={texts.locked} className="size-3.5 text-warning" />}
    </span>
  );
}

function Cell({
  row,
  column,
  texts,
}: {
  row: DocumentRow;
  column: DocumentColumn;
  texts: DocumentLibraryTexts;
}) {
  if (column === "title") {
    return (
      <span className="flex min-w-0 items-center gap-2 font-medium">
        <FileText className="size-4 shrink-0 text-muted-foreground" />
        <span className="truncate">{row.title}</span>
      </span>
    );
  }
  if (column === "approval") return <ApprovalCell approval={row.approval} texts={texts} />;
  const value = column === "folder" ? (row.folderName ?? "—") : row.date;
  return <span className="text-muted-foreground tabular-nums">{value}</span>;
}

function EditAction({
  row,
  target,
  onEdit,
  texts,
}: {
  row: DocumentRow;
  target: DocumentEditTarget;
  onEdit: ((row: DocumentRow) => void) | undefined;
  texts: DocumentLibraryTexts;
}) {
  if (target.kind === "external") {
    return (
      <a
        href={target.url}
        className="inline-flex items-center gap-1 rounded-full border border-warning/60 px-2.5 py-1 text-xs font-medium hover:bg-warning/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {texts.editExternal}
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
        {texts.edit}
      </button>
    );
  }
  return null;
}

export type DocumentTableProps = {
  rows: DocumentRow[];
  columns: DocumentColumn[];
  mode: "view" | "manage";
  sort: DocumentQuery["sort"];
  onSort: (key: DocumentSortKey) => void;
  selected: Set<string>;
  onToggleRow: (id: string) => void;
  resolveEdit: ((row: DocumentRow) => DocumentEditTarget) | undefined;
  onOpen: ((row: DocumentRow) => void) | undefined;
  onEdit: ((row: DocumentRow) => void) | undefined;
  texts: DocumentLibraryTexts;
};

function sortMark(sort: DocumentQuery["sort"], key: DocumentSortKey): string {
  if (sort.key !== key) return "";
  return sort.direction === "asc" ? " ▲" : " ▼";
}

function ariaSort(sort: DocumentQuery["sort"], key: DocumentSortKey) {
  if (sort.key !== key) return "none";
  return sort.direction === "asc" ? "ascending" : "descending";
}

export function DocumentTable(p: DocumentTableProps) {
  const label: Record<DocumentColumn, string> = {
    title: p.texts.document,
    folder: p.texts.folder,
    approval: p.texts.approval,
    date: p.texts.date,
  };
  return (
    <table className="w-full border-collapse text-sm">
      <thead className="sticky top-0 bg-muted text-left text-xs tracking-wide text-muted-foreground uppercase">
        <tr>
          {p.mode === "manage" && <th className="w-8 p-2" />}
          {p.columns.map((column) => (
            <th
              key={column}
              aria-sort={ariaSort(p.sort, SORT_KEY[column])}
              className="p-2 font-semibold"
            >
              <button
                type="button"
                onClick={() => p.onSort(SORT_KEY[column])}
                className="uppercase"
              >
                {label[column]}
                {sortMark(p.sort, SORT_KEY[column])}
              </button>
            </th>
          ))}
          <th className="p-2" />
        </tr>
      </thead>
      <tbody>
        {p.rows.map((row) => {
          const actions = rowActions(p.mode, row, p.resolveEdit, Boolean(p.onOpen));
          return (
            <tr key={row.id} className="border-t border-border hover:bg-muted/40">
              {actions.select && (
                <td className="p-2">
                  <input
                    type="checkbox"
                    aria-label={row.title}
                    checked={p.selected.has(row.id)}
                    onChange={() => p.onToggleRow(row.id)}
                  />
                </td>
              )}
              {p.columns.map((column) => (
                <td key={column} className="max-w-0 p-2">
                  <Cell row={row} column={column} texts={p.texts} />
                </td>
              ))}
              <td className="p-2 text-right whitespace-nowrap">
                <span className="inline-flex items-center gap-2">
                  {actions.open && (
                    <button
                      type="button"
                      onClick={() => p.onOpen?.(row)}
                      className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-muted"
                    >
                      {p.texts.open}
                    </button>
                  )}
                  <EditAction row={row} target={actions.edit} onEdit={p.onEdit} texts={p.texts} />
                </span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
