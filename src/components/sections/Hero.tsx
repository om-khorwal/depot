"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const [videoFailed, setVideoFailed] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ delay: 0.3 });
    tl.fromTo(
      eyebrowRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }
    )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      )
      .fromTo(
        bodyRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
        "-=0.35"
      );

    return () => {
      tl.kill();
    };
  }, []);

  // Scroll-triggered video darkening: pin the hero in place while a black
  // overlay fades in with scroll progress, then release into normal scroll.
  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion || !overlayRef.current) return;

      gsap.to(overlayRef.current, {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=600",
          scrub: 1,
          pin: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="video-section relative w-full h-[100svh] flex items-center justify-center overflow-hidden bg-charcoal"
    >
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_rgba(198,161,91,0.18),_transparent_55%),radial-gradient(circle_at_75%_75%,_rgba(74,20,32,0.65),_transparent_60%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/90"
          aria-hidden
        />
        {!videoFailed && (
          <video
            className="absolute inset-0 w-full h-full object-cover opacity-70 motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            poster="/images/depot-eatery-3.jpg"
            onError={() => setVideoFailed(true)}
          >
            <source src="/videos/depot-hero.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-charcoal/55" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_30%,_rgba(25,22,26,0.55)_100%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl">
        <p
          ref={eyebrowRef}
          className="text-gold-soft text-xs sm:text-sm uppercase tracking-[0.3em] mb-5"
        >
          Auckland &middot; New Zealand
        </p>
        <h1
          ref={headlineRef}
          className="font-display italic text-white text-4xl sm:text-6xl md:text-7xl leading-[1.05] mb-6"
        >
          Good food.
          <br />
          Better times.
        </h1>
        <p
          ref={bodyRef}
          className="text-cream/80 text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed"
        >
          Fast, fun and fresh. Seasonal food, charcoal cooking, and good
          times around the table.
        </p>
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#menu"
            className="rounded-full bg-gold text-charcoal px-8 py-3 text-xs uppercase tracking-[0.2em] hover:bg-gold-soft transition-colors"
          >
            Explore Menu
          </a>
          <a
            href="#visit"
            className="rounded-full border border-white/60 text-white px-8 py-3 text-xs uppercase tracking-[0.2em] hover:border-gold hover:text-gold-soft transition-colors"
          >
            Find Us
          </a>
        </div>
      </div>

      <div className="absolute bottom-7 left-0 w-full flex flex-col items-center gap-3 text-white/70 z-10">
        <span className="text-[10px] uppercase tracking-[0.3em]">
          Scroll to explore
        </span>
        <span className="relative block w-px h-10 overflow-hidden bg-white/20">
          <span className="absolute top-0 left-0 w-px h-4 bg-gold-soft animate-[scrollLine_2.2s_ease-in-out_infinite]" />
        </span>
      </div>

      <div
        ref={overlayRef}
        className="video-overlay absolute inset-0 bg-black opacity-0 pointer-events-none z-30"
        aria-hidden
      />

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          60% { transform: translateY(150%); }
          100% { transform: translateY(150%); }
        }
      `}</style>
    </section>
  );
}
