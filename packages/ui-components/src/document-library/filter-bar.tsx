"use client";

import { cn } from "../lib/utils";
import type { DocumentLibraryTexts } from "./texts";
import type { DocumentFilter, DocumentQuery, FilterChoice, QuickChip } from "./types";

const INPUT =
  "h-9 rounded-md border border-input bg-card px-2.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const BUTTON = "h-9 rounded-md border border-border px-3 text-sm font-medium hover:bg-muted";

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
      className={INPUT}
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

export type FilterBarProps = {
  filters: DocumentFilter[];
  query: DocumentQuery;
  onChange: (change: Partial<DocumentQuery>) => void;
  searchText: string;
  onSearchText: (value: string) => void;
  typeOptions: FilterChoice[];
  statusOptions: FilterChoice[];
  approvalOptions: FilterChoice[];
  texts: DocumentLibraryTexts;
};

export function FilterBar(p: FilterBarProps) {
  return (
    <>
      {p.filters.includes("search") && (
        <input
          type="search"
          value={p.searchText}
          onChange={(e) => p.onSearchText(e.target.value)}
          placeholder={p.texts.search}
          aria-label={p.texts.search}
          className={cn(INPUT, "min-w-48 flex-1")}
        />
      )}
      {p.filters.includes("type") && p.typeOptions.length > 0 && (
        <FilterSelect
          value={p.query.type}
          onChange={(type) => p.onChange({ type })}
          options={p.typeOptions}
          placeholder={p.texts.allTypes}
        />
      )}
      {p.filters.includes("status") && p.statusOptions.length > 0 && (
        <FilterSelect
          value={p.query.status}
          onChange={(status) => p.onChange({ status })}
          options={p.statusOptions}
          placeholder={p.texts.allStatuses}
        />
      )}
      {p.filters.includes("approval") && (
        <FilterSelect
          value={p.query.approval}
          onChange={(approval) => p.onChange({ approval })}
          options={p.approvalOptions}
          placeholder={p.texts.anyApproval}
        />
      )}
    </>
  );
}

export function CreateButtons({
  visible,
  handlers,
  texts,
}: {
  visible: { create: boolean; register: boolean; folder: boolean };
  handlers: { onCreate?: () => void; onRegister?: () => void; onCreateFolder?: () => void };
  texts: DocumentLibraryTexts;
}) {
  return (
    <>
      {visible.folder && (
        <button type="button" onClick={handlers.onCreateFolder} className={BUTTON}>
          {texts.newFolder}
        </button>
      )}
      {visible.register && (
        <button type="button" onClick={handlers.onRegister} className={BUTTON}>
          {texts.register}
        </button>
      )}
      {visible.create && (
        <button
          type="button"
          onClick={handlers.onCreate}
          className="h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {texts.newDocument}
        </button>
      )}
    </>
  );
}

export function QuickChips({
  chips,
  active,
  onToggle,
}: {
  chips: QuickChip[];
  active: string | null;
  onToggle: (id: string | null) => void;
}) {
  if (chips.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          aria-pressed={active === chip.id}
          onClick={() => onToggle(active === chip.id ? null : chip.id)}
          className={cn(
            "rounded-full border px-3 py-1 text-sm",
            active === chip.id
              ? "border-foreground bg-foreground text-background"
              : "border-border bg-card hover:bg-muted",
          )}
        >
          {chip.label}
          {chip.count !== undefined && <span className="ml-1.5 tabular-nums">{chip.count}</span>}
        </button>
      ))}
    </div>
  );
}
