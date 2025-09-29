"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import Image from "next/image";

export function NavigationMenuDemo() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const openMenu = (title: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(title);
  };

  const closeMenu = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 50);
  };

  const menuItems = [
    {
      title: "Produtos",
      groups: [
        {
          subtitle: "Saúde",
          links: [
            { text: "Sistema de alarme de emergência", href: "/saude/SAE/" },
            { text: "Pager SOS", href: "/saude/pagers/" },
            { text: "Pulseira SOS", href: "/saude/pulseiraSOS/" },
            { text: "Pulseira SOS V48", href: "/saude/pulseiraSOS3/" },
            { text: "Alarme Pessoal", href: "/saude/alarme07b/" },
          ],
        },
        {
          subtitle: "smart cities",
          links: [
            { text: "Smart Bench", href: "/smartbench/" },
            { text: "Smart Bin", href: "/smartbin/" },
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
    //         { text: "Desenvolvimento Web e Software", href: "/websites" },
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
  ];

  return (
    <nav className="bg-background/80 backdrop-blur-xs text-foreground w-full text-xl border-b border-accent/20 relative z-50 transition-colors duration-500 uppercase">
      <ul className="relative grid grid-cols-[15%_1fr_15%] w-full transition-colors duration-500">
        {/* Logo */}
        <Link
          href="/"
          className="relative flex justify-center items-center px-6 lg:px-12 overflow-hidden group"
        >
          {/* Swipe azul só no hover do logo */}
          <span className="absolute inset-0 bg-primary -translate-x-[100%] p-4 group-hover:translate-x-0 transition-transform duration-500 ease-out -z-10" />
          <Image
            src="/wVert.png"
            alt="Logo"
            width={80}
            height={16}
            priority
            className="relative z-10 transition duration-300 group-hover:opacity-0 p-4"
          />
          <Image
            src="/Wvert2.png"
            alt="Logo Hover"
            width={80}
            height={16}
            priority
            className="absolute z-10 opacity-0 transition duration-300 group-hover:opacity-100 p-4"
          />
        </Link>

        {/* Middle nav */}
        <div className="flex items-center w-full gap-6 pl-12 transition">
          {menuItems.map((item) => (
            <li
              key={item.title}
              className="transition-colors h-full flex justify-center items-center "
              onMouseEnter={() => openMenu(item.title)}
              onMouseLeave={closeMenu}
            >
              <span className="inline-flex gap-2 items-center hover:opacity-80 relative group">
                <span className="relative overflow-hidden text-sm lg:text-xl">
                  <span className="relative z-10">{item.title}</span>
                  <span className="absolute bottom-0 left-0 h-[1px] md:h-[2px] w-full bg-accent transform scale-x-0 origin-left transition-transform duration-600 ease-in-out group-hover:scale-x-100" />
                </span>
                <svg
                  className="w-2 h-2 lg:w-3 lg:h-3 transition-transform duration-300"
                  viewBox="0 0 13 13"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="5.71973"
                    width="1.56"
                    height="13"
                    className="fill-accent transition-transform duration-300 origin-center group-hover:rotate-90"
                  />
                  <rect
                    x="12.4805"
                    y="5.72021"
                    width="1.56"
                    height="12.48"
                    transform="rotate(90 12.4805 5.72021)"
                    className="fill-accent"
                  />
                </svg>
              </span>

              {activeMenu === item.title && (
                <div className="fixed left-0 top-full w-screen z-50 border-t border-border/30 bg-background/90 shadow-lg transition ease-linear backdrop-blur-2xl">
                  <div className="max-w-2xl md:max-w-4xl lg:max-w-[70%] mx-auto px-12 py-6 grid gap-12">
                    <div className="grid grid-cols-2 gap-12">
                      {item.groups?.map((group) => (
                        <div key={group.subtitle}>
                          {/* Subtítulo */}
                          <h4 className="uppercase text-[12px] lg:text-lg tracking-wide font-semibold text-primary mb-3 border-b border-border/30 pb-1">
                            {group.subtitle}
                          </h4>

                          {/* Links */}
                          <ul className="space-y-2">
                            {group.links?.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="text-foreground text-[15px] lg:text-base hover:text-primary transition-colors group hover:cursor-pointer"
                                >
                                  <div className="flex flex-row items-center gap-2 hover:cursor-pointer">
                                    <span className="w-0 opacity-0 group-hover:w-4 group-hover:opacity-100 transition-all">
                                      <svg
                                        width="1rem"
                                        height="1rem"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M9 18L15 12L9 6"
                                          stroke="#66bbcd"
                                          strokeWidth="2"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </span>
                                    <p>{link.text}</p>
                                  </div>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>
          ))}
          <Link href="/sabermais/ ">
            <span className="inline-flex gap-2 items-center h-full hover:opacity-80 relative group">
              <span className="relative overflow-hidden text-sm lg:text-xl">
                <span className="relative z-10">WANtek</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-full bg-accent transform scale-x-0 origin-left transition-transform duration-600 ease-in-out group-hover:scale-x-100" />
              </span>
              <svg
                className="w-2 h-2 lg:w-3 lg:h-3 transition-transform duration-300"
                viewBox="0 0 13 13"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="5.71973"
                  width="1.56"
                  height="13"
                  className="fill-accent transition-transform duration-300 origin-center group-hover:rotate-90"
                />
                <rect
                  x="12.4805"
                  y="5.72021"
                  width="1.56"
                  height="12.48"
                  transform="rotate(90 12.4805 5.72021)"
                  className="fill-accent"
                />
              </svg>
            </span>
          </Link>
        </div>

        {/* Contact */}
        <div
          className="relative flex flex-row-reverse
      h-full group"
        >
          <span className="absolute inset-0 bg-primary translate-x-[100%] p-4 group-hover:translate-x-0 transition-transform duration-500 ease-out -z-10" />

          <Link
            href="/contact/"
            className="relative flex justify-center items-center px-6 lg:px-12 overflow-hidden item-end w-full"
          >
            <li className="transition-colors text-center group-hover:text-primary-foreground">
              <span className="inline-flex gap-2 items-center group-hover:opacity-100 relative cursor-pointer transition hover:opacity-50">
                <span className="relative z-10 w-fit text-nowrap text-sm lg:text-xl">
                  Contactos
                </span>
              </span>
            </li>
          </Link>
        </div>
      </ul>
    </nav>
  );
}
