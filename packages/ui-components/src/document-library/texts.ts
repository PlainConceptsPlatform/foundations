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
  locked: string;
  documentsCount: (shown: number, total: number) => string;
  pageOf: (page: number, pages: number) => string;
  rootScope: (name: string) => string;
};

export const DEFAULT_TEXTS: DocumentLibraryTexts = {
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
  locked: "Locked",
  documentsCount: (shown, total) => `${shown} of ${total} documents`,
  pageOf: (page, pages) => `Page ${page} of ${pages}`,
  rootScope: (name) => `Showing only ${name}`,
};
