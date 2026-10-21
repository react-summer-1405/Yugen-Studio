import CourseReserveIcon from "../../svg/courseReserveIcon.svg?react";
import CourseAddToFavIcon from "../../svg/courseAddToFavIcon.svg?react";
import ThumbsUp from "../../../../common/svg/thumbsUp.svg?react";
import ReserveSuccessModal from "./ReserveSuccessModal";
import { useState } from "react";

const HeroActions = ({ reserveInfo }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-wrap-reverse items-center gap-3 text-[20px]">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full md:w-fit flex items-center justify-center gap-2 py-3.5 md:flex-1 rounded-full bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-85"
      >
        <CourseReserveIcon />
        رزرو دوره
      </button>
      <ReserveSuccessModal
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        reserveInfo={reserveInfo}
      />

      <button
        type="button"
        className="flex items-center justify-center text-base md:text-xl gap-2 py-3.5 flex-2 rounded-full bg-(--action-bg) text-(--action-icon) cursor-pointer duration-100 hover:opacity-85"
      >
        <CourseAddToFavIcon />
        اضافه به لیست موردعلاقه
      </button>

      <button
        type="button"
        className={`flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${reserveInfo.userIsLiked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>

      <button
        type="button"
        className={`scale-y-[-1] flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${reserveInfo.userIsDissLike ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>
    </div>
  );
};
export default HeroActions;
