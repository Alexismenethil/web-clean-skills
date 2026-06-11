"use client";

import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Spotlight({
  children,
  className,
  glow = "rgba(10,132,255,0.12)",
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      style={{ "--glow": glow } as React.CSSProperties}
      className={cn("spotlight group", className)}
    >
      <span aria-hidden className="spotlight-glow" />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
