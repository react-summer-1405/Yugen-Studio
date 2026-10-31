import TalentImage from "../svg/TalentImage.svg?react";
import MotivationImage from "../svg/MotivationImage.svg?react";
import EducationImage from "../svg/EducationImage.svg?react";
import CareerImage from "../svg/CareerImage.svg?react";
import Container from "../../../components/Container";
import GoalCard from "./GoalCard";
import GoalsLine from "../svg/goalsLine.svg?react";
import SectionsTitle from "./SectionsTitle";
import { useTranslation } from "react-i18next";
import { scrollReveal } from "../../../utils/scrollReveal";
import { motion } from "motion/react";

const GoalsSection = () => {
  const { t } = useTranslation("landing");

  const goals = [
    {
      title: t("goals.talent.title"),
      description: t("goals.talent.description"),
      Image: TalentImage,
    },
    {
      title: t("goals.motivation.title"),
      description: t("goals.motivation.description"),
      Image: MotivationImage,
    },
    {
      title: t("goals.education.title"),
      description: t("goals.education.description"),
      Image: EducationImage,
    },
    {
      title: t("goals.career.title"),
      description: t("goals.career.description"),
      Image: CareerImage,
    },
  ];

  return (
    <motion.section {...scrollReveal} className="relative mt-15 md:mt-20">
      <GoalsLine className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-60 -z-10 hidden lg:block pointer-events-none" />

      <Container>
        <SectionsTitle text={t("goals.sectionTitle")} />

        <div className="mx-auto flex w-full flex-col items-center gap-5 md:flex-row md:flex-wrap md:justify-center md:gap-10 lg:flex-nowrap lg:gap-10">
          {goals.map((goal, index) => (
            <GoalCard key={index} {...goal} />
          ))}
        </div>
      </Container>
    </motion.section>
  );
};

export default GoalsSection;
