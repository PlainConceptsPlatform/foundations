import type * as React from "react";

import { cn } from "../lib/utils";
import { ringGeometry } from "./ring-geometry";

type ProgressRingProps = Omit<React.ComponentProps<"svg">, "children"> & {
  value: number;
  size?: number;
  thickness?: number;
  label: string;
  children?: React.ReactNode;
};

function ProgressRing({
  value,
  size = 84,
  thickness = 8,
  label,
  className,
  children,
  ...props
}: ProgressRingProps) {
  const { radius, circumference, dashOffset, percent } = ringGeometry(value, size, thickness);
  const center = size / 2;
  return (
    <svg
      role="img"
      aria-label={label}
      data-slot="progress-ring"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={cn("shrink-0", className)}
      {...props}
    >
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        strokeWidth={thickness}
        className="stroke-current opacity-20"
      />
      <circle
        data-slot="progress-ring-indicator"
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        strokeWidth={thickness}
        strokeLinecap={percent > 0 ? "round" : "butt"}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${center} ${center})`}
        className="animate-ring stroke-identity"
        style={{ "--ring-circumference": circumference } as React.CSSProperties}
      />
      <text
        x="50%"
        y="50%"
        dominantBaseline="central"
        textAnchor="middle"
        className="fill-current font-bold"
        style={{ fontSize: size * 0.23 }}
      >
        {children ?? `${Math.round(percent)}%`}
      </text>
    </svg>
  );
}

export { ProgressRing, ringGeometry };
export type { ProgressRingProps };
