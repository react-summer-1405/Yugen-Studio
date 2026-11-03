import { useEffect, useState } from "react";
import { useFilterParams } from "../../../hook/useFilterParams";
import SearchIcon from "../../svg/searchIcon.svg?react";
import FiltersContainer from "../../../pages/lists-page/components/filters/FiltersContainer";
import { useTranslation } from "react-i18next";
import { useDebounce } from "@/hook/useDebounce";

const SearchBoxFilter = ({ inputPlaceholder }) => {
  const { t } = useTranslation("common");
  const { set, get } = useFilterParams();
  const query = get("Query") || ''
  const [inputValue, setInputValue] = useState(query);
  const debounceValue = useDebounce(inputValue)
  useEffect(() => {
    set({ key: "Query", value: debounceValue })
  }, [debounceValue])
  

  // useDebounce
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
          className="flex-1 h-full px-3 text-sm sm:text-xs bg-transparent outline-none"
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
