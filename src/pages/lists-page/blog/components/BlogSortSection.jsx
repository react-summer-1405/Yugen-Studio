import { useEffect, useState } from "react";
import SortingItems from "../../components/sort/SortingItems";
import { useFilterParams } from "../../../../hook/useFilterParams";

const BlogSortSection = () => {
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
        value="insertDate"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="محبوب‌ترین"
        value="currentLikeCount"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default BlogSortSection;
