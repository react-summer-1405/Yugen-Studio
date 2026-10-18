import FiltersContainer from "./FiltersContainer";
import CategorysIcon from "../../svg/categorysIcon.svg?react";
import SelectBoxFilter from "./SelectBoxFilter";
import { getListNewsCategory } from "../../../../core/services/blogs/blogs.service";
import { useQuery } from "@tanstack/react-query";
import { createSelectOptions } from "../../../../utils/createSelectOptions";

const CategoryFilter = () => {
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
      label={"دسته بندی"}
      Icon={CategorysIcon}
    >
      <SelectBoxFilter
        id={"blogCategorys"}
        placeholder={"دسته مورد نظر را انتخاب کنید"}
        itemsList={categoryList}
        urlKeyName={"NewsCategoryId"}
      />
    </FiltersContainer>
  );
};
export default CategoryFilter;
