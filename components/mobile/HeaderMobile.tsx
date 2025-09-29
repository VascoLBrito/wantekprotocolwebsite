import React from "react";
import MobileNavbar from "./NavBar";

export default function Header() {
  return (
    <header className="fixed z-[100] w-full top-0 transition-opacity duration-300 flex  border-black border-b-black backdrop-blur-xs ">
      <div className="relative w-full m-auto flex justify-between items-center">
        <MobileNavbar />
      </div>
    </header>
  );
}
