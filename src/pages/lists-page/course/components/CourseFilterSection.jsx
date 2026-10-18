import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import LevelFiter from "../../components/filters/LevelFiter";
import PriceFilter from "../../components/filters/PriceFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import TeachersFilter from "../../components/filters/TeachersFilter";

const CourseFilterSection = () => {
  return (
    <>
      <SearchBoxFilter inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."} />
      <LevelFiter />
      <TeachersFilter />
      <PriceFilter />
      <CalendarFilter />
    </>
  );
};
export default CourseFilterSection;
