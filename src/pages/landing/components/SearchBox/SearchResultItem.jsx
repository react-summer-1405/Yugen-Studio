import { Link } from "react-router-dom";
import { useFilterParams } from "../../../../hook/useFilterParams";

const SearchResultItem = ({ title, Image, describe, cost, id }) => {
  const { get } = useFilterParams();
  const variant = get("Variant") || "course";
  return (
    <Link
      to={
        variant === "course" ? `/courses/details/${id}` : `/blogs/details/${id}`
      }
      className="group flex items-center gap-4 rounded-2xl p-2 transition-all hover:bg-(--main-blue)/10"
    >
      <img
        src={
          //   Image
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10"
        }
        alt={title}
        className="size-18 shrink-0 rounded-xl object-cover"
      />

      <div className="min-w-0 flex-1">
        <h4 className="bold truncate text-base">
          {title}
        </h4>
        <p className="mt-1 truncate text-sm text-(--text-secondary)">
          {describe}
        </p>
        <span className="mt-1 block text-sm text-(--text-secondary) md:hidden">
          {cost}
        </span>
      </div>

      <span className="hidden shrink-0 text-sm text-(--text-secondary) md:block">
        {cost}
      </span>

      <span className="size-9 shrink-0 flex items-center justify-center rounded-full bg-(--gray-400)/30 transition-colors group-hover:bg-(--main-blue) group-hover:text-(white)">
        ←
      </span>
    </Link>
  );
};

export default SearchResultItem;
