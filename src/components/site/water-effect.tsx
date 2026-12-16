"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Ultra-minimal Mobile Water Ripple Effect.
 *
 * Replaces CursorGlow on mobile & touch viewports with a whisper-subtle,
 * non-distracting water ripple:
 * - Single delicate 1px translucent ripple on finger tap
 * - Very soft, widely spaced hairline ripples while scrolling with a finger
 * - Low opacity, normal compositing (never washes out text or images)
 * - Passive listeners + auto-idle RAF pause for zero scroll/battery overhead
 */

function isMobileOrTouch(): boolean {
  if (typeof window === "undefined") return false;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return !fineHover || window.innerWidth < 768;
}

interface Ripple {
  x: number;
  y: number;
  maxRadius: number;
  life: number; // 1 -> 0
  decay: number;
  peakAlpha: number;
  hasEcho: boolean;
}

export default function WaterEffect() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(isMobileOrTouch() && !reducedMotion.matches);
    };
    update();

    mq.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      mq.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ripples: Ripple[] = [];
    const MAX_RIPPLES = 10;

    let rafId = 0;
    let isRunning = false;

    const lastPos = new Map<number, { x: number; y: number; time: number }>();

    const ensureLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const spawnRipple = (x: number, y: number, isTap: boolean) => {
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x,
        y,
        maxRadius: isTap ? 62 : 42,
        life: 1,
        decay: isTap ? 0.026 : 0.032,
        peakAlpha: isTap ? 0.24 : 0.14,
        hasEcho: isTap,
      });
      ensureLoop();
    };

    const handleMovePoint = (id: number, x: number, y: number) => {
      const now = performance.now();
      const prev = lastPos.get(id);
      if (!prev) {
        lastPos.set(id, { x, y, time: now });
        return;
      }

      const dist = Math.hypot(x - prev.x, y - prev.y);
      // Generous spacing so scrolling stays calm and unobtrusive
      if (dist >= 54 && now - prev.time >= 95) {
        spawnRipple(x, y, false);
        lastPos.set(id, { x, y, time: now });
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      const now = performance.now();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        lastPos.set(t.identifier, { x: t.clientX, y: t.clientY, time: now });
        spawnRipple(t.clientX, t.clientY, true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      for (let i = 0; i < e.touches.length; i++) {
        const t = e.touches[i];
        handleMovePoint(t.identifier, t.clientX, t.clientY);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        lastPos.delete(e.changedTouches[i].identifier);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lastPos.set(-1, { x: e.clientX, y: e.clientY, time: performance.now() });
      spawnRipple(e.clientX, e.clientY, true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (e.buttons === 0 && e.pointerType === "mouse") return;
      handleMovePoint(-1, e.clientX, e.clientY);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lastPos.delete(-1);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.life -= r.decay;
        if (r.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        const progress = 1 - r.life;
        const eased = 1 - Math.pow(1 - progress, 2.8);
        const radius = 5 + (r.maxRadius - 5) * eased;
        const alpha = r.peakAlpha * Math.pow(r.life, 1.7);

        // Single delicate 1px water ring
        ctx.strokeStyle = `rgba(232, 213, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Whisper-soft inner echo only on direct taps
        if (r.hasEcho && radius > 14) {
          ctx.strokeStyle = `rgba(202, 122, 255, ${alpha * 0.45})`;
          ctx.lineWidth = 0.75;
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius * 0.64, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      if (ripples.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[55]"
      aria-hidden="true"
    />
  );
}
