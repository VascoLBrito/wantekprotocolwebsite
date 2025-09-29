"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const feedbacks = [
  {
    name: "João Silva",
    role: "Diretor de Operações",
    company: "Valor Sempre",
    text: "O Pager SOS trouxe mais segurança e confiança à nossa equipa de apoio domiciliário. A resposta imediata faz toda a diferença.",
  },
  {
    name: "Maria Fernandes",
    role: "Gestora de Projetos",
    company: "HU2I",
    text: "Graças às soluções Smart Cities, conseguimos otimizar a gestão de recursos e melhorar a experiência dos cidadãos.",
  },
  {
    name: "Carlos Mendes",
    role: "Administrador",
    company: "EMA",
    text: "A parceria com a Wantek Protocol permitiu implementar tecnologia inovadora de forma simples e eficaz.",
  },
  {
    name: "Rui Martins",
    role: "Engenheiro Municipal",
    company: "Câmara Municipal",
    text: "Os Smart Bins ajudaram-nos a reduzir custos e a aumentar a eficiência da recolha de resíduos na cidade.",
  },
];

export default function TestimonialsFlexAnimated() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => {
        let next = Math.floor(Math.random() * feedbacks.length);
        while (next === prev) {
          next = Math.floor(Math.random() * feedbacks.length);
        }
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-background2 py-16 md:py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#316380] text-center mb-12 sm:mb-16">
          O que dizem os nossos parceiros
        </h2>

        {/* Flex dinâmico */}
        <div className="flex gap-6 justify-center items-stretch">
          {feedbacks.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              animate={{
                flexGrow: activeIndex === i ? 3 : 1,
                opacity: activeIndex === i ? 1 : 0.6,
              }}
              transition={{
                flexGrow: {
                  type: "spring",
                  stiffness: 120,
                  damping: 20,
                },
                opacity: { duration: 0.4 },
              }}
              className="bg-[#f1f3f9] rounded-2xl shadow-md p-6 flex flex-col justify-between min-w-[200px] max-w-[350px]"
            >
              <p className="text-gray-700 italic mb-4 text-sm sm:text-base">
                “{f.text}”
              </p>
              <div>
                <h3 className="font-semibold text-[#316380] text-base sm:text-lg">
                  {f.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  {f.role}, {f.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
