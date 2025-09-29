// Hero.tsx
"use client";
import React, { useEffect } from "react";
import Title from "./TitleComponent";

function Hero() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = -window.scrollY;
      const sectionSpeed = 0.4;
      const offset = scrollY * sectionSpeed;
      document.documentElement.style.setProperty(
        "--section-parallax",
        `${offset}px`
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative m-auto overflow-hidden h-[78vh] sm:h-[85vh] w-full flex bg-center bg-cover bg-black/80 ">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-center bg-cover opacity-50 brightness-50"
        style={{
          backgroundImage: "url('/bg.png')",
        }}
      ></div>
      <div
        className="absolute inset-0 transition-colors bg-center bg-cover -z-1 opacity-90 blur-[1px]"
        style={{
          backgroundImage: "url('/bgaçores.jpg')",
        }}
      ></div>

      {/* Content */}
      <div className="relative z-10 flex w-full px-4 sm:px-8 text-center text-foreground">
        <Title />
      </div>
    </section>
  );
}

export default Hero;
