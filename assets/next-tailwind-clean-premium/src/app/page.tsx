import { ArrowRight, CheckCircle2, Sparkles, Zap } from "lucide-react";
import { AuroraField } from "@/components/clean-premium/AuroraField";
import { ButtonLink } from "@/components/clean-premium/Button";
import { CleanHeader } from "@/components/clean-premium/CleanHeader";
import { Reveal } from "@/components/clean-premium/Reveal";
import { Spotlight } from "@/components/clean-premium/Spotlight";
import { TiltCard } from "@/components/clean-premium/TiltCard";

const features = [
  {
    title: "Clarity first",
    description: "A focused interface that makes the product feel simple, fast, and trustworthy.",
  },
  {
    title: "Motion with intent",
    description: "Header, reveals, and hover states explain interaction without becoming noisy.",
  },
  {
    title: "Premium restraint",
    description: "White space, soft shadows, hairline borders, and one confident accent system.",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <CleanHeader
        brand="Nimbo"
        primaryCta={{ href: "/#contact", label: "Start project", icon: <Sparkles className="h-4 w-4" /> }}
        secondaryCta={{ href: "/#product", label: "See product" }}
      />

      <main>
        <section className="bg-hero relative isolate overflow-hidden">
          <AuroraField />
          <div className="hairline-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
          <div className="mx-auto grid min-h-[calc(100vh-60px)] max-w-7xl items-center gap-12 px-5 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary-soft px-3.5 py-1.5 text-[0.8rem] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                Built for calm momentum
              </span>

              <h1 className="font-display mt-6 text-[2.75rem] font-semibold text-ink sm:text-6xl lg:text-[4.7rem]">
                Clean product pages
                <span className="text-gradient block pb-1">that feel alive.</span>
              </h1>

              <p className="text-pretty mx-auto mt-6 max-w-xl text-lg leading-8 text-ink-soft lg:mx-0">
                A premium Next.js starter with a fluid glass header, soft motion, focused sections, and
                product-first composition.
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
                <ButtonLink href="#contact" size="lg">
                  Start with this style
                  <ArrowRight className="h-5 w-5" />
                </ButtonLink>
                <ButtonLink href="#product" variant="outline" size="lg">
                  View the flow
                </ButtonLink>
              </div>
            </div>

            <Reveal variant="scale" className="relative flex justify-center lg:justify-end">
              <TiltCard className="w-full max-w-[420px]">
                <div className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/80 p-4 shadow-lift backdrop-blur-xl">
                  <div className="rounded-[1.75rem] border border-border bg-surface p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-ink">Live overview</p>
                        <p className="mt-1 text-xs font-medium text-ink-muted">Premium UI system</p>
                      </div>
                      <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                        Active
                      </span>
                    </div>
                    <div className="mt-6 grid gap-3">
                      {[82, 64, 94].map((value, index) => (
                        <div key={value} className="rounded-2xl border border-border bg-surface-muted p-4">
                          <div className="flex items-center justify-between text-sm font-semibold text-ink">
                            <span>Signal {index + 1}</span>
                            <span>{value}%</span>
                          </div>
                          <div className="mt-3 h-2 rounded-full bg-white">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-primary to-cyan"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHead
              eyebrow="Features"
              title="Everything feels obvious"
              subtitle="Use these sections as a base, then replace the copy and visuals with the real product story."
            />
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 90}>
                <Spotlight className="relative h-full overflow-hidden rounded-[1.5rem] border border-border bg-white p-6 shadow-soft card-hover">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                    <Zap className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-soft">{feature.description}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="product" className="bg-surface-muted scroll-mt-20 py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <SectionHead
                align="left"
                eyebrow="Product"
                title="Show the thing, not just the promise"
                subtitle="Replace this panel with screenshots, a product mockup, real service imagery, or an interactive preview."
              />
            </Reveal>
            <Reveal variant="scale">
              <div className="overflow-hidden rounded-[2rem] border border-border bg-white p-4 shadow-card">
                <div className="grid gap-3 rounded-[1.5rem] bg-surface-muted p-4 sm:grid-cols-2">
                  {["Plan", "Build", "Polish", "Launch"].map((item) => (
                    <div key={item} className="rounded-2xl bg-white p-4 shadow-soft">
                      <CheckCircle2 className="h-5 w-5 text-primary" />
                      <p className="mt-3 text-sm font-semibold text-ink">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="proof" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid gap-5 sm:grid-cols-3">
              <Proof value="500ms" label="header transition" />
              <Proof value="0.72" label="glass alpha" />
              <Proof value="1 curve" label="motion language" />
            </div>
          </Reveal>
        </section>

        <section id="contact" className="bg-dark-premium relative isolate scroll-mt-20 overflow-hidden py-24 text-white">
          <AuroraField variant="dark" />
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-4xl font-semibold sm:text-6xl">
              Make the next project feel premium from the first scroll.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
              Keep the foundation, swap the story, and tune the palette for the brand.
            </p>
            <div className="mt-8 flex justify-center">
              <ButtonLink href="/" variant="white" size="lg">
                Back to top
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"}>
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 className="font-display mt-3 text-3xl font-semibold text-ink sm:text-5xl">{title}</h2>
      <p className="text-pretty mt-4 text-base leading-7 text-ink-soft sm:text-lg">{subtitle}</p>
    </div>
  );
}

function Proof({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-[1.5rem] border border-border bg-white p-6 text-center shadow-soft">
      <p className="text-3xl font-semibold tracking-tight text-ink">{value}</p>
      <p className="mt-2 text-sm font-medium text-ink-muted">{label}</p>
    </div>
  );
}
