import React from "react";
import { NavigationMenuDemo } from "./NavBar";
import Mnavbar from "./Mnavbar";

export default function Header({ variant }: { variant: "hero" | "sticky" }) {
  return (
    <header
      className={`fixed z-[100] w-full top-0 transition-all duration-500`}
    >
      <div className="relative w-full m-auto flex justify-between items-center">
        {variant === "hero" ? (
          <div className="animate-fade-in-down">
            <Mnavbar />
          </div>
        ) : (
          <div className="relative w-full m-auto flex justify-between items-center">
            {" "}
            <NavigationMenuDemo />{" "}
          </div>
        )}
      </div>
    </header>
  );
}
