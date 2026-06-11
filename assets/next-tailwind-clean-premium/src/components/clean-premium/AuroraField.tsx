import { cn } from "@/lib/utils";

type Variant = "blue" | "warm" | "dark";

const PALETTES: Record<Variant, [string, string]> = {
  blue: ["rgba(10,132,255,0.16)", "rgba(100,210,255,0.16)"],
  warm: ["rgba(255,149,0,0.14)", "rgba(255,107,0,0.10)"],
  dark: ["rgba(10,132,255,0.34)", "rgba(50,173,230,0.22)"],
};

export function AuroraField({ variant = "blue", className }: { variant?: Variant; className?: string }) {
  const [a, b] = PALETTES[variant];

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <span
        className="aurora-blob aurora-a"
        style={{ background: a, width: "40rem", height: "40rem", top: "-14rem", left: "-10rem" }}
      />
      <span
        className="aurora-blob aurora-b"
        style={{ background: b, width: "34rem", height: "34rem", top: "-8rem", right: "-12rem" }}
      />
    </div>
  );
}
