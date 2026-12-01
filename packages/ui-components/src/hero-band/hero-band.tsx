import { type VariantProps, cva } from "class-variance-authority";
import type * as React from "react";

import { cn } from "../lib/utils";

const heroBandVariants = cva(
  "group/hero relative isolate flex flex-wrap items-center gap-6 overflow-hidden rounded-band px-7 py-6 sm:px-8",
  {
    variants: {
      tone: {
        inverse: "bg-inverse text-inverse-foreground",
        identity: "bg-identity text-identity-on-solid",
      },
    },
    defaultVariants: { tone: "inverse" },
  },
);

function HeroBand({
  className,
  tone,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof heroBandVariants>) {
  return (
    <section
      data-slot="hero-band"
      data-tone={tone ?? "inverse"}
      className={cn(heroBandVariants({ tone }), className)}
      {...props}
    />
  );
}

function HeroBandContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hero-band-content"
      className={cn("flex min-w-0 flex-[1_1_20rem] flex-col gap-1.5", className)}
      {...props}
    />
  );
}

function HeroBandEyebrow({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="hero-band-eyebrow"
      className={cn("text-xs font-semibold tracking-widest uppercase opacity-80", className)}
      {...props}
    />
  );
}

function HeroBandTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="hero-band-title"
      className={cn("m-0 text-[1.625rem] leading-tight font-bold tracking-tight", className)}
      {...props}
    />
  );
}

function HeroBandDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="hero-band-description"
      className={cn(
        "m-0 text-[0.9375rem] group-data-[tone=inverse]/hero:text-inverse-muted-foreground opacity-90",
        className,
      )}
      {...props}
    />
  );
}

function HeroBandAside({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="hero-band-aside"
      className={cn("flex flex-wrap items-center gap-4", className)}
      {...props}
    />
  );
}

function HeroBandWatermark({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      data-slot="hero-band-watermark"
      className={cn(
        "pointer-events-none absolute -top-12 right-1/4 -z-10 text-[18.75rem] leading-none font-bold tracking-tighter opacity-15 select-none",
        className,
      )}
      {...props}
    />
  );
}

export {
  HeroBand,
  HeroBandContent,
  HeroBandEyebrow,
  HeroBandTitle,
  HeroBandDescription,
  HeroBandAside,
  HeroBandWatermark,
  heroBandVariants,
};
