"use client";

import Header from "@/components/Header";
import { useState, useEffect } from "react";
import React from "react";
import { Footer } from "@/components/Footer";
import PulseiraSOS3 from "@/components/saude/PULSEIRASOS3";
import HeaderMobile from "@/components/mobile/HeaderMobile";

function page() {
  const [showHeader, setShowHeader] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 950); // md breakpoint
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <main className="relative bg-gray-100 ">
      <span className="absolute inset-0 opacity-20 bg-center bg-cover -z-10 h-full"></span>
      {isMobile ? <HeaderMobile /> : <Header visible={showHeader} />}
      <div className="">
        <PulseiraSOS3></PulseiraSOS3>
      </div>
      <div className="bg-gray-100">
        <Footer></Footer>
      </div>
    </main>
  );
}

export default page;
