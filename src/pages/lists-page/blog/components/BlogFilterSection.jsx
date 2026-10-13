import CalendarFilter from "../../components/filters/CalendarFilter";
import CategoryFilter from "../../components/filters/CategoryFilter";
import SearchBoxFilter from "../../components/filters/SearchBoxFilter";

const BlogFilterSection = () => {
  
  return (
    <>
      <SearchBoxFilter inputPlaceholder={"بلاگ مورد نظر را جست‌جو کنید..."} />
      <CategoryFilter />
      <CalendarFilter/>
    </>
  );
};
export default BlogFilterSection;
