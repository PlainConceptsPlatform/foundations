"use client";

import { DocumentTextPreview } from "@plainconceptsplatform/ui-components/document-text-preview";
import * as React from "react";

const TEXT =
  "SERVICES AGREEMENT\n\nSection 7.2 Notice. The supplier must tell the customer within 24 hours if personal data is lost. The notice must name the data and the systems that it touches.\n\nSection 7.3 Costs. Each party bears its own costs.";

export function DocumentTextPreviewDemo() {
  const [highlight, setHighlight] = React.useState<{ clauseRef: string } | null>({
    clauseRef: "Section 7.2",
  });
  const loadText = React.useCallback(() => Promise.resolve(TEXT), []);

  return (
    <div className="w-full max-w-xl">
      <DocumentTextPreview
        documentId="demo"
        fileName="services-agreement.docx"
        highlight={highlight}
        onClear={() => setHighlight(null)}
        loadText={loadText}
      />
    </div>
  );
}
