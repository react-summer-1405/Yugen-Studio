import RatingStar from "../../svg/star.svg?react";

const RatingPriceSection = ({ currentRate, cost, ratingCount }) => {
  return (
    <div className="min-h-14 py-3 flex flex-col md:flex-row justify-between flex-wrap gap-3 text-(--text-primary)">
      <div className="flex items-center gap-2 text-xl md:text-base">
        <span>( {Math.round(currentRate)} )</span>
        <span className="flex flex-row-reverse mb-1">
          {[...Array(5)].map((_, index) => (
            <RatingStar
              key={index}
              className={
                index < currentRate ? "text-yellow-300" : "text-(--gray-400)"
              }
            />
          ))}
        </span>
        <span>( {ratingCount} ) نظرات</span>
      </div>
      {cost && (
        <p className="flex gap-2 items-end text-2xl font-bold">
          {cost.toLocaleString("fa-IR")}
          <span className="font-medium text-sm -translate-y-0.5">تومان</span>
        </p>
      )}
    </div>
  );
};
export default RatingPriceSection;
