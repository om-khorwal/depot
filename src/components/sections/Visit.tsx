"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";
import { BUSINESS, OPENING_HOURS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Visit() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS.address
  )}`;

  useGSAP(
    () => {
      gsap.fromTo(
        ".visit-reveal",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: "top 78%" },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="visit"
      className="w-full lg:h-screen bg-cream-soft grid grid-cols-1 lg:grid-cols-2"
    >
      <div
        ref={sectionRef}
        className="flex items-center py-20 sm:py-24 lg:py-0 order-2 lg:order-1"
      >
        <div className="w-[88%] sm:w-[80%] lg:w-full lg:max-w-xl mx-auto lg:mx-0 lg:pl-[10%] xl:pl-[12%] lg:pr-10">
          <div className="visit-reveal mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-burgundy/70 mb-4">
              Visit Depot
            </p>
            <h2 className="font-display italic text-3xl sm:text-4xl text-charcoal leading-tight mb-4">
              Walk in. We&apos;ll have a table.
            </h2>
            <p className="text-sm text-charcoal/60 leading-relaxed">
              Depot is walk-in only &mdash; no reservations required. The
              ORDER button in this concept represents a future online
              service, not a live one.
            </p>
          </div>

          <div className="flex flex-col gap-7">
            <div className="visit-reveal">
              <div className="flex items-start gap-3 mb-2">
                <MapPin className="w-5 h-5 text-gold mt-0.5" strokeWidth={1.3} />
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal/40 mb-1">
                    Address
                  </h3>
                  <p className="text-charcoal/80 leading-relaxed">
                    {BUSINESS.addressLine1}
                    <br />
                    {BUSINESS.addressLine2}
                  </p>
                </div>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-gold hover:text-burgundy transition-colors ml-8"
              >
                Get Directions
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>

            <div className="visit-reveal flex items-start gap-3">
              <Clock className="w-5 h-5 text-gold mt-0.5" strokeWidth={1.3} />
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal/40 mb-1">
                  Opening Hours
                </h3>
                <p className="text-charcoal/80">
                  Mon&ndash;Fri {OPENING_HOURS[0].hours}
                  <br />
                  Sat {OPENING_HOURS[5].hours} &middot; Sun{" "}
                  {OPENING_HOURS[6].hours}
                </p>
              </div>
            </div>

            <div className="visit-reveal flex items-start gap-3">
              <Phone className="w-5 h-5 text-gold mt-0.5" strokeWidth={1.3} />
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal/40 mb-1">
                  Phone
                </h3>
                <a
                  href={`tel:${BUSINESS.phone.replace(/\s+/g, "")}`}
                  className="text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="visit-reveal flex items-start gap-3">
              <Mail className="w-5 h-5 text-gold mt-0.5" strokeWidth={1.3} />
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-charcoal/40 mb-1">
                  Email
                </h3>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-charcoal/80 hover:text-burgundy transition-colors"
                >
                  {BUSINESS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-[50vh] lg:h-full order-1 lg:order-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/depot-59.jpg"
          alt="A shared table at Depot Eatery"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
