import { ProgressRing } from "@plainconceptsplatform/ui-components/progress-ring";

export function ProgressRingDemo() {
  return (
    <div data-surface="expressive" className="flex flex-wrap items-center gap-6 rounded-lg p-6">
      <ProgressRing value={25} label="25 percent done" />
      <div data-identity="violet">
        <ProgressRing value={60} label="60 percent done" />
      </div>
      <div data-identity="green">
        <ProgressRing value={100} size={112} thickness={10} label="Done" />
      </div>
    </div>
  );
}
