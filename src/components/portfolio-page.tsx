"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import GlowingCursor from "./glowing-cursor";
import SceneBackground from "./scene-background";
import Navbar from "./navbar";
import StickyButtons from "./sticky-buttons";
import HeroSection from "./hero-section";
import AboutSection from "./about-section";
import WorksSection from "./works-section";
import MyKitSection from "./my-kit-section";
import ServicesSection from "./services-section";
import ContactSection from "./contact-section";
import Footer from "./footer";
import ProgressBar from "./progress-bar";
import MyAchievementsSection from "./my-achievements-section";

const fadeDownVariants = {
  hidden: { opacity: 0, y: -24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const PortfolioPageComponent = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = winHeightPx > 0 ? (scrollPx / winHeightPx) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener("scroll", updateScrollProgress);
    return () => window.removeEventListener("scroll", updateScrollProgress);
  }, []);

  return (
    <div className="relative min-h-screen text-white">
      <SceneBackground />
      <GlowingCursor />
      <Navbar />
      <StickyButtons />
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeDownVariants}
      >
        <HeroSection />
        <AboutSection />
        <WorksSection />
        <MyKitSection />
        <ServicesSection />
        <MyAchievementsSection />
        <ContactSection />
      </motion.div>
      <Footer />
      <ProgressBar progress={scrollProgress} />
    </div>
  );
};

export default PortfolioPageComponent;
