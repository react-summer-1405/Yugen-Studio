import React from "react";
import HeroSection from "./components/HeroSection";
import LearningPathSection from "./components/LearningPathSection";
import GoalsSection from "./components/GoalsSection";
import ServicesSection from "./components/ServicesSection";

const Landing = () => {
  return (
    <main className="pb-10">
      <HeroSection />
      <LearningPathSection />
      <GoalsSection />
      <ServicesSection />
    </main>
  );
};

export default Landing;
