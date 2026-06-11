"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink } from "./Button";
import { ScrollProgress } from "./ScrollProgress";
import { cn } from "@/lib/utils";

export type HeaderNavItem = {
  href: string;
  id: string;
  label: string;
};

export type HeaderCta = {
  href: string;
  label: string;
  icon?: ReactNode;
};

const DEFAULT_NAV: HeaderNavItem[] = [
  { href: "/#features", id: "features", label: "Features" },
  { href: "/#product", id: "product", label: "Product" },
  { href: "/#proof", id: "proof", label: "Proof" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((section) => io.observe(section));
    return () => io.disconnect();
  }, [ids]);

  return active;
}

export function CleanHeader({
  brand = "Nimbo",
  nav = DEFAULT_NAV,
  primaryCta = { href: "/#contact", label: "Start now" },
  secondaryCta = { href: "/#product", label: "View demo" },
}: {
  brand?: string;
  nav?: HeaderNavItem[];
  primaryCta?: HeaderCta;
  secondaryCta?: HeaderCta;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navIds = useMemo(() => nav.map((item) => item.id), [nav]);
  const active = useActiveSection(navIds);
  const initial = brand.trim().charAt(0).toUpperCase() || "N";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <ScrollProgress />

      <div
        className={cn(
          "transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled ? "px-3 pt-2.5 sm:px-5" : "px-0 pt-0"
        )}
      >
        <div
          className={cn(
            "relative mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled
              ? "glass h-[54px] max-w-5xl rounded-full border border-border/70 px-3.5 shadow-[0_2px_10px_rgba(20,24,31,0.05),0_18px_44px_-18px_rgba(20,24,31,0.18)] sm:px-4"
              : "h-[64px] max-w-7xl border border-transparent bg-transparent px-5 lg:px-8"
          )}
        >
          <Link
            href="/"
            aria-label={`${brand} home`}
            className="inline-flex items-center gap-2 rounded-xl transition-transform duration-300 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
          >
            <span
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-cyan text-sm font-black text-white shadow-[0_12px_28px_-12px_rgba(10,132,255,0.7)] transition-transform duration-500",
                scrolled && "scale-[0.92]"
              )}
            >
              {initial}
            </span>
            <span className="text-[1.1rem] font-extrabold tracking-tight text-ink">
              {brand}
              <span className="text-gradient">.</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 md:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative rounded-full px-3.5 py-2 text-[0.92rem] font-medium transition-all duration-300",
                    isActive ? "text-ink" : "text-ink-soft hover:bg-ink/[0.045] hover:text-ink active:scale-[0.97]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-gradient-to-r from-primary to-cyan transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-1.5 md:flex">
            <ButtonLink href={secondaryCta.href} variant="ghost" size="sm">
              {secondaryCta.icon}
              {secondaryCta.label}
            </ButtonLink>
            <ButtonLink href={primaryCta.href} variant="primary" size="sm">
              {primaryCta.icon}
              {primaryCta.label}
            </ButtonLink>
          </div>

          <button
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-full text-ink transition-all duration-300 active:scale-90 md:hidden",
              scrolled ? "hover:bg-ink/[0.05]" : "border border-border bg-white/80 shadow-soft backdrop-blur-xl"
            )}
            onClick={() => setOpen((value) => !value)}
            aria-label="Menu"
            aria-expanded={open}
          >
            <Menu
              className={cn(
                "absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                open ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
              )}
            />
            <X
              className={cn(
                "absolute h-5 w-5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
              )}
            />
          </button>
        </div>
      </div>

      <div
        className={cn(
          "absolute inset-x-3 top-[calc(100%+8px)] origin-top transition-all duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        )}
      >
        <nav className="glass flex flex-col gap-1 rounded-3xl border border-border/70 p-4 shadow-[0_24px_60px_-20px_rgba(20,24,31,0.28)]">
          {nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "group flex items-center justify-between rounded-2xl px-4 py-3 text-[0.95rem] font-medium text-ink-soft transition-all duration-300 hover:bg-ink/[0.04] hover:text-ink active:scale-[0.98]",
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              )}
              style={{ transitionDelay: open ? `${60 + index * 40}ms` : "0ms" }}
            >
              {item.label}
              <ArrowUpRight className="h-4 w-4 -translate-x-1 text-ink-muted opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
            </Link>
          ))}

          <div
            className={cn(
              "mt-2 flex flex-col gap-2 transition-all duration-300",
              open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            )}
            style={{ transitionDelay: open ? `${60 + nav.length * 40}ms` : "0ms" }}
          >
            <ButtonLink href={secondaryCta.href} variant="outline" size="md" className="w-full">
              {secondaryCta.icon}
              {secondaryCta.label}
            </ButtonLink>
            <ButtonLink href={primaryCta.href} variant="primary" size="md" className="w-full">
              {primaryCta.icon}
              {primaryCta.label}
            </ButtonLink>
          </div>
        </nav>
      </div>

      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 -z-10 bg-ink/20 backdrop-blur-[2px] transition-opacity duration-[400ms] md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        )}
      />
    </header>
  );
}
