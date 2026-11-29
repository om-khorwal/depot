"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SIGNATURE_DISHES } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const PLATE_GRADIENTS = [
  "bg-[radial-gradient(circle_at_35%_30%,_rgba(198,161,91,0.35),_transparent_60%),linear-gradient(135deg,_#3a0f18,_#19161a)]",
  "bg-[radial-gradient(circle_at_65%_35%,_rgba(217,191,140,0.3),_transparent_60%),linear-gradient(135deg,_#19161a,_#4a1420)]",
  "bg-[radial-gradient(circle_at_40%_60%,_rgba(198,161,91,0.3),_transparent_55%),linear-gradient(135deg,_#4a1420,_#19161a)]",
  "bg-[radial-gradient(circle_at_60%_40%,_rgba(217,191,140,0.28),_transparent_55%),linear-gradient(135deg,_#19161a,_#370f18)]",
];

export default function SignatureDishes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotionRef = useRef(false);
  const [flipped, setFlipped] = useState<boolean[]>(() =>
    SIGNATURE_DISHES.map(() => false)
  );

  useEffect(() => {
    prefersReducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  useEffect(() => {
    flipped.forEach((isFlipped, i) => {
      const el = cardInnerRefs.current[i];
      if (!el) return;
      if (prefersReducedMotionRef.current) {
        gsap.set(el, { rotationY: isFlipped ? 180 : 0 });
        return;
      }
      gsap.to(el, {
        rotationY: isFlipped ? 180 : 0,
        duration: 0.8,
        ease: "power2.inOut",
      });
    });
  }, [flipped]);

  function setCardFlipped(i: number, value: boolean) {
    setFlipped((prev) => {
      if (prev[i] === value) return prev;
      const next = [...prev];
      next[i] = value;
      return next;
    });
  }

  function toggleCard(i: number) {
    setFlipped((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }

  function handleCardClick(i: number) {
    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches;
    if (isCoarsePointer) toggleCard(i);
  }

  function handleCardKeyDown(e: React.KeyboardEvent, i: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard(i);
    }
  }

  useGSAP(
    () => {
      gsap.fromTo(
        ".dish-card",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="signature-dishes" className="w-full bg-charcoal py-24 sm:py-32">
      <div ref={sectionRef} className="mx-auto w-[88%] sm:w-[80%]">
        <div className="mb-14 max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold-soft mb-4">
            Signature Dishes
          </p>
          <h2 className="font-display italic text-3xl sm:text-4xl text-cream leading-tight">
            Cooked over fire, built for the table.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SIGNATURE_DISHES.map((dish, i) => (
            <div
              key={dish.title}
              className="dish-card group"
              style={{ perspective: "1200px" }}
            >
              <div
                ref={(el) => {
                  cardInnerRefs.current[i] = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={flipped[i]}
                aria-label={`${dish.title} — flip card for more details`}
                className="relative w-full outline-none focus-visible:ring-1 focus-visible:ring-gold-soft rounded-sm"
                style={{ transformStyle: "preserve-3d" }}
                onMouseEnter={() => setCardFlipped(i, true)}
                onMouseLeave={() => setCardFlipped(i, false)}
                onClick={() => handleCardClick(i)}
                onKeyDown={(e) => handleCardKeyDown(e, i)}
              >
                {/* Front */}
                <div style={{ backfaceVisibility: "hidden" }}>
                  <div
                    className={`relative w-full aspect-[4/5] rounded-sm overflow-hidden ${PLATE_GRADIENTS[i % PLATE_GRADIENTS.length]}`}
                  >
                    {dish.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={dish.image}
                        alt={dish.title}
                        className="absolute inset-0 w-full h-full object-cover opacity-90"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <div className="w-20 h-20 rounded-full border border-gold-soft" />
                      </div>
                    )}
                    <div className="absolute inset-0 border border-cream-soft" />
                  </div>
                  <h3 className="font-display italic text-xl text-cream mt-5 mb-2">
                    {dish.title}
                  </h3>
                  <p className="text-sm text-cream/60 leading-relaxed">
                    {dish.note}
                  </p>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-sm px-6 py-8 flex flex-col justify-center bg-[#19161b] border border-cream-soft"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft mb-5">
                    The Depot Experience
                  </p>
                  <h3 className="font-display italic text-2xl sm:text-3xl text-cream leading-snug mb-4">
                    {dish.title}
                  </h3>
                  <p className="text-sm text-cream/70 leading-relaxed mb-6">
                    {dish.backDescription}
                  </p>
                  <div className="w-10 h-px bg-gold" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
