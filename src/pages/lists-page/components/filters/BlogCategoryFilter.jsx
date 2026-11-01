import FiltersContainer from "./FiltersContainer";
import CategorysIcon from "../../svg/categorysIcon.svg?react";
import SelectBoxFilter from "./SelectBoxFilter";
import { getListNewsCategory } from "../../../../core/services/blogs/blogs.service";
import { useQuery } from "@tanstack/react-query";
import { createSelectOptions } from "../../../../utils/createSelectOptions";
import { useTranslation } from "react-i18next";

const BlogCategoryFilter = () => {
  const { t } = useTranslation("common");
  const { data: category = [] } = useQuery({
    queryKey: ["category", "blogs", "all"],
    queryFn: () => getListNewsCategory(),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
  const categoryList = createSelectOptions({
    data: category,
    value: "id",
    text: "categoryName",
  });

  return (
    <FiltersContainer
      htmlFor={"blogCategorys"}
      label={t("filters.category.label")}
      Icon={CategorysIcon}
    >
      <SelectBoxFilter
        id={"blogCategorys"}
        placeholder={t("filters.category.placeholder")}
        itemsList={categoryList}
        urlKeyName={"NewsCategoryId"}
      />
    </FiltersContainer>
  );
};
export default BlogCategoryFilter;
