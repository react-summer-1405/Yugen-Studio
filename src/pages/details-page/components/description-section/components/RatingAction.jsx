import { useState } from "react";
import RatingStar from "../../../svg/star.svg?react";

const RatingAction = () => {
  const [hoveredRating, setHoveredRating] = useState(0);

  return (
    <div className="flex items-center gap-3">
      <span className="text-[16px] bold text-(--main-blue)">امتیاز بدید</span>
      <div
        className="flex flex-row-reverse gap-1 items-center"
        onMouseLeave={() => setHoveredRating(0)}
      >
        {[...Array(5)].map((_, index) => (
          <RatingStar
            key={index}
            onMouseEnter={() => setHoveredRating(index + 1)}
            className={`cursor-pointer transition-colors duration-100 ${
              index < hoveredRating ? "text-yellow-300" : "text-(--gray-400)"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
export default RatingAction;
