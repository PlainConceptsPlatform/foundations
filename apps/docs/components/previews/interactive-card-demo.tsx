import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupSlot,
} from "@plainconceptsplatform/ui-components/avatar";
import { InteractiveCard } from "@plainconceptsplatform/ui-components/interactive-card";
import { Progress } from "@plainconceptsplatform/ui-components/progress";

const paths = [
  { level: "1", name: "Prompting", done: 100 },
  { level: "2", name: "Infrastructure", done: 60 },
  { level: "3", name: "Autonomous workflows", done: 0 },
];

export function InteractiveCardDemo() {
  return (
    <div
      data-surface="expressive"
      data-identity="violet"
      className="grid gap-5 rounded-lg p-6 sm:grid-cols-3"
    >
      {paths.map((path, i) => (
        <InteractiveCard key={path.name} asChild index={i}>
          <a href="#paths" className="overflow-hidden">
            <div className="flex h-24 items-end bg-identity-tint px-4 text-identity-ink">
              <span className="text-6xl leading-none font-bold tracking-tight">{path.level}</span>
            </div>
            <div className="flex flex-col gap-3 p-4">
              <span className="text-lg font-semibold">{path.name}</span>
              <Progress
                tone="identity"
                value={path.done}
                marker={70}
                markerLabel="Role needs 70%"
              />
              <AvatarGroup>
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>GH</AvatarFallback>
                </Avatar>
                <AvatarGroupSlot />
              </AvatarGroup>
            </div>
          </a>
        </InteractiveCard>
      ))}
    </div>
  );
}
