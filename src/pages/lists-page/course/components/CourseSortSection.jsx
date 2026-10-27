import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useTranslation } from "react-i18next";

const CourseSortSection = () => {
  const { t } = useTranslation("courses");

  const { setMany, get } = useFilterParams();

  const selected = {
    value: get("SortingCol"),
    type: get("SortType"),
  };

  const handleSort = ({ value, type }) => {
    setMany([
      {key : 'SortingCol' , value : value},
      {key : 'SortType' , value : type},
    ])
  }

  return (
    <>
      <SortingItems
        title={t("sort.newest")}
        value="startTime"
        setSort={handleSort}
        selected={selected}
      />
      <SortingItems
        title={t("sort.mostPopular")}
        value="likeCount"
        setSort={handleSort}
        selected={selected}
      />
      <SortingItems
        title={t("sort.mostExpensive")}
        value="cost"
        setSort={handleSort}
        selected={selected}
      />
      <SortingItems
        title={t("sort.cheapest")}
        value="cost"
        setSort={handleSort}
        selected={selected}
        direction="asc"
      />
    </>
  );
};
export default CourseSortSection;
