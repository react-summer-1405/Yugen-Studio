import { useState } from "react";
import SortingItems from "../../components/sort/SortingItems";

const CourseSortSection = () => {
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
      <SortingItems
        title="گران‌ترین"
        value="expensive"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
      <SortingItems
        title="ارزان‌ترین"
        value="cheap"
        setSort={setSetsortSelect}
        selected={sortSelect}
      />
    </>
  );
};
export default CourseSortSection;
