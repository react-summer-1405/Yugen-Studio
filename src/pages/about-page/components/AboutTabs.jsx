import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import { GraduationCap, CodeXml } from "lucide-react";

const tabs = [
  {
    id: "academy",
    icon: GraduationCap,
  },
  {
    id: "team",
    icon: CodeXml,
  },
];

const AboutTabs = ({ activeTab, setActiveTab }) => {
  const { t } = useTranslation("common");
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full sm:w-fit mx-auto p-1.5 flex items-center gap-1 rounded-full bg-(--filter-inputs) border border-(--gray-400)">
      {tabs.map(({ id, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-pressed={activeTab === id}
          onClick={() => setActiveTab(id)}
          className={`relative flex-1 sm:flex-auto min-h-11 px-4 sm:px-8 flex items-center justify-center gap-2 rounded-full text-sm cursor-pointer transition-colors ${
            activeTab === id
              ? "text-white"
              : "text-(--text-secondary) hover:text-(--text-primary)"
          }`}
        >
          {activeTab === id && (
            <motion.span
              layoutId="about-active-tab"
              className="absolute inset-0 rounded-full bg-(--main-blue)"
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 35,
                duration: reduceMotion ? 0 : undefined,
              }}
            />
          )}

          <Icon size={18} className="relative z-10 shrink-0" />

          <span className="relative z-10 whitespace-nowrap">
            {t(`about.tabs.${id}`)}
          </span>
        </button>
      ))}
    </div>
  );
};

export default AboutTabs;