"use client";

import { useSyncExternalStore } from "react";
import { isNewYorkDaylight } from "@/lib/new-york-daylight";

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  document.addEventListener("visibilitychange", refresh);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", refresh);
  };
}

function currentScene() {
  return isNewYorkDaylight(new Date()) ? "village" : "midtown";
}

export function Skyline() {
  // Reserve the space in the static export without loading the wrong scene.
  const scene = useSyncExternalStore(subscribe, currentScene, () => undefined);
  return (
    <div className="shell" aria-hidden="true">
      <div className="skyline" data-scene={scene} />
    </div>
  );
}
