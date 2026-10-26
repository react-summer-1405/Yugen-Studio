import CalendarIcon from "../../svg/calendarIcon.svg?react";
import FiltersContainer from "../../../pages/lists-page/components/filters/FiltersContainer";
import CalendarBoxFilter from "./CalendarBoxFilter";
import { useTranslation } from "react-i18next";

const CalendarFilter = () => {
  const { t } = useTranslation("common");
  return (
    <FiltersContainer label={t("filters.calendar.label")} Icon={CalendarIcon}>
      <CalendarBoxFilter />
    </FiltersContainer>
  );
};
export default CalendarFilter;
