"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;

    // Hero parallax — gentle slow zoom on scroll
    gsap.to(video, {
      scale: 1.08,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 2,
      },
    });

    // Content fade-out on scroll — slower, more cinematic
    gsap.to(content, {
      y: -60,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "25% top",
        end: "65% top",
        scrub: 1.5,
      },
    });

    // Overlay darken on scroll — gentler
    gsap.to(overlayRef.current, {
      background:
        "linear-gradient(180deg, rgba(8,8,8,0.6) 0%, rgba(8,8,8,0.9) 100%)",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "50% top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    return () => ScrollTrigger.getAll().forEach((st) => st.kill());
  }, []);

  // Fewer, subtler particles
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    delay: Math.random() * 8,
    duration: Math.random() * 6 + 10,
  }));

  // Cinematic easing
  const cinematic = [0.05, 0.7, 0.1, 1];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[120vh] overflow-hidden"
      id="hero"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: "scale(1.01)" }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Overlay — much softer */}
      <div ref={overlayRef} className="video-overlay" />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(8,8,8,0.4) 100%)",
        }}
      />

      {/* Floating Particles — fewer, calmer */}
      <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              top: p.top,
              width: p.size + "px",
              height: p.size + "px",
              animationDelay: p.delay + "s",
              animationDuration: p.duration + "s",
            }}
          />
        ))}
      </div>

      {/* Hero Content — more vertical breathing room */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-[3] flex flex-col items-center justify-end text-center px-8 pb-[18vh] md:pb-[16vh]"
      >
        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1.5, delay: 3.2, ease: cinematic }}
          className="text-label mb-10 md:mb-14"
        >
          GLOBAL PRIVATE AVIATION
        </motion.div>

        {/* Hero Heading — word by word, not character */}
        <motion.h1 className="heading-hero">
          {["Beyond", "Commercial", "Travel."].map((word, wi) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.2,
                delay: 3.4 + wi * 0.25,
                ease: cinematic,
              }}
              style={{ display: "block" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtext — more breathing room */}
        <motion.p
          className="text-body mt-10 md:mt-14 max-w-md mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 4.5, ease: cinematic }}
          style={{ fontSize: "0.9rem", lineHeight: 1.9 }}
        >
          Private jet experiences engineered for discretion, comfort,
          and absolute freedom.
        </motion.p>

        {/* Single elegant CTA — less is more */}
        <motion.div
          className="mt-14 md:mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 5, ease: cinematic }}
        >
          <a href="#fleet" className="btn-luxury">
            Explore Fleet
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
          </a>
        </motion.div>

        {/* Scroll Indicator — subtler */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.5, delay: 5.5 }}
        >
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.5rem",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "var(--color-text-muted)",
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: "1px",
              height: "30px",
              background:
                "linear-gradient(180deg, rgba(196,162,101,0.4) 0%, transparent 100%)",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
