import { motion } from "motion/react";
import { landingReveal } from "@/utils/scrollReveal";

const GoalCard = ({ title, description, Image, index = 0 }) => {
  return (
    <motion.article
      {...landingReveal}
      transition={{
        ...landingReveal.transition,
        delay: index * 0.08,
      }}
      className="group flex max-w-87 flex-col h-120 rounded-2xl overflow-hidden border border-(--gray-400) bg-(--page-bg) px-5 pt-6 pb-3 transition-colors duration-300 hover:border-(--main-blue)"
    >
      <h3 className="text-xl bold text-(--text-primary)">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-base text-(--text-primary)/60">
        {description}
      </p>

      <div className="flex justify-center mt-auto pt-6">
        <Image className="w-full h-auto max-h-55 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.035]" />
      </div>
    </motion.article>
  );
};

export default GoalCard;