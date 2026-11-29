"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BUSINESS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" className="w-full bg-cream py-24 sm:py-32">
      <div
        ref={sectionRef}
        className="mx-auto w-[88%] sm:w-[80%] grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start"
      >
        <div className="about-reveal md:col-span-4">
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4">
            About {BUSINESS.shortName}
          </p>
          <h2 className="font-display italic text-3xl sm:text-4xl text-charcoal leading-tight">
            Fire, fresh food, and friends.
          </h2>
        </div>

        <div className="md:col-span-8 space-y-6">
          <p className="about-reveal text-base sm:text-lg text-charcoal/80 leading-relaxed">
            There&apos;s an energy and passion about Depot. Not overly
            precious or pretentious &mdash; just fast, fun and fresh.
            It&apos;s chef Al Brown&apos;s place, and it reflects perfectly
            his attitude towards food: in season, beautifully cooked, to be
            enjoyed with friends.
          </p>
          <p className="about-reveal text-base sm:text-lg text-charcoal/80 leading-relaxed">
            Most of the cooking is over charcoal or hard wood, so
            there&apos;s a real succulence to the flavours. Order a
            selection of small plates and pass them round &mdash; try the
            freshly shucked oysters. The wine list is small, but perfectly
            formed, with many of Al&apos;s top picks. Park yourself up.
          </p>
          <p className="about-reveal text-sm uppercase tracking-[0.2em] text-gold font-medium">
            Depot has gone back to its roots &mdash; walk-ins only.
          </p>
        </div>
      </div>
    </section>
  );
}
