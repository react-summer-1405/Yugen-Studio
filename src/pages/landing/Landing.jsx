import React from "react";
import HeroSection from "./components/HeroSection";
import LearningPathSection from "./components/LearningPathSection";
import GoalsSection from "./components/GoalsSection";
import ServicesSection from "./components/ServicesSection";
import PopularCourses from "./components/PopularCourses";
import PopularBlogs from "./components/PopularBlogs";
import TeachersSection from "./components/TeachersSection";

const Landing = () => {
  return (
    <main>
      <HeroSection />
      <LearningPathSection />
      <GoalsSection />
      <ServicesSection />
      <PopularCourses />
      <PopularBlogs />
      <TeachersSection />
    </main>
  );
};

export default Landing;
