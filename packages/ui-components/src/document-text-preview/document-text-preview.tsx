"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "../lib/utils";
import { type DocumentHighlight, highlightRange } from "./highlight-range";

export type { DocumentHighlight };

export type DocumentTextPreviewTexts = {
  textLabel: string;
  clearHighlight: string;
  loading: string;
  loadError: string;
};

export type DocumentTextPreviewProps = {
  documentId: string;
  fileName: string;
  highlight: DocumentHighlight;
  onClear: () => void;
  loadText: (documentId: string) => Promise<string>;
  describeError?: (error: unknown) => string;
  texts?: Partial<DocumentTextPreviewTexts>;
  className?: string;
};

const DEFAULT_TEXTS: DocumentTextPreviewTexts = {
  textLabel: "Redacted text",
  clearHighlight: "Clear highlight",
  loading: "Loading document…",
  loadError: "The document could not be loaded.",
};

type LoadResult =
  | { documentId: string; status: "ready"; text: string }
  | { documentId: string; status: "error"; error: unknown };

export function DocumentTextPreview({
  documentId,
  fileName,
  highlight,
  onClear,
  loadText,
  describeError,
  texts,
  className,
}: DocumentTextPreviewProps) {
  const t = { ...DEFAULT_TEXTS, ...texts };
  const [result, setResult] = useState<LoadResult | null>(null);
  const loadRef = useRef(loadText);

  useEffect(() => {
    loadRef.current = loadText;
  });

  useEffect(() => {
    let current = true;
    loadRef.current(documentId).then(
      (text) => {
        if (current) setResult({ documentId, status: "ready", text });
      },
      (error: unknown) => {
        if (current) setResult({ documentId, status: "error", error });
      },
    );
    return () => {
      current = false;
    };
  }, [documentId]);

  const state = result && result.documentId === documentId ? result : null;
  const text = state?.status === "ready" ? state.text : undefined;
  const range = useMemo(
    () => (text !== undefined ? highlightRange(text, highlight) : null),
    [text, highlight],
  );
  const markRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (range) markRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [range]);

  return (
    <aside
      className={cn(
        "flex max-h-[calc(100vh-7.5rem)] flex-col overflow-hidden rounded-md border border-border bg-card text-card-foreground",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-muted px-2.5 py-1.5">
        <strong className="min-w-0 flex-1 truncate text-sm">{fileName}</strong>
        <span className="text-xs text-muted-foreground">{t.textLabel}</span>
        {highlight && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-sm border border-transparent px-1.5 py-0.5 text-xs text-muted-foreground hover:border-border hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            ✕ {t.clearHighlight}
          </button>
        )}
      </div>

      {state === null && <div className="p-4 text-sm text-muted-foreground">{t.loading}</div>}
      {state?.status === "error" && (
        <div
          role="alert"
          className="m-2 rounded-sm border border-destructive/30 bg-destructive/10 px-2.5 py-2 text-sm text-destructive"
        >
          {describeError ? describeError(state.error) : t.loadError}
        </div>
      )}
      {text !== undefined && (
        <div className="min-h-0 flex-1 overflow-auto bg-muted p-3">
          <div className="bg-card p-4 text-sm leading-relaxed break-words whitespace-pre-wrap">
            {range ? (
              <>
                {text.slice(0, range.start)}
                <mark
                  ref={markRef}
                  className="bg-warning/30 p-0 text-inherit outline outline-2 outline-warning/50"
                >
                  {text.slice(range.start, range.end)}
                </mark>
                {text.slice(range.end)}
              </>
            ) : (
              text
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
