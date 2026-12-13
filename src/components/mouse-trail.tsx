"use client";

import { useEffect } from "react";

const namespace = "http://www.w3.org/2000/svg";

const defs = `<defs>
  <radialGradient id="trail-glow">
    <stop offset="0%" stop-color="currentColor" />
    <stop offset="30%" stop-color="currentColor" stop-opacity=".8" />
    <stop offset="100%" stop-color="currentColor" stop-opacity="0" />
  </radialGradient>
  <marker id="trail-tip" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="7">
    <circle cx="7" cy="7" r="7" fill="url(#trail-glow)" />
  </marker>
</defs>`;

/**
 * Like ClickRipple, the layer is only created for a fine pointer without
 * reduced motion, so touch devices and reduced-motion visitors get no node.
 */
export function MouseTrail() {
  useEffect(() => {
    const enabled = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!enabled.matches) return;

    const svg = document.createElementNS(namespace, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "mouse-trail");
    svg.innerHTML = defs;
    const layer = document.createElementNS(namespace, "g");
    svg.append(layer);
    document.body.append(svg);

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

    // Drags and cancelled pointers stop pointermove without a pointerleave,
    // so reset there too or the next move joins two unrelated points.
    const resetEvents = ["pointercancel", "dragstart", "blur"] as const;

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    for (const type of resetEvents) window.addEventListener(type, reset);
    enabled.addEventListener("change", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      for (const type of resetEvents) window.removeEventListener(type, reset);
      enabled.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
      svg.remove();
    };
  }, []);

  return null;
}
