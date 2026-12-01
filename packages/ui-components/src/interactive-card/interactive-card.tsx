"use client";

import { Slot } from "radix-ui";
import type * as React from "react";

import { cn } from "../lib/utils";

type InteractiveCardProps = React.ComponentProps<"div"> & {
  asChild?: boolean;
  index?: number;
};

function InteractiveCard({
  className,
  asChild = false,
  index,
  style,
  ...props
}: InteractiveCardProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="interactive-card"
      className={cn(
        "relative isolate flex animate-rise flex-col overflow-visible rounded-card border border-border bg-card text-card-foreground outline-none",
        "transition-transform duration-(--duration-hover) ease-emphasized hover:-translate-y-1 active:translate-y-[-1px] active:scale-[.985]",
        "after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] after:opacity-0 after:shadow-lift after:transition-opacity after:duration-(--duration-hover) hover:after:opacity-100",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      style={
        index === undefined
          ? style
          : ({ ...style, "--stagger": Math.min(index, 6) } as React.CSSProperties)
      }
      {...props}
    />
  );
}

export { InteractiveCard };
export type { InteractiveCardProps };
