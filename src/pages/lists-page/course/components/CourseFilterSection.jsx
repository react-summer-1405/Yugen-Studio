import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import LevelFilter from "../../components/filters/LevelFilter";
import PriceFilter from "../../components/filters/PriceFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import TeachersFilter from "../../components/filters/TeachersFilter";
import { useTranslation } from "react-i18next";
import CourseCategoryFilter from "../../components/filters/CourseCategoryFilter";

const CourseFilterSection = () => {
  const { t } = useTranslation("courses");
  return (
    <>
      <SearchBoxFilter inputPlaceholder={t("filters.searchPlaceholder")} />
      <CourseCategoryFilter/>
      <LevelFilter />
      <TeachersFilter />
      <PriceFilter />
      <CalendarFilter />
    </>
  );
};
export default CourseFilterSection;
