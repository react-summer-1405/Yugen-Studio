import SearchInput from "./SearchInput";
import SearchTypeTabs from "./SearchTypeTabs";

const SearchBox = () => {
  return (
    <section className="w-[clamp(50px,90vw,1000px)] md:w-[clamp(100px,80vw,1000px)] mx-auto mt-25">
      <SearchInput />
    </section>
  );
};
export default SearchBox;
