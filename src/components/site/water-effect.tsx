"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Interactive Mobile Water Ripple Effect.
 *
 * Replaces CursorGlow on mobile & touch viewports:
 * - Finger tap spawns multi-ring water ripples with refracting specular crest highlights
 * - Finger scroll / drag leaves a silky luminous liquid wake & expanding ripples right under the finger
 * - Passive listeners never block or slow native scrolling
 * - Auto-pauses requestAnimationFrame when idle for 0% background battery drain
 */

function isMobileOrTouch(): boolean {
  if (typeof window === "undefined") return false;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return !fineHover || window.innerWidth < 768;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number; // 1 -> 0
  decay: number;
  lineWidth: number;
  kind: "splash" | "wake";
}

interface WakeNode {
  x: number;
  y: number;
  radius: number;
  life: number;
  decay: number;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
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
    const wakeNodes: WakeNode[] = [];
    const droplets: Droplet[] = [];

    const MAX_RIPPLES = 28;
    const MAX_WAKE = 26;
    const MAX_DROPLETS = 48;

    let rafId = 0;
    let isRunning = false;

    // Track last position per touch identifier (or -1 for non-touch pointer preview)
    const lastPos = new Map<number, { x: number; y: number; time: number }>();

    const ensureLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const spawnSplash = (x: number, y: number) => {
      // Primary crisp water splash ring
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 8,
        maxRadius: 96 + Math.random() * 28,
        life: 1,
        decay: 0.022,
        lineWidth: 2.2,
        kind: "splash",
      });

      // Soft glowing water core under tap
      if (wakeNodes.length >= MAX_WAKE) wakeNodes.shift();
      wakeNodes.push({
        x,
        y,
        radius: 34,
        life: 0.9,
        decay: 0.045,
      });

      // Delicate glistening water micro-droplets
      const count = 4;
      for (let i = 0; i < count; i++) {
        if (droplets.length >= MAX_DROPLETS) droplets.shift();
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.8;
        const speed = 1.2 + Math.random() * 1.8;
        droplets.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.4 + Math.random() * 1.4,
          life: 1,
          decay: 0.032 + Math.random() * 0.014,
        });
      }

      ensureLoop();
    };

    const spawnWake = (x: number, y: number, vx: number, vy: number) => {
      // Silky liquid sheen directly under moving finger
      if (wakeNodes.length >= MAX_WAKE) wakeNodes.shift();
      wakeNodes.push({
        x,
        y,
        radius: 26 + Math.min(18, Math.hypot(vx, vy) * 0.35),
        life: 0.85,
        decay: 0.048,
      });

      // Expanding water ripple peeling off behind finger movement
      if (ripples.length >= MAX_RIPPLES) ripples.shift();
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius: 56 + Math.min(36, Math.hypot(vx, vy) * 0.65),
        life: 0.95,
        decay: 0.028,
        lineWidth: 1.75,
        kind: "wake",
      });

      // Subtle trailing water droplets
      if (droplets.length < MAX_DROPLETS && Math.random() > 0.35) {
        const spread = (Math.random() - 0.5) * 1.6;
        droplets.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 10,
          vx: -vx * 0.06 + spread,
          vy: -vy * 0.06 + (Math.random() - 0.5) * 1.6,
          size: 1.2 + Math.random() * 1.3,
          life: 0.95,
          decay: 0.036 + Math.random() * 0.015,
        });
      }

      ensureLoop();
    };

    const handleMovePoint = (id: number, x: number, y: number) => {
      const now = performance.now();
      const prev = lastPos.get(id);
      if (!prev) {
        lastPos.set(id, { x, y, time: now });
        spawnWake(x, y, 0, 0);
        return;
      }

      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);

      if (dist >= 18 && now - prev.time >= 22) {
        spawnWake(x, y, dx, dy);
        lastPos.set(id, { x, y, time: now });
      }
    };

    // Native mobile touch listeners (passive so scroll performance stays 100% native)
    const onTouchStart = (e: TouchEvent) => {
      const now = performance.now();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        lastPos.set(t.identifier, { x: t.clientX, y: t.clientY, time: now });
        spawnSplash(t.clientX, t.clientY);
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

    // Pointer fallback for narrow desktop browser testing (non-touch only to prevent double events)
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lastPos.set(-1, { x: e.clientX, y: e.clientY, time: performance.now() });
      spawnSplash(e.clientX, e.clientY);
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
      ctx.globalCompositeOperation = "lighter";

      // 1. Liquid surface sheen wake under finger
      for (let i = wakeNodes.length - 1; i >= 0; i--) {
        const w = wakeNodes[i];
        w.life -= w.decay;
        w.radius += 0.9;
        if (w.life <= 0) {
          wakeNodes.splice(i, 1);
          continue;
        }

        const alpha = w.life * w.life;
        const grad = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.radius);
        grad.addColorStop(0, `rgba(235, 244, 255, ${alpha * 0.22})`);
        grad.addColorStop(0.45, `rgba(202, 122, 255, ${alpha * 0.16})`);
        grad.addColorStop(1, "rgba(168, 85, 247, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Expanding concentric water ripples with specular highlights
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.life -= r.decay;
        if (r.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }

        const progress = 1 - r.life;
        // Smooth ease-out wave expansion
        const eased = 1 - Math.pow(1 - progress, 2.6);
        r.radius = 6 + (r.maxRadius - 6) * eased;

        const fade = Math.pow(r.life, 1.45);
        const lw = Math.max(0.5, r.lineWidth * r.life);

        // Soft outer caustic halo
        const ringGrad = ctx.createRadialGradient(
          r.x,
          r.y,
          Math.max(0, r.radius - 10),
          r.x,
          r.y,
          r.radius + 6
        );
        ringGrad.addColorStop(0, "rgba(186, 230, 253, 0)");
        ringGrad.addColorStop(0.55, `rgba(202, 122, 255, ${fade * 0.24})`);
        ringGrad.addColorStop(0.8, `rgba(224, 242, 254, ${fade * 0.34})`);
        ringGrad.addColorStop(1, "rgba(255, 227, 255, 0)");

        ctx.strokeStyle = ringGrad;
        ctx.lineWidth = lw + 4;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp primary water crest
        ctx.strokeStyle = `rgba(240, 248, 255, ${fade * 0.52})`;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        // Top-left liquid light refraction arc (gives authentic 3D water look)
        ctx.strokeStyle = `rgba(255, 255, 255, ${fade * 0.72})`;
        ctx.lineWidth = lw * 0.9;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, -Math.PI * 0.85, -Math.PI * 0.2);
        ctx.stroke();

        // Secondary trailing harmonic ripple (classic water echo wave)
        const innerRadius = r.radius * 0.68;
        if (innerRadius > 4) {
          ctx.strokeStyle =
            r.kind === "splash"
              ? `rgba(202, 122, 255, ${fade * 0.38})`
              : `rgba(186, 230, 253, ${fade * 0.24})`;
          ctx.lineWidth = Math.max(0.5, lw * 0.7);
          ctx.beginPath();
          ctx.arc(r.x, r.y, innerRadius, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 3. Glistening micro-droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.life -= d.decay;
        if (d.life <= 0) {
          droplets.splice(i, 1);
          continue;
        }
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.95;
        d.vy *= 0.95;

        const alpha = Math.pow(d.life, 1.3);
        ctx.fillStyle = `rgba(232, 245, 255, ${alpha * 0.75})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * d.life, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      // Pause loop automatically when all animations settle
      if (ripples.length > 0 || wakeNodes.length > 0 || droplets.length > 0) {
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
