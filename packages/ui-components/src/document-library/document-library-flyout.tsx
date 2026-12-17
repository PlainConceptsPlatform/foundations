"use client";

import { cn } from "../lib/utils";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "../sheet/sheet";
import { DocumentLibrary, type DocumentLibraryProps } from "./document-library";

export type DocumentLibraryFlyoutProps = DocumentLibraryProps & {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  allowed?: boolean;
  side?: "left" | "right";
  widthClassName?: string;
};

export function DocumentLibraryFlyout({
  open,
  onOpenChange,
  title = "Documents",
  description,
  allowed = true,
  side = "right",
  widthClassName = "sm:max-w-5xl",
  className,
  ...library
}: DocumentLibraryFlyoutProps) {
  if (!allowed) return null;
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side={side}
        data-slot="document-library-flyout"
        className={cn("w-[min(96vw,72rem)] gap-0 p-0", widthClassName)}
      >
        <SheetHeader className="border-b border-border pr-12">
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription className={description ? undefined : "sr-only"}>
            {description ?? title}
          </SheetDescription>
        </SheetHeader>
        <div className="min-h-0 flex-1 p-4">
          <DocumentLibrary {...library} className={cn("h-full", className)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
