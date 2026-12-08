import { useParams } from "react-router-dom";
import DetailsHero from "../components/hero-section/DetailsHero";
import { useQuery } from "@tanstack/react-query";
import {
  addCourseDislike,
  addCourseFavorite,
  addCourseLike,
  addCourseReserve,
  deleteCourseDislike,
  deleteCourseFavorite,
  deleteCourseLike,
  getCourseDetails,
  setCourseRating,
} from "../../../core/services/courses/course.service";
import {
  addCourseComment,
  removeCourseCommentLike,
  addCourseCommentLike,
  getCourseCommentReplies,
  getCourseComments,
  addCourseCommentReply,
  addCourseCommentDislike,
  // removeCourseCommentDislike, DOESNT EXIST
} from "../../../core/services/comments/courseComments.service";
import { dateConversion } from "../../../utils/dateConversion";
import DetailsDescription from "../components/description-section/DetailsDescription";
import CommentsSection from "../../../common/components/comments-section/CommentsSection";
import { useEffect, useState } from "react";
import { resetPageScroll } from "../../../utils/resetPageScroll";
import { useHeroAction } from "../../../hook/useHeroAction";
import ContentImage from "../components/hero-section/ContentImage";
import ReserveSuccessModal from "../components/hero-section/ReserveSuccessModal";
import CourseReserveIcon from "../svg/courseReserveIcon.svg?react";
import AddToFavIcon from "../svg/addToFavIcon.svg?react";
import DetailsPageSkeleton from "../components/details-skeleton/DetailsHeroSkeleton";
import DetailsDescriptionSkeleton from "../components/details-skeleton/DetailsDescriptionSkeleton";
import CommentsSectionSkeleton from "../components/details-skeleton/CommentsSectionSkeleton";
import { Heart, HeartOff, Star, CalendarCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const CourseDetailsPage = () => {
  const { t, i18n } = useTranslation(["courses", "common", "student"]);
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";
  const { CourseId } = useParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const courseQueryKey = ["contentDetails", "courseDetails", CourseId];

  const {
    data: course,
    isPending,
    isError,
  } = useQuery({
    queryKey: courseQueryKey,
    queryFn: () => getCourseDetails({ CourseId }),
    enabled: !!CourseId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const { mutate: courseReserve, isPending: isCourseReservePending } =
    useHeroAction(addCourseReserve, courseQueryKey, false, CalendarCheck);

  // const {
  //   mutate: removeCourseReserve,
  //   isPending: isRemoveCourseReservePending,
  // } = useHeroAction(deleteCourseReserve, courseQueryKey);

  const { mutate: courseFavorite, isPending: isCourseFavoritePending } =
    useHeroAction(addCourseFavorite, courseQueryKey, false, Heart);

  const {
    mutate: removeCourseFavorite,
    isPending: isRemoveCourseFavoritePending,
  } = useHeroAction(deleteCourseFavorite, courseQueryKey, false, HeartOff);

  const { mutate: likeCourse, isPending: isLikePending } = useHeroAction(
    addCourseLike,
    courseQueryKey,
    true,
  );

  const { mutate: removeLikeCourse, isPending: isRemoveLikePending } =
    useHeroAction(deleteCourseLike, courseQueryKey, true);

  const { mutate: dislikeCourse, isPending: isDislikePending } = useHeroAction(
    addCourseDislike,
    courseQueryKey,
    true,
  );

  const { mutate: removeDislikeCourse, isPending: isRemoveDisikePending } =
    useHeroAction(deleteCourseDislike, courseQueryKey, true);

  const rateMutation = useHeroAction(
    ({ id, rating }) => setCourseRating({ ContentId: id, RateNumber: rating }),
    courseQueryKey,
    false,
    Star,
  );

  const courseInfoTableDetails = [
    [
      {
        label: t("student:dashboard.reservations.table.status"),
        text: course?.courseStatusName,
        badge: "red",
      },
      {
        label: t("details.educationType"),
        text: course?.courseLevelName,
        badge: "blue",
      },
      {
        label: t("comparison.capacity"),
        text: t("common:counts.peopleCount", {
          count: course?.capacity ?? 0,
        }),
        badge: "pink",
      },
      {
        label: t("details.instructor"),
        text: course?.teacherName,
      },
    ],
    [
      {
        label: t("student:dashboard.courses.table.date"),
        text: dateConversion(course?.startTime, "long", locale),
      },
      {
        label: t("student:dashboard.courses.table.endDate"),
        text: dateConversion(course?.endTime, "long", locale),
      },
      {
        label: t("common:details.likes"),
        text: t("common:counts.peopleCount", {
          count: course?.likeCount ?? 0,
        }),
      },
      {
        label: t("common:details.dislikes"),
        text: t("common:counts.peopleCount", {
          count: course?.dissLikeCount ?? 0,
        }),
      },
    ],
  ];

  console.log(course);

  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false);

  return (
    <main className="p-5 lg:p-10">
      {isPending ? (
        <>
          <DetailsPageSkeleton isCourse={true} />
          <DetailsDescriptionSkeleton />
          <CommentsSectionSkeleton />
        </>
      ) : isError ? (
        <p className="py-20 text-center text-(--main-red)">
          {t("common:refetch.errorMessage")}
        </p>
      ) : (
        <>
          <DetailsHero
            key={CourseId}
            contentDetails={course}
            contentDetailsRateCount={course.studentCount}
            contentDetailsRate={course.currentRate}
            infoTableDetails={courseInfoTableDetails}
            isPending={isPending}
            isError={isError}
            image={<ContentImage imageAddress={course.imageAddress} />}
            heroActions={{
              reserve: {
                isReserved: course.isCourseReseve,
                isPending: isCourseReservePending,
                icon: <CourseReserveIcon />,
                onClick: () =>
                  courseReserve(CourseId, {
                    onSuccess: () => setIsReserveModalOpen(true),
                  }),
              },
              favorite: {
                isFavorite: course.userFavorite,
                isPending:
                  isCourseFavoritePending || isRemoveCourseFavoritePending,
                pendingText: isCourseFavoritePending
                  ? t("common:buttons.adding")
                  : t("student:accounts.removing"),
                icon: <AddToFavIcon />,
                onClick: () =>
                  course.userFavorite
                    ? removeCourseFavorite(course.userFavoriteId)
                    : courseFavorite(CourseId),
              },
              reactions: {
                isLiked: course.userIsLiked,
                isDisliked: course.userIsDissLike,
                isPending:
                  isLikePending ||
                  isRemoveLikePending ||
                  isDislikePending ||
                  isRemoveDisikePending,
                addLike: (options) => likeCourse(CourseId, options),
                removeLike: (options) =>
                  removeLikeCourse(course.userLikeId, options),
                addDislike: (options) => dislikeCourse(CourseId, options),
                removeDislike: (options) =>
                  removeDislikeCourse(course.userDissLikeId, options),
              },
            }}
          />

          <ReserveSuccessModal
            isOpen={isReserveModalOpen}
            setIsOpen={setIsReserveModalOpen}
            reserveInfo={course}
          />
          <DetailsDescription
            description={course.describe}
            userRateNumber={course.currentUserRateNumber}
            contentId={CourseId}
            isCourse={true}
            rateMutation={rateMutation}
          />
          <CommentsSection
            isCourse={true}
            getRemoveLikeId={(comment) => comment.id}
            contentId={CourseId}
            contentTitle={course.title}
            commentsQueryKey={["courseComments", CourseId]}
            getCommentsFn={() => getCourseComments({ CourseId })}
            getRepliesFn={(commentId) =>
              getCourseCommentReplies({
                CourseId,
                CommentId: commentId,
              })
            }
            addCommentFn={({ title, describe }) =>
              addCourseComment({
                CourseId,
                commentTitle: title,
                commentDesc: describe,
              })
            }
            addCommentReplyFn={({ replyToId, title, describe }) =>
              addCourseCommentReply({
                CourseId,
                CommentId: replyToId,
                commentTitle: title,
                commentDesc: describe,
              })
            }
            addCommentLikeFn={addCourseCommentLike}
            removeCommentLikeFn={removeCourseCommentLike}
            addCommentDislikeFn={addCourseCommentDislike}
            // removeCommentDislikeFn={removeCourseCommentDislike} DOESNT EXIST
          />
        </>
      )}
    </main>
  );
};

export default CourseDetailsPage;
