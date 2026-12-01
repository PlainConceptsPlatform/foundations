"use client";

import { FilterChip, FilterChips } from "@plainconceptsplatform/ui-components/filter-chips";
import { useState } from "react";

const categories = [
  { value: "ai", label: "AI Engineering", identity: "violet" },
  { value: "backend", label: "Backend", identity: "blue" },
  { value: "frontend", label: "Frontend", identity: "pink" },
  { value: "devops", label: "DevOps", identity: "teal" },
];

export function FilterChipsDemo() {
  const [value, setValue] = useState("all");
  return (
    <div data-surface="expressive" className="rounded-lg p-6">
      <FilterChips
        type="single"
        aria-label="Category"
        value={value}
        onValueChange={(next) => setValue(next || "all")}
      >
        <FilterChip value="all">All</FilterChip>
        {categories.map((c) => (
          <FilterChip key={c.value} value={c.value} identity={c.identity}>
            {c.label}
          </FilterChip>
        ))}
      </FilterChips>
    </div>
  );
}
