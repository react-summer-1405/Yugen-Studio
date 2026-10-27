import { useTranslation } from "react-i18next";
import Container from "../../components/Container";
import MobileModeBtns from "./components/MobileModeBtns";
import FilterIcon from "./svg/filter.svg?react";
import SortingIcon from "./svg/sorting.svg?react";
import { useFilterParams } from "../../hook/useFilterParams";
import GridViewIcon from "../../common/svg/gridView.svg?react";
import ListViewIcon from "../../common/svg/layoutRow.svg?react";
import { useEffect } from "react";

const ListingLayout = ({
  children,
  filters,
  sort,
  paginationContainer,
  fetchLoading,
}) => {
  const { t } = useTranslation("common");
  const { clearFilters, set, get } = useFilterParams();
  const viewSelect = get("view") || "grid";

  useEffect(() => {
    const handler = (e) => {
      if (e.matches) set({ key: "view", value: null });
    };
    const windowScreen = window.matchMedia("(max-width: 1100px)");
    handler(windowScreen);

    windowScreen.addEventListener("change", handler);

    return () => windowScreen.removeEventListener("change", handler);
  }, []);

  return (
    <>
      <Container
        addClass="min-h-200 flex gap-5 justify-between mt-10"
        as="main"
      >
        <aside className="border-2 sticky top-23 rounded-4xl border-(--gray-400) w-75 h-fit mt-15 px-4 py-5 box-border hidden md:block">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl bold">{t("listing.filter")}</h2>
            <button
              type="button"
              onClick={clearFilters}
              className="px-3 py-2 rounded-xl text-sm font-medium text-(--badge-red) bg-(--badge-red)/10 hover:bg-(--badge-red)/15 transition-all active:scale-95 cursor-pointer"
            >
              {t("listing.clear")}
            </button>
          </div>
          {filters}
        </aside>

        <section className="w-full md:w-[78%]">
          <div className="h-10 gap-2 lg:gap-4 items-center lg:px-9 hidden md:flex">
            <h4 className="text-lg lg:text-xl bold">{t("listing.sort")}</h4>
            {sort}
            <div className="w-25 h-full ms-auto hidden min-[1100px]:flex gap-2">
              <button
                className={`w-1/2 h-full bg-(--gray-400)/30 rounded-lg cursor-pointer active:scale-95 flex items-center justify-center transition hover:bg-(--gray-400)/60 ${
                  viewSelect == "list" ? "text-(--main-blue)" : ""
                }`}
                onClick={() => set({ key: "view", value: "list" })}
              >
                <ListViewIcon />
              </button>
              <button
                className={`w-1/2 h-full bg-(--gray-400)/30 rounded-lg cursor-pointer active:scale-95 flex items-center justify-center transition hover:bg-(--gray-400)/60 ${
                  viewSelect == "grid" ? "text-(--main-blue)" : ""
                }`}
                onClick={() => set({ key: "view", value: "grid" })}
              >
                <GridViewIcon className="size-6" />
              </button>
            </div>
          </div>

          <div className="w-[90%] pb-2 mx-auto h-10 flex items-center justify-between md:hidden">
            <MobileModeBtns
              text={t("listing.filter")}
              Icon={FilterIcon}
              isFilter={true}
            >
              {filters}
            </MobileModeBtns>
            <MobileModeBtns text={t("listing.sort")} Icon={SortingIcon}>
              {sort}
            </MobileModeBtns>
          </div>

          {fetchLoading && <div className="mt-5">{fetchLoading}</div>}

          <div className="flex flex-wrap justify-center gap-10 mt-5">
            {children}
          </div>
          {paginationContainer}
        </section>
      </Container>
    </>
  );
};
export default ListingLayout;
