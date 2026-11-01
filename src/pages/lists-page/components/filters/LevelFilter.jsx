import FiltersContainer from "./FiltersContainer";
import SelectBoxFilter from "./SelectBoxFilter";
import LevelIcon from "../../svg/levelIcon.svg?react";
import { useQuery } from "@tanstack/react-query";
import { getAllCourseLevel } from "../../../../core/services/courses/course.service";
import { createSelectOptions } from "../../../../utils/createSelectOptions";
import { useTranslation } from "react-i18next";

const LevelFilter = () => {
  const { t } = useTranslation("common");

  const { data: level = [] } = useQuery({
    queryKey: ["level", "course", "all"],
    queryFn: () => getAllCourseLevel(),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
  const levelItems = createSelectOptions({
    data: level,
    value: "id",
    text: "levelName",
  });

  return (
    <FiltersContainer
      label={t("filters.level.label")}
      htmlFor={"level"}
      Icon={LevelIcon}
    >
      <SelectBoxFilter
        id={"level"}
        placeholder={t("filters.level.placeholder")}
        itemsList={levelItems}
        urlKeyName="courseLevelId"
      />
    </FiltersContainer>
  );
};
export default LevelFilter;
