import { useEffect, useState } from "react";
import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useFilterParams } from "../../../../hook/useFilterParams";

const ReservationsTollbar = () => {
  const [filterSelect, setFiltertSelect] = useState({ value: "", type: "" });

  const { set } = useFilterParams();
  useEffect(() => {
    set({ key: "CourseStatus", value: filterSelect.type });
  }, [filterSelect]);

  return (
    <>
      <div className="flex px-15 sm:px-0 flex-col sm:flex-row gap-3">
        <div className="w-full sm:w-65 lg:w-80">
          <SearchBoxFilter
            inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."}
          />
        </div>
        <div className="w-full sm:w-65 lg:w-80">
          <CalendarFilter />
        </div>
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
