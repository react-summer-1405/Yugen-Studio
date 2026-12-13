import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import AboutTabs from "./components/AboutTabs";
import AcademyAbout from "./components/AcademyAbout";
import TeamAbout from "./components/TeamAbout";

const AboutUs = () => {
  const { t } = useTranslation("common");
  const [activeTab, setActiveTab] = useState("academy");
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-12 md:py-20 flex flex-col gap-10">
      <div className="flex flex-col items-center text-center gap-3">
        <h1 className="text-3xl md:text-4xl font-bold text-(--text-primary)">
          {t("about.title")}
        </h1>

        <p className="text-sm md:text-base text-(--text-secondary)">
          {t("about.subtitle")}
        </p>
      </div>

      <AboutTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
          className="w-full"
        >
          {activeTab === "academy" ? <AcademyAbout /> : <TeamAbout />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default AboutUs;
