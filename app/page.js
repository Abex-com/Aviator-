"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";

// Dynamic imports for performance — heavy animation components load client-side only
const SmoothScroll = dynamic(() => import("./components/SmoothScroll"), {
  ssr: false,
});
const LuxuryCursor = dynamic(() => import("./components/LuxuryCursor"), {
  ssr: false,
});
const LoadingScreen = dynamic(() => import("./components/LoadingScreen"), {
  ssr: false,
});
const Navbar = dynamic(() => import("./components/Navbar"), { ssr: false });
const HeroSection = dynamic(() => import("./components/HeroSection"), {
  ssr: false,
});
const CinematicTransition = dynamic(
  () => import("./components/CinematicTransition"),
  { ssr: false }
);
const CabinExperience = dynamic(
  () => import("./components/CabinExperience"),
  { ssr: false }
);
const FleetShowcase = dynamic(() => import("./components/FleetShowcase"), {
  ssr: false,
});
const ExperienceSection = dynamic(
  () => import("./components/ExperienceSection"),
  { ssr: false }
);
const StatsSection = dynamic(() => import("./components/StatsSection"), {
  ssr: false,
});
const MembershipSection = dynamic(
  () => import("./components/MembershipSection"),
  { ssr: false }
);
const FinalCTA = dynamic(() => import("./components/FinalCTA"), {
  ssr: false,
});
const Footer = dynamic(() => import("./components/Footer"), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      {/* Loading Screen */}
      {!loaded && <LoadingScreen onComplete={handleLoadComplete} />}

      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Custom Cursor */}
      <LuxuryCursor />

      {/* Smooth Scroll Wrapper */}
      <SmoothScroll>
        {/* Navigation */}
        <Navbar />

        <main>
          {/* 1. Hero */}
          <HeroSection />

          {/* 2. Cinematic Transition */}
          <CinematicTransition />

          {/* 3. Cabin Experience */}
          <CabinExperience />

          {/* 4. Fleet Showcase */}
          <FleetShowcase />

          {/* 5. Experience Section */}
          <ExperienceSection />

          {/* 6. Stats Section */}
          <StatsSection />

          {/* 7. Membership */}
          <MembershipSection />

          {/* 8. Final CTA */}
          <FinalCTA />
        </main>

        {/* Footer */}
        <Footer />
      </SmoothScroll>
    </>
  );
}
