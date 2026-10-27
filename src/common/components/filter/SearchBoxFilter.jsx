import { useEffect, useState } from "react";
import { useFilterParams } from "../../../hook/useFilterParams";
import SearchIcon from "../../svg/searchIcon.svg?react";
import FiltersContainer from "../../../pages/lists-page/components/filters/FiltersContainer";
import { useTranslation } from "react-i18next";

const SearchBoxFilter = ({ inputPlaceholder }) => {
  const { t } = useTranslation("common");
  const { set, get } = useFilterParams();
  const query = get("Query") || ''
  const [inputValue, setInputValue] = useState(query);
  useEffect(() => {
    setInputValue(query)
  }, [query])
  
  return (
    <FiltersContainer
      label={t("filters.search.label")}
      Icon={SearchIcon}
      htmlFor={"courseSearch"}
    >
      <div className="h-11 rounded-2xl flex items-center bg-(--filter-inputs) overflow-hidden">
        <input
          id="courseSearch"
          type="search"
          placeholder={inputPlaceholder}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
          onKeyUp={(e) => {
            if (e.key === "Enter" || inputValue == "")
              set({ key: "Query", value: inputValue });
          }}
          className="flex-1 h-full px-3 text-xs bg-transparent outline-none"
        />
        <button
          type="button"
          className="size-11 shrink-0 rounded-2xl flex items-center justify-center text-(--white) bg-(--main-blue) cursor-pointer"
          onClick={() => {
            set({ key: "Query", value: inputValue });
          }}
        >
          <SearchIcon className="size-5" />
        </button>
      </div>
    </FiltersContainer>
  );
};
export default SearchBoxFilter;
