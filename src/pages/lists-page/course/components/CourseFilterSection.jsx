import CalendarFilter from "../../components/filters/CalendarFilter";
import LevelFiter from "../../components/filters/LevelFiter";
import PriceFilter from "../../components/filters/PriceFilter";
import SearchBoxFilter from "../../components/filters/SearchBoxFilter";
import TeachersFilter from "../../components/filters/TeachersFilter";

const CourseFilterSection = () => {
  return (
    <>
      <SearchBoxFilter inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."} />
      <LevelFiter/>
      <TeachersFilter />
      <PriceFilter />
      <CalendarFilter/>
    </>
  );
};
export default CourseFilterSection;
