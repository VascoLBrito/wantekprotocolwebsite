"use client";
import { useEffect, useRef, useState } from "react";
import Hero from "@/components/Hero";
import { Footer } from "@/components/Footer";
import Header from "@/components/Header";
import Products from "@/components/Products";
import Investigation from "@/components/Investigation";
import MiniCTA from "@/components/CTA";
import Stats from "@/components/Metrics";
import AboutCTA from "@/components/1CTA";
import HeaderMobile from "@/components/mobile/HeaderMobile";

export default function HomePage() {
  const heroRef = useRef(null);
  const [showHeader, setShowHeader] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 950); // md breakpoint
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sectionSpeed = -0.08;
      document.documentElement.style.setProperty(
        "--section-parallax",
        `${scrollY * sectionSpeed}px`
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection observer to toggle header
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowHeader(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.35,
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  return (
    <>
      {isMobile ? (
        <HeaderMobile />
      ) : (
        <Header variant={showHeader ? "sticky" : "hero"} />
      )}

      <main>
        <div className="w-full z-[1]" ref={heroRef}>
          <Hero />
        </div>
        <div className="relative z-1">
          <Investigation />
          <Stats />
          <AboutCTA />
          <Products />
          <MiniCTA />
        </div>
        <Footer />
      </main>
    </>
  );
}
