import { describe, expect, it } from "vitest";
import {
  filterFolders,
  initialQuery,
  pageCount,
  resolveColumns,
  rowActions,
  scopeFolders,
  toggleSort,
  visibleCreateActions,
  withQueryChange,
} from "../src/document-library/library-state";
import type { DocumentRow, FolderNode } from "../src/document-library/types";

const tree: FolderNode[] = [
  {
    id: "sec",
    name: "Security",
    path: "Security",
    count: 30,
    children: [
      { id: "pol", name: "Policies", path: "Security/Policies", count: 20 },
      {
        id: "proc",
        name: "Procedures",
        path: "Security/Procedures",
        count: 10,
        children: [{ id: "bak", name: "Backups", path: "Security/Procedures/Backups", count: 3 }],
      },
    ],
  },
  { id: "fin", name: "Finance", path: "Finance", count: 8 },
];

const row: DocumentRow = { id: "d1", title: "Access policy", date: "2026-11-26" };

describe("scopeFolders", () => {
  it("returns every folder and the summed total without a root path", () => {
    const scoped = scopeFolders(tree, undefined);
    expect(scoped.root).toBeNull();
    expect(scoped.folders).toHaveLength(2);
    expect(scoped.total).toBe(38);
  });

  it("limits the tree to the children of the root path", () => {
    const scoped = scopeFolders(tree, "Security");
    expect(scoped.root?.id).toBe("sec");
    expect(scoped.folders.map((f) => f.id)).toEqual(["pol", "proc"]);
    expect(scoped.total).toBe(30);
  });

  it("finds a nested root path and ignores slashes at the ends", () => {
    const scoped = scopeFolders(tree, "/Security/Procedures/");
    expect(scoped.folders.map((f) => f.id)).toEqual(["bak"]);
    expect(scoped.total).toBe(10);
  });

  it("shows nothing when the root path does not exist", () => {
    expect(scopeFolders(tree, "Legal")).toEqual({ root: null, folders: [], total: 0 });
  });
});

describe("filterFolders", () => {
  it("keeps a matching folder with its ancestors", () => {
    const result = filterFolders(tree, "backup");
    expect(result.map((f) => f.id)).toEqual(["sec"]);
    expect(result[0]?.children?.map((f) => f.id)).toEqual(["proc"]);
  });

  it("returns the same folders for an empty filter", () => {
    expect(filterFolders(tree, "  ")).toBe(tree);
  });
});

describe("query helpers", () => {
  it("starts from the root path and the page size", () => {
    const q = initialQuery("Security", 10);
    expect(q.rootPath).toBe("Security");
    expect(q.pageSize).toBe(10);
    expect(q.page).toBe(1);
  });

  it("goes back to the first page when a filter changes", () => {
    const q = { ...initialQuery(undefined, 25), page: 4 };
    expect(withQueryChange(q, { status: "draft" })).toMatchObject({ status: "draft", page: 1 });
  });

  it("toggles the sort direction and resets it for another column", () => {
    const first = toggleSort({ key: "date", direction: "desc" }, "date");
    expect(first).toEqual({ key: "date", direction: "asc" });
    expect(toggleSort(first, "title")).toEqual({ key: "title", direction: "asc" });
  });

  it("counts at least one page", () => {
    expect(pageCount(0, 25)).toBe(1);
    expect(pageCount(51, 25)).toBe(3);
  });
});

describe("resolveColumns", () => {
  it("uses the defaults and always keeps the title", () => {
    expect(resolveColumns(undefined)).toEqual(["title", "folder", "approval", "date"]);
    expect(resolveColumns(["date", "approval"])).toEqual(["title", "date", "approval"]);
  });
});

describe("mode and edit target", () => {
  it("hides every create action in view mode", () => {
    const handlers = { onCreate: () => {}, onRegister: () => {}, onCreateFolder: () => {} };
    expect(visibleCreateActions("view", handlers)).toEqual({
      create: false,
      register: false,
      folder: false,
    });
    expect(visibleCreateActions("manage", handlers)).toEqual({
      create: true,
      register: true,
      folder: true,
    });
  });

  it("shows only the actions that have a handler in manage mode", () => {
    expect(visibleCreateActions("manage", { onCreate: () => {} })).toEqual({
      create: true,
      register: false,
      folder: false,
    });
  });

  it("keeps an external edit link in view mode", () => {
    const resolve = () => ({ kind: "external", url: "https://atlas.example/doc/1" }) as const;
    const actions = rowActions("view", row, resolve, true);
    expect(actions.edit).toEqual({ kind: "external", url: "https://atlas.example/doc/1" });
    expect(actions.open).toBe(true);
    expect(actions.select).toBe(false);
  });

  it("drops a local edit in view mode and keeps it in manage mode", () => {
    const resolve = () => ({ kind: "local" }) as const;
    expect(rowActions("view", row, resolve, false).edit).toEqual({ kind: "none" });
    const manage = rowActions("manage", row, resolve, false);
    expect(manage.edit).toEqual({ kind: "local" });
    expect(manage.select).toBe(true);
  });

  it("offers no edit without a resolver", () => {
    expect(rowActions("manage", row, undefined, false).edit).toEqual({ kind: "none" });
  });
});
