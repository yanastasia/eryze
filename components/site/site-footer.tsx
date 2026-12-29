import Link from "next/link";
import { Linkedin } from "lucide-react";

import { BrandMark } from "@/components/site/brand-mark";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/site/container";

export function SiteFooter({ locale = "en" }: { locale?: "en" | "bg" }) {
  const bg = locale === "bg";
  return (
    <footer className=" border-border bg-[var(--footer-shell)] py-12">
      <Container>
        <div className="overflow-hidden rounded-[1rem] border border-white/12 bg-[linear-gradient(135deg,#171128,#08070f)] px-6 py-8 text-[#f3f1fc] sm:px-8 sm:py-10">
          <div className="grid gap-8 md:grid-cols-[1.35fr_0.85fr_0.8fr]">
            <div>
              <BrandMark size="sm" />
              <p className="mt-4 max-w-sm text-sm leading-7 text-[#c7bfd1]">
                {bg ? "Eryze Studio проектира и разработва дигитални решения за бизнеса." : "Eryze Studio designs and builds digital systems that help businesses grow with clarity."}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">{bg ? "Навигация" : "Navigate"}</p>
              <ul className="mt-3 space-y-2 text-sm text-[#c7bfd1]">
                {(bg ? [{href:"/bg",label:"Начало"},{href:"/bg/business-websites",label:"Бизнес сайтове"},{href:"/bg/property-developers",label:"Имотни проекти"},{href:"/bg/real-estate",label:"Имотни агенции"},{href:"/bg/automation",label:"Автоматизация"},{href:"/bg/contact",label:"Контакт"}] : [...siteConfig.navItems, {href:"/business-websites",label:"Business websites"},{href:"/property-developers",label:"Property developers"},{href:"/real-estate",label:"Real estate agencies"},{href:"/automation",label:"Automation"}]).map((item) => (
                  <li key={item.href}>
                    <Link className="transition-colors hover:text-white" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="mt-4 inline-block text-sm underline" href={bg ? "/bg/privacy" : "/privacy"}>{bg ? "Данни и поверителност" : "Inquiry privacy"}</Link>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-accent">{bg ? "Контакт" : "Contact"}</p>
              <ul className="mt-3 flex items-center gap-3 text-sm text-[#c7bfd1]">
                <li>
                  <a className="transition-colors hover:text-foreground" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    aria-label="Anastasia Yakimovska on LinkedIn"
                    className="inline-flex size-8 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-brand-accent hover:text-white"
                    href={siteConfig.linkedinUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Linkedin aria-hidden className="size-3.5" />
                  </a>
                </li>
              </ul>
              <p className="mt-4 text-xs text-[#9d94aa]">
                © 2026 {siteConfig.name}. Designed for clarity. Built for growth.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
