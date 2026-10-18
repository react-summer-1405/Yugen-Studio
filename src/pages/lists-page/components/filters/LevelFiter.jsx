import FiltersContainer from "./FiltersContainer";
import SelectBoxFilter from "./SelectBoxFilter";
import LevelIcon from "../../svg/levelIcon.svg?react";
import { useQuery } from "@tanstack/react-query";
import { getAllCourseLevel } from "../../../../core/services/courses/course.service";
import { createSelectOptions } from "../../../../utils/createSelectOptions";

function LevelFiter() {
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
    <FiltersContainer label={"سطح آموزشی"} htmlFor={"level"} Icon={LevelIcon}>
      <SelectBoxFilter
        id={"level"}
        placeholder={"سطح مورد نظر را انتخاب کنید "}
        itemsList={levelItems}
        urlKeyName = 'courseLevelId'
      />
    </FiltersContainer>
  );
}
export default LevelFiter;
