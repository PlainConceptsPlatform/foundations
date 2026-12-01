import { Timeline, TimelineItem } from "@plainconceptsplatform/ui-components/timeline";

const steps = [
  { name: "Set up the environment", status: "done" },
  { name: "Run the first pipeline", status: "done" },
  { name: "Add observability", status: "current" },
  { name: "Ship to production", status: "upcoming" },
] as const;

export function TimelineDemo() {
  return (
    <div data-surface="expressive" data-identity="violet" className="rounded-lg p-6">
      <Timeline aria-label="Steps">
        {steps.map((step, i) => (
          <TimelineItem
            key={step.name}
            status={step.status}
            marker={i + 1}
            last={i === steps.length - 1}
          >
            <div className="rounded-card border border-border bg-card px-5 py-4">
              <span className="text-xs font-semibold text-muted-foreground">Step {i + 1}</span>
              <p className="m-0 font-semibold">{step.name}</p>
            </div>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
