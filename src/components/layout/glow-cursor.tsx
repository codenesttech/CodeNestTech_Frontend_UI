"use client";

import * as React from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

function subscribePointerMedia(callback: () => void) {
  const pointerQuery = window.matchMedia("(pointer: fine)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  pointerQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);
  return () => {
    pointerQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getCursorEnabledSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function GlowCursor() {
  const enabled = React.useSyncExternalStore(
    subscribePointerMedia,
    getCursorEnabledSnapshot,
    () => false
  );
  const [visible, setVisible] = React.useState(false);
  const [hovering, setHovering] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);
  const [ripples, setRipples] = React.useState<Ripple[]>([]);

  const visibleRef = React.useRef(false);
  const haloRef = React.useRef<HTMLDivElement | null>(null);
  const coreRef = React.useRef<HTMLDivElement | null>(null);
  const targetRef = React.useRef({ x: -200, y: -200 });
  const haloPosRef = React.useRef({ x: -200, y: -200 });
  const corePosRef = React.useRef({ x: -200, y: -200 });
  const rippleIdRef = React.useRef(0);

  React.useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const animate = () => {
      const { x, y } = targetRef.current;

      // Soft trailing halo (slower lerp for dreamy luminous follow)
      haloPosRef.current.x += (x - haloPosRef.current.x) * 0.14;
      haloPosRef.current.y += (y - haloPosRef.current.y) * 0.14;

      // Inner white orb (snappy lerp)
      corePosRef.current.x += (x - corePosRef.current.x) * 0.32;
      corePosRef.current.y += (y - corePosRef.current.y) * 0.32;

      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPosRef.current.x}px, ${haloPosRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${corePosRef.current.x}px, ${corePosRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!visibleRef.current) {
        visibleRef.current = true;
        haloPosRef.current = { x: e.clientX, y: e.clientY };
        corePosRef.current = { x: e.clientX, y: e.clientY };
        setVisible(true);
      }
      targetRef.current = { x: e.clientX, y: e.clientY };

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select, summary")
      );
      setHovering(isInteractive);
    };

    const onMouseDown = (e: MouseEvent) => {
      setPressed(true);
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    };

    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Click Ripple Rings */}
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="glow-cursor-ripple fixed h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-400/50"
        />
      ))}

      {/* Outer Soft Blue Radial Aura (compact & subtle) */}
      <div
        ref={haloRef}
        className="fixed left-0 top-0 will-change-transform transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          className="rounded-full transition-transform duration-300 ease-out"
          style={{
            width: 48,
            height: 48,
            transform: pressed
              ? "scale(0.8)"
              : hovering
                ? "scale(1.25)"
                : "scale(1)",
            background:
              "radial-gradient(circle, rgba(96, 165, 250, 0.38) 0%, rgba(59, 130, 246, 0.16) 40%, transparent 72%)",
            filter: "blur(3px)",
          }}
        />
      </div>

      {/* Inner Crisp Luminous White Dot (small & precise) */}
      <div
        ref={coreRef}
        className="fixed left-0 top-0 will-change-transform transition-opacity duration-200"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <div
          className="rounded-full bg-white transition-transform duration-200 ease-out"
          style={{
            width: 7,
            height: 7,
            transform: pressed
              ? "scale(0.75)"
              : hovering
                ? "scale(1.3)"
                : "scale(1)",
            boxShadow: hovering
              ? "0 0 10px 3px rgba(96, 165, 250, 0.6), 0 0 3px 1px rgba(255, 255, 255, 0.95)"
              : "0 0 8px 2px rgba(96, 165, 250, 0.45), 0 0 2px 1px rgba(255, 255, 255, 0.9)",
          }}
        />
      </div>
    </div>
  );
}
