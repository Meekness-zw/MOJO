"use client";

import { useRef, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function useCarousel(step: (delta: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onKeyDown(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    },
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.current.x;
      const dy = touch.clientY - start.current.y;
      if (Math.abs(dx) > Math.max(36, Math.abs(dy))) step(dx < 0 ? 1 : -1);
      start.current = null;
    },
  };
}

export function StepButton({ delta, subject, step }: {
  delta: -1 | 1;
  subject: string;
  step: (delta: number) => void;
}) {
  const Icon = delta < 0 ? ChevronLeft : ChevronRight;
  return (
    <button type="button" className="round" data-step={delta}
      aria-label={(delta < 0 ? "Previous " : "Next ") + subject} onClick={() => step(delta)}>
      <Icon aria-hidden="true" />
    </button>
  );
}
