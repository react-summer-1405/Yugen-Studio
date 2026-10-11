import FiltersContainer from "./FiltersContainer";
import SelectBoxFilter from "./SelectBoxFilter";

function CategoryFiter({list}) {
  return (
    <FiltersContainer label={"دسته بندی"} htmlFor={"category"}>
      <SelectBoxFilter
        id={"category"}
        placeholder={"دسته مورد نظر را انتخاب کنید"}
        itemsList={list}
      />
    </FiltersContainer>
  );
}
export default CategoryFiter;
