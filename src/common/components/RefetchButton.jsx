import { useTranslation } from "react-i18next";

const RefetchButton = ({ onClick }) => {
  const { t } = useTranslation("common");
  return (
    <div className="w-full flex flex-col items-center gap-3 py-5">
      <p>{t("refetch.errorMessage")}</p>

      <div className="w-35 flex justify-center">
        <button
          type="button"
          onClick={onClick}
          className={`h-10 flex items-center justify-center overflow-hidden rounded-full 
          border-2 border-(--main-blue) text-(--main-blue) bold text-sm transition-all w-35 cursor-pointer hover:bg-(--main-blue)/10 active:scale-95`}
        >
          <span className="whitespace-nowrap">{t("refetch.retryButton")}</span>
        </button>
      </div>
    </div>
  );
};

export default RefetchButton;
