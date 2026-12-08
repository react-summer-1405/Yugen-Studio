import { useState } from "react";
import RatingStar from "../../../svg/star.svg?react";
import { useTranslation } from "react-i18next";

const RatingAction = ({ contentId, userRateNumber, rateMutation }) => {
  const { t } = useTranslation();
  const [hoveredRating, setHoveredRating] = useState(null);

  const { mutate, isPending, isSuccess, variables } = rateMutation;

  const savedRating = isPending || isSuccess ? variables.rating : 0;
  const currentRating = userRateNumber || savedRating;
  const isDisabled = currentRating > 0 || isPending;
  const activeRating = hoveredRating ?? currentRating;

  return (
    <div className="flex items-start gap-3">
      <span className="text-base bold text-(--main-blue)">
        {t(currentRating ? "rating.yourRating" : "rating.rate")}
      </span>

      <div
        className="flex rtl:flex-row-reverse items-center gap-1"
        onMouseLeave={() => setHoveredRating(null)}
      >
        {[...Array(5)].map((_, index) => {
          const rating = index + 1;
          return (
            <button
              key={rating}
              disabled={isDisabled}
              onClick={() => mutate({ id: contentId, rating })}
              onMouseEnter={() => setHoveredRating(rating)}
              onFocus={() => setHoveredRating(rating)}
              onBlur={() => setHoveredRating(null)}
              className="cursor-pointer disabled:cursor-default"
            >
              <RatingStar
                className={`transition-colors duration-100 ${
                  rating <= activeRating
                    ? "text-yellow-300"
                    : "text-(--gray-400)"
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default RatingAction;
