import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import BlogCategoryFilter from "../../components/filters/BlogCategoryFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import { useTranslation } from "react-i18next";

const BlogFilterSection = () => {
  const { t } = useTranslation("blogs");
  return (
    <>
      <SearchBoxFilter inputPlaceholder={t("filters.searchPlaceholder")} />
      <BlogCategoryFilter />
      <CalendarFilter />
    </>
  );
};
export default BlogFilterSection;
