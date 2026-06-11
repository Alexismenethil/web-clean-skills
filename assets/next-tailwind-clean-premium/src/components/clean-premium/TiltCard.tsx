"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function TiltCard({
  children,
  max = 7,
  lift = 12,
  scale = 1.035,
  className,
}: {
  children: ReactNode;
  max?: number;
  lift?: number;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const raf = useRef<number | null>(null);

  function apply(transform: string) {
    const el = ref.current;
    if (!el) return;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.transform = transform;
    });
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const rx = (-py * max * 2).toFixed(2);
    const ry = (px * max * 2).toFixed(2);
    apply(`perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-${lift}px) scale(${scale})`);
  }

  function onLeave() {
    apply("perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ transformStyle: "preserve-3d" }}
      className={cn(
        "transition-transform duration-[220ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
