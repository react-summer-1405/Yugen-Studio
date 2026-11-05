import SearchIcon from "../../svg/searchIcon.svg?react";
import FiltersContainer from "../../../pages/lists-page/components/filters/FiltersContainer";
import { useTranslation } from "react-i18next";
import SearchInputFilter from "./SearchInputFilter";

const SearchBoxFilter = ({ inputPlaceholder, label = false }) => {
  const { t } = useTranslation("common");

  return (
    <FiltersContainer
      label={label ? label : t("filters.search.label")}
      Icon={SearchIcon}
      htmlFor={"courseSearch"}
    >
      <SearchInputFilter placeholder={inputPlaceholder} Icon={SearchIcon} />
    </FiltersContainer>
  );
};
export default SearchBoxFilter;
