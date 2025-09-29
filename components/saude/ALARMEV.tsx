"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { PhoneCall, MapPin, Shield, Clock, AlertTriangle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function EV07B() {
  return (
    <main className="flex flex-col mx-auto">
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

        <div className=" flex flex-col relative max-w-6xl mx-auto md:p-8 md:grid md:grid-cols-2 gap-16 items-center justify-center">
          {/* Texto lado esquerdo */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            whileInView="visible"
            className="space-y-8 px-2 md:p-0 flex flex-col justify-center items-center md:justify-start md:items-start"
          >
            <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-medium ">
              Dispositivo de Alarme Pessoal
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight text-center md:text-start">
              EV-07B{" "}
              <span className="bg-gradient-to-r from-white to-[#a7d5e2] bg-clip-text text-transparent">
                SOS
              </span>
            </h1>

            <p className="text-md md:text-lg mx-auto opacity-90 leading-relaxed max-w-sm md:max-w-lg text-center md:text-start">
              O EV-07B é um dispositivo portátil que oferece comunicação por
              telemóvel, localização GPS e funções de emergência, garantindo
              segurança em qualquer lugar.
            </p>

            {/* CTAs */}
            <div className="flex gap-4 justify-center items-center md:justify-start md:items-start">
              <Link href="/contact/">
                <button className="bg-white text-[#316380] font-semibold py-2 px-4 md:py-3 md:px-8 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition flex items-center gap-2 cursor-pointer">
                  Saber Mais
                </button>
              </Link>
              <Link href="/contact/">
                <button className="border border-white/70 text-white font-semibold py-2 px-4 md:py-3 md:px-8  rounded-xl hover:bg-white/10 transition cursor-pointer">
                  Download Manual
                </button>
              </Link>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 md:grid-rows-2 gap-3 pt-4 px-2 md:justify-center md:items-center">
              {["Nano SIM", "GPS + SMS", "SOS em 3s", "Deteção de Queda"].map(
                (fact, i) => (
                  <span
                    key={i}
                    className=" min-w-auto mx-auto w-full items-center text-sm text-center px-3 py-1 rounded-full bg-white/10 border border-white/20"
                  >
                    {fact}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Imagem */}
          <motion.div
            initial={{ opacity: 0, y: 140 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileInView="visible"
            className="flex justify-center relative w-full mx-auto rounded-2xl h-full"
          >
            <Image
              src="/ev07b.png"
              alt="Dispositivo EV-07B"
              width={2200}
              height={2200}
              priority
              className="rounded-2xl relative z-10 max-h-[500px] object-contain"
            />
            <div className="absolute inset-0 bg-[#fff]/12 blur-3xl rounded-full z-1" />
            <div className="absolute -bottom-20 right-10 w-[25rem] h-[12rem] bg-[#000]/70 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-28 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-rows-[auto_1fr] gap-16 items-center">
          {/* Introdução */}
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
              Porque escolher o EV-07B
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Compacto, seguro e fácil de usar, o EV-07B é ideal para garantir
              proteção e comunicação rápida em situações de emergência.
            </p>
          </motion.div>

          {/* Lista de funcionalidades */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Alarme SOS",
                text: "Pressionar o botão por 3-4 segundos inicia chamadas sequenciais e envia SMS para os contatos de emergência.",
                icon: AlertTriangle,
              },
              {
                title: "Deteção automática de queda",
                text: "Em caso de queda, envia alerta automático para os contatos de emergência. Pode ser cancelado manualmente.",
                icon: Shield,
              },
              {
                title: "Comunicação telefónica",
                text: "Permite realizar chamadas rapidamente através do botão lateral.",
                icon: PhoneCall,
              },
              {
                title: "Localização GPS",
                text: "Localização em tempo real acessível através do aplicativo ou SMS.",
                icon: MapPin,
              },
              {
                title: "Fácil utilização",
                text: "Inserir Nano SIM, carregar por 2-3h antes do primeiro uso e configurar contatos de emergência.",
                icon: Clock,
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
