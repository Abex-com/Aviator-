"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Fleet", href: "#fleet" },
  { label: "Experience", href: "#experience" },
  { label: "Destinations", href: "#destinations" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        ref={navRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 3.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-1000 ${
          scrolled ? "glass-nav" : ""
        }`}
        style={{
          padding: scrolled ? "0.9rem 0" : "1.8rem 0",
        }}
      >
        <div className="flex items-center justify-between px-8 md:px-16 lg:px-24 max-w-[1800px] mx-auto">
          {/* Logo */}
          <a
            href="#"
            className="relative z-10"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "0.85rem",
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              color: scrolled
                ? "var(--color-text-primary)"
                : "rgba(240, 235, 228, 0.7)",
              textDecoration: "none",
              transition: "color 0.8s ease",
            }}
          >
            AVIATOR
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-14">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative group"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(240, 235, 228, 0.3)",
                  textDecoration: "none",
                  transition: "color 0.5s ease",
                  fontWeight: 300,
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "rgba(240, 235, 228, 0.7)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(240, 235, 228, 0.3)")
                }
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-5">
            <button
              className="btn-pill hidden md:block"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Book Flight
            </button>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-5 h-px transition-all duration-600"
                style={{
                  background: "rgba(240, 235, 228, 0.5)",
                  transform: mobileOpen
                    ? "rotate(45deg) translate(2px, 2px)"
                    : "none",
                }}
              />
              <span
                className="block w-5 h-px transition-all duration-600"
                style={{
                  background: "rgba(240, 235, 228, 0.5)",
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-3 h-px transition-all duration-600"
                style={{
                  background: "rgba(240, 235, 228, 0.5)",
                  width: mobileOpen ? "1.25rem" : "0.75rem",
                  transform: mobileOpen
                    ? "rotate(-45deg) translate(2px, -2px)"
                    : "none",
                }}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9998] lg:hidden flex flex-col items-center justify-center gap-10"
            style={{ background: "rgba(8, 8, 8, 0.98)" }}
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.8rem",
                  letterSpacing: "0.08em",
                  color: "rgba(240, 235, 228, 0.6)",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.color = "var(--color-text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(240, 235, 228, 0.6)")
                }
              >
                {item.label}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="btn-pill mt-6"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Book Flight
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
