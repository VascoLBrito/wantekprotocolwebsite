"use client";
"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Script from "next/script";
import Header from "@/components/Header";
import HeaderMobile from "@/components/mobile/HeaderMobile";
import { Footer } from "@/components/Footer";

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function Contact() {
  const [isMobile, setIsMobile] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const getRecaptchaToken = async () => {
    // @ts-ignore
    if (!window.grecaptcha || !SITE_KEY) return null;
    // @ts-ignore
    return await window.grecaptcha.execute(SITE_KEY, { action: "contact" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let token = null;
      if (SITE_KEY) token = await getRecaptchaToken();

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, token }),
      });

      if (res.ok) {
        alert("✅ Mensagem enviada com sucesso!");
        setForm({ name: "", email: "", message: "", company: "" });
      } else {
        alert("❌ Ocorreu um erro ao enviar a mensagem.");
      }
    } catch (err) {
      console.error(err);
      alert("⚠️ Erro de rede. Tente novamente mais tarde.");
    }
  };

  return (
    <>
      {SITE_KEY && (
        <Script
          src={`https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`}
          strategy="afterInteractive"
        />
      )}

      {isMobile ? <HeaderMobile /> : <Header variant="sticky" />}

      <section className="bg-gradient-to-b from-white to-[#f3f6f8] py-24 min-h-[80vh]">
        <motion.div
          initial={{ opacity: 0, x: -150 }}
          animate={{ opacity: 1, x: 0 }}
          whileInView="visible"
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center"
        >
          {/* Left side - Text & Info */}
          <div className="space-y-8 ">
            <div className="relative inline-block overflow-hidden ">
              <motion.h2
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView="visible"
                transition={{ duration: 0.6 }}
                className="tracking-widest text-sm font-semibold text-[#66BBCD] md:mb-2 md:pl-4 uppercase"
              >
                Quero conversar
              </motion.h2>
              <span
                className="absolute bottom-0 left-0 h-[2px] w-full bg-[#66BBCD] origin-left scale-x-0 
             transition-transform duration-500 group-hover:scale-x-100 ml-4"
              />
            </div>

            <h1 className="md:text-5xl text-4xl font-extrabold leading-tight">
              <span className="bg-gradient-to-r from-[#316380] to-[#4c8fa7] bg-clip-text text-transparent">
                Vamos falar
              </span>
              <br /> sobre o seu próximo{" "}
              <span className="underline underline-offset-8 decoration-[#316380]">
                projeto
              </span>
            </h1>

            <p className="md:text-lg text-[14px] text-gray-700 leading-relaxed md:w-full w-[80%] text-justify">
              Na <strong className="text-[#316380]">WANtek PROTOCOL </strong>
              acreditamos que cada projeto é uma oportunidade para inovar.
              Partilhe connosco as suas ideias e vamos encontrar uma solução
              juntos
            </p>

            <div className="space-y-2 text-gray-700 md:text-lg text-[14px] ">
              <p>
                <strong>Email:</strong> geral@wantek.pt
              </p>
              <p>
                <strong>Telefone:</strong> +351 xxx xxx xxx
              </p>
              <p>
                <strong>Morada:</strong> Faial, Açores
              </p>
            </div>
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-md space-y-6"
          >
            {/* Honeypot */}
            <input
              type="text"
              name="company"
              value={form.company}
              onChange={handleChange}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Nome
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#316380]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#316380]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Mensagem
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                required
                className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#316380] resize-none"
              />
            </div>

            <motion.button
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full bg-gradient-to-r from-[#316380] to-[#4c8fa7] text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition"
            >
              Enviar Mensagem
            </motion.button>
          </motion.form>
        </motion.div>
      </section>

      <div className="bg-gray-100">
        <Footer />
      </div>
    </>
  );
}
