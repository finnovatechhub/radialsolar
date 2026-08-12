import { cn } from "@/lib/utils";

interface RadialEnergyMarkProps {
  size?: number;
  segments?: number;
  /** 0–1. When provided, lights up a fraction of the segments (used as a step/progress indicator). */
  progress?: number;
  spin?: boolean;
  pulse?: boolean;
  className?: string;
}

/**
 * The site's proprietary mark: a radial sunburst of ticks around a core.
 * Doubles as decoration, a scroll-progress indicator, or a stepped loader.
 */
export function RadialEnergyMark({
  size = 64,
  segments = 28,
  progress,
  spin,
  pulse,
  className,
}: RadialEnergyMarkProps) {
  const activeCount =
    progress !== undefined ? Math.round(Math.min(1, Math.max(0, progress)) * segments) : undefined;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn(spin && "animate-spin-slow", pulse && "animate-pulse-slow", className)}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" fill="none" stroke="var(--color-line)" strokeWidth="0.5" />
      {Array.from({ length: segments }).map((_, i) => {
        const angle = (360 / segments) * i;
        const isActive = activeCount === undefined || i < activeCount;
        return (
          <line
            key={i}
            x1="50"
            y1="7"
            x2="50"
            y2="17"
            stroke={isActive ? "var(--color-orange)" : "var(--color-line-strong)"}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity={isActive ? 1 : 0.6}
            transform={`rotate(${angle} 50 50)`}
          />
        );
      })}
      <circle cx="50" cy="50" r="3.5" fill="var(--color-orange)" />
    </svg>
  );
}
