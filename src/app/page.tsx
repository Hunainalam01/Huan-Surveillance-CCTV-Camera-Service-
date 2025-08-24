"use client";
import React from "react";
import HeroSection from "./components/HeroSection";
// import Cards from "./components/Cards";
import SecurityCards from "./components/Cards";




export default function Home() {
  return (
    <div>
      <HeroSection />
      <SecurityCards />
    </div>
  );
}
