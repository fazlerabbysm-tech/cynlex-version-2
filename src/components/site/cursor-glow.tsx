"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cursor Glow — desktop-only interactive mouse-follow effect.
 *
 * Completely disabled on mobile and touch devices (where WaterEffect runs instead).
 * - Small dot exactly on cursor
 * - Soft glow that follows with lag
 * - Trailing particles that fall behind when mouse moves fast
 * - Glow expands/pulses on click
 * - Velocity-based scale + opacity (motion feel)
 */

function isDesktopMouse(): boolean {
  if (typeof window === "undefined") return false;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return fineHover && window.innerWidth >= 768;
}

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(isDesktopMouse());
    update();

    mq.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!dot || !glow || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let ringX = mouseX;
    let ringY = mouseY;
    let lastX = mouseX;
    let lastY = mouseY;
    let velocity = 0;
    let rafId = 0;
    let clickPulse = 0;
    let hasMoved = false;

    // Trail points
    interface TrailPoint {
      x: number;
      y: number;
      life: number;
      el: HTMLSpanElement;
    }
    const trailPoints: TrailPoint[] = [];
    const maxTrail = 12;

    for (let i = 0; i < maxTrail; i++) {
      const el = document.createElement("span");
      el.style.cssText = `
        position: fixed; top: 0; left: 0;
        width: 4px; height: 4px; border-radius: 50%;
        background: #CA7AFF; pointer-events: none;
        box-shadow: 0 0 6px rgba(202,122,255,0.75);
        opacity: 0; will-change: transform, opacity;
        z-index: 54;
      `;
      document.body.appendChild(el);
      trailPoints.push({ x: 0, y: 0, life: 0, el });
    }

    let trailIdx = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!hasMoved) {
        hasMoved = true;
        glowX = mouseX;
        glowY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
        lastX = mouseX;
        lastY = mouseY;
        dot.style.opacity = "1";
      }
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    };

    const onClick = () => {
      if (!hasMoved) return;
      clickPulse = 1;
    };

    const animate = () => {
      if (hasMoved) {
        const dx = mouseX - lastX;
        const dy = mouseY - lastY;
        const speed = Math.sqrt(dx * dx + dy * dy);
        velocity = velocity * 0.88 + Math.min(1, speed / 40) * 0.12;
        lastX = mouseX;
        lastY = mouseY;

        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;

        ringX += (mouseX - ringX) * 0.08;
        ringY += (mouseY - ringY) * 0.08;

        clickPulse *= 0.92;

        const glowScale = 1 + velocity * 0.5 + clickPulse * 0.8;
        const glowBlur = 15 + velocity * 20;
        const glowOpacity = 0.2 + velocity * 0.15 + clickPulse * 0.3;

        glow.style.transform = `translate(${glowX - 50}px, ${glowY - 50}px) scale(${glowScale})`;
        glow.style.filter = `blur(${glowBlur}px)`;
        glow.style.opacity = glowOpacity.toString();

        const ringScale = 1 + velocity * 0.3 + clickPulse * 0.5;
        const ringOpacity = 0.3 + velocity * 0.2 + clickPulse * 0.3;
        ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px) scale(${ringScale}) rotate(${Date.now() / 20}deg)`;
        ring.style.opacity = ringOpacity.toString();

        if (speed > 5) {
          const tp = trailPoints[trailIdx];
          tp.x = mouseX;
          tp.y = mouseY;
          tp.life = 1;
          trailIdx = (trailIdx + 1) % maxTrail;
        }

        trailPoints.forEach((tp) => {
          if (tp.life > 0) {
            tp.life -= 0.04;
            const size = 4 * tp.life;
            tp.el.style.transform = `translate(${tp.x - size / 2}px, ${tp.y - size / 2}px) scale(${tp.life})`;
            tp.el.style.opacity = Math.max(0, tp.life * 0.4).toString();
          }
        });
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
      trailPoints.forEach((tp) => tp.el.remove());
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Soft glow — lags behind cursor */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-[120px] h-[120px] rounded-full pointer-events-none z-[55] opacity-0"
        style={{
          background:
            "radial-gradient(circle, rgba(202,122,255,0.55) 0%, rgba(125,83,195,0.25) 45%, rgba(168,85,247,0) 72%)",
          willChange: "transform, filter, opacity",
        }}
        aria-hidden="true"
      />
      {/* Ring — rotates, lags more */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[56] opacity-0"
        style={{
          border: "1.5px solid rgba(219,132,249,0.75)",
          boxShadow: "0 0 12px rgba(168,85,247,0.35)",
          willChange: "transform, opacity",
        }}
        aria-hidden="true"
      />
      {/* Dot — exactly on cursor */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[57] opacity-0"
        style={{
          background: "#FFE3FF",
          boxShadow: "0 0 10px rgba(202,122,255,0.95)",
          willChange: "transform",
        }}
        aria-hidden="true"
      />
    </>
  );
}
