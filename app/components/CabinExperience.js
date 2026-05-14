"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function CabinExperience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered reveal for each cabin block — slower, more cinematic
      gsap.utils.toArray(".cabin-block").forEach((block, i) => {
        const img = block.querySelector(".cabin-img-wrapper");
        const text = block.querySelector(".cabin-text");

        gsap.fromTo(
          img,
          {
            clipPath:
              i % 2 === 0
                ? "inset(0 100% 0 0)"
                : "inset(0 0 0 100%)",
            scale: 1.06,
          },
          {
            clipPath: "inset(0 0% 0 0%)",
            scale: 1,
            duration: 1.8,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: block,
              start: "top 65%",
              toggleActions: "play none none reverse",
            },
          }
        );

        gsap.fromTo(
          text,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: block,
              start: "top 50%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Section heading
      gsap.fromTo(
        ".cabin-section-heading",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 55%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-40 md:py-56"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Section Label + Heading — more breathing room */}
      <div className="text-center px-8 mb-32 md:mb-48">
        <div className="text-label mb-8">THE CABIN</div>
        <h2
          className="cabin-section-heading heading-display"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          In Flight, Reimagined.
        </h2>
      </div>

      {/* Cabin Block 1 — Wide image left, text right */}
      <div className="cabin-block max-w-[1500px] mx-auto px-8 md:px-16 lg:px-24 mb-40 md:mb-56">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-20 items-center">
          {/* Image — spans 7 cols */}
          <div className="lg:col-span-7">
            <div className="cabin-img-wrapper relative overflow-hidden">
              <div className="relative w-full aspect-[4/3] md:aspect-[16/10]">
                <Image
                  src="/media/Interior1.jpeg"
                  alt="Luxury private jet cabin interior with leather seats"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  quality={90}
                />
                {/* Warm ambient overlay */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(196,162,101,0.04) 0%, transparent 40%, rgba(8,8,8,0.2) 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Text — spans 5 cols, more breathing room */}
          <div className="cabin-text lg:col-span-5 lg:pl-10" style={{ opacity: 0 }}>
            <div className="text-label mb-8">INTERIOR DESIGN</div>
            <h3
              className="heading-display mb-8"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
            >
              The Cabin Becomes
              <br />
              The Destination.
            </h3>
            <p className="text-body mb-10 max-w-sm">
              Hand-stitched leather. Milled walnut panels. Acoustically
              engineered silence. Every element exists to dissolve the
              boundary between transit and arrival.
            </p>
            <div
              className="glow-divider mb-10"
              style={{ maxWidth: "80px" }}
            />
            <div className="flex gap-16">
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--color-text-primary)",
                    fontWeight: 400,
                  }}
                >
                  6,000 ft
                </div>
                <div
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  Cabin Altitude
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--color-text-primary)",
                    fontWeight: 400,
                  }}
                >
                  99.97%
                </div>
                <div
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  Air Purity
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cabin Block 2 — Text left, image right (reversed) */}
      <div className="cabin-block max-w-[1500px] mx-auto px-8 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-20 items-center">
          {/* Text — spans 5 cols */}
          <div
            className="cabin-text lg:col-span-5 lg:pr-10 order-2 lg:order-1"
            style={{ opacity: 0 }}
          >
            <div className="text-label mb-8">CRAFTSMANSHIP</div>
            <h3
              className="heading-display mb-8"
              style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)" }}
            >
              Where Silence
              <br />
              Speaks Volumes.
            </h3>
            <p className="text-body mb-10 max-w-sm">
              Triple-layer acoustic insulation. Pressurization calibrated for
              wellbeing. The cabin whispers refinement in every detail — from
              ambient lighting to bespoke fragrance systems.
            </p>
            <div
              className="glow-divider mb-10"
              style={{ maxWidth: "80px" }}
            />
            <div className="flex gap-16">
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--color-text-primary)",
                    fontWeight: 400,
                  }}
                >
                  &lt;48 dB
                </div>
                <div
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  Noise Level
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.4rem",
                    color: "var(--color-text-primary)",
                    fontWeight: 400,
                  }}
                >
                  16 Zones
                </div>
                <div
                  style={{
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "var(--color-text-muted)",
                    marginTop: "0.4rem",
                  }}
                >
                  Ambient Lighting
                </div>
              </div>
            </div>
          </div>

          {/* Image — spans 7 cols */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="cabin-img-wrapper relative overflow-hidden">
              <div className="relative w-full aspect-[4/3] md:aspect-[16/10]">
                <Image
                  src="/media/Interior2.jpeg"
                  alt="Private jet cabin seating with cloud views"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  quality={90}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(200deg, rgba(196,162,101,0.04) 0%, transparent 40%, rgba(8,8,8,0.2) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
