"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Dedicated Concierge",
    description:
      "A single point of contact who anticipates every need — from in-flight cuisine to ground transport.",
  },
  {
    title: "Priority Scheduling",
    description:
      "48-hour notice. Same-day availability. Your schedule dictates ours.",
  },
  {
    title: "Tailored Experiences",
    description:
      "Bespoke menus. Custom cabin configurations. We adapt the aircraft to your occasion.",
  },
  {
    title: "Global Access",
    description:
      "120+ destinations. Private FBO networks worldwide. Permits handled seamlessly.",
  },
];

export default function MembershipSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        ".membership-heading",
        { opacity: 0, y: 50 },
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

      // Cards stagger — slower, calmer
      gsap.utils.toArray(".membership-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 40%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-40 md:py-56"
      style={{ background: "var(--color-bg-elevated)" }}
      id="membership"
    >
      {/* Background atmospheric gradient — very subtle */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 25% 50%, rgba(196,162,101,0.02) 0%, transparent 55%)",
        }}
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-8 md:px-16">
        {/* Heading — more spacious */}
        <div className="text-center mb-24 md:mb-36">
          <div className="text-label mb-8">MEMBERSHIP</div>
          <h2
            className="membership-heading heading-display"
            style={{ fontSize: "clamp(2.5rem, 4.5vw, 4rem)" }}
          >
            Membership Designed
            <br />
            Around You.
          </h2>
          <p className="text-body mt-8 max-w-md mx-auto" style={{ fontSize: "0.9rem" }}>
            An invitation to fly differently. Tailored access.
            Uncompromising service. Complete discretion.
          </p>
        </div>

        {/* Features Grid — removed icons for cleaner editorial feel */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((feature, i) => (
            <div
              key={i}
              className="membership-card"
              style={{ opacity: 0 }}
            >
              <div
                style={{
                  fontSize: "0.5rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "rgba(196, 162, 101, 0.5)",
                  marginBottom: "1.5rem",
                }}
              >
                0{i + 1}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.25rem",
                  marginBottom: "1rem",
                  fontWeight: 400,
                  color: "var(--color-text-primary)",
                }}
              >
                {feature.title}
              </h3>
              <p className="text-body" style={{ fontSize: "0.85rem", lineHeight: 1.8 }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA — more breathing room */}
        <div className="text-center mt-20 md:mt-28">
          <button className="btn-luxury">
            Request Membership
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
      </div>
    </section>
  );
}
