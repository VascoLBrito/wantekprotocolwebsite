"use client";

import { motion } from "framer-motion";
import React from "react";
import { useEffect } from "react";

function Investigation() {
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = -window.scrollY; // Invert to get positive value on scroll down
      const sectionSpeed = 12;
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
    <>
      <section className="relative grid items-center bg-gradient-to-b from-background to-background2 py-12 sm:py-16 md:py-24 min-h-[55vh] group">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.03 }}
          className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col md:flex-row items-center gap-10 sm:gap-12 md:gap-20"
        >
          {/* Texto principal */}
          <div className="flex flex-col space-y-2 text-center md:text-left">
            {/* Subtítulo */}
            <div className="w-fit mx-auto md:mx-0 relative">
              <div className="relative inline-block overflow-hidden uppercase">
                <motion.h2
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="tracking-widest text-[0.65rem] sm:text-xs md:text-sm font-semibold text-accent mb-2 md:pl-2 sm:pl-4"
                >
                  Da ideia à realidade
                </motion.h2>
                <span
                  className="absolute bottom-0 left-0 h-[2px] w-full bg-[#66BBCD] origin-left scale-x-0 
            transition-transform duration-500 group-hover:scale-x-100 ml-2 "
                />
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-snug sm:leading-tight ">
              <span className="bg-gradient-to-r from-accent2 to-accent/90 bg-clip-text text-transparent">
                Soluções
              </span>
              <br />
              Iot que nascem
              <br />
              <span className="underline underline-offset-2 sm:underline-offset-4 md:underline-offset-8 decoration-accent">
                da sua visão
              </span>
            </h1>
          </div>

          {/* Parágrafo */}
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex-1 text-sm sm:text-base md:text-lg text-foreground leading-relaxed text-center md:text-justify px-2 sm:px-0"
          >
            Na <strong className="text-accent">WANtek PROTOCOL</strong>,
            acreditamos que a inovação deve ser útil e acessível. A nosso I&D
            cria soluções IoT que simplificam o trabalho no campo, modernizam as
            cidades e aproximam pessoas de um futuro mais sustentável.
          </motion.p>
        </motion.div>
      </section>
    </>
  );
}

export default Investigation;
