"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicTransition() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const ctx = gsap.context(() => {
      // Image parallax pan — slower, more cinematic
      gsap.fromTo(
        imageRef.current,
        { y: 60, scale: 1.06, opacity: 0.2 },
        {
          y: -30,
          scale: 1,
          opacity: 0.85,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "bottom 15%",
            scrub: 2,
          },
        }
      );

      // Runway line animation — slower
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 55%",
            end: "top 25%",
            scrub: 1.5,
          },
        }
      );

      // Heading reveal — more dramatic ease
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Subtext reveal
      gsap.fromTo(
        subRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "var(--color-bg)",
        minHeight: "110vh",
        paddingTop: "10vh",
        paddingBottom: "10vh",
      }}
      id="destinations"
    >
      {/* Atmospheric gradient top */}
      <div
        className="absolute top-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(180deg, var(--color-bg) 0%, transparent 100%)",
          zIndex: 2,
        }}
      />

      {/* Aircraft Image — larger, more breathing room */}
      <div
        ref={imageRef}
        className="relative w-full max-w-5xl mx-auto px-8 md:px-16"
        style={{ opacity: 0.2 }}
      >
        <div className="relative w-full aspect-[16/8] overflow-hidden">
          <Image
            src="/media/brand-aerial.jpeg"
            alt="Private jet on runway at dusk"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 80vw"
            quality={90}
          />
          {/* Soft atmospheric vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(8,8,8,0.6) 100%)",
            }}
          />
        </div>
      </div>

      {/* Runway Line — thinner, subtler */}
      <div
        ref={lineRef}
        className="w-full max-w-sm mx-auto mt-20 md:mt-28 mb-14 md:mb-20"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(196,162,101,0.3), transparent)",
          transformOrigin: "center",
          transform: "scaleX(0)",
        }}
      />

      {/* Text Content — more breathing room */}
      <div className="text-center px-8 relative z-10">
        <h2
          ref={headingRef}
          className="heading-display"
          style={{
            fontSize: "clamp(2.5rem, 5.5vw, 5rem)",
            marginBottom: "1.5rem",
          }}
        >
          Precision In Motion
        </h2>
        <p
          ref={subRef}
          className="text-body max-w-sm mx-auto"
          style={{ opacity: 0, fontSize: "0.9rem" }}
        >
          Every departure is orchestrated with uncompromising detail.
        </p>
      </div>

      {/* Atmospheric gradient bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(0deg, var(--color-bg) 0%, transparent 100%)",
          zIndex: 2,
        }}
      />
    </section>
  );
}
