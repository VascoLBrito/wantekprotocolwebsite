"use client";
import { motion } from "framer-motion";
import Link from "next/link";

function SmartBench() {
  return (
    // todo: adicionar os smartbenchs restantes, agora ainda apenas informação geral sobre o produto
    <section
      className="relative h-[60vh] w-full bg-cover md:bg-center flex items-center justify-center z-100"
      style={{ backgroundImage: "url('/smartbenchBG.png')" }}
    >
      {/* Overlay para contraste */}
      <div className="absolute inset-0 bg-black/50"></div>
      {/* Texto à direita */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        whileInView="visible"
        transition={{ duration: 1 }}
        className="relative ml-auto max-w-2xl text-right px-8 md:px-16 "
      >
        <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-lg">
          Smart Bench
        </h1>
        <p className="mt-6 md:text-lg text-[14px] w-[89%] md:w-full md:m-auto ml-auto text-end text-gray-200 leading-relaxed">
          Bancos solares que carregam dispositivos, oferecem Wi-Fi e monitorizam
          o ambiente — modernizando os espaços públicos e tornando-os mais
          sustentáveis.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-end md:gap-6 gap-2 z-50 ml-auto w-fit">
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

export default SmartBench;
