"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Bell,
  Lightbulb,
  Vibrate,
  Radio,
  History,
  Cog,
  AlertTriangle,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 120 },
  visible: { opacity: 1, y: 0 },
};

function SAE() {
  return (
    <main className="flex flex-col">
      {/* Hero Section */}
      <section
        className="min-h-[85vh] lg:h-[85vh] relative  text-white overflow-hidden py-28 bg-center bg-cover"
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

        <div className="relative max-w-6xl m-auto p-8 pt-24 mt-12 lg:pt-2 lg:mt-2 grid md:grid-cols-[auto_300px] gap-16 items-center">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView="visible"
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-medium">
              Dispositivo de Emergência
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
              Sistema de Alarme de{" "}
              <span className="bg-gradient-to-r from-white to-[#a7d5e2] bg-clip-text text-transparent">
                Emergência
              </span>
            </h1>

            <p className="text-lg opacity-90 leading-relaxed max-w-lg">
              Um sistema fiável e sem fios, ideal para cuidados a idosos,
              hospitais e ambientes onde a chamada rápida e discreta pode salvar
              vidas.
            </p>

            {/* CTAs */}
            <div className="flex gap-4">
              <button className="bg-white text-[#316380] font-semibold py-3 px-8 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition flex items-center gap-2">
                Saber Mais
              </button>
              <button className="border border-white/70 text-white font-semibold py-3 px-8 rounded-xl hover:bg-white/10 transition">
                Download Manual
              </button>
            </div>

            {/* Pills / quick facts */}
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                "Até 150m",
                "5 modos",
                "Sem APP/SIM",
                "Botão à prova de água",
              ].map((fact, i) => (
                <span
                  key={i}
                  className="text-sm px-3 py-1 rounded-full bg-white/10 border border-white/20"
                >
                  {fact}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right side - Image */}
          <motion.div
            initial={{ opacity: 0, y: 140 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView="visible"
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center relative"
          >
            <Image
              src="/SAE1.png"
              alt="Sistema de Alarme de Emergência"
              width={200}
              height={100}
              priority
              className="rounded-2xl relative z-10"
            />
            <div className="absolute inset-0 bg-[#4c8fa7]/30 blur-3xl rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Funcionalidades principais */}
      <section className="bg-gray-50 py-28 px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          {/* Texto introdutório */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            <span className="text-sm uppercase tracking-wider text-[#4c8fa7] font-semibold">
              Funcionalidades Principais
            </span>
            <h2 className="text-3xl font-bold text-[#316380]">
              Porque escolher o Sistema SAE?
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Um sistema sem fios, composto por botão de chamada e recetor
              plug-in, desenvolvido para ambientes onde a rapidez e a
              fiabilidade são essenciais: hospitais, lares, clínicas e cuidados
              domiciliários.
            </p>
          </motion.div>

          {/* Lista de funcionalidades */}
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                title: "Alcance até 150m",
                text: "Transmissão sem fios fiável, mesmo em ambientes interiores com obstáculos.",
                icon: Radio,
              },
              {
                title: "5 Modos de Operação",
                text: "Som, luz LED, vibração — em várias combinações, adaptando-se a cada necessidade.",
                icon: Cog,
              },
              {
                title: "58 Toques Disponíveis",
                text: "Diferencie cada botão com sons distintos e ajuste o volume até 120 dB.",
                icon: Bell,
              },
              {
                title: "Até 20 Botões",
                text: "Emparelhe múltiplos transmissores a um recetor, para maior flexibilidade.",
                icon: History,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.3 }}
                whileInView="visible"
                className="relative bg-white shadow-md rounded-2xl p-6 space-y-3 transition hover:-translate-y-2 hover:shadow-xl/30 border border-gray-100"
              >
                {/* Icon inside circle */}
                <div className="flex items-center gap-3 text-[#316380]">
                  <span className="bg-gradient-to-br from-[#316380] to-[#4c8fa7] text-white p-3 rounded-full shadow-md">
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

      {/* Modos de operação */}
      <section className="py-28 relative bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-8 text-center space-y-12">
          {/* Subtitle */}
          <span className="text-sm uppercase tracking-wider text-[#4c8fa7] font-semibold">
            Operação Básica
          </span>

          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-3xl font-bold text-[#316380]"
          >
            5 Modos de Operação
          </motion.h2>

          <div className="flex flex-wrap gap-8 font-medium">
            {[
              {
                text: "Som + Flash + Vibração",
                icon: Bell,
                desc: "Modo mais completo para alertas críticos.",
              },
              {
                text: "Som + Flash",
                icon: Lightbulb,
                desc: "Ideal para ambientes ruidosos.",
              },
              {
                text: "Som + Vibração",
                icon: Vibrate,
                desc: "Perfeito para uso discreto em lares ou hospitais.",
              },
              {
                text: "Apenas Som",
                icon: Bell,
                desc: "Volume ajustável até 120 dB com 58 toques disponíveis.",
              },
              {
                text: "Apenas Vibração",
                icon: Vibrate,
                desc: "Sinal silencioso, adequado para ambientes sensíveis.",
              },
            ].map((mode, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.3 }}
                className="bg-white shadow-lg rounded-2xl p-8 flex flex-col grow items-center gap-4 border border-gray-100 hover:-translate-y-2 hover:shadow-xl transition relative overflow-hidden w-[14rem]"
              >
                {/* Icon with glow */}
                <div className="p-4 bg-gradient-to-br from-[#316380]/10 to-[#4c8fa7]/10 rounded-full">
                  <mode.icon className="w-10 h-10 text-[#316380]" />
                </div>

                <span className="text-lg font-semibold text-[#316380]">
                  {mode.text}
                </span>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {mode.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Especificações técnicas */}
      <section className="bg-gray-50 py-28 px-8 relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Titles */}
          <div className="text-center space-y-4">
            <span className="text-sm uppercase tracking-wider text-[#4c8fa7] font-semibold">
              Características Técnicas
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#316380]">
              Fiabilidade e Adaptabilidade
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Criado para ambientes exigentes, o sistema adapta-se a diferentes
              cenários — desde lares e hospitais até ambientes domésticos.
            </p>
          </div>

          {/* Features grid */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8  min-h-[14rem] overflow-x-auto overflow-y-hidden snap-x snap-mandatory sm:overflow-visible px-4 sm:px-0 py-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100  scrollbar-thumb-rounded-full scrollbar-track-rounded-full">
            {[
              {
                title: "Alcance de Transmissão",
                desc: "Até 150 m em ambiente aberto. Cobertura média de 100–150 m em interiores.",
                icon: Radio,
              },
              {
                title: "58 Ringtones",
                desc: "Configuração personalizada para cada botão transmissor.",
                icon: Bell,
              },
              {
                title: "Volume Ajustável",
                desc: "5 níveis — de 0 dB até cerca de 120 dB.",
                icon: AlertTriangle,
              },
              {
                title: "Botão à Prova de Água",
                desc: "Segurança garantida mesmo em ambientes húmidos.",
                icon: Cog,
              },
              {
                title: "Suporte para 20 Botões",
                desc: "Emparelhe até 20 transmissores a um único recetor.",
                icon: History,
              },
              {
                title: "Sem APP nem Cartão SIM",
                desc: "Funcionamento simples, sem dependência de serviços externos.",
                icon: Lightbulb,
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white rounded-2xl shadow-md p-6 space-y-3 sm:min-w-[300px] min-w-[200px] justify-start items-start  hover:-translate-y-2 hover:shadow-lg transition flex flex-row gap-4 border border-gray-100 "
              >
                <div className="flex flex-col items-center justify-center gap-3 text-center ">
                  <div className="flex flex-col items-center sm:justify-start gap-3 text-[#316380]">
                    <span className="bg-[#316380] text-white p-3 rounded-full">
                      <feature.icon className="w-6 h-6" />
                    </span>
                    <h3 className="font-semibold text-lg text-[#316380] w-full">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed text-center ">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default SAE;
