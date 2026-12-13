import { useTranslation } from "react-i18next";
import { useFilterParams } from "../../../../hook/useFilterParams";

const SearchTypeTabs = () => {
  const { t } = useTranslation();
  const { get, set } = useFilterParams();
  const variant = get("Variant") || "course";

  return (
    <div className="flex w-full items-center gap-1 rounded-full bg-(--filter-inputs) p-1 sm:w-fi">
      <button
        onClick={() => set({ key: "Variant", value: "course" })}
        className={`cursor-pointer gap-2 rounded-full px-6 py-2 text-sm transition-all duration-200 ${
          variant === "course"
            ? "bg-(--main-blue) text-(--white) shadow-sm"
            : "text-(--text-primary) hover:bg-(--gray-400)/30"
        }`}
      >
       {t("footer.courses")}
      </button>

      <button
        onClick={() => set({ key: "Variant", value: "blog" })}
        className={`cursor-pointer gap-2 rounded-full px-6 py-2 text-sm transition-all duration-100 ${
          variant === "blog"
            ? "bg-(--main-blue) text-(--white) shadow-sm"
            : "text-(--text-primary) hover:bg-(--gray-400)/30"
        }`}
      >
       {t("footer.blogs")}
      </button>
    </div>
  );
};
export default SearchTypeTabs;
