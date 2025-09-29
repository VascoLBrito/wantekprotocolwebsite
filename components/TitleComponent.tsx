"use client";
import { motion } from "framer-motion";
import Image from "next/image";

import { useEffect } from "react";

export default function Title() {
  useEffect(() => {
    const titleScroll = () => {
      const scrollY = window.scrollY;
      const sectionSpeed = -0.7;
      document.documentElement.style.setProperty(
        "--title-parallax",
        `${scrollY * sectionSpeed}px`
      );
    };
    window.addEventListener("scroll", titleScroll);
    return () => window.removeEventListener("scroll", titleScroll);
  }, []);
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const sectionSpeed = -0.2;
      document.documentElement.style.setProperty(
        "--logo-parallax",
        `${scrollY * sectionSpeed}px`
      );
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative flex flex-col justify-center gap-6 sm:gap-8 px-4  w-full ">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 1, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className=" w-full flex justify-center items-center "
      >
        <Image
          src="/logo3.png"
          alt="Logo"
          width={380}
          height={90}
          priority
          className="opacity-90 sm:w-[240px] sm:h-[60px] md:w-[410px] md:h-[100px] mx-auto "
          style={{ transform: `translateY(var(--title-parallax))` }}
        />
      </motion.div>

      {/* Headline*/}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="text-base sm:text-lg lg:text-2xl text-muted max-w-xl sm:max-w-2xl lg:w-full mx-auto"
      >
        Soluções IoT que conectam produtores, pessoas e cidades a um futuro mais
        inteligente.
      </motion.h1>

      {/* underline animada */}
      <style jsx>{`
        @keyframes growLine {
          to {
            width: 60%;
          }
        }
      `}</style>
    </div>
  );
}
