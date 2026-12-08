import { Link } from "react-router-dom";
import { useFilterParams } from "../../../../hook/useFilterParams";
import { setCardImageUrl } from "@/utils/setCardImageUrl";
import { useTranslation } from "react-i18next";

const SearchResultItem = ({ title, Image, describe, cost, id }) => {
  const { i18n } = useTranslation();
  const { get } = useFilterParams();
  const variant = get("Variant") || "course";

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";
  const formattedCost =
    typeof cost === "number" ? cost.toLocaleString(locale) : cost;

  return (
    <Link
      to={
        variant === "course" ? `/courses/details/${id}` : `/blogs/details/${id}`
      }
      className="group flex items-center gap-4 rounded-2xl p-2 transition-all hover:bg-(--main-blue)/10"
    >
      <img
        src={setCardImageUrl(Image)}
        alt={title}
        className="size-18 shrink-0 rounded-xl object-cover"
      />

      <div className="min-w-0 flex-1">
        <h4 className="bold truncate text-base">{title}</h4>
        <p className="mt-1 truncate text-sm text-(--text-secondary)">
          {describe}
        </p>
        <span className="mt-1 block text-sm text-(--text-secondary) md:hidden">
          {formattedCost}
        </span>
      </div>

      <span className="hidden shrink-0 text-sm text-(--text-secondary) md:block">
        {formattedCost}
      </span>

      <span className="size-9 shrink-0 flex items-center justify-center rounded-full bg-(--gray-400)/30 transition-colors group-hover:bg-(--main-blue) group-hover:text-white">
        {i18n.dir() === "rtl" ? "←" : "→"}
      </span>
    </Link>
  );
};

export default SearchResultItem;
