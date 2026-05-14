"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const fleetData = [
  {
    video: "/media/fleet1.mp4",
    name: "Sovereign 8000",
    tagline: "Intercontinental Authority",
    range: "7,700 nm",
    speed: "Mach 0.925",
    capacity: "19 Passengers",
    cabinClass: "Ultra Long Range",
  },
  {
    video: "/media/Fleet2.mp4",
    name: "Meridian 600",
    tagline: "Transcontinental Precision",
    range: "6,200 nm",
    speed: "Mach 0.90",
    capacity: "14 Passengers",
    cabinClass: "Super Mid-Size",
  },
  {
    video: "/media/fleet3.mp4",
    name: "Ascent 450",
    tagline: "Metropolitan Command",
    range: "3,800 nm",
    speed: "Mach 0.85",
    capacity: "10 Passengers",
    cabinClass: "Mid-Size",
  },
];

export default function FleetShowcase() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const panelsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = panelsRef.current.filter(Boolean);
      const totalScroll = (panels.length - 1) * 100;

      // Section heading — slower, more dramatic
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Horizontal scroll — slightly smoother scrub
      const scrollTween = gsap.to(containerRef.current, {
        x: () => -(containerRef.current.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}%`,
          pin: true,
          scrub: 1.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Individual panel animations
      panels.forEach((panel, i) => {
        const video = panel.querySelector("video");
        const content = panel.querySelector(".fleet-content");

        // Subtle cinematic drift on video — feel alive
        if (video) {
          gsap.fromTo(
            video,
            { scale: 1.04, opacity: 0.3, x: 20 },
            {
              scale: 1,
              opacity: 0.85,
              x: -20,
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: "left 90%",
                end: "right 10%",
                scrub: 2,
              },
            }
          );
        }

        // Content reveal — from bottom, slower
        if (content) {
          gsap.fromTo(
            content,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 1.2,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panel,
                containerAnimation: scrollTween,
                start: "left 55%",
                toggleActions: "play none none reverse",
              },
            }
          );
        }

        // Play video when in view
        if (video) {
          ScrollTrigger.create({
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left 70%",
            end: "right 30%",
            onEnter: () => video.play?.().catch(() => {}),
            onLeave: () => video.pause?.(),
            onEnterBack: () => video.play?.().catch(() => {}),
            onLeaveBack: () => video.pause?.(),
          });
        }
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative" id="fleet">
      {/* Section Header — more spacious */}
      <div
        ref={headingRef}
        className="text-center py-32 md:py-44 px-8"
        style={{ background: "var(--color-bg)" }}
      >
        <div className="text-label mb-8">THE FLEET</div>
        <h2
          className="heading-display"
          style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
        >
          Aircraft, Redefined.
        </h2>
        <p className="text-body mt-8 max-w-md mx-auto" style={{ fontSize: "0.9rem" }}>
          Three aircraft classes. One unwavering standard.
        </p>
      </div>

      {/* Horizontal Scroll Panels */}
      <div className="relative overflow-hidden" style={{ height: "100vh" }}>
        <div
          ref={containerRef}
          className="fleet-scroll-container absolute top-0 left-0 h-full"
        >
          {fleetData.map((aircraft, i) => (
            <div
              key={i}
              ref={(el) => (panelsRef.current[i] = el)}
              className="fleet-panel"
            >
              {/* Video Background — object-fit contain for full aircraft visibility */}
              <video
                className="absolute inset-0 w-full h-full"
                muted
                loop
                playsInline
                preload="metadata"
                style={{
                  objectFit: "contain",
                  objectPosition: "center 40%",
                  transform: "scale(1.04)",
                  opacity: 0.3,
                }}
              >
                <source src={aircraft.video} type="video/mp4" />
              </video>

              {/* Environmental background — subtle atmospheric fill */}
              <div
                className="absolute inset-0"
                style={{
                  background: "var(--color-bg)",
                  zIndex: -1,
                }}
              />

              {/* Soft cinematic vignette — not heavy overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 40%, transparent 35%, rgba(8,8,8,0.5) 100%)",
                  zIndex: 1,
                }}
              />

              {/* Bottom gradient for text legibility */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[45%]"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.4) 50%, transparent 100%)",
                  zIndex: 1,
                }}
              />

              {/* Panel Number — very subtle watermark */}
              <div
                className="absolute top-[15%] right-[8%] z-[2]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(8rem, 18vw, 16rem)",
                  color: "rgba(255,255,255,0.015)",
                  lineHeight: 1,
                  fontWeight: 400,
                }}
              >
                0{i + 1}
              </div>

              {/* Content — lower-left, editorial positioning */}
              <div
                className="fleet-content relative z-10 px-10 md:px-16 lg:px-24 pb-4 max-w-2xl"
                style={{ opacity: 0 }}
              >
                <div
                  className="text-label mb-5"
                  style={{ opacity: 0.7 }}
                >
                  {aircraft.cabinClass}
                </div>
                <h3
                  className="heading-display mb-3"
                  style={{
                    fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                    lineHeight: 1,
                  }}
                >
                  {aircraft.name}
                </h3>
                <p
                  className="mb-10"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1rem",
                    color: "rgba(240, 235, 228, 0.35)",
                    fontStyle: "italic",
                    fontWeight: 400,
                  }}
                >
                  {aircraft.tagline}
                </p>

                {/* Minimal specs — only 3, less dense */}
                <div className="flex gap-10 md:gap-14">
                  {[
                    { label: "Range", value: aircraft.range },
                    { label: "Speed", value: aircraft.speed },
                    { label: "Capacity", value: aircraft.capacity },
                  ].map((spec, si) => (
                    <div key={si}>
                      <div
                        style={{
                          fontSize: "0.5rem",
                          letterSpacing: "0.25em",
                          textTransform: "uppercase",
                          color: "rgba(196, 162, 101, 0.6)",
                          marginBottom: "0.4rem",
                        }}
                      >
                        {spec.label}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-body)",
                          fontSize: "0.85rem",
                          fontWeight: 300,
                          color: "rgba(240, 235, 228, 0.7)",
                        }}
                      >
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
