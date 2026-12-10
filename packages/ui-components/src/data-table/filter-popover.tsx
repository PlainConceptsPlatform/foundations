"use client";

import type { ComponentType, ReactNode } from "react";
import { useMemo, useState } from "react";
import { cn } from "../lib/utils";
import type { FilterOption } from "./filter-state";

const SEARCH_THRESHOLD = 8;

export type DataTableFilterSlots = {
  Popover: ComponentType<{
    children?: ReactNode;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
  }>;
  PopoverTrigger: ComponentType<{ children?: ReactNode; asChild?: boolean }>;
  PopoverContent: ComponentType<{ children?: ReactNode; align?: string; className?: string }>;
  Checkbox: ComponentType<{
    id?: string;
    checked?: boolean;
    onCheckedChange?: (checked: boolean | "indeterminate") => void;
  }>;
  Input: ComponentType<{
    value?: string;
    placeholder?: string;
    className?: string;
    "aria-label"?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  }>;
};

export type DataTableFilterTexts = {
  filterColumn: (label: string) => string;
  searchOptions: string;
  noOptions: string;
  apply: string;
  clear: string;
  clearFilters: string;
  removeFilter: (label: string) => string;
};

export const defaultFilterTexts: DataTableFilterTexts = {
  filterColumn: (label) => `Filter ${label}`,
  searchOptions: "Search",
  noOptions: "No options",
  apply: "Apply",
  clear: "Clear",
  clearFilters: "Clear filters",
  removeFilter: (label) => `Remove the ${label} filter`,
};

type ButtonSlot = ComponentType<{
  children?: ReactNode;
  variant?: string;
  size?: string;
  onClick?: () => void;
  className?: string;
  "aria-label"?: string;
}>;

export function FilterPopover({
  columnKey,
  label,
  options,
  selected,
  onApply,
  slots,
  Button,
  texts,
  IconFilter,
}: {
  columnKey: string;
  label: string;
  options: FilterOption[];
  selected: string[];
  onApply: (values: string[]) => void;
  slots: DataTableFilterSlots;
  Button: ButtonSlot;
  texts: DataTableFilterTexts;
  IconFilter: ComponentType<{ className?: string }>;
}) {
  const { Popover, PopoverTrigger, PopoverContent, Checkbox, Input } = slots;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const active = selected.length > 0;

  const shown = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return q ? options.filter((o) => o.label.toLocaleLowerCase().includes(q)) : options;
  }, [options, query]);

  const onOpenChange = (next: boolean) => {
    if (next) {
      setDraft(new Set(selected));
      setQuery("");
    }
    setOpen(next);
  };

  const toggle = (value: string) =>
    setDraft((prev) => {
      const n = new Set(prev);
      if (n.has(value)) n.delete(value);
      else n.add(value);
      return n;
    });

  const commit = (values: string[]) => {
    onApply(values);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          draggable={false}
          aria-label={texts.filterColumn(label)}
          aria-haspopup="dialog"
          data-active={active || undefined}
          onClick={(e) => e.stopPropagation()}
          className={cn(
            "inline-flex shrink-0 items-center rounded-sm border-0 bg-transparent p-0.5 transition-colors motion-reduce:transition-none hover:text-foreground",
            active ? "text-primary" : "text-muted-foreground/50",
          )}
        >
          <IconFilter className="size-4" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="flex w-64 flex-col gap-2 p-2">
        {options.length > SEARCH_THRESHOLD && (
          <Input
            value={query}
            placeholder={texts.searchOptions}
            aria-label={texts.searchOptions}
            className="h-8"
            onChange={(e) => setQuery(e.target.value)}
          />
        )}
        <ul className="flex max-h-64 flex-col gap-0.5 overflow-y-auto">
          {shown.map((o) => {
            const id = `dt-filter-${columnKey}-${o.value}`;
            return (
              <li key={o.value}>
                <label
                  htmlFor={id}
                  className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent"
                >
                  <Checkbox
                    id={id}
                    checked={draft.has(o.value)}
                    onCheckedChange={() => toggle(o.value)}
                  />
                  <span className="truncate">{o.label}</span>
                </label>
              </li>
            );
          })}
          {shown.length === 0 && (
            <li className="px-2 py-1.5 text-sm text-muted-foreground">{texts.noOptions}</li>
          )}
        </ul>
        <div className="flex justify-end gap-2 border-t border-border pt-2">
          <Button variant="outline" size="sm" onClick={() => commit([])}>
            {texts.clear}
          </Button>
          <Button
            size="sm"
            onClick={() => commit(options.map((o) => o.value).filter((v) => draft.has(v)))}
          >
            {texts.apply}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
