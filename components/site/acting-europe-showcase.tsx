"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const poster = "/work/acting-europe-poster-v2.webp";

export function ActingEuropeShowcase() {
  const container = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const element = container.current;
    let animationFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let visible = false;
    const reset = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      element?.style.removeProperty("--acting-tilt-x");
      element?.style.removeProperty("--acting-tilt-y");
      element?.style.removeProperty("--acting-scale");
      element?.style.removeProperty("--acting-glow-x");
      element?.style.removeProperty("--acting-glow-y");
    };
    const move = (event: PointerEvent) => {
      if (media.matches || !pointer.matches || !element) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (animationFrame) return;
      animationFrame = requestAnimationFrame(() => {
        animationFrame = 0;
        const bounds = element.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (pointerX - bounds.left) / bounds.width));
        const y = Math.max(0, Math.min(1, (pointerY - bounds.top) / bounds.height));
        element.style.setProperty("--acting-tilt-x", `${(0.5 - y) * 3}deg`);
        element.style.setProperty("--acting-tilt-y", `${(x - 0.5) * 4}deg`);
        element.style.setProperty("--acting-scale", "1.025");
        element.style.setProperty("--acting-glow-x", `${x * 100}%`);
        element.style.setProperty("--acting-glow-y", `${y * 100}%`);
      });
    };
    const update = () => {
      setActive(visible && !media.matches && document.visibilityState === "visible");
      if (media.matches || !visible) reset();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.15 });

    if (element) observer.observe(element);
    element?.addEventListener("pointermove", move, { passive: true });
    element?.addEventListener("pointerleave", reset);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reset();
      element?.removeEventListener("pointermove", move);
      element?.removeEventListener("pointerleave", reset);
      media.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className="acting-europe-showcase absolute inset-0" ref={container}>
      <div className="acting-europe-showcase-scene">
        {active && !failed ? (
          <video
            aria-label="Acting Europe — Theatre Without Borders: the festival takes the stage"
            autoPlay
            className="h-full w-full object-cover"
            height={1080}
            loop
            muted
            onError={() => setFailed(true)}
            playsInline
            poster={poster}
            preload="metadata"
            width={1440}
          >
            <source src="/work/acting-europe-showcase.webm?v=2" type="video/webm" />
            <source src="/work/acting-europe-showcase.mp4?v=2" type="video/mp4" />
          </video>
        ) : (
          <Image
            alt="Acting Europe festival photographs on a miniature theatre stage"
            className="object-cover"
            fill
            sizes="(max-width: 1279px) 100vw, 42vw"
            src={poster}
          />
        )}
      </div>
      <span aria-hidden="true" className="acting-europe-showcase-light" />
    </div>
  );
}
