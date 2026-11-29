"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Flame, Users, UtensilsCrossed } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: Flame,
    title: "Charcoal Cooking",
    body: "Everything that can go over fire, does. It's where the flavour comes from.",
  },
  {
    icon: UtensilsCrossed,
    title: "Freshly Shucked Oysters",
    body: "Opened to order, served simple, and gone fast.",
  },
  {
    icon: Users,
    title: "Sharing Plates",
    body: "Built for the middle of the table and a lively room around it.",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".experience-reveal",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      className="w-full lg:h-screen bg-charcoal grid grid-cols-1 lg:grid-cols-2"
    >
      <div
        ref={sectionRef}
        className="flex items-center py-20 sm:py-24 lg:py-0 order-2 lg:order-1"
      >
        <div className="w-[88%] sm:w-[80%] lg:w-full lg:max-w-xl mx-auto lg:mx-0 lg:pl-[10%] xl:pl-[12%] lg:pr-10">
          <div className="experience-reveal mb-12 sm:mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-4">
              The Depot Experience
            </p>
            <h2 className="font-display italic text-3xl sm:text-4xl text-cream leading-tight">
              Live fire, lively room.
            </h2>
          </div>

          <div className="flex flex-col gap-10 sm:gap-12">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="experience-reveal">
                <Icon className="w-7 h-7 text-gold mb-5" strokeWidth={1.3} />
                <h3 className="font-display italic text-xl text-cream mb-3">
                  {title}
                </h3>
                <p className="text-sm text-cream/60 leading-relaxed max-w-sm">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-full h-[50vh] lg:h-full order-1 lg:order-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/depot-experience-dining.jpg"
          alt="Guests sharing food and drinks together at Depot Eatery"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
