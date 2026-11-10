import { useEffect, useState } from "react";
import { useFilterParams } from "../../../hook/useFilterParams";
import { useDebounce } from "@/hook/useDebounce";

const SearchInputFilter = ({ Icon, placeholder }) => {
  const { set, get } = useFilterParams();
  const query = get("Query") || "";
  const [inputValue, setInputValue] = useState(query);
  const debounceValue = useDebounce(inputValue);
  useEffect(() => {
    set({ key: "Query", value: debounceValue });
  }, [debounceValue]);

  return (
    <div className="h-11 rounded-2xl flex items-center bg-(--filter-inputs) overflow-hidden">
      <input
        id="courseSearch"
        type="search"
        placeholder={placeholder}
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
        className="flex-1 h-full px-3 text-sm sm:text-xs bg-transparent outline-none"
      />
      {Icon && (
        <div className="size-11 shrink-0 rounded-2xl flex items-center justify-center text-(--white) bg-(--main-blue) cursor-pointer">
          <Icon className="size-5" />
        </div>
      )}
    </div>
  );
};
export default SearchInputFilter;
