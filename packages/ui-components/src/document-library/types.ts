export type FolderNode = {
  id: string;
  name: string;
  path: string;
  count: number;
  children?: FolderNode[];
};

export type DocumentApprover = { name: string; initials: string };

export type DocumentApproval = {
  status: "approved" | "in-review" | "none";
  approvers?: DocumentApprover[];
  locked?: boolean;
};

export type DocumentRow = {
  id: string;
  title: string;
  folderName?: string;
  folderPath?: string;
  type?: string;
  status?: string;
  approval?: DocumentApproval;
  date: string;
  editUrl?: string;
};

export type DocumentSortKey = "title" | "folder" | "approval" | "date";

export type DocumentSort = { key: DocumentSortKey; direction: "asc" | "desc" };

export type DocumentQuery = {
  rootPath?: string;
  folderId: string | null;
  search: string;
  type: string;
  status: string;
  approval: string;
  chip: string | null;
  sort: DocumentSort;
  page: number;
  pageSize: number;
};

export type DocumentPage = { items: DocumentRow[]; total: number };

export type DocumentLibrarySource = {
  loadFolders: (rootPath?: string) => Promise<FolderNode[]>;
  loadDocuments: (query: DocumentQuery) => Promise<DocumentPage>;
};

export type DocumentEditTarget =
  | { kind: "local" }
  | { kind: "external"; url: string }
  | { kind: "none" };

export type DocumentColumn = "title" | "folder" | "approval" | "date";

export type DocumentFilter = "search" | "type" | "status" | "approval";

export type FilterChoice = { value: string; label: string };

export type QuickChip = { id: string; label: string; count?: number };
