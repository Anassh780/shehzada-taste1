"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Phase = "visible" | "armed" | "shown";

/**
 * Progressive-enhancement reveal: server-rendered content is always visible.
 * Only elements that mount below the fold are briefly hidden in the browser,
 * then transitioned in with transform and opacity when they enter view.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("visible");

  useEffect(() => {
    const node = ref.current;
    if (!node || reduceMotion) return;

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return;

    setPhase("armed");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduceMotion]);

  const style =
    phase === "armed"
      ? { opacity: 0, transform: `translateY(${y}px)` }
      : phase === "shown"
        ? {
            opacity: 1,
            transform: "translateY(0)",
            transition: `opacity 520ms var(--ease-out-soft) ${delay}s, transform 520ms var(--ease-out-soft) ${delay}s`,
          }
        : undefined;

  return (
    <div id={id} ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
