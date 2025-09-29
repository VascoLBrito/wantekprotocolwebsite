"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutCTA() {
  return (
    <section className="relative bg-background2 py-20">
      <div className="max-w-5xl mx-auto px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="
           text-[24px] md:text-4xl font-extrabold text-[#316380]"
        >
          Descobre a visão da{" "}
          <span className="bg-gradient-to-r from-[#316380] to-[#4c8fa7] bg-clip-text text-transparent relative inline-block">
            WANtek PROTOCOL
            {/* underline animada */}
            <motion.span
              initial={{ width: 0, opacity: 0 }}
              whileInView={{ width: "80%", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
              className="absolute -bottom-1 left-7 h-[3px] bg-[#66BBCD]"
            />
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-gray-600 max-w-2xl mx-auto"
        >
          Conhece os nossos valores e descobre como transformamos inovação em
          soluções reais para o campo e as cidades.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/sabermais"
            className="relative p-[1px] rounded-xl group overflow-hidden"
          >
            {/* Border animada */}
            <span className="absolute inset-1 rounded-full p-24 bg-gradient-to-r from-[#316380] via-[#4c8fa7] to-[#66BBCD] animate-spin-slow" />

            {/* Conteúdo */}
            <span className="relative block bg-background text-foreground font-semibold py-3 px-10 rounded-xl shadow-lg  transition">
              Explorar a WANtek
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
