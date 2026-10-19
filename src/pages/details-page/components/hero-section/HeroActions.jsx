import CourseReserveIcon from "../../svg/courseReserveIcon.svg?react";
import CourseAddToFavIcon from "../../svg/courseAddToFavIcon.svg?react";
import ThumbsUp from "../../../../common/svg/thumbsUp.svg?react";

const HeroActions = ({ userIsLiked, userIsDissLike }) => {
  return (
    <div className="flex items-center gap-3 text-[20px]">
      <button
        type="button"
        // onClick={primaryAction.onClick}
        className="hidden md:flex items-center justify-center gap-2 py-3.5 flex-1 rounded-full bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-85"
      >
        <CourseReserveIcon />
        رزرو دوره
      </button>

      <button
        type="button"
        // onClick={secondaryAction.onClick}
        className="flex items-center justify-center text-base md:text-xl gap-2 py-3.5 flex-2 rounded-full bg-(--action-bg) text-(--action-icon) cursor-pointer duration-100 hover:opacity-85"
      >
        <CourseAddToFavIcon />
        اضافه به لیست موردعلاقه
      </button>

      <button
        type="button"
        className={`flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${userIsLiked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>

      <button
        type="button"
        className={`scale-y-[-1] flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${userIsDissLike ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>
    </div>
  );
};
export default HeroActions;
