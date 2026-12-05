import { Outlet, useLocation } from "react-router-dom";
import StudentHeader from "./StudentHeader";
import StudentSidebar from "./StudentSidebar";
import { motion } from "motion/react";
import { useTranslation } from "react-i18next";
import { Suspense } from "react";
import FetchLoading from "@/common/components/FetchLoading";

const StudentLayout = () => {
  const { i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const ease = [0.16, 1, 0.3, 1];
  const { pathname } = useLocation();

  return (
    <div className="fixed inset-0 flex overflow-hidden bg-(--student-shell-bg)">
      <motion.aside
        initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease }}
        className="w-60 hidden lg:block"
      >
        <StudentSidebar />
      </motion.aside>
      <div className="flex flex-1 min-w-0 flex-col">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease }}
        >
          <StudentHeader />
        </motion.div>
        <motion.main
          initial={{ scale: 0.98, y: 16 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="mx-4 mb-4 flex min-h-0 min-w-0 flex-1 flex-col rounded-3xl bg-(--page-bg) p-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
            className="student-scroll flex flex-col h-full w-full min-w-0 overflow-y-auto p-4"
          >
            <Suspense
              key={pathname}
              fallback={
                <div className="flex flex-1 items-center justify-center">
                  <FetchLoading />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </motion.div>
        </motion.main>
      </div>
    </div>
  );
};
export default StudentLayout;
