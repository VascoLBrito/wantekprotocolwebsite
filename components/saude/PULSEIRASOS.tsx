"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PhoneCall, Bell, Clock, Heart } from "lucide-react";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

function PulseiraSOS() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section
        className="min-h-[85vh] lg:h-[85vh] relative text-white overflow-hidden py-28 bg-center bg-cover"
        style={{
          backgroundImage: 'url("../bg.png")',
        }}
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#316380]/95 to-[#193240]/70 "></div>
          <div className="absolute -top-32 -left-32 w-[30rem] h-[30rem] bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-40 w-[35rem] h-[35rem] bg-[#4c8fa7]/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
        </div>

        <div className="relative max-w-6xl mx-auto p-8 grid md:grid-cols-2 gap-16 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            whileInView="visible"
            className="space-y-8"
          >
            <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-medium">
              Dispositivo de Segurança Pessoal
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Pulseira{" "}
              <span className="bg-gradient-to-r from-white to-[#a7d5e2] bg-clip-text text-transparent">
                SOS
              </span>
            </h1>

            <p className="text-lg opacity-90 leading-relaxed max-w-lg">
              Uma pulseira inteligente que combina comunicação, alerta de
              emergência e monitoramento de saúde para idosos, pacientes ou
              qualquer pessoa que precise de assistência rápida.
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
              {["Nano SIM", "APP Móvel", "SOS em 4s", "Medições de Saúde"].map(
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

          <motion.div
            initial={{ opacity: 0, y: 140 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileInView="visible"
            className="flex justify-center relative  w-full mx-auto  rounded-2xl h-full"
          >
            <Image
              src="/pulseirasos.png"
              alt="Pulseira SOS"
              width={2200}
              height={2200}
              priority
              className="rounded-2xl relative z-10 max-h-[500px] object-contain "
            />
            <div className="absolute inset-0 bg-[#fff]/12 blur-3xl rounded-full z-1" />
            <div className="absolute -bottom-20 right-10 w-[25rem] h-[12rem] bg-[#000]/70 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-28 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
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
              Porquê escolher a Pulseira SOS
            </h2>
            <p className="text-gray-700 leading-relaxed">
              A Pulseira SOS garante segurança e tranquilidade, permitindo pedir
              ajuda imediata, comunicar com contactos de emergência e
              monitorizar a saúde em tempo real.
            </p>
          </motion.div>

          {/* Lista de funcionalidades */}
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "Alarme SOS",
                text: "Pressione o botão SOS por 4s para enviar pedido de ajuda.",
                icon: Bell,
              },
              {
                title: "Chamadas rápidas",
                text: "Pressione 2 ou 3 vezes para ligar para contatos SOS (1º, 2º, 3º).",
                icon: PhoneCall,
              },
              {
                title: "Hora e bateria",
                text: "Um clique informa hora atual e nível da bateria.",
                icon: Clock,
              },
              {
                title: "Monitorização de Saúde",
                text: "Mede frequência cardíaca, pressão arterial, SpO₂ e temperatura corporal.",
                icon: Heart,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative bg-white shadow-md rounded-2xl p-6 space-y-3 transition hover:-translate-y-2 hover:shadow-xl/30"
              >
                <div className="flex items-center gap-3 text-[#316380]">
                  <span className="bg-[#316380] text-white p-3 rounded-full">
                    <item.icon className="w-6 h-6" />
                  </span>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                </div>
                <p className="text-sm text-gray-600">{item.text}</p>

                {/* faint background number */}
                <span className="absolute bottom-4 right-6 text-5xl font-bold text-gray-200/30 select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default PulseiraSOS;
