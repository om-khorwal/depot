"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const active = TESTIMONIALS[index];

  useGSAP(
    () => {
      gsap.fromTo(
        ".testimonial-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
    },
    { scope: sectionRef }
  );

  function goTo(next: number) {
    const total = TESTIMONIALS.length;
    const newIndex = (next + total) % total;
    setIndex(newIndex);
    if (quoteRef.current) {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    }
  }

  function handleManualNav(next: number) {
    setIsPaused(true);
    goTo(next);
  }

  useEffect(() => {
    if (isPaused || TESTIMONIALS.length <= 1) return;
    const id = setInterval(() => {
      goTo(index + 1);
    }, 3000);
    return () => clearInterval(id);
  }, [index, isPaused]);

  return (
    <section
      id="testimonials"
      className="w-full lg:min-h-screen bg-charcoal grid grid-cols-1 lg:grid-cols-2"
    >
      <div
        ref={sectionRef}
        className="flex items-center py-20 sm:py-24 lg:py-0 order-2 lg:order-1"
      >
        <div className="w-[88%] sm:w-[80%] lg:w-full lg:max-w-xl mx-auto lg:mx-0 lg:pl-[10%] xl:pl-[12%] lg:pr-10">
          <div className="testimonial-reveal mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-4">
              Customer Reviews
            </p>
            <h2 className="font-display italic text-3xl sm:text-4xl text-cream leading-tight">
              What guests are saying.
            </h2>
          </div>

          <div className="testimonial-reveal">
            <Quote className="w-9 h-9 text-gold mb-6" strokeWidth={1.2} />
            <div ref={quoteRef}>
              <blockquote className="font-display italic text-2xl sm:text-3xl text-cream leading-snug mb-6 max-w-lg">
                &ldquo;{active.quote}&rdquo;
              </blockquote>
              <p className="text-xs uppercase tracking-[0.2em] text-cream/50">
                {active.author}
                {active.isPlaceholder && (
                  <span className="ml-2 text-gold">&middot; placeholder</span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-6 mt-10">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleManualNav(index - 1)}
                  aria-label="Previous review"
                  className="p-2 rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold-soft transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => handleManualNav(index + 1)}
                  aria-label="Next review"
                  className="p-2 rounded-full border border-cream/20 text-cream hover:border-gold hover:text-gold-soft transition-colors"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex items-center gap-2">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.quote + i}
                    type="button"
                    onClick={() => handleManualNav(i)}
                    aria-label={`Go to review ${i + 1}`}
                    aria-current={i === index}
                    className={`h-1.5 rounded-full transition-all ${
                      i === index ? "w-6 bg-gold" : "w-1.5 bg-cream/25"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[50vh] lg:h-full order-1 lg:order-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/depot-18.jpg"
          alt="A shared meal at Depot Eatery"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
