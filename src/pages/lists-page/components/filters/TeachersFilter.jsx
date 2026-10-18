import FiltersContainer from "./FiltersContainer";
import SelectBoxFilter from "./SelectBoxFilter";
import TeacherIcon from "../../svg/teacherIcon.svg?react";
import { useQuery } from "@tanstack/react-query";
import { getAllTeachers } from "../../../../core/services/teachers/reachers.service";
import { createSelectOptions } from "../../../../utils/createSelectOptions";
import { useEffect, useState } from "react";

function TeachersFilter() {
  const { data: teacher = [] } = useQuery({
    queryKey: ["teachers", "all"],
    queryFn: () => getAllTeachers(),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
  const teacherItems = createSelectOptions({
    data: teacher,
    value: "teacherId",
    text: "fullName",
  });


  return (
    <FiltersContainer label={"اساتید"} htmlFor={"teacher"} Icon={TeacherIcon}>
      <SelectBoxFilter
        id={"teacher"}
        placeholder={"استاد مورد نظر را انتخاب کنید "}
        itemsList={teacherItems}
        urlKeyName={'TeacherId'}
      />
    </FiltersContainer>
  );
}
export default TeachersFilter;
