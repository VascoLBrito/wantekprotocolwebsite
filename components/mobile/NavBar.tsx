"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";

export default function MobileNavbar() {
  const [open, setOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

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

  const toggleGroup = (subtitle: string) => {
    setActiveGroup((prev) => (prev === subtitle ? null : subtitle));
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xs border-b border-[#66BBCD] relative z-50 w-full">
      {/* Top bar */}
      <div className="flex justify-between items-center px-4 h-[3.5rem]">
        <Link href="/" className="font-bold text-[#316380]">
          <Image src="/wVert.png" alt="Logo" width={44} height={12} priority />
        </Link>

        <button
          className="flex items-center text-[#316380]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Drawer */}
      {open && (
        <div className="absolute top-[3.5rem] left-0 w-full bg-white shadow-lg border-t border-[#66BBCD] ">
          <ul className="flex flex-col p-6 space-y-4 text-lg">
            {menuItems.map((item) => (
              <li key={item.title}>
                <span className="font-semibold text-[#316380]">
                  {item.title}
                </span>

                {/* Groups */}
                <div className="pl-2 mt-2 space-y-2">
                  {item.groups.map((group) => (
                    <div key={group.subtitle}>
                      <button
                        className="w-full flex justify-between items-center font-medium text-left"
                        onClick={() => toggleGroup(group.subtitle)}
                      >
                        {group.subtitle}
                        {activeGroup === group.subtitle ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </button>

                      {activeGroup === group.subtitle && (
                        <ul className="pl-4 mt-2 space-y-1">
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className="text-gray-700 hover:text-[#316380]"
                              >
                                {link.text}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </li>
            ))}

            {/* Static links */}
            <Link href="/sabermais/" className="font-semibold text-[#316380]">
              Wantek
            </Link>
            <Link href="/contact/" className="font-semibold text-[#316380]">
              Contactos
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
}
