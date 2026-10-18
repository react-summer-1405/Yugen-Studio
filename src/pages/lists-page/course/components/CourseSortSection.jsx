import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";

const CourseSortSection = () => {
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
        title="جدیدترین"
        value="startTime"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="محبوب‌ترین"
        value="likeCount"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="گران‌ترین"
        value="cost"
        setSort={setSortSelect}
        selected={sortSelect}
        direction="DESC"
      />
      <SortingItems
        title="ارزان‌ترین"
        value="cost"
        setSort={setSortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default CourseSortSection;
