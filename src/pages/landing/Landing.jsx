import React from "react";
import HeroSection from "./components/HeroSection";
import LearningPathSection from "./components/LearningPathSection";
import GoalsSection from "./components/GoalsSection";

const Landing = () => {
  return (
    <main className="pb-10">
      <HeroSection />
      <LearningPathSection />
      <GoalsSection />
    </main>
  );
};

export default Landing;
