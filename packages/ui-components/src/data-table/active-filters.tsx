"use client";

import type { ComponentType, ReactNode } from "react";
import type { DataTableFilterTexts } from "./filter-popover";
import type { ColumnFilters, FilterOption } from "./filter-state";

export function ActiveFilters({
  keys,
  filters,
  labelOf,
  optionsOf,
  onRemove,
  onClearAll,
  Button,
  IconX,
  texts,
}: {
  keys: string[];
  filters: ColumnFilters;
  labelOf: (key: string) => string;
  optionsOf: (key: string) => FilterOption[];
  onRemove: (key: string) => void;
  onClearAll: () => void;
  Button: ComponentType<{
    children?: ReactNode;
    variant?: string;
    size?: string;
    onClick?: () => void;
    "aria-label"?: string;
  }>;
  IconX: ComponentType<{ className?: string }>;
  texts: DataTableFilterTexts;
}) {
  if (keys.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      {keys.map((key) => {
        const names = new Map(optionsOf(key).map((o) => [o.value, o.label]));
        const values = (filters[key] ?? []).map((v) => names.get(v) ?? v).join(", ");
        const label = labelOf(key);
        return (
          <span
            key={key}
            className="inline-flex max-w-full items-center gap-1 rounded-md bg-secondary px-2 py-0.5 font-medium"
          >
            <span className="truncate">
              {label}: <span className="font-normal">{values}</span>
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              onClick={() => onRemove(key)}
              aria-label={texts.removeFilter(label)}
            >
              <IconX className="size-3" />
            </Button>
          </span>
        );
      })}
      <Button variant="ghost" size="xs" onClick={onClearAll}>
        {texts.clearFilters}
      </Button>
    </div>
  );
}
