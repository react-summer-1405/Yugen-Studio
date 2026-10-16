import { useState } from "react";
import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import SortingItems from "../../../../common/components/sort/SortingItems";

const ReservationsTollbar = () => {
  const [filterSelect, setFiltertSelect] = useState({ value: "", type: "" });
  return (
    <>
      <div className="flex-1">
        <SearchBoxFilter inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."} />
      </div>
      <div className="flex-1">
        <CalendarFilter />
      </div>
      <div className="flex-3 gap-2 lg:gap-4 mt-10 items-center flex">
        <h4 className="text-lg lg:text-xl bold">ترتیب</h4>
        <SortingItems
          title="تایید شده"
          value="status"
          direction="true"
          setSort={setFiltertSelect}
          selected={filterSelect}
        />
        <SortingItems
          title="تایید نشده"
          value="status"
          direction="false"
          setSort={setFiltertSelect}
          selected={filterSelect}
        />
      </div>
    </>
  );
};
export default ReservationsTollbar;
