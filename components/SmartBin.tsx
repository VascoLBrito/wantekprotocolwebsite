"use client";
import { motion } from "framer-motion";

import Link from "next/link";

function SmartBin() {
  return (
    <section
      className="relative h-[60vh] w-full bg-cover md:bg-center bg-left flex justify-end items-center"
      style={{ backgroundImage: "url('/smartbinBG.png')" }}
    >
      {/* Overlay para contraste */}
      <div className="absolute inset-0 bg-black/50 "></div>

      {/* Texto à direita */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 ml-auto max-w-2xl text-right px-8 md:px-16"
      >
        <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-lg">
          Smart Bin
        </h1>
        <p className="mt-6 md:text-lg text-[14px] w-[89%] md:w-full ml-auto text-end text-gray-200 leading-relaxed">
          Contentores inteligentes que reduzem custos e melhoram a limpeza
          urbana com sensores IoT e gestão eficiente de resíduos em tempo real.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-end gap-2 md:gap-6 z-50 ml-auto w-fit">
          <Link
            href="/smartbench/"
            className="flex justify-center items-center bg-[#4c8fa7] hover:bg-[#316380] text-white font-semibold text-center rounded-md hover:cursor-pointer transition-colors px-4 md:px-6 md:py-3 h-[3rem] "
          >
            Saber mais
          </Link>
          <Link
            href="/contact/"
            className=" flex justify-center items-center bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors px-4 md:px-6 md:py-3 h-[3rem]"
          >
            Contactar
          </Link>
        </div>
      </motion.div>
    </section>
  );
}

export default SmartBin;
