import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useTranslation } from "react-i18next";

const BlogSortSection = () => {
  const { t } = useTranslation("common");
  const { setMany, get } = useFilterParams();
  const selected = {
    value: get("SortingCol"),
    type: get("SortType"),
  };

  const handleSort = ({ value, type }) => {
    setMany([
      { key: "SortingCol", value : value },
      { key: "SortType", value: type },
    ]);
  };

  return (
    <>
      <SortingItems
        title={t("sort.newest")}
        value="insertDate"
        setSort={handleSort}
        selected={selected}
      />

      <SortingItems
        title={t("sort.mostPopular")}
        value="currentLikeCount"
        setSort={handleSort}
        selected={selected}
      />
    </>
  );
};
export default BlogSortSection;
