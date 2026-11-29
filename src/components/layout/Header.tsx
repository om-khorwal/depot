"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { NAV_LINKS, BUSINESS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  // Once the hero (and its pinned darkening effect) has fully scrolled past,
  // switch the header from light-on-dark to dark-on-light for contrast
  // against the cream sections beneath it.
  useGSAP(() => {
    const trigger = ScrollTrigger.create({
      trigger: "#top",
      start: "bottom top",
      onEnter: () => setPastHero(true),
      onLeaveBack: () => setPastHero(false),
    });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    if (!overlayRef.current) return;

    if (open) {
      document.body.classList.add("no-scroll");
      gsap.set(overlayRef.current, { display: "flex" });
      gsap.fromTo(
        overlayRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power3.inOut" }
      );
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            delay: 0.2,
            ease: "power2.out",
          }
        );
      }
    } else {
      document.body.classList.remove("no-scroll");
      gsap.to(overlayRef.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          if (overlayRef.current) gsap.set(overlayRef.current, { display: "none" });
        },
      });
    }
  }, [open]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`w-full transition-colors duration-300 ${
          pastHero ? "bg-black/90 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="w-full px-5 sm:px-8 py-5 sm:py-6 grid grid-cols-3 items-center text-white">
          <div className="flex items-center gap-2 justify-self-start">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex items-center gap-2 group"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={1.5} />
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] font-medium group-hover:text-gold-soft transition-colors">
                Menu
              </span>
            </button>
          </div>

          <div className="justify-self-center text-center">
            <a
              href="#top"
              aria-label={BUSINESS.name}
              className="inline-flex items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/depot-logo.svg"
                alt={BUSINESS.name}
                className="h-8 sm:h-10 w-auto brightness-0 invert"
              />
            </a>
          </div>

          <div className="justify-self-end flex items-center gap-2 sm:gap-3">
            <a
              href="#visit"
              className="rounded-full border border-white text-white px-3 sm:px-5 py-2 text-[10px] sm:text-xs uppercase tracking-[0.15em] transition-colors hover:border-gold hover:text-gold-soft"
            >
              Order
            </a>
            <a
              href="#visit"
              className="rounded-full bg-black border border-white text-white px-3 sm:px-5 py-2 text-[10px] sm:text-xs uppercase tracking-[0.15em] transition-colors hover:bg-white hover:text-black"
            >
              Walk In
            </a>
          </div>
        </div>
      </header>

      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="fixed inset-0 z-50 bg-cream-soft text-charcoal flex-col items-center justify-center hidden"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
          className="absolute top-6 right-5 sm:top-8 sm:right-8 hover:text-burgundy transition-colors"
        >
          <X className="w-7 h-7" strokeWidth={1.5} />
        </button>

        <div
          ref={linksRef}
          className="flex flex-col items-center gap-5 sm:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display italic text-2xl sm:text-4xl hover:text-burgundy transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
