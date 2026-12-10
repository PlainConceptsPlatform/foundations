import { describe, expect, it } from "vitest";
import {
  filterOptionsOf,
  filterRows,
  isColumnFilterable,
  withColumnFilter,
} from "../src/data-table/filter-state";

type Row = { name: string; team: string; tags: string[] };

const rows: Row[] = [
  { name: "Studio", team: "Platform", tags: ["web"] },
  { name: "Legacy", team: "Enterprise", tags: ["dotnet", "web"] },
  { name: "Pulse", team: "Data", tags: [] },
];

const team = { key: "team", filter: {}, sortValue: (r: Row) => r.team };
const tags = { key: "tags", filter: { value: (r: Row) => r.tags } };

describe("data table filter", () => {
  it("keeps a row when it matches any selected value of every filtered column", () => {
    const byTeam = filterRows(rows, [team, tags], { team: ["Platform", "Enterprise"] });
    expect(byTeam.map((r) => r.name)).toEqual(["Studio", "Legacy"]);
    const both = filterRows(rows, [team, tags], {
      team: ["Platform", "Enterprise"],
      tags: ["dotnet"],
    });
    expect(both.map((r) => r.name)).toEqual(["Legacy"]);
  });

  it("ignores filters on columns that are not filterable", () => {
    expect(
      filterRows(rows, [{ key: "team", sortValue: (r: Row) => r.team }], { team: ["Data"] }),
    ).toBe(rows);
  });

  it("derives sorted distinct options on the client unless the column gives them", () => {
    expect(filterOptionsOf(tags, rows).map((o) => o.value)).toEqual(["dotnet", "web"]);
    const given = { key: "team", filter: { options: [{ value: "1", label: "One" }] } };
    expect(filterOptionsOf(given, rows)).toEqual([{ value: "1", label: "One" }]);
  });

  it("drops a column from the filters when its selection is empty", () => {
    const filters = withColumnFilter({ team: ["Data"] }, "tags", ["web"]);
    expect(filters).toEqual({ team: ["Data"], tags: ["web"] });
    expect(withColumnFilter(filters, "team", [])).toEqual({ tags: ["web"] });
  });

  it("filters on the server only the columns that give their options", () => {
    expect(isColumnFilterable({ filter: {} }, false)).toBe(true);
    expect(isColumnFilterable({ filter: {} }, true)).toBe(false);
    expect(isColumnFilterable({ filter: { options: [] } }, true)).toBe(true);
    expect(isColumnFilterable({}, false)).toBe(false);
  });
});
