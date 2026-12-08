import { useTranslation } from "react-i18next";
import RatingStar from "../../svg/star.svg?react";

const RatingPriceSection = ({ currentRate, cost, ratingCount }) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  return (
    <div className="min-h-14 py-3 flex flex-col md:flex-row justify-between flex-wrap gap-3 text-(--text-primary)">
      <div className="flex items-center gap-2 text-xl md:text-base">
        <span>( {Math.round(currentRate)} )</span>
        <span className="flex rtl:flex-row-reverse mb-1">
          {[...Array(5)].map((_, index) => (
            <RatingStar
              key={index}
              className={
                index < currentRate ? "text-yellow-300" : "text-(--gray-400)"
              }
            />
          ))}
        </span>
        <span>
          {t("rating.commentsCount", {
            count: ratingCount ?? 0,
          })}
        </span>
      </div>
      {cost != null && (
        <p className="flex gap-2 items-end text-2xl font-bold">
          {cost.toLocaleString(locale)}
          <span className="font-medium text-sm -translate-y-0.5">
            {t("currency.toman")}
          </span>
        </p>
      )}
    </div>
  );
};
export default RatingPriceSection;
