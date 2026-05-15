import React from "react";
import { Header } from "./components/sections/Header";
import { FigmaHomepageBody } from "./components/figma-homepage/FigmaHomepageBody";

export default function App() {
  return (
    <div className="min-h-screen bg-[#141416] text-white antialiased selection:bg-[#43f8d3]/40 selection:text-white">
      <Header />
      <main>
        <FigmaHomepageBody />
      </main>
    </div>
  );
}
