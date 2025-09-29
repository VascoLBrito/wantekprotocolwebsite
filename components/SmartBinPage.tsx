"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Trash2,
  Battery,
  Zap,
  Wifi,
  Thermometer,
  Lightbulb,
  Network,
  Recycle,
  Sun,
  Building,
  Bus,
  Users,
} from "lucide-react";

export default function SmartBinPage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section
        className="relative h-[70vh] md:h-[60vh] bg-left bg-cover md:bg-center flex items-center"
        style={{ backgroundImage: "url('/smartbinBG.png')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          whileInView="visible"
          transition={{ duration: 1 }}
          className="relative z-10 max-w-2xl px-6 sm:px-10 md:px-16 text-center md:text-right mx-auto md:ml-auto md:mr-24"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Smart Bin
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
            Contentores inteligentes que otimizam a gestão de resíduos em
            cidades modernas, garantindo eficiência, sustentabilidade e melhor
            qualidade de vida urbana.
          </p>
          <div className="mt-6 sm:mt-8 flex justify-center md:justify-end gap-4">
            <Link
              href="/contact/"
              className="bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors px-6 py-3 text-center"
            >
              Contactar
            </Link>
            <Link
              href="/catalogo.pdf"
              className="bg-transparent border border-white text-white font-semibold rounded-md hover:bg-white/10 transition-colors px-6 py-3 text-center"
            >
              Descarregar Catálogo
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Introdução */}
      <section className="bg-white py-16 px-6 sm:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-lg text-gray-700 leading-relaxed">
            O <strong>Smart Bin</strong> ajuda cidades e organizações a gerirem
            resíduos de forma mais eficiente, limpa e sustentável. Energia
            solar, sensores inteligentes e conectividade fazem deste contentor
            uma solução prática para espaços públicos e privados.
          </p>
        </motion.div>
      </section>

      {/* Funcionalidades */}
      <section className="bg-[#f8fafc] py-16 px-6 sm:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-[#316380] mb-8 text-center">
            Principais Funcionalidades
          </h2>
          <ul className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <li className="flex items-start gap-3">
              <Battery className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Energia solar 24W</strong> e bateria 12V/20AH para
                funcionamento autónomo.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Trash2 className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Capacidade de 90L</strong> com porta automática e
                controlo inteligente de enchimento.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Thermometer className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Sensores inteligentes</strong> para monitorizar
                enchimento, temperatura e segurança.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Iluminação LED</strong> para maior visibilidade e
                segurança noturna.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Network className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Conectividade IoT</strong> com router 4G opcional e
                integração em plataformas de gestão.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Funções adicionais</strong> como desinfeção UV,
                altifalantes e displays digitais.
              </span>
            </li>
          </ul>
        </motion.div>
      </section>

      {/* Casos de Uso */}
      <section className="bg-white py-16 px-6 sm:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#316380] mb-12 text-center">
            Casos de Uso
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <Building className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Municípios
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Gestão inteligente de resíduos em zonas urbanas.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <Bus className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Transportes
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Otimização de resíduos em terminais e zonas de espera.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <Users className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Eventos
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Ideal para festivais e feiras com elevado fluxo de pessoas.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <Recycle className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Sustentabilidade
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Apoio a programas de reciclagem e redução de desperdício.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impacto & Sustentabilidade */}
      <section className="bg-[#f8fafc] py-16 px-6 sm:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-[#316380] mb-6">Impacto</h2>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <Trash2 className="w-6 h-6 text-[#316380] mt-1" />
                <span>+50 Smart Bins instalados em cidades portuguesas.</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#316380] mt-1" />
                <span>
                  Redução de <strong>25%</strong> nos custos de recolha de
                  resíduos.
                </span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-[#316380] mb-6">
              Sustentabilidade
            </h2>
            <ul className="space-y-3 text-gray-700 text-lg">
              <li className="flex items-start gap-3">
                <Sun className="w-6 h-6 text-[#316380] mt-1" />
                <span>100% energia solar.</span>
              </li>
              <li className="flex items-start gap-3">
                <Recycle className="w-6 h-6 text-[#316380] mt-1" />
                <span>Materiais recicláveis.</span>
              </li>
              <li className="flex items-start gap-3">
                <Network className="w-6 h-6 text-[#316380] mt-1" />
                <span>Integração em plataformas de Smart Cities.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-[#316380] py-16 px-6 sm:px-12 lg:px-20 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Pronto para tornar a sua cidade mais limpa e inteligente?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact/"
              className="px-6 py-3 border border-white rounded-md hover:bg-white hover:text-[#316380] transition"
            >
              Fala com a WANtek
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
