import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import CategoryFilter from "../../components/filters/CategoryFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";

const BlogFilterSection = () => {
  return (
    <>
      <SearchBoxFilter inputPlaceholder={"بلاگ مورد نظر را جست‌جو کنید..."} />
      <CategoryFilter />
      <CalendarFilter />
    </>
  );
};
export default BlogFilterSection;
