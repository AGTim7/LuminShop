"use client";

import { useRef, useState, type PointerEvent } from "react";

export function useCampaignGallery(count: number) {
  const [active, setActive] = useState(0);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  function step(offset: number) {
    setActive((i) => (i + offset + count) % count);
  }
  function onPointerDown(e: PointerEvent<HTMLElement>) {
    if (
      count < 2 ||
      !e.isPrimary ||
      e.button !== 0 ||
      (e.target instanceof Element && e.target.closest("a,button"))
    )
      return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function endGesture(e: PointerEvent<HTMLElement>) {
    if (start.current?.id !== e.pointerId) return;
    start.current = null;
    e.currentTarget.style.removeProperty("--drag-x");
  }
  function onPointerUp(e: PointerEvent<HTMLElement>) {
    const origin = start.current;
    if (!origin || origin.id !== e.pointerId) return;
    endGesture(e);
    const distance = e.clientX - origin.x;
    if (Math.abs(distance) > Math.max(42, Math.abs(e.clientY - origin.y)))
      step(distance < 0 ? 1 : -1);
  }
  function onPointerMove(e: PointerEvent<HTMLElement>) {
    const element = e.currentTarget;
    if (start.current?.id === e.pointerId) {
      const x = e.clientX - start.current.x;
      element.style.setProperty("--drag-x", Math.tanh(x / 180) * 32 + "px");
      return;
    }
    if (e.pointerType !== "mouse") return;
    const area = element.getBoundingClientRect();
    element.style.setProperty(
      "--pointer-x",
      ((e.clientX - area.left) / area.width - 0.5) * -1.6 + "%",
    );
    element.style.setProperty(
      "--pointer-y",
      ((e.clientY - area.top) / area.height - 0.5) * -1.2 + "%",
    );
  }
  return {
    active,
    setActive,
    step,
    gestures: {
      onPointerDown,
      onPointerUp,
      onPointerMove,
      onPointerCancel: endGesture,
      onLostPointerCapture: endGesture,
    },
  };
}
