import CalendarIcon from "../../../../common/svg/calendarIcon.svg?react";
import FiltersContainer from "./FiltersContainer";
import CalendarBoxFilter from "./CalendarBoxFilter";

const CalendarFilter = () => {
  return (
    <FiltersContainer label={"تاریخ برگزاری - اتمام"} Icon={CalendarIcon}>
      <CalendarBoxFilter/>
    </FiltersContainer>
  );
};
export default CalendarFilter;
