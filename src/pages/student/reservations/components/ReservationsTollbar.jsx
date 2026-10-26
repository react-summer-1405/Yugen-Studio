import { useEffect, useState } from "react";
import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";
import SortingItems from "../../../../common/components/sort/SortingItems";
import { useFilterParams } from "../../../../hook/useFilterParams";
import { useTranslation } from "react-i18next";

const ReservationsTollbar = () => {
  const { t } = useTranslation(["student", "courses", "common"]);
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
            inputPlaceholder={t("filters.searchPlaceholder", { ns: "courses" })}
          />
        </div>
        <div className="w-full sm:w-65 lg:w-80">
          <CalendarFilter />
        </div>
      </div>
      <div className="flex-3 gap-2 lg:gap-4 mt-10 items-center flex">
        <h4 className="text-lg lg:text-xl bold">
          {t("listing.sort", { ns: "common" })}
        </h4>
        <SortingItems
          title={t("dashboard.reservations.table.approved")}
          value="status"
          direction="true"
          setSort={setFiltertSelect}
          selected={filterSelect}
        />
        <SortingItems
          title={t("dashboard.reservations.table.notApproved")}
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
