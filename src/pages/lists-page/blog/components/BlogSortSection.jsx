import { useState } from "react";
import SortingItems from "../../components/sort/SortingItems";

const BlogSortSection = () => {
  const [sortSelect, setSetsortSelect] = useState("");

  return (
    <>
      <SortingItems
        title="جدیدترین"
        value="new"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="محبوب‌ترین"
        value="popular"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default BlogSortSection;
