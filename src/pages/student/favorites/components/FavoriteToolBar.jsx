import CalendarFilter from "../../../../common/components/filter/CalendarFilter";
import SearchBoxFilter from "../../../../common/components/filter/SearchBoxFilter";

const FavoriteToolBar = () => {
  return (
    <>
      <div className="flex-1">
        <SearchBoxFilter inputPlaceholder={"دوره مورد نظر را جست‌جو کنید..."} />
      </div>
      <div className="flex-1">
        <CalendarFilter />
      </div>
      <div className=" flex-3"></div>
    </>
  );
};
export default FavoriteToolBar;
