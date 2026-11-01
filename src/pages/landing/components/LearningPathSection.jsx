import HtmlIcon from "../svg/htmlIcon.svg?react";
import CssIcon from "../svg/cssIcon.svg?react";
import JsIcon from "../svg/jsIcon.svg?react";
import ReactIcon from "../svg/reactIcon.svg?react";
import FigmaIcon from "../svg/figmaIcon.svg?react";
import { scrollReveal } from "../../../utils/scrollReveal";
import { motion } from "motion/react";

const learningPath = [HtmlIcon, CssIcon, JsIcon, ReactIcon, FigmaIcon];

const LearningPathSection = () => {
  return (
    <motion.section
      {...scrollReveal}
      className="w-full flex items-end justify-around mt-25 relative"
      dir="ltr"
    >
      <div className="w-full h-1 absolute left-0 bottom-1.5 bg-(--gray-400)"></div>

      {learningPath.map((Icon, index) => (
        <div
          key={index}
          className="relative flex flex-col items-center z-10 group"
        >
          <Icon className="mb-2 size-16 md:size-19 lg:size-23" />

          <span className="w-0 h-1 bg-(--main-blue) absolute bottom-1.5 left-1/2 -translate-x-1/2 -z-10 transition-all duration-300 group-hover:w-[200%]" />
          <span className="size-4 rounded-full bg-(--page-bg) border-4 border-(--gray-400) transition-all group-hover:border-(--main-blue)" />
        </div>
      ))}
    </motion.section>
  );
};

export default LearningPathSection;
