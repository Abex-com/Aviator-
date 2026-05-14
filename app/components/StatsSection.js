"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: "24/7", label: "Concierge", suffix: "" },
  { value: 120, label: "Destinations", suffix: "+" },
  { value: 98, label: "On-Time Rate", suffix: "%" },
  { value: 15, label: "Min Boarding", suffix: " Min" },
];

function AnimatedCounter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (typeof target === "string") return;

    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 3,
      ease: "power2.out",
      onUpdate: () => setCount(Math.round(obj.val)),
    });
  }, [inView, target]);

  if (typeof target === "string") {
    return <span className="stat-number">{target}</span>;
  }

  return (
    <span className="stat-number">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 65%",
        onEnter: () => setInView(true),
      });

      // Reveal animation for stat items — slower stagger
      gsap.utils.toArray(".stat-item").forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay: i * 0.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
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
      className="relative py-40 md:py-52"
      style={{ background: "var(--color-bg)" }}
    >
      {/* Top glow divider */}
      <div className="glow-divider max-w-lg mx-auto mb-24 md:mb-36" />

      {/* Stats Grid — more breathing room */}
      <div className="max-w-[1000px] mx-auto px-8 md:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-item text-center relative"
              style={{ opacity: 0 }}
            >
              {/* Vertical divider between items (desktop) */}
              {i > 0 && (
                <div
                  className="hidden md:block absolute left-0 top-1/4 bottom-1/4"
                  style={{
                    width: "1px",
                    background:
                      "linear-gradient(180deg, transparent, rgba(196,162,101,0.08), transparent)",
                  }}
                />
              )}
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                inView={inView}
              />
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom glow divider */}
      <div className="glow-divider max-w-lg mx-auto mt-24 md:mt-36" />
    </section>
  );
}
