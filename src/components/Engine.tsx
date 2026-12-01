"use client";

import { useEffect } from "react";

type EngineApi = { mount: (root: HTMLElement) => void };

export function Engine() {
  useEffect(() => {
    const boot = () => {
      const w = window as unknown as { ScrollCraft?: EngineApi };
      w.ScrollCraft?.mount(document.body);
    };
    const w = window as unknown as { ScrollCraft?: EngineApi };
    if (w.ScrollCraft) {
      boot();
      return;
    }
    const script = document.createElement("script");
    script.src = "/engine/scrollcraft.js";
    script.async = false;
    script.onload = boot;
    document.body.appendChild(script);
  }, []);
  return null;
}