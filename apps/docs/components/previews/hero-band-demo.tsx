import { Button } from "@plainconceptsplatform/ui-components/button";
import {
  HeroBand,
  HeroBandAside,
  HeroBandContent,
  HeroBandDescription,
  HeroBandEyebrow,
  HeroBandTitle,
  HeroBandWatermark,
} from "@plainconceptsplatform/ui-components/hero-band";
import { ProgressRing } from "@plainconceptsplatform/ui-components/progress-ring";

export function HeroBandDemo() {
  return (
    <div data-surface="expressive" className="flex flex-col gap-6 rounded-lg p-6">
      <HeroBand aria-label="Continue where you left off">
        <ProgressRing value={60} label="60 percent done" />
        <HeroBandContent>
          <HeroBandEyebrow>Continue where you left off</HeroBandEyebrow>
          <HeroBandTitle>Level 2 · Infrastructure</HeroBandTitle>
          <HeroBandDescription>Step 4 of 5 is next · 4 resources left</HeroBandDescription>
        </HeroBandContent>
        <Button className="bg-inverse-foreground text-inverse hover:bg-inverse-foreground/90">
          Continue
        </Button>
      </HeroBand>
      <HeroBand tone="identity" data-identity="violet">
        <HeroBandWatermark>2</HeroBandWatermark>
        <HeroBandContent>
          <HeroBandEyebrow>AI Engineering · Level 2</HeroBandEyebrow>
          <HeroBandTitle>Infrastructure</HeroBandTitle>
          <HeroBandDescription>5 steps · 10 resources · 3 of 5 steps done</HeroBandDescription>
        </HeroBandContent>
        <HeroBandAside>
          <ProgressRing
            value={60}
            size={112}
            thickness={10}
            label="60 percent done"
            className="[&_[data-slot=progress-ring-indicator]]:stroke-identity-on-solid"
          />
        </HeroBandAside>
      </HeroBand>
    </div>
  );
}
