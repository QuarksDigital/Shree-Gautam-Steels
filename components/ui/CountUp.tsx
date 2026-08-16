"use client";

import { useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
  /** Render without thousands separators -use for years (1981, not 1,981). */
  plain?: boolean;
}

/**
 * Counts up to `to` once the element scrolls into view.
 *
 * The final number is what renders on the server, so crawlers and no-JS
 * visitors read the real figure instead of a placeholder zero. The count-up is
 * a purely visual enhancement driven through the DOM node rather than React
 * state -no re-render per animation frame, and no setState inside an effect.
 */
export default function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 1800,
  className = "",
  plain = false,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const numberEl = numberRef.current;
    if (!el || !numberEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const format = (n: number) =>
      plain ? String(n) : n.toLocaleString("en-IN");

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);

        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          numberEl.textContent = format(Math.round(eased * to));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        // Start from zero only once we know the animation will actually run.
        numberEl.textContent = format(0);
        frame = requestAnimationFrame(tick);
      });
    });

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, duration, plain]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span ref={numberRef}>
        {plain ? String(to) : to.toLocaleString("en-IN")}
      </span>
      {suffix}
    </span>
  );
}
