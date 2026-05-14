"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image parallax — gentler
      gsap.fromTo(
        imageRef.current,
        { scale: 1.1, y: 30 },
        {
          scale: 1,
          y: -30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2,
          },
        }
      );

      // Content reveal — slower, more dramatic
      gsap.fromTo(
        ".cta-content",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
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
      className="relative overflow-hidden flex items-center justify-center"
      style={{ minHeight: "110vh" }}
      id="contact"
    >
      {/* Background Image */}
      <div ref={imageRef} className="absolute inset-0">
        <Image
          src="/media/visvual1.jpeg"
          alt="Private jet at sunset"
          fill
          className="object-cover"
          sizes="100vw"
          quality={90}
        />
      </div>

      {/* Softer overlay — less dense, more atmospheric */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(8,8,8,0.3) 0%, rgba(8,8,8,0.55) 50%, rgba(8,8,8,0.85) 100%)",
          zIndex: 1,
        }}
      />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(8,8,8,0.35) 100%)",
          zIndex: 2,
        }}
      />

      {/* Content — grand, spacious */}
      <div className="cta-content relative z-10 text-center px-8 max-w-3xl mx-auto">
        <div className="text-label mb-12">BEGIN YOUR JOURNEY</div>
        <h2
          className="heading-display mb-10"
          style={{
            fontSize: "clamp(3rem, 7vw, 6.5rem)",
            lineHeight: 0.95,
          }}
        >
          The World Waits
          <br />
          For No One.
        </h2>
        <p
          className="text-body mb-16 max-w-sm mx-auto"
          style={{ fontSize: "0.95rem" }}
        >
          Experience private aviation without compromise.
        </p>
        <button className="btn-luxury">
          Begin Your Journey
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
