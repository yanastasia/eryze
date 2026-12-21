"use client";

import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const frames = [
  { src: "/work/pautalia-plan.png", label: "The plan", alt: "Pautalia Residence apartment architectural plan" },
  { src: "/work/pautalia-floorplan.jpg", label: "The spaces", alt: "Pautalia Residence floorplan in three dimensions" },
  { src: "/work/pautalia-exterior.jpg", label: "The architecture", alt: "Pautalia Residence exterior architectural rendering" },
  { src: "/work/pautalia-interior.jpg", label: "The interior", alt: "Pautalia Residence living room rendering" },
] as const;

type PautaliaShowcaseProps = {
  className?: string;
  href: string;
};

export function PautaliaShowcase({ className, href }: PautaliaShowcaseProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [visible, setVisible] = useState(false);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    if (container.current) observer.observe(container.current);
    return () => {
      media.removeEventListener("change", update);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || !visible) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % frames.length), 2800);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, visible]);

  return (
    <div aria-label="Pautalia architectural showcase" aria-roledescription="carousel" className={cn("pautalia-showcase", className)} ref={container} role="region">
      <Link aria-label="Explore the Pautalia Residence project" className="pautalia-showcase-art" href={href}>
        {frames.map((frame, index) => (
          <span aria-hidden={index !== active} className={cn("pautalia-showcase-frame", index === active && "is-active")} key={frame.src}>
            <Image alt={frame.alt} className="object-contain" fill sizes="(max-width: 1279px) 90vw, 42vw" src={frame.src} />
          </span>
        ))}
      </Link>
      <div className="pautalia-showcase-footer">
        <p aria-live={paused || reducedMotion ? "polite" : "off"} className="pautalia-showcase-caption">
          <span>{String(active + 1).padStart(2, "0")}</span> — {frames[active].label}
        </p>
        <div aria-label="Showcase controls" className="pautalia-showcase-controls">
          {frames.map((frame, index) => (
            <button aria-current={index === active ? "true" : undefined} aria-label={`Show ${frame.label.toLowerCase()}`} className="pautalia-showcase-dot" key={frame.src} onClick={() => { setActive(index); setPaused(true); }} type="button" />
          ))}
          {!reducedMotion ? (
            <button aria-label={paused ? "Play architectural showcase" : "Pause architectural showcase"} className="pautalia-showcase-play" onClick={() => setPaused((current) => !current)} type="button">
              {paused ? <Play aria-hidden="true" size={13} /> : <Pause aria-hidden="true" size={13} />}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
