"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MENU_CATEGORIES } from "@/lib/constants";
import { BUSINESS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const sectionRef = useRef<HTMLDivElement>(null);
  const active = MENU_CATEGORIES.find((c) => c.id === activeId)!;

  useGSAP(
    () => {
      gsap.fromTo(
        ".menu-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
    },
    { scope: sectionRef }
  );

  const groups = Array.from(
    new Set(active.items.map((item) => item.group).filter(Boolean))
  ) as string[];

  return (
    <section
      id="menu"
      className="w-full h-screen bg-cream-soft flex overflow-hidden"
    >
      <div
        ref={sectionRef}
        className="mx-auto w-[88%] sm:w-[80%] h-full flex flex-col py-16 sm:py-20"
      >
        <div className="menu-reveal mb-10 max-w-xl">
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4">
            Our Menu
          </p>
          <h2 className="font-display italic text-3xl sm:text-4xl text-charcoal leading-tight">
            Food and drinks, built to share.
          </h2>
        </div>

        <div className="menu-reveal flex flex-wrap gap-3 mb-12 border-b border-charcoal/10 pb-6">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveId(category.id)}
              aria-pressed={activeId === category.id}
              className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.15em] transition-colors border ${
                activeId === category.id
                  ? "bg-charcoal text-cream border-charcoal"
                  : "border-charcoal/20 text-charcoal/70 hover:border-burgundy/50 hover:text-burgundy"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="menu-reveal grid grid-cols-1 md:grid-cols-12 gap-10 min-h-0 flex-1">
          <div className="md:col-span-4">
            <h3 className="font-display italic text-2xl text-charcoal mb-3">
              {active.label}
            </h3>
            <p className="text-sm text-charcoal/70 leading-relaxed">
              {active.description}
            </p>
            {active.note && (
              <p className="text-xs text-charcoal/50 mt-4 leading-relaxed">
                {active.note}
              </p>
            )}
          </div>
          <div className="md:col-span-8 min-h-0 flex flex-col">
            <div
              className="flex-1 min-h-0 max-h-[40vh] md:max-h-none overflow-y-auto pr-3"
              style={{ scrollbarGutter: "stable" }}
            >
              {groups.length > 0 ? (
                <div className="space-y-8">
                  {groups.map((group) => (
                    <div key={group}>
                      <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-4">
                        {group}
                      </h4>
                      <ul className="space-y-3">
                        {active.items
                          .filter((item) => item.group === group)
                          .map((item) => (
                            <li
                              key={item.name}
                              className="flex items-baseline justify-between gap-6 border-b border-charcoal/10 pb-3"
                            >
                              <span className="text-charcoal/85">
                                {item.name}
                              </span>
                              {item.price && (
                                <span className="text-charcoal/60 whitespace-nowrap">
                                  ${item.price}
                                </span>
                              )}
                            </li>
                          ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-4">
                  {active.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-6 border-b border-charcoal/10 pb-3"
                    >
                      <span className="text-charcoal/85 max-w-md">
                        {item.name}
                      </span>
                      {item.price && (
                        <span className="text-charcoal/60 whitespace-nowrap">
                          ${item.price}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <p className="text-xs text-charcoal/50 mt-6 pt-4 border-t border-charcoal/10">
              Menu correct as of the current listing on{" "}
              <a
                href={BUSINESS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-burgundy"
              >
                {BUSINESS.website.replace("https://", "")}
              </a>
              . Prices and availability may change — see the site for the
              latest menu and the full drinks list.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
