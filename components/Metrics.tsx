"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef } from "react";

function useCountUp(to: number, duration = 3500) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;

    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * to));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, to, duration]);

  return { ref, count };
}

export default function Stats() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const iot = useCountUp(29, 3500);
  const smartCities = useCountUp(70, 3500);

  return (
    <section className="min-h-[65vh] relative grid items-center bg-gradient-to-b from-background py-4">
      <div className="flex flex-col justify-center gap-6 max-w-6xl h-full mx-auto p-8 ">
        {/* Título */}
        <div className="relative inline-block group mx-auto text-center">
          <h2 className="text-3xl md:text-4xl md:p-0 mb-2 font-extrabold text-accenttext">
            O impacto da IoT no futuro das cidades
          </h2>
          <p className="text-foreground max-w-2xl mx-auto text-base md:text-lg">
            Números que revelam porque a IoT e as cidades inteligentes são o
            motor da próxima década.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 grid-cols-1 justify-center items-center h-full gap-4 sm:gap-8 md:gap-12 text-center p-2">
          {/* Box 1 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-background2 p-10 rounded-2xl shadow-md hover:shadow-xl hover:bg-gradient-to-b hover:from-background75/10 hover:to-background/90 transition-all flex flex-col items-center m-auto h-fit lg:w-[25rem] md:w-[20rem] sm:w-[25rem] w-[90%]"
          >
            <span
              ref={iot.ref}
              className="text-5xl font-extrabold text-accenttext"
            >
              {iot.count}B+
            </span>
            <span className="text-foreground mt-2 font-medium text-sm uppercase tracking-wide">
              Dispositivos IoT em 2030
            </span>

            <AnimatePresence>
              {expanded === "iot" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="mt-6 text-foreground text-sm text-justify overflow-hidden leading-relaxed w-fit"
                >
                  <p>
                    De acordo com a IoT Analytics, estima-se que até 2030
                    existam mais de 29 mil milhões de dispositivos IoT
                    conectados em todo o mundo.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setExpanded(expanded === "iot" ? null : "iot")}
              className="relative mt-6 text-sm font-semibold text-accenttext flex items-center gap-1 group cursor-pointer"
            >
              {expanded === "iot" ? "Ler Menos" : "Ler Mais"}
              <span className="absolute bottom-9 left-1/2 -translate-x-1/2 h-[2px] bg-[#316380] transform origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <motion.span
                animate={{ rotate: expanded === "iot" ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="inline-block font-bold transition-transform"
              >
                +
              </motion.span>
            </button>
          </motion.div>

          {/* Box 2 */}
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-background2 p-10 rounded-2xl shadow-md hover:shadow-xl hover:bg-gradient-to-b hover:from-background75/10 hover:to-background/90 transition-all flex flex-col items-center m-auto h-fit lg:w-[25rem] md:w-[20rem] sm:w-[25rem] w-[90%]"
          >
            <span
              ref={smartCities.ref}
              className="text-5xl font-extrabold text-accenttext"
            >
              {smartCities.count}%
            </span>
            <span className="text-foreground mt-2 font-medium text-sm uppercase tracking-wide">
              Cidades inteligentes até 2030
            </span>

            <AnimatePresence>
              {expanded === "smartcities" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="mt-6 text-foreground text-sm text-justify overflow-hidden leading-relaxed w-fit"
                >
                  <p>
                    Segundo a Comissão Europeia, cerca de 70% das cidades irão
                    adotar soluções Smart City até 2030.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() =>
                setExpanded(expanded === "smartcities" ? null : "smartcities")
              }
              className="relative mt-6 text-sm font-semibold text-accenttext flex items-center gap-1 group cursor-pointer"
            >
              {expanded === "smartcities" ? "Ler Menos" : "Ler Mais"}
              <span className="absolute bottom-9 left-1/2 -translate-x-1/2 h-[2px] transform origin-center scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
              <motion.span
                animate={{ rotate: expanded === "smartcities" ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="inline-block font-bold transition-transform"
              >
                +
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
