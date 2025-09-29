import { motion } from "framer-motion";
import Link from "next/link";
import {
  School,
  TreeDeciduous,
  Bus,
  Building,
  Battery,
  Wifi,
  Thermometer,
  Lightbulb,
  Network,
  Zap,
  Recycle,
  Sun,
} from "lucide-react";

export default function SmartBenchPage() {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section
        className="relative h-[70vh] md:h-[60vh] bg-left bg-cover md:bg-center flex items-center"
        style={{ backgroundImage: "url('/smartbenchBG.png')" }}
      >
        {/* Overlay escuro */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          whileInView="visible"
          transition={{ duration: 1 }}
          className="relative z-10 max-w-2xl px-6 sm:px-10 md:px-16 text-center md:text-right mx-auto md:ml-auto md:mr-24"
        >
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-lg">
            Smart Bench
          </h1>
          <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed">
            O banco inteligente que une design urbano e tecnologia IoT para
            criar espaços conectados, sustentáveis e ao serviço das pessoas.
          </p>
          <div className="mt-6 sm:mt-8 flex flex-wrap justify-center md:justify-end gap-4">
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
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-700 leading-relaxed">
            O <strong>Smart Bench</strong> transforma praças, jardins, escolas e
            zonas de espera em espaços modernos e úteis. Funciona 100% a energia
            solar e oferece mobilidade inteligente, conectividade gratuita e
            mais segurança para cidadãos de todas as idades.
          </p>
        </div>
      </section>

      {/* Funcionalidades */}
      <section className="bg-[#f8fafc] py-16 px-6 sm:px-12 lg:px-20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-[#316380] mb-8 text-center">
            Principais Funcionalidades
          </h2>
          <ul className="space-y-4 text-gray-700 text-lg leading-relaxed">
            <li className="flex items-start gap-3">
              <Battery className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Energia solar 90W</strong> e bateria 12V/55AH para
                autonomia mesmo à noite ou em dias nublados.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Carregamento rápido</strong> com 2 USB + 2 carregadores
                wireless integrados.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Wifi className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Wi-Fi gratuito</strong> através de router 4G
                internacional.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Thermometer className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Monitorização ambiental</strong> da qualidade do ar,
                temperatura e ruído em tempo real.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Iluminação LED RGBW</strong> eficiente, segura e
                personalizável.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Network className="w-6 h-6 text-[#316380] mt-1" />
              <span>
                <strong>Integração IoT</strong> com recolha de dados urbanos e
                gestão remota via GPS e sensores.
              </span>
            </li>
          </ul>
        </div>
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
                <School className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Escolas
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Conectividade gratuita e segurança reforçada para estudantes.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <TreeDeciduous className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Jardins
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Inclusão digital e energia limpa em espaços comunitários.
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
                Zonas de espera mais confortáveis e modernas.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#66BBCD]/20 rounded-full mb-4">
                <Building className="w-8 h-8 text-[#316380]" />
              </div>
              <h3 className="text-xl font-semibold text-[#316380] mb-2">
                Municípios
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Dados úteis para planear e gerir espaços urbanos de forma
                inteligente.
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
                <Building className="w-6 h-6 text-[#316380] mt-1" />
                <span>+100 Smart Benches instalados em Portugal.</span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-6 h-6 text-[#316380] mt-1" />
                <span>
                  Redução de <strong>30%</strong> em pontos de energia fixos nas
                  cidades.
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
                <span>Contribui para cidades inteligentes.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-[#316380] py-16 px-6 sm:px-12 lg:px-20 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Pronto para tornar a sua cidade mais inteligente?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="/contact/"
              className="px-6 py-3 border border-white rounded-md hover:bg-white hover:text-[#316380] transition"
            >
              Fala com a WANtek
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
