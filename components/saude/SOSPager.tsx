"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Cog,
  History,
  Radio,
  Bell,
  Lightbulb,
  Vibrate,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function Pager() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section
        className="min-h-[85vh] lg:h-[85vh] relative text-white overflow-hidden py-28 bg-center bg-cover"
        style={{
          backgroundImage: 'url("../bg.png")',
        }}
      >
        {/* Decorative background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#316380]/95 to-[#193240]/70 "></div>
          <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[35rem] h-[35rem] bg-[#4c8fa7]/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        </div>

        <div className="relative max-w-6xl m-auto p-8 grid md:grid-cols-2 gap-16 items-center justify-center md:justify-start h-full">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            whileInView="visible"
            className="space-y-8 flex flex-col justify-center md:justify-start items-center md:items-start text-center md:text-left"
          >
            <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-medium">
              Dispositivo de Emergência
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Pager{" "}
              <span className="bg-gradient-to-r from-white to-[#a7d5e2] bg-clip-text text-transparent">
                SOS
              </span>
            </h1>

            <p className="text-md md:text-lg opacity-90 leading-relaxed max-w-lg">
              Apoio imediato para idosos e pessoas com mobilidade reduzida —
              acionando um alarme e assegurando uma resposta rápida e eficaz.
            </p>

            {/* CTAs */}
            <div className="flex gap-4">
              <Link
                href="/contact/"
                aria-label="Saber mais sobre a Pulseira SOS"
              >
                <button className="bg-white text-[#316380] font-semibold py-3 px-8 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition flex items-center gap-2 cursor-pointer">
                  Saber Mais
                </button>
              </Link>
              <Link
                href="/contact/"
                aria-label="Saber mais sobre a Pulseira SOS"
              >
                <button className="border border-white/70 text-white font-semibold py-3 px-8 rounded-xl hover:bg-white/10 transition cursor-pointer">
                  Download Manual
                </button>
              </Link>
            </div>

            {/* Pills / quick facts */}
            <div className="flex flex-wrap gap-3 pt-4">
              {["Até 150m", "Até 20 TAGS", "APP Móvel", "Em tempo real"].map(
                (fact, i) => (
                  <span
                    key={i}
                    className="text-sm px-3 py-1 rounded-full bg-white/10 border border-white/20"
                  >
                    {fact}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right side - Image */}
          <motion.div
            initial={{ opacity: 0, y: 140 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileInView="visible"
            className="relative flex justify-center w-full h-full "
          >
            <Image
              src="/SOSPARCEIRO.png"
              alt="SOSPager Device"
              fill
              className="rounded-2xl z-10 object-contain md:block absolute w-full h-full inset-0 m-auto"
            />
            <div className="absolute inset-0 bg-[#4c8fa7]/30 blur-3xl rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Funcionalidades principais */}
      <section className="bg-gray-100 py-14 px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* Texto introdutório */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <span className="text-sm uppercase tracking-wider text-[#4c8fa7] font-semibold">
              Funcionalidades Principais
            </span>
            <h2 className="text-3xl font-bold text-[#316380]">
              Porquê escolher o Pager SOS?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Sistema composto por botão transmissor (Botão SOS) e pager
              receptor, ideal para idosos, pacientes ou pessoas com mobilidade
              reduzida em ambiente doméstico ou de cuidado.
            </p>
          </motion.div>

          {/* Lista de funcionalidades */}
          <div className="flex lg:grid lg:grid-cols-2 gap-8 min-h-[14rem] overflow-x-auto snap-x snap-mandatory lg:overflow-visible overflow-y-hidden px-4 sm:px-0 py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
            {[
              {
                title: "Alarme SOS",
                text: "Ao pressionar o botão SOS, o pager emite alerta com som, vibração e/ou flash LED.",
                icon: AlertTriangle,
              },
              {
                title: "Configuração Remota",
                text: "Personalize números SOS e parâmetros diretamente através da APP móvel.",
                icon: Cog,
              },
              {
                title: "Histórico de Eventos",
                text: "Consulte alertas e eventos registados para maior segurança.",
                icon: History,
              },
              {
                title: "Até 20 botões",
                text: "Emparelhe até 20 botões a um ou mais pagers, cada um com toque diferente.",
                icon: Radio,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative bg-white rounded-2xl shadow-md p-6 space-y-3 sm:w-full min-w-[200px] justify-between items-center  hover:-translate-y-2 hover:shadow-lg transition flex flex-col gap-4 border border-gray-100 "
              >
                {/* Icon inside circle */}
                <div className="flex flex-col items-center justify-center gap-3 text-center  text-[#316380]">
                  <span className="bg-gradient-to-br from-[#316380] to-[#4c8fa7] text-white p-3 rounded-full shadow-md">
                    <item.icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{item.text}</p>

                {/* faint background number */}
                <span className="absolute bottom-4 right-6 text-5xl font-bold text-gray-200/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modos de Alerta */}
      <section className="bg-gray-50 py-28 px-8 relative">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Titles */}
          <div className="text-center space-y-4">
            <span className="text-sm uppercase tracking-wider text-[#4c8fa7] font-semibold">
              Características Técnicas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#316380]">
              Modos de Alerta
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Criado para ambientes exigentes, o sistema adapta-se a diferentes
              cenários — desde lares e hospitais até ambientes domésticos.
            </p>
          </div>

          {/* Features grid */}

          <div className="flex md:grid md:grid-cols-3 justify-start items-center gap-8 min-h-[8rem] overflow-x-auto snap-x snap-mandatory md:overflow-visible px-4 py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 scrollbar-thumb-rounded-full scrollbar-track-rounded-full ">
            {[
              { text: "Som (até 120 dB)", icon: Bell },
              { text: "Luz LED", icon: Lightbulb },
              { text: "Vibração", icon: Vibrate },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative bg-white rounded-2xl shadow-md p-6 space-y-3 sm:w-full min-w-[200px] max-w-[300px] mx-auto justify-center items-center hover:-translate-y-2 hover:shadow-lg transition flex flex-col gap-4 border border-gray-100 "
              >
                <div className="flex sm:flex-col items-center gap-3">
                  <span className="bg-[#316380] text-white p-3 rounded-full">
                    <feature.icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-semibold text-lg text-[#316380]">
                    {feature.text}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Pager;
