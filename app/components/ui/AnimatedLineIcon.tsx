"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./AnimatedLineIcon.module.css";

export interface AnimatedLineIconProps {
  children: ReactNode;
  /** Optional stagger delay in ms (recommended 80–100 ms per card in a row). */
  delayMs?: number;
  /** Stroke drawing duration in ms. Defaults to 1500. */
  durationMs?: number;
  /** Force subtle fade+translateY entrance instead of stroke drawing. */
  variant?: "auto" | "fade";
  /** Optional className for sizing/layout alignment (e.g., "w-full h-full" or "mt-1"). */
  className?: string;
}

const STROKE_SELECTOR = "path, line, polyline, circle, rect, polygon, ellipse";

function prepareDrawableShapes(svg: SVGSVGElement): number {
  const shapes = svg.querySelectorAll<SVGGeometryElement>(STROKE_SELECTOR);
  let count = 0;

  shapes.forEach((shape) => {
    // Preserve custom dashed strokes (e.g. strokeDasharray="4 4") without overwriting them.
    if (shape.hasAttribute("stroke-dasharray")) {
      return;
    }

    const strokeAttr = shape.getAttribute("stroke");
    const svgStrokeAttr = svg.getAttribute("stroke");
    const hasExplicitNoStroke = strokeAttr === "none";
    const inheritsStroke = !strokeAttr && Boolean(svgStrokeAttr && svgStrokeAttr !== "none");

    if (hasExplicitNoStroke) {
      return;
    }

    if (!strokeAttr && !inheritsStroke) {
      const computedStroke = window.getComputedStyle(shape).stroke;
      if (!computedStroke || computedStroke === "none") {
        return;
      }
    }

    try {
      shape.setAttribute("pathLength", "1");
      shape.setAttribute("data-line-draw", "true");
      count += 1;
    } catch {
      // Fallback safely if an SVG shape cannot accept pathLength.
    }
  });

  return count;
}

export default function AnimatedLineIcon({
  children,
  delayMs = 0,
  durationMs = 1500,
  variant = "auto",
  className,
}: AnimatedLineIconProps) {
  const wrapperRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // If the icon is already within the viewport at hydration, keep it visible without flashing.
    if (el.getBoundingClientRect().top < window.innerHeight) {
      el.dataset.animState = "done";
      return;
    }

    const svg = el.querySelector("svg");
    let mode: "draw" | "fade" = "fade";

    if (variant !== "fade" && svg instanceof SVGSVGElement) {
      const preparedCount = prepareDrawableShapes(svg);
      if (preparedCount > 0) {
        mode = "draw";
      }
    }

    el.dataset.animMode = mode;
    el.dataset.animState = "ready";

    let rafId1 = 0;
    let rafId2 = 0;
    let doneTimer: ReturnType<typeof setTimeout> | undefined;

    const triggerAnimation = () => {
      rafId1 = window.requestAnimationFrame(() => {
        rafId2 = window.requestAnimationFrame(() => {
          el.dataset.animState = "visible";

          const totalDuration = Math.max(durationMs, 450) + Math.max(delayMs, 0) + 150;
          doneTimer = setTimeout(() => {
            el.dataset.animState = "done";
          }, totalDuration);
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          observer.disconnect();
          triggerAnimation();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.4 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId1) window.cancelAnimationFrame(rafId1);
      if (rafId2) window.cancelAnimationFrame(rafId2);
      if (doneTimer) clearTimeout(doneTimer);
    };
  }, [delayMs, durationMs, variant]);

  const style: CSSProperties = {
    ["--icon-delay" as string]: `${Math.max(delayMs, 0)}ms`,
    ["--icon-draw-duration" as string]: `${durationMs}ms`,
  };

  return (
    <span
      ref={wrapperRef}
      style={style}
      className={className ? `${styles.wrapper} ${className}` : styles.wrapper}
    >
      {children}
    </span>
  );
}
