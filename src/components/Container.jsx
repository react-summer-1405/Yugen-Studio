import { motion } from "motion/react";
import { scrollReveal } from "../utils/scrollReveal";

const Container = ({
  children,
  addClass = "",
  maxWidth = "max-w-[1500px]",
  as: Tag = "div",
}) => {
  return (
    <motion.div {...scrollReveal}>
      <Tag className={`w-[95%] mx-auto ${maxWidth} ${addClass}`}>
        {children}
      </Tag>
    </motion.div>
  );
};

export default Container;
