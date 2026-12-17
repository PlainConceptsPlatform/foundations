"use client";

import {
  DocumentLibrary,
  DocumentLibraryFlyout,
  type DocumentLibrarySource,
  type DocumentRow,
  type FolderNode,
} from "@plainconceptsplatform/ui-components/document-library";
import * as React from "react";

const FOLDERS: FolderNode[] = [
  {
    id: "security",
    name: "Security",
    path: "Security",
    count: 4,
    children: [
      { id: "policies", name: "Policies", path: "Security/Policies", count: 3 },
      { id: "procedures", name: "Procedures", path: "Security/Procedures", count: 1 },
    ],
  },
];

const ROWS: (DocumentRow & { folderId: string })[] = [
  {
    id: "1",
    folderId: "policies",
    title: "Access Control Policy",
    folderName: "Policies",
    date: "2026-11-26",
    approval: { status: "approved", approvers: [{ name: "Ada Lovelace", initials: "AL" }] },
  },
  {
    id: "2",
    folderId: "policies",
    title: "Password Standard",
    folderName: "Policies",
    date: "2026-11-12",
    approval: { status: "in-review" },
  },
  {
    id: "3",
    folderId: "policies",
    title: "Retention Policy",
    folderName: "Policies",
    date: "2026-10-30",
  },
  {
    id: "4",
    folderId: "procedures",
    title: "Backup Procedure",
    folderName: "Procedures",
    date: "2026-11-24",
    approval: { status: "approved", locked: true },
  },
];

const source: DocumentLibrarySource = {
  loadFolders: () => Promise.resolve(FOLDERS),
  loadDocuments: (query) => {
    const needle = query.search.toLowerCase();
    const items = ROWS.filter(
      (row) =>
        (query.folderId === null || row.folderId === query.folderId) &&
        row.title.toLowerCase().includes(needle) &&
        (query.approval === "" || (row.approval?.status ?? "none") === query.approval),
    );
    return Promise.resolve({ items, total: items.length });
  },
};

export function DocumentLibraryDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex w-full flex-col gap-4">
      <DocumentLibrary
        className="h-96"
        source={source}
        mode="view"
        rootPath="Security"
        resolveEdit={(row) => ({
          kind: "external",
          url: `https://example.com/documents/${row.id}`,
        })}
      />
      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-md border border-border px-3 py-2 text-sm font-medium hover:bg-muted"
        >
          Open as a side panel
        </button>
        <DocumentLibraryFlyout
          open={open}
          onOpenChange={setOpen}
          title="Documents"
          source={source}
          mode="view"
        />
      </div>
    </div>
  );
}
