"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicTransition() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !imgRef.current) return;

      gsap.fromTo(
        imgRef.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-hidden
      className="relative w-full h-[55vh] sm:h-[65vh] overflow-hidden bg-charcoal"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src="/images/depot-eatery-3.jpg"
        alt=""
        className="absolute left-0 right-0 -top-[15%] w-full h-[130%] object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-transparent to-charcoal" />
    </section>
  );
}
