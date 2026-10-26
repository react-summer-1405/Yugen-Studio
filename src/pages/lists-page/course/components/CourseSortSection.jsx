import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useTranslation } from "react-i18next";

const CourseSortSection = () => {
  const { t } = useTranslation("courses");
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
        value="startTime"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title={t("sort.mostPopular")}
        value="likeCount"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title={t("sort.mostExpensive")}
        value="cost"
        setSort={setSortSelect}
        selected={sortSelect}
        direction="desc"
      />
      <SortingItems
        title={t("sort.cheapest")}
        value="cost"
        setSort={setSortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default CourseSortSection;
