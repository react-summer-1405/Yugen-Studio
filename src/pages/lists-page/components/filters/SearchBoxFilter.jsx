import SearchIcon from "../../svg/searchIcon.svg?react";
import FiltersContainer from "./FiltersContainer";

const SearchBoxFilter = ({ inputPlaceholder }) => {
  return (
    <FiltersContainer
      label={"جست‌جو"}
      Icon={SearchIcon}
      htmlFor={"courseSearch"}
    >
      <div className=" h-11 rounded-2xl flex items-center bg-(--filter-inputs) overflow-hidden">
        <input
          id="courseSearch"
          type="search"
          placeholder={inputPlaceholder}
          onKeyUp={(e)=>{console.log(e.target.value);}}
          className="flex-1 h-full px-3 text-xs bg-transparent outline-none"
        />
        <button
          type="button"
          className="size-11 shrink-0 rounded-2xl flex items-center justify-center text-(--white) bg-(--main-blue) cursor-pointer"
        >
          <SearchIcon className="size-5" />
        </button>
      </div>
    </FiltersContainer>
  );
};
export default SearchBoxFilter;
