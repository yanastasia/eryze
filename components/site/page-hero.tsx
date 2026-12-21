import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/site/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroActionVariant = "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";

type HeroAction = {
  href: string;
  label: string;
  variant?: HeroActionVariant;
};

type PageHeroProps = {
  actions?: HeroAction[];
  children?: ReactNode;
  description: string;
  eyebrow?: string;
  highlights?: string[];
  title: string;
};

export function PageHero({
  actions = [],
  children,
  description,
  highlights = [],
  title,
}: PageHeroProps) {
  return (
    <section className="pb-10 pt-4 sm:pb-14 sm:pt-6">
      <Container>
        <div className="relative isolate flex min-h-[min(44rem,calc(100svh-7rem))] flex-col justify-between overflow-hidden rounded-[1.1rem] border border-border bg-card px-5 py-8 shadow-[0_24px_80px_-36px_rgba(35,16,58,0.42)] backdrop-blur-xl sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(52%_70%_at_100%_42%,rgba(232,106,142,0.2),transparent_66%),radial-gradient(62%_76%_at_6%_112%,rgba(123,47,247,0.26),transparent_67%)]" />

          <div className={cn("grid gap-12 xl:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.65fr)] xl:items-end", !children ? "xl:grid-cols-1" : "")}>
            <div className="max-w-5xl">

              <h1 className="mt-8 max-w-[16ch] text-balance font-display text-[clamp(2.75rem,4.8vw,4.9rem)] font-normal leading-[0.96] tracking-[-0.035em] text-foreground">
                {title}
              </h1>
              <p className="mt-8 max-w-[42rem] font-serif text-[1.08rem] leading-8 text-muted-foreground sm:text-[1.2rem]">
                {description}
              </p>

              {actions.length ? (
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  {actions.map((action) => (
                    <Button
                      key={`${action.href}-${action.label}`}
                      asChild
                      className="w-full sm:w-auto"
                      variant={action.variant ?? "default"}
                    >
                      <Link href={action.href}>{action.label}</Link>
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>

            {children ? (
              <aside className=" border-border pt-6   xl:pl-9 xl:pt-0">
                {children}
              </aside>
            ) : null}
          </div>

          {highlights.length ? (
            <div className="mt-16 grid gap-4  border-border pt-6 md:grid-cols-3">
              {highlights.map((highlight, index) => (
                <div key={highlight} className="grid gap-3 md:grid-cols-[auto_1fr]  md:border-border/35 md:pl-5  first:md:pl-0">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-brand-support">
                    0{index + 1}
                  </span>
                  <p className="max-w-sm text-sm leading-7 text-foreground/82">{highlight}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
