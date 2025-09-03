"use client";
import React from "react";
import HeroSection from "./components/HeroSection";
import SecurityCards from "./components/Cards";
import AboutUs from "./components/AboutUs";
import OurServices from "./components/OurService";
import WhyChooseUs from "./components/ChooseUs";



export default function Home() {
  return (
    <div>
      <HeroSection />
      <SecurityCards />
      <AboutUs />
      <OurServices />
      <WhyChooseUs />
    </div>
  );
}
