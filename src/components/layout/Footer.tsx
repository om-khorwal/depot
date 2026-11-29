"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BUSINESS, NAV_LINKS, OPENING_HOURS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

function getTodayIndex() {
  const jsDay = new Date().getDay();
  return (jsDay + 6) % 7;
}

export default function Footer() {
  const [clientState, setClientState] = useState<{
    todayIndex: number;
    dayIndex: number;
    year: number;
  } | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const dayIndex = clientState?.dayIndex ?? 0;
  const todayIndex = clientState?.todayIndex ?? null;
  const year = clientState?.year ?? null;
  const selectedDay = OPENING_HOURS[dayIndex];

  useEffect(() => {
    const today = getTodayIndex();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync with the client's current date, not derivable during render
    setClientState({
      todayIndex: today,
      dayIndex: today,
      year: new Date().getFullYear(),
    });
  }, []);

  useGSAP(
    () => {
      gsap.fromTo(
        ".footer-reveal",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
        }
      );
    },
    { scope: sectionRef }
  );

  function goTo(delta: number) {
    setClientState((prev) =>
      prev
        ? { ...prev, dayIndex: (prev.dayIndex + delta + 7) % 7 }
        : prev
    );
  }

  function selectDay(i: number) {
    setClientState((prev) => (prev ? { ...prev, dayIndex: i } : prev));
  }

  return (
    <footer
      ref={sectionRef}
      className="w-full bg-burgundy text-cream pt-20 pb-10"
    >
      <div className="mx-auto w-[88%] sm:w-[80%]">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-10">
          {/* Opening hours card */}
          <div className="footer-reveal w-full lg:w-[30%]">
            <div className="bg-cream text-charcoal rounded-sm p-8">
              <h3 className="text-xs uppercase tracking-[0.25em] text-charcoal/50 mb-6">
                Opening Hours
              </h3>

              <div className="flex items-center justify-between mb-6">
                <button
                  type="button"
                  onClick={() => goTo(-1)}
                  aria-label="Previous day"
                  className="p-1 hover:text-burgundy transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                </button>
                <span className="font-display italic text-2xl">
                  {selectedDay.day}
                  {dayIndex === todayIndex && (
                    <span className="ml-2 text-xs align-middle uppercase tracking-[0.15em] text-gold not-italic font-sans">
                      Today
                    </span>
                  )}
                </span>
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  aria-label="Next day"
                  className="p-1 hover:text-burgundy transition-colors"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="border-t border-charcoal/10 pt-5 text-center">
                <p className="text-lg">{selectedDay.hours}</p>
              </div>

              <div className="mt-6 pt-5 border-t border-charcoal/10 space-y-2">
                {OPENING_HOURS.map((entry, i) => (
                  <button
                    key={entry.day}
                    type="button"
                    onClick={() => selectDay(i)}
                    className={`w-full flex items-center justify-between text-xs uppercase tracking-[0.1em] py-1 transition-colors ${
                      i === dayIndex
                        ? "text-burgundy font-medium"
                        : "text-charcoal/40 hover:text-charcoal/70"
                    }`}
                  >
                    <span>{entry.short}</span>
                    <span>{entry.hours}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Contact + nav */}
          <div className="w-full lg:w-[70%] flex flex-col gap-12">
            <div className="footer-reveal grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-cream/15">
              <div className="pb-6 sm:pb-0 sm:pr-8">
                <h4 className="text-xs uppercase tracking-[0.25em] text-cream/50 mb-3">
                  Address
                </h4>
                <p className="text-cream/90 leading-relaxed">
                  {BUSINESS.addressLine1}
                  <br />
                  {BUSINESS.addressLine2}
                </p>
              </div>
              <div className="py-6 sm:py-0 sm:px-8">
                <h4 className="text-xs uppercase tracking-[0.25em] text-cream/50 mb-3">
                  Phone
                </h4>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\s+/g, "")}`}
                  className="text-cream/90 hover:text-gold-soft transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="pt-6 sm:pt-0 sm:pl-8">
                <h4 className="text-xs uppercase tracking-[0.25em] text-cream/50 mb-3">
                  Email
                </h4>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-cream/90 hover:text-gold-soft transition-colors break-all"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </div>

            <nav className="footer-reveal flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-display italic text-2xl sm:text-3xl text-cream hover:text-gold-soft transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="footer-reveal flex flex-wrap items-center gap-6 pt-4 border-t border-cream/15">
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Depot Eatery on Instagram"
                className="hover:text-gold-soft transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Depot Eatery on Facebook"
                className="hover:text-gold-soft transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path d="M15 8h-2a2 2 0 0 0-2 2v3H9v3h2v6h3v-6h2.2l.8-3H14v-2.2c0-.44.36-.8.8-.8H16V8h-1Z" />
                </svg>
              </a>
              <span className="text-xs uppercase tracking-[0.15em] text-cream/40 ml-auto">
                Walk-ins only &middot; no reservations
              </span>
            </div>
          </div>
        </div>

        <div className="footer-reveal mt-16 text-center">
          <p className="font-display italic text-[18vw] sm:text-[12vw] lg:text-[9vw] leading-none text-cream/10 select-none">
            DEPOT
          </p>
        </div>

        <div className="footer-reveal flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream/40 pt-6 border-t border-cream/15">
          <p>
            &copy; {year ?? ""} {BUSINESS.name}. All rights
            reserved.
          </p>
          <p>Independent design concept &mdash; not an official Depot Eatery site.</p>
        </div>
      </div>
    </footer>
  );
}
