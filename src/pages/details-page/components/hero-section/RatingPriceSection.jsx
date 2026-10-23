import RatingStar from "../../svg/star.svg?react";

const RatingPriceSection = ({ currentRate, cost, ratingCount }) => {
  return (
    <div className="py-3 flex flex-col md:flex-row justify-between flex-wrap gap-3 text-(--text-primary)">
      <div className="flex items-center gap-2 text-xl md:text-base">
        <span>( {currentRate} )</span>
        <span className="flex flex-row-reverse mb-1">
          {/* <div className="absolute inset-0 size-full bg-yellow-300 bg-blend-"></div> */}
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
