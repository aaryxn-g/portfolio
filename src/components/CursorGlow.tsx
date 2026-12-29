"use client";

import { useEffect, useRef } from "react";

/** A soft blue light that trails the mouse. Off for touch screens and reduced motion. */
export default function CursorGlow() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = light.current;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !mouse || still) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let started = false;

    const step = () => {
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      // Stop once it has caught up, so nothing runs while the mouse is still.
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!started) {
        x = targetX;
        y = targetY;
        started = true;
      }
      el.style.opacity = "1";
      if (!frame) frame = requestAnimationFrame(step);
    };
    const leave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div className="glow" aria-hidden="true">
      <div ref={light} className="glow-pointer" />
    </div>
  );
}
