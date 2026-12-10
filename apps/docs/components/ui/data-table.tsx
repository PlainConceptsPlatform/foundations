"use client";

import {
  type DataTableColumn,
  type DataTableIcons,
  type DataTableSlots,
  type DataTableTexts,
  DataTable as PackageDataTable,
} from "@plainconceptsplatform/ui-components/data-table";
import { ArrowDown, ArrowUp, ChevronDown, ChevronRight, Columns3, Filter, X } from "lucide-react";

import { Button } from "@plainconceptsplatform/ui-components/button";
import { Checkbox } from "@plainconceptsplatform/ui-components/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@plainconceptsplatform/ui-components/dropdown-menu";
import { Input } from "@plainconceptsplatform/ui-components/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@plainconceptsplatform/ui-components/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@plainconceptsplatform/ui-components/table";

// Pre-wired slots for the Foundations docs app.
// Cast is safe: shadcn components accept a superset of the minimal prop types.
const slots = {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Button,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Checkbox,
  Input,
} as DataTableSlots;

// English texts (the docs site is English-only).
const texts: DataTableTexts = {
  dragToGroup: "Drag a column header here to group by that column",
  groupedBy: "Grouped by",
  stopGrouping: (label) => `Stop grouping ${label}`,
  clear: "Clear",
  columnsCount: (v, t) => `Columns (${v}/${t})`,
  toggleColumns: "Toggle columns",
  noRecords: "No records",
  dragReorderOrGroup: "Drag to reorder or group",
  dragReorder: "Drag to reorder",
  columnGrouping: "Column grouping",
  resizeColumn: "Drag to resize column",
};

// Lucide icon adapters.
const icons: DataTableIcons = {
  IconSortAscending: ({ className }) => <ArrowUp className={className} />,
  IconSortDescending: ({ className }) => <ArrowDown className={className} />,
  IconChevronRight: ({ size }) => <ChevronRight size={size} />,
  IconChevronDown: ({ size }) => <ChevronDown size={size} />,
  IconColumns: ({ className }) => <Columns3 className={className} />,
  IconX: ({ className }) => <X className={className} />,
  IconFilter: ({ className }) => <Filter className={className} />,
};

// Re-export the types so consuming code can import from here.
export type {
  ColumnFilters,
  DataTableColumn,
  SortOrder,
  SortState,
} from "@plainconceptsplatform/ui-components/data-table";

type DataTableWrapperProps<T> = Omit<
  Parameters<typeof PackageDataTable<T>>[0],
  "slots" | "texts" | "icons"
>;

/**
 * Foundations DataTable - a thin wrapper around the package component
 * with all shadcn/lucide/i18n slots pre-wired.
 */
export function DataTable<T>(props: DataTableWrapperProps<T>) {
  return <PackageDataTable<T> {...props} slots={slots} texts={texts} icons={icons} />;
}
