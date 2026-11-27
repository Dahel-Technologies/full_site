"use client";

import React from "react";
import { motion } from "framer-motion";

export interface FoldSegment {
  text: string;
  className?: string;
}

interface FoldTextProps {
  segments: FoldSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}

/**
 * 3D paper-unfolding text animation inspired by React Bits Fold Text.
 * Unfolds words along a 3D horizontal crease hinge (perspective + rotateX).
 */
export default function FoldText({
  segments,
  className = "",
  delay = 0.08,
  stagger = 0.055,
  duration = 0.72,
}: FoldTextProps) {
  const tokens: { word: string; className?: string; index: number }[] = [];
  let runningIndex = 0;

  for (const seg of segments) {
    const words = seg.text.trim().split(/\s+/);
    for (const word of words) {
      if (word.length > 0) {
        tokens.push({
          word,
          className: seg.className,
          index: runningIndex++,
        });
      }
    }
  }

  const fullText = tokens.map((t) => t.word).join(" ");

  return (
    <span
      className={`inline-flex flex-wrap justify-center gap-x-[0.26em] gap-y-[0.06em] ${className}`}
      style={{ perspective: "1000px" }}
      aria-label={fullText}
    >
      {tokens.map((token) => (
        <span
          key={`${token.word}-${token.index}`}
          aria-hidden="true"
          className="inline-block overflow-hidden py-[0.06em]"
          style={{ perspective: "900px" }}
        >
          <motion.span
            initial={{
              rotateX: -92,
              y: "28%",
              opacity: 0,
            }}
            animate={{
              rotateX: 0,
              y: "0%",
              opacity: 1,
            }}
            transition={{
              duration,
              delay: delay + token.index * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
              rotateX: -14,
              transition: { duration: 0.25, ease: "easeOut" },
            }}
            style={{
              transformOrigin: "50% 100%",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              display: "inline-block",
              willChange: "transform, opacity",
            }}
            className={token.className}
          >
            {token.word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
