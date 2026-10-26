import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import CategoryFilter from "../../components/filters/CategoryFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import { useTranslation } from "react-i18next";

const BlogFilterSection = () => {
  const { t } = useTranslation("blogs");
  return (
    <>
      <SearchBoxFilter inputPlaceholder={t("filters.searchPlaceholder")} />
      <CategoryFilter />
      <CalendarFilter />
    </>
  );
};
export default BlogFilterSection;
