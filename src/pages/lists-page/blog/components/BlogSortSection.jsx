import { useEffect, useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SortingItems from "../../../../common/components/sort/SortingItems";

const BlogSortSection = () => {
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
        value="insertDate"
        setSort={setSortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="محبوب‌ترین"
        value="currentLikeCount"
        setSort={setSortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default BlogSortSection;
