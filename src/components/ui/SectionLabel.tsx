import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  align = "left",
  className,
}: {
  index?: string;
  children: React.ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-muted",
        align === "center" && "justify-center",
        className
      )}
    >
      <span className="h-px w-8 bg-orange" aria-hidden="true" />
      {index && <span className="text-orange">{index}</span>}
      <span>{children}</span>
    </div>
  );
}
