"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Counter({
  value,
  format,
  duration = 1,
  className,
}: {
  value: number;
  format?: (value: number) => string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(0);
  const formatter = format ?? ((v: number) => Math.round(v).toLocaleString("pt-BR"));

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      if (ref.current) ref.current.textContent = formatter(value);
      return;
    }
    const controls = animate(motionValue, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = formatter(latest);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={cn(className)}>
      {formatter(0)}
    </span>
  );
}
