import { createSelectOptions } from "../../../../utils/createSelectOptions";
import CategoryFiter from "../../components/filters/CategoryFiter";
import SearchBoxFilter from "../../components/filters/SearchBoxFilter";

const CourseFilterSection = ({ courses }) => {
  const categoryItems = createSelectOptions({ data: courses, value: 'courseLvlId', text: 'levelName' })

  return (
    <>
      <SearchBoxFilter inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."} />
      <CategoryFiter list={categoryItems} />
    </>
  );
};
export default CourseFilterSection;
