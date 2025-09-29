"use client";
import { motion } from "framer-motion";
import { Leaf, Users, Lightbulb, Shield, Target, Eye } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/aboutbg.png')" }}
      >
        <div className="absolute inset-0 bg-primary/65"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white max-w-3xl px-6"
        >
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Quem é a WANtek Protocol?
          </h1>
          <p className="text-lg sm:text-xl text-gray-200">
            Tecnologia acessível, prática e sustentável para transformar ideias
            em impacto real.
          </p>
        </motion.div>
      </section>

      {/* Missão */}
      <section className="bg-white py-20 px-6 sm:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 1, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:flex justify-center hidden "
          >
            <Target className="w-20 h-20 text-[#316380]" />
          </motion.div>
          <motion.div
            initial={{ opacity: 1, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-[#316380] mb-4">Missão</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              Tornar a tecnologia acessível, prática e sustentável. Criamos
              soluções IoT que apoiam agricultores, modernizam cidades e
              melhoram o dia a dia das pessoas, sempre com foco na eficiência,
              inovação e sustentabilidade.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Visão */}
      <section className="bg-[#f8fafc] py-20 px-6 sm:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0.5, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <h2 className="text-3xl font-bold text-[#316380] mb-4">Visão</h2>
            <p className="text-gray-700 text-lg leading-relaxed text-justify">
              Ser referência em inovação tecnológica nos Açores e no mundo.
              Antecipamos necessidades reais e transformamos ideias em soluções
              que impactam positivamente comunidades, organizações e cidades
              inteligentes.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0.5, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:flex justify-center hidden md:order-2"
          >
            <Eye className="w-20 h-20 text-[#316380]" />
          </motion.div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-white py-20 px-6 sm:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl font-bold text-[#316380] mb-12 text-center"
          >
            Valores
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div className="flex flex-col items-center">
              <Leaf className="w-12 h-12 text-[#316380] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Sustentabilidade</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Respeitamos o planeta, criando soluções limpas para Smart
                Cities.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <Users className="w-12 h-12 text-[#316380] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Proximidade</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Relação próxima com clientes e parceiros, comunicação simples e
                humana.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <Lightbulb className="w-12 h-12 text-[#316380] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Inovação</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Acreditamos em inovação sem limites, mas sempre útil e
                acessível.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <Shield className="w-12 h-12 text-[#316380] mb-4" />
              <h3 className="text-xl font-semibold mb-2">Confiança</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Transparência e compromisso em cada solução que entregamos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-[#316380] py-20 px-6 sm:px-12 lg:px-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Quer conhecer melhor a WANtek?
          </h2>
          <p className="mb-8 text-gray-200">
            Descubra como a nossa missão, visão e valores se traduzem em
            soluções IoT reais para agricultores, cidades e pessoas.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="px-6 py-3 border border-white rounded-md hover:bg-white hover:text-[#316380] transition"
            >
              Falar com a Equipa
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
