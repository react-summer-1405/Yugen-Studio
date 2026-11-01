import { getTechnologies } from "@/core/services/courses/course.service";
import { createSelectOptions } from "@/utils/createSelectOptions";
import { useQuery } from "@tanstack/react-query";
import SelectBoxFilter from "./SelectBoxFilter";
import FiltersContainer from "./FiltersContainer";
import CategoriesIcon from "../../svg/categorysIcon.svg?react";
import { useTranslation } from "react-i18next";

const CourseCategoryFilter = () => {
      const { t } = useTranslation("common");
  const { data: category = [] } = useQuery({
    queryKey: ["category", "Courses", "all"],
    queryFn: () => getTechnologies(),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
  const categoryList = createSelectOptions({
    data: category,
    value: "id",
    text: "techName",
  });
  console.log(categoryList);
  return (
    <FiltersContainer
      htmlFor={"courseCategories"}
      label={t("filters.category.label")}
      Icon={CategoriesIcon}
    >
      <SelectBoxFilter
        id={"courseCategories"}
        placeholder={t("filters.category.placeholder")}
        itemsList={categoryList}
        urlKeyName={"ListTech"}
      />
    </FiltersContainer>
  );
};
export default CourseCategoryFilter;
