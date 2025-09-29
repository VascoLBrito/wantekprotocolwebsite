"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SmartBin from "./SmartBin";
import SmartBench from "./SmartBench";

export default function Products() {
  const slideComponents = [
    <SmartBin key="bin1" />,
    <SmartBench key="bench1" />,
  ];

  const [index, setIndex] = useState(0);

  const handlePrev = () => setIndex((prev) => Math.max(prev - 1, 0));
  const handleNext = () =>
    setIndex((prev) => Math.min(prev + 1, slideComponents.length - 1));
  const goToSlide = (i: number) => setIndex(i);

  // Auto-play effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slideComponents.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slideComponents.length]);

  return (
    <section
      className="relative  text-white min-h-[70vh] py-12 sm:py-16 md:py-20 overflow-hidden group z-1"
      style={{ backgroundImage: 'url("./bg.png")' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 z-2"
      >
        {/* Heading */}
        <div className="mb-8 sm:mb-10 md:mb-12 text-center md:text-left">
          <div className="relative inline-block overflow-hidden uppercase">
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="tracking-widest text-xs sm:text-sm font-semibold text-[#66BBCD] mb-2 pl-2 sm:pl-4"
            >
              Soluções para o espaço urbano
            </motion.h2>
            <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[#66BBCD] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100 ml-2 sm:ml-4" />
          </div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-2xl sm:text-3xl md:text-3xl font-bold mt-2"
          >
            Tecnologia iot para as cidades
          </motion.h3>
        </div>

        {/* Slider */}
        <div className="relative overflow-hidden rounded-lg sm:rounded-xl shadow-xl sm:shadow-2xl">
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slideComponents.map((slide, i) => (
              <div key={i} className="w-full flex-shrink-0 px-2 sm:px-4">
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                  className="bg-white/5 backdrop-blur rounded-lg sm:rounded-xl p-6 sm:p-4 h-full flex justify-center items-center shadow-lg "
                >
                  {slide}
                </motion.div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <button
            onClick={handlePrev}
            disabled={index === 0}
            className="absolute group text-[#316380] left-2 sm:left-4 top-[50%] -translate-y-[50%] bg-white w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow disabled:opacity-50 flex justify-center items-center hover:shadow-xl hover:opacity-75 transition cursor-pointer"
          >
            {/* Prev icon animation */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="absolute size-4 sm:size-5 transition-all duration-300 ease-in-out group-hover:-translate-x-2 group-hover:opacity-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="absolute size-4 sm:size-5 opacity-0 translate-x-2 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:opacity-100"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
          </button>

          <button
            onClick={handleNext}
            disabled={index === slideComponents.length - 1}
            className="absolute group text-[#316380] right-2 sm:right-4 top-[50%] -translate-y-[50%] bg-white w-8 h-8 sm:w-10 sm:h-10 rounded-full shadow disabled:opacity-50 flex justify-center items-center hover:shadow-xl transition cursor-pointer hover:opacity-75"
          >
            {/* Next icon animation */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="absolute size-4 sm:size-5 rotate-180 transition-all duration-300 ease-in-out group-hover:translate-x-2 group-hover:opacity-0"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="absolute size-4 sm:size-5 rotate-180 opacity-0 -translate-x-2 transition-all duration-300 ease-in-out group-hover:translate-x-0 group-hover:opacity-100"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
              />
            </svg>
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center mt-6 gap-2">
          {slideComponents.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === i
                  ? "w-5 sm:w-6 bg-[#66BBCD]"
                  : "w-2 bg-gray-500 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-1 flex justify-center items-center bg-chart-4/90"></div>
    </section>
  );
}
