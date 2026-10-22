import CourseReserveIcon from "../../svg/courseReserveIcon.svg?react";
import CourseAddToFavIcon from "../../svg/courseAddToFavIcon.svg?react";
import ThumbsUp from "../../../../common/svg/thumbsUp.svg?react";
import ReserveSuccessModal from "./ReserveSuccessModal";
import LoadingSpinner from "../../../../common/svg/loadingSpinner.svg?react";
import { useState } from "react";

const HeroActions = ({ reserveInfo, reserveAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    reserveCourse,
    deleteCourseReserve,
    isCourseReservePending,
    isRemoveCoursePending,
    CourseId,
  } = reserveAction ?? {};
  const {
    isCourseReseve: isCourseReserve,
    userIsDissLike: userIsDislike,
    userIsLiked,
  } = reserveInfo;

  return (
    <div className="flex flex-wrap-reverse items-center gap-3 text-[20px]">
      {reserveCourse && (
        <button
          type="button"
          disabled={isCourseReservePending}
          onClick={() =>
            isCourseReserve
              ? deleteCourseReserve(CourseId)
              : reserveCourse(CourseId, {
                  onSuccess: () => setIsOpen(true),
                })
          }
          className="w-full md:w-fit flex items-center justify-center gap-2 py-3.5 md:flex-1 rounded-full bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-80 disabled:opacity-80"
        >
          {isCourseReservePending ? (
            <LoadingSpinner className="size-6" />
          ) : (
            <CourseReserveIcon />
          )}
          {isCourseReservePending
            ? "در حال رزرو..."
            : isRemoveCoursePending
              ? "در حال حذف..."
              : isCourseReserve
                ? "حذف رزرو"
                : "رزرو دوره"}
        </button>
      )}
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
        className={`flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${userIsLiked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>

      <button
        type="button"
        className={`scale-y-[-1] flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${userIsDislike ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
      >
        <ThumbsUp />
      </button>
    </div>
  );
};
export default HeroActions;
