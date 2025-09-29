import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Instagram, Mail, Phone } from "lucide-react";

export const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/wantek",
      icon: Facebook,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/wantek",
      icon: Linkedin,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/wantek",
      icon: Instagram,
    },
  ];

  const footerNav = [
    {
      title: "Produtos",
      groups: [
        {
          subtitle: "Smart City",
          links: [
            { text: "Smart Bench", href: "/smartbench" },
            { text: "Smart Bin", href: "/smartbin" },
          ],
        },
        {
          subtitle: "Saúde",
          links: [
            { text: "Sistema de Alarme de Emergência", href: "/saude/SAE" },
            { text: "Pager SOS", href: "/saude/pagers" },
            { text: "Pulseira SOS", href: "/saude/pulseiraSOS" },
            { text: "Pulseira V48", href: "/saude/pulseiraSOS3" },
            { text: "Alarme Pessoal", href: "/saude/alarme07b" },
          ],
        },
      ],
    },
    // {
    //   title: "Serviços",
    //   groups: [
    //     {
    //       subtitle: "Transformação Digital",
    //       links: [
    //         { text: "Websites Inteligentes", href: "/websites" },
    //         { text: "Software Personalizado", href: "/software" },
    //         { text: "Automações com AI", href: "/automacoes-ai" },
    //       ],
    //     },
    //     {
    //       subtitle: "IoT & Sustentabilidade",
    //       links: [
    //         { text: "Projetos IoT à Medida", href: "/iot" },
    //         { text: "Investigação & Desenvolvimento IoT", href: "/iot-rd" },
    //         { text: "Soluções Smart Cities", href: "/smart-cities" },
    //       ],
    //     },
    //   ],
    // },
    {
      title: "Fale Connosco",
      groups: [
        {
          subtitle: "",
          links: [
            {
              text: "geral@wantek.pt",
              href: "mailto:geral@wantek.pt",
              icon: Mail,
            },
            {
              text: "+351 xxx xxx xxx",
              href: "tel:+351xxxxxxxxx",
              icon: Phone,
            },
          ],
        },
      ],
    },
  ];

  return (
    <footer className="relative min-h-[60vh] flex flex-col justify-between overflow-hidden text-foreground bg-background2">
      {/* BG image */}
      <div className="absolute -right-2 bottom-25 md:top-25 overflow-auto pointer-events-none z-2 ">
        <Image
          width={800}
          height={800}
          src="/Wvert.png"
          alt="Logo W decorativo"
          className="opacity-4 lg:opacity-8 lg:blur-[1px] h-full w-full"
        />
      </div>

      <div className="absolute inset-0 overflow-auto w-full bg-background2 pointer-events-none p-2 z-1 "></div>
      <div className="absolute top-20 -left-20 w-72 h-72 bg-[#316380]/10 rounded-full blur-3xl z-1" />
      <div className="absolute bottom-0 -right-40 w-100 h-80 bg-[#193240]/30 rounded-full blur-3xl z-1" />

      {/* Conteúdo principal */}
      <div className="relative w-full mx-auto md:px-6 md:py-16 py-4 grid gap-6 z-10 ">
        <div className="sm:w-2xl lg:w-5xl xl:w-7xl sm:mx-auto md:my-12 my-4 flex flex-col lg:flex-row gap-4 xl:justify-between justify-center items-center ">
          {/* Logo + Social */}
          <div className="relative px-6 py-8 lg:py-16 flex flex-col justify-center gap-4 z-10 ">
            <div className="flex flex-col justify-start items-start gap-4 w-fit">
              <Link href="/" className="w-fit">
                <Image
                  src="/logo2.png"
                  alt="Wantek Protocol logo"
                  width={180}
                  height={60}
                  priority
                  className="h-auto w-40 sm:w-48 md:w-60"
                />
              </Link>
              <p className="text-sm leading-relaxed max-w-xs text-foreground">
                Soluções que conectam vidas.
              </p>
            </div>

            {/* Social icons
            <div className="flex gap-4 mt-4 w-fit mx-auto lg:ml-1 ">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-[#316380] text-white hover:bg-[#4c8fa7] transition"
                  aria-label={name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Footer Nav */}
          <div className="max-w-3x  grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8 p-2">
            {footerNav.map((section) => (
              <div key={section.title} className="flex flex-col gap-2">
                <div className="relative inline-block overflow-hidden group mb-1">
                  <h3 className="uppercase tracking-wide text-base md:text-lg font-bold">
                    {section.title}
                  </h3>
                  <span className="absolute bottom-0 left-0 h-[2px] w-full bg-accenttext/70 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-60" />
                </div>

                {section.groups.map((group) => (
                  <ul
                    key={group.subtitle || section.title}
                    className="flex flex-col gap-0.5 mb-3"
                  >
                    {group.subtitle && (
                      <h3 className="text-base md:text-lg font-semibold mb-1 text-accenttext ">
                        {group.subtitle}
                      </h3>
                    )}
                    {group.links.map(({ text, href, icon: Icon }) => (
                      <li key={href} className="flex items-center gap-2">
                        {Icon && <Icon className="text-xl" />}
                        <a
                          href={href}
                          className="text-md hover:text-gray-400 transition"
                        >
                          {text}
                        </a>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex justify-between bg-chart-4 text-gray-200 text-sm py-4 z-2">
        <div className="w-6xl mx-auto flex md:flex-row flex-col-reverse gap-4 justify-between items-center px-6">
          <div className="flex justify-center md:justify-start items-center gap-4 ml-1 ms:mr-auto ">
            <span>© 2025 Wantek Protocol</span>
            <span>Todos os direitos reservados</span>
          </div>
          <div className="flex justify-center md:justify-end items-center gap-4 mr-1 md:ml-auto ">
            <Link href="/">Livro reclamações</Link>
            <Link href="/">Politica de Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
