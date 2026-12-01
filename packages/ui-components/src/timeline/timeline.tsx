import { Check } from "lucide-react";
import type * as React from "react";

import { cn } from "../lib/utils";

type TimelineStatus = "done" | "current" | "upcoming";

function Timeline({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="timeline"
      className={cn("m-0 flex list-none flex-col p-0", className)}
      {...props}
    />
  );
}

type TimelineItemProps = React.ComponentProps<"li"> & {
  status: TimelineStatus;
  marker?: React.ReactNode;
  last?: boolean;
};

function TimelineItem({
  className,
  status,
  marker,
  last = false,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li
      data-slot="timeline-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn("flex animate-rise gap-4", className)}
      {...props}
    >
      <div className="flex w-9 flex-none flex-col items-center">
        <span
          data-slot="timeline-indicator"
          className={cn(
            "flex size-9 flex-none items-center justify-center rounded-full text-sm font-semibold",
            status === "done" && "bg-success text-success-foreground",
            status === "current" &&
              "bg-identity text-identity-on-solid ring-[5px] ring-identity-tint",
            status === "upcoming" && "border-2 border-border bg-card text-muted-foreground",
          )}
        >
          {status === "done" ? (
            <Check aria-hidden="true" className="size-4" strokeWidth={3} />
          ) : (
            marker
          )}
        </span>
        {!last && (
          <span
            aria-hidden="true"
            className={cn(
              "my-1 min-h-3.5 w-0.5 flex-1",
              status === "done" ? "bg-success" : "bg-border",
            )}
          />
        )}
      </div>
      <div data-slot="timeline-content" className="min-w-0 flex-1 pb-3.5">
        {children}
      </div>
    </li>
  );
}

export { Timeline, TimelineItem };
export type { TimelineItemProps, TimelineStatus };
