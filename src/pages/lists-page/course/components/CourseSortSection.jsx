import { useEffect, useState } from "react";
import SortingItems from "../../components/sort/SortingItems";
import { useFilterParams } from "../../../../hook/useFilterParams";

const CourseSortSection = () => {
  const [sortSelect, setSetsortSelect] = useState({ value: "", type: "" });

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
        title="جدیدترین"
        value="startTime"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="محبوب‌ترین"
        value="likeCount"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="گران‌ترین"
        value="cost"
        setSort={setSetsortSelect}
        selected={sortSelect}
        direction="DESC"
      />
      <SortingItems
        title="ارزان‌ترین"
        value="cost"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default CourseSortSection;
