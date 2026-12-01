"use client";

import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "../lib/utils";

function FilterChips({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  return (
    <ToggleGroupPrimitive.Root
      data-slot="filter-chips"
      className={cn("flex flex-wrap gap-2", className)}
      {...props}
    />
  );
}

type FilterChipProps = React.ComponentProps<typeof ToggleGroupPrimitive.Item> & {
  identity?: string;
  dot?: boolean;
};

function FilterChip({ className, identity, dot = true, children, ...props }: FilterChipProps) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="filter-chip"
      data-identity={identity}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground/80 transition-[transform,border-color,background-color,color] duration-(--duration-press) ease-emphasized outline-none hover:border-input focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-96 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background",
        className,
      )}
      {...props}
    >
      {dot && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-identity" />}
      {children}
    </ToggleGroupPrimitive.Item>
  );
}

export { FilterChips, FilterChip };
export type { FilterChipProps };
