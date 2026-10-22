import CourseReserveIcon from "../../svg/courseReserveIcon.svg?react";
import CourseAddToFavIcon from "../../svg/courseAddToFavIcon.svg?react";
import ThumbsUp from "../../../../common/svg/thumbsUp.svg?react";
import ReserveSuccessModal from "./ReserveSuccessModal";
import LoadingSpinner from "../../../../common/svg/loadingSpinner.svg?react";
import { useContext, useState } from "react";
import { UserReactionContext } from "../../context/UserReactionContext";

const HeroActions = ({ reserveInfo, heroActions }) => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    courseReserve,
    removeCourseReserve,
    courseFavorite,
    removeCourseFavorite,
    likeCourse,
    // dislikeCourse,
    // isLikePending,
    // isDislikePending,
    isRemoveCourseFavoritePending,
    isCourseFavoritePending,
    isCourseReservePending,
    isRemoveCourseReservePending,
    CourseId,
  } = heroActions ?? {};
  const {
    isCourseReseve: isCourseReserve,
    userIsDissLike: userIsDislike,
    userIsLiked,
    userFavorite: isUserFavorite,
    userFavoriteId,
    courseLvlId,
  } = reserveInfo;

  // const {
  //   isLiked,
  //   setIsLiked,
  //   likeCount,
  //   setLikeCount,
  //   isDisliked,
  //   setIsDisliked,
  //   dislikeCount,
  //   setDislikeCount,
  // } = useContext(UserReactionContext);

  console.log(userFavoriteId);

  return (
    <div className="flex flex-wrap-reverse items-center gap-3 text-xl">
      {courseReserve && (
        <button
          type="button"
          disabled={isCourseReservePending || isRemoveCourseReservePending}
          className="w-full md:w-fit flex items-center justify-center gap-2 py-3.5 md:flex-1 rounded-full bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-80 disabled:opacity-80 disabled:cursor-not-allowed"
          onClick={() =>
            isCourseReserve
              ? removeCourseReserve(courseLvlId) // DOESNT WORK - "cause": "No record was found for a delete."
              : courseReserve(CourseId, {
                  onSuccess: () => setIsOpen(true),
                })
          }
        >
          {isCourseReservePending ? (
            <LoadingSpinner className="size-6" />
          ) : (
            <CourseReserveIcon />
          )}
          {isCourseReservePending
            ? "در حال رزرو..."
            : isRemoveCourseReservePending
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
        disabled={isCourseFavoritePending || isRemoveCourseFavoritePending}
        className="flex items-center justify-center text-base md:text-xl gap-2 py-3.5 flex-2 rounded-full bg-(--action-bg) text-(--action-icon) cursor-pointer duration-100 hover:opacity-85 disabled:opacity-80 disabled:cursor-not-allowed"
        onClick={() =>
          isUserFavorite
            ? removeCourseFavorite(userFavoriteId)
            : courseFavorite(CourseId)
        }
      >
        {isCourseFavoritePending ? (
          <LoadingSpinner className="size-6" />
        ) : (
          <CourseAddToFavIcon />
        )}
        {isCourseFavoritePending
          ? "در حال اضافه کردن به لیست موردعلاقه..."
          : isRemoveCourseFavoritePending
            ? "در حال حذف از لیست موردعلاقه..."
            : isUserFavorite
              ? "حذف از لیست موردعلاقه"
              : "اضافه به لیست موردعلاقه"}
      </button>

      <button
        type="button"
        className={`flex items-center justify-center size-15 rounded-full border cursor-pointer duration-100 ${userIsLiked ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
        onClick={() => (userIsLiked ? "" : likeCourse(CourseId))}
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
