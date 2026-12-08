import { motion } from "motion/react";
import SearchInput from "./SearchInput";
import { landingReveal } from "@/utils/scrollReveal";

const SearchBox = () => {
  return (
    <motion.section
      {...landingReveal}
      className="w-[clamp(50px,90vw,1000px)] md:w-[clamp(100px,80vw,1000px)] mx-auto mt-25"
    >
      <SearchInput />
    </motion.section>
  );
};

export default SearchBox;