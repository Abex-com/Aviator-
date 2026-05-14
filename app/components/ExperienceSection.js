"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax images — slower
      gsap.utils.toArray(".exp-parallax-img").forEach((img) => {
        gsap.fromTo(
          img,
          { y: 40, scale: 1.05 },
          {
            y: -40,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: img,
              start: "top bottom",
              end: "bottom top",
              scrub: 2,
            },
          }
        );
      });

      // Text reveals — slower, calmer
      gsap.utils.toArray(".exp-text-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Image mask reveals — slower, smoother
      gsap.utils.toArray(".exp-img-mask").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 10% 10% 10%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: el,
              start: "top 65%",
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
      className="relative py-40 md:py-56 overflow-hidden"
      style={{ background: "var(--color-bg)" }}
      id="experience"
    >
      {/* Experience Block 1 — Split Layout, more space */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24 mb-40 md:mb-56">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 md:gap-24 items-center">
          {/* Image side */}
          <div className="exp-img-mask relative overflow-hidden">
            <div className="relative w-full aspect-[3/4] md:aspect-[4/5]">
              <Image
                src="/media/visvual1.jpeg"
                alt="Private jet at sunset on tarmac"
                fill
                className="object-cover exp-parallax-img"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 70%, rgba(8,8,8,0.35) 100%)",
                }}
              />
            </div>
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center">
            <div className="exp-text-reveal">
              <div className="text-label mb-10">THE EXPERIENCE</div>
              <h2
                className="heading-display mb-10"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
              >
                Luxury
                <br />
                Without Delay.
              </h2>
              <p className="text-body mb-10 max-w-sm">
                No terminals. No queues. No compromise. From private lounges to
                tarmac boarding, every touchpoint is calibrated for those who
                refuse to wait.
              </p>
            </div>

            <div className="exp-text-reveal mt-12">
              <div
                className="glow-divider mb-12"
                style={{ maxWidth: "60px" }}
              />
              <h3
                className="heading-display mb-6"
                style={{
                  fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                  color: "rgba(240, 235, 228, 0.4)",
                }}
              >
                Every Minute Matters.
              </h3>
              <p className="text-body max-w-sm" style={{ fontSize: "0.9rem" }}>
                Dedicated handlers. Customs pre-clearance. Door-to-door
                coordination.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Block 2 — Full Width Statement */}
      <div className="max-w-[1400px] mx-auto px-8 md:px-16 lg:px-24">
        <div className="exp-text-reveal text-center mb-20 md:mb-28">
          <h2
            className="heading-display"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 6rem)",
              lineHeight: 1,
            }}
          >
            Time Belongs
            <br />
            <span style={{ color: "var(--color-accent)", opacity: 0.8 }}>
              To You.
            </span>
          </h2>
        </div>

        {/* Full width cinematic image */}
        <div className="exp-img-mask relative overflow-hidden">
          <div className="relative w-full aspect-[21/9]">
            <Image
              src="/media/brand-aerial.jpeg"
              alt="Luxury private jet boarding at twilight"
              fill
              className="object-cover exp-parallax-img"
              sizes="100vw"
              quality={90}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 35%, rgba(8,8,8,0.45) 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
