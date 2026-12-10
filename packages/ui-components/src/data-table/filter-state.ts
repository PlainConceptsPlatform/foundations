export type ColumnFilters = Record<string, string[]>;

export type FilterOption = { value: string; label: string };

export type FilterValue = string | number | string[] | null | undefined;

export type ColumnFilter<T> = {
  options?: FilterOption[];
  value?: (row: T) => FilterValue;
};

export type FilterableColumn<T> = {
  key: string;
  filter?: ColumnFilter<T>;
  groupValue?: (row: T) => string;
  sortValue?: (row: T) => string | number | null | undefined;
};

export function isColumnFilterable(
  column: { filter?: { options?: FilterOption[] } },
  manualFiltering: boolean,
): boolean {
  if (!column.filter) return false;
  return !manualFiltering || column.filter.options != null;
}

export function withColumnFilter(
  filters: ColumnFilters,
  key: string,
  values: string[],
): ColumnFilters {
  const { [key]: _dropped, ...rest } = filters;
  return values.length === 0 ? rest : { ...rest, [key]: values };
}

export function activeFilterKeys(filters: ColumnFilters): string[] {
  return Object.keys(filters).filter((k) => (filters[k]?.length ?? 0) > 0);
}

function rowValues<T>(column: FilterableColumn<T>, row: T): string[] {
  const raw: FilterValue = column.filter?.value
    ? column.filter.value(row)
    : column.groupValue
      ? column.groupValue(row)
      : column.sortValue?.(row);
  if (raw == null) return [];
  return (Array.isArray(raw) ? raw : [raw]).map(String);
}

export function filterRows<T>(
  rows: T[],
  columns: FilterableColumn<T>[],
  filters: ColumnFilters,
): T[] {
  const active = columns
    .filter((c) => c.filter && (filters[c.key]?.length ?? 0) > 0)
    .map((c) => ({ column: c, wanted: new Set(filters[c.key]) }));
  if (active.length === 0) return rows;
  return rows.filter((row) =>
    active.every(({ column, wanted }) => rowValues(column, row).some((v) => wanted.has(v))),
  );
}

export function filterOptionsOf<T>(column: FilterableColumn<T>, rows: T[]): FilterOption[] {
  if (column.filter?.options) return column.filter.options;
  const seen = new Set<string>();
  for (const row of rows) for (const v of rowValues(column, row)) if (v !== "") seen.add(v);
  return [...seen]
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
    .map((value) => ({ value, label: value }));
}
