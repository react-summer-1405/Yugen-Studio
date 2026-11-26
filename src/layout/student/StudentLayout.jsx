import { Outlet } from "react-router-dom";
import StudentHeader from "./StudentHeader";
import StudentSidebar from "./StudentSidebar";
import { motion } from "motion/react";
import { scrollReveal } from "@/utils/scrollReveal";

const StudentLayout = () => {
  return (
    <div className="fixed inset-0 flex overflow-hidden bg-(--student-shell-bg)">
      <aside className="w-60 hidden lg:block">
        <StudentSidebar />
      </aside>
      <div className="flex flex-1 min-w-0 flex-col">
        <StudentHeader />
        <main className="mx-4 mb-4 flex min-h-0 min-w-0 flex-1 flex-col rounded-3xl bg-(--page-bg) p-1">
          <motion.div
            {...scrollReveal}
            className="student-scroll flex flex-col h-full w-full min-w-0 overflow-y-auto p-4"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;
