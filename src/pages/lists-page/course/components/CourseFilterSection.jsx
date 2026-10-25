import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import LevelFiter from "../../components/filters/LevelFiter";
import PriceFilter from "../../components/filters/PriceFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import TeachersFilter from "../../components/filters/TeachersFilter";
import { useTranslation } from "react-i18next";

const CourseFilterSection = () => {
  const { t } = useTranslation("courses");
  return (
    <>
      <SearchBoxFilter inputPlaceholder={t("filters.searchPlaceholder")} />
      <LevelFiter />
      <TeachersFilter />
      <PriceFilter />
      <CalendarFilter />
    </>
  );
};
export default CourseFilterSection;
