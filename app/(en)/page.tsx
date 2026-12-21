import { ArrowIcon } from "@/components/site/arrow-icon";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { Container } from "@/components/site/container";
import { MotionReveal } from "@/components/site/motion-reveal";
import { ProjectGrid } from "@/components/site/project-grid";
import { idealProjectTypes, servicePageSections } from "@/content/site";
import { labProjects, studioProjects } from "@/data/projects";
import { createPageMetadata } from "@/lib/metadata";
import { getBreadcrumbStructuredData, getPageStructuredData, getStudioServiceStructuredData } from "@/lib/structured-data";

export const metadata = { ...createPageMetadata({
  title: "Ideas, in a different light",
  description: "Eryze is an independent product and engineering studio. We make complex ideas work beautifully.",
  path: "/",
}), alternates: { canonical: "/", languages: { en: "/", bg: "/bg", "x-default": "/" } } };

const disciplines = [
  { title: "Discover", description: "Find the right problem." },
  { title: "Design", description: "Give the solution form." },
  { title: "Engineer", description: "Make it work in the real world." },
] as const;

export default function HomePage() {
  const selectedProjects = studioProjects.slice(0, 3);

  return (
    <>
      <JsonLd data={[
        getPageStructuredData({
          title: "Ideas, in a different light",
          description: "Eryze is an independent product and engineering studio. We make complex ideas work beautifully.",
          path: "/",
        }),
        getBreadcrumbStructuredData([{ name: "Home", path: "/" }]),
        getStudioServiceStructuredData(),
      ]} />

      <section className="relative isolate flex min-h-[min(53rem,100svh)] items-center overflow-hidden bg-[#f5edf7] pb-16 pt-32 text-[#0b0a15] sm:pt-40">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(42%_62%_at_87%_22%,rgba(157,91,255,0.34),transparent_70%),radial-gradient(34%_52%_at_76%_72%,rgba(241,196,107,0.38),transparent_72%),linear-gradient(145deg,#fff9ea,#e8dcf5_55%,#d8c7ee)]" />
        <div aria-hidden className="eryze-home-light eryze-home-light-main absolute right-[-9rem] top-[20%] -z-10 size-[26rem] rounded-full border border-white/40 bg-[linear-gradient(145deg,rgba(157,91,255,0.38),rgba(232,106,142,0.34),rgba(241,196,107,0.52))] shadow-[0_0_100px_rgba(123,47,247,0.22)] sm:right-[5%] sm:size-[31rem]" />
        <div aria-hidden className="eryze-home-light eryze-home-light-pink absolute right-[18%] top-[18%] -z-10 size-40 rounded-full bg-[#e86a8e]/35 blur-3xl" />
        <div aria-hidden className="eryze-home-light eryze-home-light-violet absolute bottom-[12%] right-[8%] -z-10 size-52 rounded-full bg-[#7b2ff7]/30 blur-3xl" />
        <Container className="relative z-10 w-full">
          <div className="max-w-[38rem] lg:ml-[6vw]">

            <h1 className="mt-7 text-balance font-sans text-[clamp(3rem,4.8vw,4.9rem)] font-normal leading-[1.01] tracking-[-0.06em]">
              Ideas, in a{" "}<br /><em className="font-display font-normal tracking-[-0.03em]">different light.</em>
            </h1>
            <p className="mt-6 max-w-[22rem] font-serif text-[clamp(1.15rem,1.7vw,1.4rem)] leading-[1.45] text-[#5c5665] sm:max-w-lg">
              Strategy, design, and engineering for websites, products, and systems that need a clearer way forward.
            </p>
            <Link className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#0b0a15] px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_14px_36px_-20px_rgba(11,10,21,0.8)] transition-colors hover:bg-[#2a1738]" href="#work">
              Explore our work
            </Link>
          </div>
        </Container>
      </section>

      <section className="relative isolate flex min-h-[34rem] items-center overflow-hidden bg-[#160c29] py-24 text-[#fff8f3] sm:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_90%_at_85%_100%,rgba(157,91,255,0.52),transparent_68%),radial-gradient(42%_68%_at_0%_0%,rgba(232,106,142,0.22),transparent_72%)]" />
        <Container className="relative z-10 w-full">
          <MotionReveal>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[12%]">
              <h2 className="max-w-lg font-serif text-[clamp(2.35rem,3.4vw,3.8rem)] font-normal leading-[1.12] tracking-[-0.025em]">
                A shift in perspective changes <em className="font-display text-[#cfabea]">what&apos;s possible.</em>
              </h2>
              <p className="max-w-sm font-serif text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.55] text-[#ccc5d5] lg:justify-self-end">
                We bring new thinking and technical precision to the things worth building.
              </p>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-[#fff8f1] py-24 text-[#0b0a15] sm:py-32" id="services">
        <Container>
          <MotionReveal>
            <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-[9%]">
              <div>

                <h2 className="mt-4 max-w-md font-display text-[clamp(2.65rem,3.8vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                  The right form for <em className="text-[#8a50d2]">the work.</em>
                </h2>
                <p className="mt-6 max-w-sm font-serif text-lg leading-7 text-[#5c5665]">
                  One studio across the thinking, structure, and build—so the final system stays coherent.
                </p>
                <Link className="mt-7 inline-flex  border-[#0b0a15]/35 pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-[#8a50d2] hover:text-[#8a50d2]" href="/services">
                  Explore services <ArrowIcon />
                </Link>
              </div>

              <div className="grid gap-3">
                {servicePageSections.map((service, index) => (
                  <article className="grid gap-3 rounded-[1rem] border border-[#0b0a15]/10 bg-[linear-gradient(120deg,rgba(255,255,255,0.82),rgba(232,218,247,0.72))] p-6 shadow-[0_16px_40px_-30px_rgba(35,16,58,0.55)] sm:grid-cols-[3rem_1fr] sm:gap-6" key={service.title}>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#8a50d2]">0{index + 1}</p>
                    <div>
                      <h3 className="font-serif text-[clamp(1.4rem,2vw,1.8rem)] leading-tight tracking-[-0.025em]">{service.title}</h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-[#625b6d]">{service.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-[linear-gradient(145deg,#d7c9ef,#eee8f6_52%,#f3d7dd)] py-24 text-[#0b0a15] sm:py-32" id="work">
        <Container>
          <MotionReveal>
            <div className="mb-10 flex items-end justify-between gap-6">
              <div>

                <h2 className="mt-3 font-display text-[clamp(2.8rem,4vw,4.2rem)] font-normal leading-none tracking-[-0.025em]">Made <em className="text-[#8a50d2]">real.</em></h2>
              </div>
              <p className="hidden text-xs text-[#71697b] sm:block">A few things we&apos;ve built</p>
            </div>
            <ProjectGrid projects={selectedProjects} />
          </MotionReveal>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#120921] py-24 text-[#f3f1fc] sm:py-32">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(58%_95%_at_100%_18%,rgba(123,47,247,0.5),transparent_66%),radial-gradient(48%_75%_at_0%_100%,rgba(232,106,142,0.24),transparent_72%)]" />
        <Container>
          <MotionReveal>
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-[9%]">
              <div>

                <h2 className="mt-4 max-w-md font-display text-[clamp(2.65rem,3.8vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                  Products we build <em className="text-[#cfabea]">from within.</em>
                </h2>
                <p className="mt-6 max-w-sm font-serif text-lg leading-7 text-[#cfc8d8]">
                  Labs is where Eryze explores its own ideas, tests new models, and turns early product thinking into working systems.
                </p>
                <Link className="mt-7 inline-flex  border-white/30 pb-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-[#c690ef] hover:text-[#c690ef]" href="/labs">
                  Enter the labs <ArrowIcon />
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {labProjects.map((project, index) => (
                  <Link
                    className="group flex min-h-72 flex-col justify-between rounded-[1rem] border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,0.1),rgba(157,91,255,0.08))] p-6 shadow-[0_22px_60px_-38px_rgba(198,144,239,0.8)] transition-colors hover:border-[#d8b0f4]/75 hover:bg-white/[0.13]"
                    href={`/labs/${project.slug}`}
                    key={project.slug}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#a99fb6]">
                        <span>Experiment 0{index + 1}</span>
                        <span>{project.status}</span>
                      </div>
                      <h3 className="mt-8 font-display text-[clamp(2.2rem,3vw,3.2rem)] leading-none tracking-[-0.025em]">{project.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-[#cfc8d8]">{project.tagline}</p>
                    </div>
                    <span className="mt-8 text-xl transition-transform group-hover:translate-x-1"><ArrowIcon direction="right" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-[linear-gradient(135deg,#f5b26f,#e1c0f4_50%,#abdcd4)] py-24 text-[#0b0a15] sm:py-32" id="approach">
        <Container>
          <MotionReveal>
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-[9%]">
              <div>

                <h2 className="mt-4 max-w-xl font-display text-[clamp(2.7rem,4vw,4.25rem)] font-normal leading-[0.96] tracking-[-0.025em]">
                  Thoughtful by design.<br /><em className="text-[#8a50d2]">Built to last.</em>
                </h2>
              </div>
              <p className="max-w-lg font-serif text-[clamp(1.35rem,2.2vw,1.8rem)] leading-[1.38] text-[#433b52] lg:pt-8">
                From a first idea to the systems behind it, we bring the right pieces together.
              </p>
            </div>

            <div className="mt-16 grid  border-[#0b0a15]/25 sm:grid-cols-3 lg:mt-24">
              {disciplines.map((discipline) => (
                <article className=" border-[#0b0a15]/15 py-6   sm:px-8 sm:first:pl-0 " key={discipline.title}>
                  <h3 className="text-sm font-medium">{discipline.title}</h3>
                  <p className="mt-2 font-serif text-lg text-[#51495e]">{discipline.description}</p>
                </article>
              ))}
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-[radial-gradient(70%_100%_at_100%_0%,#321558_0%,#120c21_62%,#0b0a15_100%)] py-24 text-[#f3f1fc] sm:py-32">
        <Container>
          <MotionReveal>
            <div className="grid gap-12 lg:grid-cols-[0.68fr_1.32fr] lg:gap-[10%]">
              <div>

                <h2 className="mt-4 max-w-md font-display text-[clamp(2.65rem,3.8vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                  Built for the point where <em className="text-[#cfabea]">clarity matters.</em>
                </h2>
              </div>
              <ol className=" divide-white/12  border-white/15">
                {idealProjectTypes.map((projectType, index) => (
                  <li className="grid gap-4 py-6 sm:grid-cols-[3rem_1fr] sm:items-start" key={projectType}>
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#c690ef]">0{index + 1}</span>
                    <p className="max-w-2xl font-serif text-[clamp(1.25rem,2vw,1.65rem)] leading-[1.35] text-[#ded8e5]">{projectType}</p>
                  </li>
                ))}
              </ol>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="bg-[linear-gradient(145deg,#fff5eb,#f2e7f5_58%,#ead7ed)] py-24 text-[#0b0a15] sm:py-32">
        <Container>
          <MotionReveal>
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-[9%]">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">Explore Eryze</p>
                <h2 className="mt-4 max-w-md font-display text-[clamp(2.65rem,3.8vw,4rem)] font-normal leading-[0.98] tracking-[-0.025em]">
                  The work, and the thinking <em className="text-[#8a50d2]">behind it.</em>
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Link className="group rounded-[1rem] border border-[#0b0a15]/15 bg-[#fffaf5]/80 p-6 shadow-[0_16px_45px_-34px_rgba(50,21,88,0.55)] transition-colors hover:border-[#8a50d2]/55" href="/studio">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#8a50d2]">Studio</p>
                  <h3 className="mt-5 font-serif text-2xl tracking-[-0.025em]">Websites and platforms, delivered.</h3>
                  <p className="mt-3 text-sm leading-7 text-[#625b6d]">See selected studio projects and the problems they were built to solve.</p>
                  <span className="mt-7 inline-block text-lg transition-transform group-hover:translate-x-1"><ArrowIcon direction="right" /></span>
                </Link>
                <Link className="group rounded-[1rem] border border-[#0b0a15]/15 bg-[#eadff6]/75 p-6 shadow-[0_16px_45px_-34px_rgba(50,21,88,0.55)] transition-colors hover:border-[#8a50d2]/55" href="/portfolio">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#8a50d2]">Anastasia&apos;s portfolio</p>
                  <h3 className="mt-5 font-serif text-2xl tracking-[-0.025em]">Product judgment, made visible.</h3>
                  <p className="mt-3 text-sm leading-7 text-[#625b6d]">Case studies, product thinking, methods, and experience beyond client delivery.</p>
                  <span className="mt-7 inline-block text-lg transition-transform group-hover:translate-x-1"><ArrowIcon direction="right" /></span>
                </Link>
              </div>
            </div>
          </MotionReveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[radial-gradient(65%_120%_at_100%_100%,#d65f8b_0%,#6d2cc5_42%,#160c29_88%)] py-28 text-[#fffaf5] sm:py-36" id="contact">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#ffd6ba]">Have something in mind?</p>
          <h2 className="mt-6 max-w-[12ch] font-display text-[clamp(3.2rem,6vw,5.8rem)] font-normal leading-[0.92] tracking-[-0.035em]">Let&apos;s make <em className="text-[#ffd6ba]">something matter.</em></h2>
          <Link className="mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 bg-white px-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#24122f] shadow-[0_14px_34px_rgba(32,14,55,0.28)] transition-colors hover:bg-[#e8daf5]" href="/contact">
            Start a conversation
          </Link>
        </Container>
      </section>
    </>
  );
}
