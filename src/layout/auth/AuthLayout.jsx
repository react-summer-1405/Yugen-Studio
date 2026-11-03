import { Outlet } from "react-router-dom";
import AuthVisualPanel from "./components/AuthVisualPanel";
import { motion } from "motion/react";
import { scrollReveal } from "@/utils/scrollReveal";

const AuthLayout = () => {
  return (
    <main>
      <motion.section
        {...scrollReveal}
        className="m-auto min-h-screen flex flex-row-reverse overflow-hidden p-6 lg:gap-0 2xl:gap-8"
      >
        <AuthVisualPanel />
        <div className="flex flex-1 items-center justify-center">
          <Outlet />
        </div>
      </motion.section>
    </main>
  );
};

export default AuthLayout;
