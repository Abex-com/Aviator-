"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  {
    title: "Fleet",
    items: ["Sovereign 8000", "Meridian 600", "Ascent 450"],
  },
  {
    title: "Services",
    items: ["Private Charter", "Membership", "Concierge"],
  },
  {
    title: "Company",
    items: ["About", "Careers", "Contact"],
  },
];

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-inner",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, footerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative pt-24 pb-16"
      style={{
        background: "var(--color-bg)",
        borderTop: "1px solid rgba(255,255,255,0.03)",
      }}
    >
      <div className="footer-inner max-w-[1300px] mx-auto px-8 md:px-16 lg:px-24">
        {/* Top — Logo + Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-10 mb-20">
          {/* Logo area */}
          <div className="md:col-span-4">
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.9rem",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
                color: "rgba(240, 235, 228, 0.6)",
              }}
            >
              AVIATOR
            </div>
            <p
              className="text-body"
              style={{
                fontSize: "0.8rem",
                maxWidth: "260px",
                lineHeight: 1.8,
                color: "var(--color-text-muted)",
              }}
            >
              Ultra-premium private aviation for the discerning traveler.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group, i) => (
            <div key={i} className="md:col-span-2">
              <div
                style={{
                  fontSize: "0.55rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "rgba(196, 162, 101, 0.45)",
                  marginBottom: "1.5rem",
                }}
              >
                {group.title}
              </div>
              <ul className="flex flex-col gap-3">
                {group.items.map((item, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--color-text-muted)",
                        textDecoration: "none",
                        transition: "color 0.4s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.target.style.color =
                          "rgba(240, 235, 228, 0.5)")
                      }
                      onMouseLeave={(e) =>
                        (e.target.style.color =
                          "var(--color-text-muted)")
                      }
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div className="md:col-span-2">
            <div
              style={{
                fontSize: "0.55rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(196, 162, 101, 0.45)",
                marginBottom: "1.5rem",
              }}
            >
              Contact
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:fly@aviator.com"
                style={{
                  fontSize: "0.75rem",
                  color: "var(--color-text-muted)",
                  textDecoration: "none",
                }}
              >
                fly@aviator.com
              </a>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--color-text-muted)",
                }}
              >
                +1 (800) AVT-JETS
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.03)",
            marginBottom: "2rem",
          }}
        />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontSize: "0.6rem",
              color: "rgba(240, 235, 228, 0.15)",
              letterSpacing: "0.12em",
            }}
          >
            © 2026 AVIATOR. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy", "Terms"].map((item) => (
              <a
                key={item}
                href="#"
                style={{
                  fontSize: "0.6rem",
                  color: "rgba(240, 235, 228, 0.15)",
                  textDecoration: "none",
                  letterSpacing: "0.12em",
                  transition: "color 0.4s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "rgba(240, 235, 228, 0.3)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(240, 235, 228, 0.15)")
                }
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
