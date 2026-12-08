import { useTranslation } from "react-i18next";
import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import AILearningRoadmap from "@/common/components/ai-components/ai-learning-roadmap/AILearningRoadmap";

const CoursesToolbar = ({ courses }) => {
  const { t } = useTranslation("courses");
  return (
    <>
      <div className="flex px-15 sm:px-0 flex-col sm:flex-row sm:items-end gap-3">
        <div className="w-full sm:w-65 lg:w-80">
          <SearchBoxFilter inputPlaceholder={t("filters.searchPlaceholder")} />
        </div>
        <div className="w-full sm:w-65 lg:w-80">
          <CalendarFilter />
        </div>

        <AILearningRoadmap courses={courses} />
      </div>
    </>
  );
};
export default CoursesToolbar;
