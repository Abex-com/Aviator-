"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function LoadingScreen({ onComplete }) {
  const screenRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(screenRef.current, {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => {
            if (screenRef.current) {
              screenRef.current.style.display = "none";
            }
            onComplete?.();
          },
        });
      },
    });

    // Fade in text
    tl.fromTo(
      textRef.current,
      { opacity: 0 },
      { opacity: 0.4, duration: 0.8, ease: "power2.out" }
    );

    // Line progress
    tl.fromTo(
      lineRef.current,
      { width: "0%" },
      { width: "100%", duration: 2.5, ease: "power2.inOut" },
      "-=0.3"
    );

    // Hold
    tl.to({}, { duration: 0.4 });

    return () => tl.kill();
  }, [onComplete]);

  return (
    <div ref={screenRef} className="loading-screen">
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "0.85rem",
          letterSpacing: "0.5em",
          textTransform: "uppercase",
          color: "rgba(240, 235, 228, 0.25)",
        }}
      >
        AVIATOR
      </div>
      <div className="loading-line">
        <div
          ref={lineRef}
          style={{
            height: "100%",
            width: "0%",
            background: "rgba(196, 162, 101, 0.6)",
          }}
        />
      </div>
      <div ref={textRef} className="loading-text" style={{ opacity: 0 }}>
        PRIVATE AVIATION
      </div>
    </div>
  );
}
