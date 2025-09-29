"use client";

import Header from "../../components/Header";
import { useState, useEffect } from "react";
import React from "react";
import { Footer } from "@/components/Footer";
import SaberMaisTimeline from "@/components/SaberMaisTimeline";
import HeaderMobile from "@/components/mobile/HeaderMobile";

function SaberMais() {
  const [showHeader] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768); // md breakpoint
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <main className="relative ">
      <span className="absolute inset-0 opacity-20 bg-center bg-cover -z-10 h-full"></span>
      {isMobile ? <HeaderMobile /> : <Header visible={showHeader} />}

      <div className="bg-gray-50">
        <SaberMaisTimeline></SaberMaisTimeline>
      </div>
      <div className="bg-gray-50">
        <Footer></Footer>
      </div>
    </main>
  );
}

export default SaberMais;
