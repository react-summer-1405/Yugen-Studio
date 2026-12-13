import HeroSection from "./components/HeroSection";
import LearningPathSection from "./components/LearningPathSection";
import GoalsSection from "./components/GoalsSection";
import ServicesSection from "./components/ServicesSection";
import PopularCourses from "./components/PopularCourses";
import PopularBlogs from "./components/PopularBlogs";
import TeachersSection from "./components/TeachersSection";
import SearchBox from "./components/SearchBox/SearchBox";
import DailyChallenge from "./components/daily-challenge/DailyChallenge";

const Landing = () => {
  return (
    <main>
      <HeroSection />
      <SearchBox/>
      <LearningPathSection />
      <DailyChallenge />
      <GoalsSection />
      <ServicesSection />
      <PopularCourses />
      <PopularBlogs />
      <TeachersSection />
    </main>
  );
};

export default Landing;
