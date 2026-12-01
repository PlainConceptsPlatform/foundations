"use client";

import { type VariantProps, cva } from "class-variance-authority";
import { Progress as ProgressPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "../lib/utils";

const indicatorVariants = cva("h-full w-full flex-1 transition-all", {
  variants: {
    tone: {
      default: "bg-primary",
      identity: "bg-identity",
      success: "bg-success",
    },
  },
  defaultVariants: { tone: "default" },
});

type ProgressProps = React.ComponentProps<typeof ProgressPrimitive.Root> &
  VariantProps<typeof indicatorVariants> & {
    marker?: number;
    markerLabel?: string;
  };

function clampPercent(value: number | null | undefined) {
  return Math.min(100, Math.max(0, value ?? 0));
}

function Progress({ className, value, tone, marker, markerLabel, ...props }: ProgressProps) {
  const bar = (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative h-2 w-full overflow-hidden rounded-full bg-primary/20",
        tone === "identity" && "bg-identity-tint",
        tone === "success" && "bg-success/20",
        className,
      )}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(indicatorVariants({ tone }), tone && "animate-fill")}
        style={{ transform: `translateX(-${100 - clampPercent(value)}%)` }}
      />
    </ProgressPrimitive.Root>
  );

  if (marker === undefined) return bar;

  return (
    <div data-slot="progress-with-marker" className="relative w-full">
      {bar}
      <span
        data-slot="progress-marker"
        role="img"
        aria-label={markerLabel}
        title={markerLabel}
        className="absolute -top-1 -bottom-1 w-0.75 -translate-x-1/2 rounded-sm bg-foreground"
        style={{ left: `${clampPercent(marker)}%` }}
      />
    </div>
  );
}

export { Progress };
export type { ProgressProps };
