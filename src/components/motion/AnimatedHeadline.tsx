"use client";

import type { ElementType } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

const wordVariants: Variants = {
  hidden: { y: "115%" },
  visible: { y: "0%" },
};

export function AnimatedHeadline({
  lines,
  as: Tag = "h2",
  className,
  lineClassName,
  delay = 0,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  lineClassName?: string | string[];
  delay?: number;
}) {
  const reduce = useReducedMotion();

  const linesWords = lines.map((line) => line.split(" "));
  const lineStartIndices = linesWords.reduce<number[]>((acc, words, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + linesWords[i - 1].length);
    return acc;
  }, []);

  return (
    <Tag className={className}>
      {linesWords.map((words, li) => {
        const currentLineClassName = Array.isArray(lineClassName)
          ? lineClassName[li]
          : lineClassName;
        const lineStartIndex = lineStartIndices[li];

        const children: React.ReactNode[] = [];
        words.forEach((word, wi) => {
          const globalIndex = lineStartIndex + wi;
          children.push(
            // Plain (non-motion) mask — purely a clipping box, never itself
            // observed or transformed. The line above is what's observed;
            // this word inherits its hidden/visible state via variants.
            <span
              key={`w-${wi}`}
              className="inline-block overflow-hidden pb-[0.1em] pt-[0.18em] align-bottom"
            >
              <motion.span
                className="inline-block will-change-transform"
                variants={wordVariants}
                transition={{
                  duration: 0.75,
                  delay: reduce ? 0 : delay + globalIndex * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            </span>
          );
          // Kept as a plain text node between word boxes (not nested inside one) —
          // a space at the very end of an isolated inline-block's own content gets
          // trimmed to zero width by normal whitespace collapsing.
          if (wi < words.length - 1) children.push(" ");
        });

        return (
          // One observer per LINE (not per word — a word-level observer proved
          // unreliable: dozens of independent IntersectionObservers per headline
          // occasionally failed to fire for individual words). This element
          // itself is never transformed, so it stays a valid intersection
          // target; its words inherit "visible" through variant propagation.
          <motion.span
            key={li}
            className={cn("block", currentLineClassName)}
            initial={reduce ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {children}
          </motion.span>
        );
      })}
    </Tag>
  );
}
