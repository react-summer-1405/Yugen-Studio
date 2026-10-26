import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useTranslation } from "react-i18next";

const BlogSortSection = () => {
  const { t } = useTranslation("common");
  const [sortSelect, setSortSelect] = useState({ value: "", type: "" });

  const { setMany } = useFilterParams();
  useEffect(() => {
    setMany([
      { key: "SortingCol", value: sortSelect.value },
      { key: "SortType", value: sortSelect.type },
    ]);
  }, [sortSelect]);

  return (
    <>
      <SortingItems
        title={t("sort.newest")}
        value="insertDate"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title={t("sort.mostPopular")}
        value="currentLikeCount"
        setSort={setSortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default BlogSortSection;
