import CalendarIcon from "../../svg/calendarIcon.svg?react";
import FiltersContainer from "../../../pages/lists-page/components/filters/FiltersContainer";
import CalendarBoxFilter from "./CalendarBoxFilter";

const CalendarFilter = () => {
  return (
    <FiltersContainer label={"تاریخ برگزاری - اتمام"} Icon={CalendarIcon}>
      <CalendarBoxFilter />
    </FiltersContainer>
  );
};
export default CalendarFilter;
