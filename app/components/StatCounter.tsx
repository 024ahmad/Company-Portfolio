"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  suffix?: string;
  label: string;
  duration?: number; // ms
};

/**
 * Scroll-triggered count-up. Uses a single IntersectionObserver per instance
 * (no external library) and `requestAnimationFrame` for the tween — so the
 * animation stays smooth and stops as soon as the value is reached.
 *
 * Respects `prefers-reduced-motion`: jumps straight to the final value.
 */
export default function StatCounter({
  value,
  suffix = "",
  label,
  duration = 1400,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReducedMotion) {
        setDisplay(value);
        return;
      }

      const startTime = performance.now();
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        // easeOutCubic — quick rise, soft settle
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplay(Math.round(eased * value));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start();
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.4 }
    );
    io.observe(node);

    return () => io.disconnect();
  }, [value, duration]);

  return (
    <div ref={ref} className="glass rounded-2xl p-5">
      <div className="text-3xl font-extrabold text-ai-gradient tabular-nums">
        {display}
        {suffix}
      </div>
      <div className="text-xs uppercase tracking-wider text-zinc-500 mt-1">
        {label}
      </div>
    </div>
  );
}

/** Variant for non-numeric values like "24/7" — no animation, same look. */
export function StatStatic({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="text-3xl font-extrabold text-ai-gradient tabular-nums">
        {value}
      </div>
      <div className="text-xs uppercase tracking-wider text-zinc-500 mt-1">
        {label}
      </div>
    </div>
  );
}
