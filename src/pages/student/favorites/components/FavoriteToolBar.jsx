import { useTranslation } from "react-i18next";
import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";

const FavoriteToolBar = ({ isBlog = false }) => {
  const { t } = useTranslation(["courses", "blogs"]);

  return (
    <>
      <div className="flex px-15 sm:px-0 flex-col sm:flex-row gap-3">
        <div className="w-full sm:w-65 lg:w-80">
          <SearchBoxFilter
            inputPlaceholder={t(
              isBlog
                ? "blogs:filters.searchPlaceholder"
                : "courses:filters.searchPlaceholder",
            )}
          />
        </div>
        <div className="w-full sm:w-65 lg:w-80">
          <CalendarFilter />
        </div>
      </div>
    </>
  );
};
export default FavoriteToolBar;
