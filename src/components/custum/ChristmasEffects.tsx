"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

// Deterministic positions keep the animation consistent between renders and devices.
// Snow particles use the whole public page as their travel area, not just the viewport.
const SNOWFLAKES = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 37 + 4) % 100}%`,
  size: `${8 + ((index * 3) % 14)}px`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (14 + ((index * 11) % 35))}px`,
  opacity: `${0.34 + ((index % 5) * 0.075)}`,
  // Negative delays distribute flakes throughout the page from the first render.
  phase: ((index * 17) % 100) / 100,
  speed: 0.84 + (((index * 11) % 31) / 100),
  symbol: index % 5 === 0 ? "✧" : index % 7 === 0 ? "❅" : "❄",
}));

const TWINKLES = [
  { left: "7%", top: "8%", delay: "-1.4s", size: "14px" },
  { left: "19%", top: "24%", delay: "-3.2s", size: "11px" },
  { left: "31%", top: "12%", delay: "-2.1s", size: "16px" },
  { left: "48%", top: "52%", delay: "-4.6s", size: "12px" },
  { left: "63%", top: "37%", delay: "-0.8s", size: "15px" },
  { left: "77%", top: "68%", delay: "-3.7s", size: "11px" },
  { left: "88%", top: "17%", delay: "-2.8s", size: "16px" },
  { left: "95%", top: "86%", delay: "-1.9s", size: "12px" },
];

export function isChristmasPeriod(date: Date): boolean {
  // Uses the visitor's local calendar: active from Dec 1 through Dec 31.
  // The layout rechecks this value on focus, visibility changes and every minute.
  return date.getMonth() === 11;
}

type ChristmasEffectsProps = Readonly<{ active: boolean }>;

export default function ChristmasEffects({ active }: ChristmasEffectsProps) {
  const [pageHeight, setPageHeight] = useState(0);

  useEffect(() => {
    if (!active) return;

    const updatePageHeight = () => {
      const nextHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body?.scrollHeight ?? 0,
        window.innerHeight,
      );
      setPageHeight((currentHeight) =>
        currentHeight === nextHeight ? currentHeight : nextHeight,
      );
    };

    updatePageHeight();
    window.addEventListener("resize", updatePageHeight);

    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(updatePageHeight)
      : null;

    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
      if (document.body) resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener("resize", updatePageHeight);
      resizeObserver?.disconnect();
    };
  }, [active]);

  if (!active) return null;

  // About 90 vertical pixels per second keeps the snow natural on both short
  // and long pages. The limits prevent extremely slow or fast animations.
  const baseDuration = Math.max(35, Math.min(120, Math.round((pageHeight || 3600) / 90)));

  return (
    <div className="fiadec-christmas-effects" aria-hidden="true">
      <span className="fiadec-christmas-glow fiadec-christmas-glow--left" />
      <span className="fiadec-christmas-glow fiadec-christmas-glow--right" />

      {TWINKLES.map((twinkle, index) => {
        const style = {
          left: twinkle.left,
          top: twinkle.top,
          animationDelay: twinkle.delay,
          fontSize: twinkle.size,
        } as CSSProperties;

        return (
          <span className="fiadec-christmas-twinkle" style={style} key={`twinkle-${index}`}>
            ✦
          </span>
        );
      })}

      {SNOWFLAKES.map((flake, index) => {
        const durationSeconds = baseDuration * flake.speed;
        const style = {
          left: flake.left,
          animationDelay: `-${(durationSeconds * flake.phase).toFixed(1)}s`,
          animationDuration: `${durationSeconds.toFixed(1)}s`,
          fontSize: flake.size,
          "--snow-drift": flake.drift,
          "--snow-opacity": flake.opacity,
        } as CSSProperties;

        return (
          <span className="fiadec-snowflake" style={style} key={`snow-${index}`}>
            {flake.symbol}
          </span>
        );
      })}
    </div>
  );
}
