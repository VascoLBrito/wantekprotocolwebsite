"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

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
        subtitle: "Smart Cities",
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

export default function Mnavbar() {
  const [open, setOpen] = useState(false);
  const [showArrow, setShowArrow] = useState(true);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  // Fecha menu ao scrollar e esconde seta depois de um threshold
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowArrow(false);
        setOpen(false);
        setActiveSubmenu(null);
      } else {
        setShowArrow(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-6 w-full z-50 text-white px-6 py-4 flex flex-col items-start transition-all">
      {/* Botão seta */}
      {showArrow && (
        <button
          onClick={() => setOpen(!open)}
          className="mb-2 cursor-pointer animate-updown hover:scale-110 transition-transform"
        >
          {open ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          )}
        </button>
      )}

      {/* Links principais */}
      <ul
        className={`flex flex-col gap-4 text-sm md:text-base font-medium uppercase overflow-hidden transition-[max-height] duration-500 ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {/* Produtos e Serviços com submenu */}
        {menuItems.map((item) => (
          <li key={item.title}>
            <button
              onClick={() =>
                setActiveSubmenu(
                  activeSubmenu === item.title ? null : item.title
                )
              }
              className="w-full text-left hover:opacity-80 transition flex items-center justify-between text-primary-foreground uppercase"
            >
              {item.title}
              <span className="ml-2">
                {activeSubmenu === item.title ? "▲" : "▼"}
              </span>
            </button>

            {/* Submenu */}
            {activeSubmenu === item.title && (
              <div className="ml-4 mt-2 space-y-4">
                {item.groups.map((group) => (
                  <div key={group.subtitle}>
                    <h4 className="text-md font-semibold text-secondary uppercase mb-1 ">
                      {group.subtitle}
                    </h4>
                    <ul className="space-y-1">
                      {group.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="hover:opacity-80 transition text-sm"
                          >
                            {link.text}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}

        {/* Links normais */}
        <li>
          <Link href="/sabermais" className="hover:opacity-80 transition">
            Wantek
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:opacity-80 transition">
            Contactos
          </Link>
        </li>
      </ul>
    </nav>
  );
}
