"use client";

import { useEffect, useRef } from "react";

const namespace = "http://www.w3.org/2000/svg";

export function MouseTrail() {
  const trail = useRef<SVGGElement>(null);

  useEffect(() => {
    const layer = trail.current!;
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let previous: { x: number; y: number } | undefined;
    let frame = 0;

    function reset() {
      cancelAnimationFrame(frame);
      previous = undefined;
      layer.replaceChildren();
    }

    function move(event: PointerEvent) {
      if (!enabled.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { clientX: x, clientY: y } = event;
        const segment = document.createElementNS(namespace, "line");
        segment.setAttribute("x1", String(previous?.x ?? x));
        segment.setAttribute("y1", String(previous?.y ?? y));
        segment.setAttribute("x2", String(x));
        segment.setAttribute("y2", String(y));
        layer.append(segment);
        previous = { x, y };

        // Age each segment in real time so fast sweeps leave longer traces.
        segment.addEventListener("animationend", () => {
          segment.remove();
          if (!layer.childElementCount) previous = undefined;
        });
      });
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    enabled.addEventListener("change", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      enabled.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <svg aria-hidden="true" className="mouse-trail">
      <defs>
        <radialGradient id="trail-glow">
          <stop offset="0%" stopColor="currentColor" />
          <stop offset="30%" stopColor="currentColor" stopOpacity=".8" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <marker id="trail-tip" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="7">
          <circle cx="7" cy="7" r="7" fill="url(#trail-glow)" />
        </marker>
      </defs>
      <g ref={trail} />
    </svg>
  );
}
