"use client";

import { useRef } from "react";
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
            <div key={dish.title} className="dish-card group">
              <div
                className={`relative w-full aspect-[4/5] rounded-sm overflow-hidden ${PLATE_GRADIENTS[i % PLATE_GRADIENTS.length]}`}
              >
                {dish.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-20 group-hover:opacity-35 transition-opacity">
                    <div className="w-20 h-20 rounded-full border border-gold-soft" />
                  </div>
                )}
                <div className="absolute inset-0 border border-gold/20" />
              </div>
              <h3 className="font-display italic text-xl text-cream mt-5 mb-2">
                {dish.title}
              </h3>
              <p className="text-sm text-cream/60 leading-relaxed">
                {dish.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
