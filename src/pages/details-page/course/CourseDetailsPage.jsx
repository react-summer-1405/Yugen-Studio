import { useParams } from "react-router-dom";
import DetailsHero from "../components/hero-section/DetailsHero";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addCourseDislike,
  addCourseFavorite,
  addCourseLike,
  addCourseReserve,
  deleteCourseFavorite,
  deleteCourseReserve,
  getCourseDetails,
} from "../../../core/services/courses/course.service";
import { dateConversion } from "../../../utils/dateConversion";
import DetailsDescription from "../components/description-section/DetailsDescription";
import CommentsSection from "../../../common/components/comments-section/CommentsSection";
import { useEffect, useState } from "react";
import { resetPageScroll } from "../../../utils/resetPageScroll";
import { toast } from "react-toastify";
import { UserReactionContext } from "../context/UserReactionContext";

const CourseDetailsPage = () => {
  const { CourseId } = useParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const queryClient = useQueryClient();

  const {
    data: course,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["courseDetails", CourseId],
    queryFn: () => getCourseDetails({ CourseId }),
    enabled: !!CourseId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const { mutate: courseReserve, isPending: isCourseReservePending } =
    useMutation({
      mutationFn: addCourseReserve,
      onSuccess: (response) => {
        toast.success(response?.data?.message);
        queryClient.invalidateQueries({
          queryKey: ["courseDetails", CourseId],
        });
      },
      onError: (error) => toast.error(error?.response?.data?.message),
    });

  const {
    mutate: removeCourseReserve,
    isPending: isRemoveCourseReservePending,
  } = useMutation({
    mutationFn: deleteCourseReserve,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: ["courseDetails", CourseId],
      });
    },
    onError: (error) => toast.error(error?.response?.data?.message),
  });

  const { mutate: courseFavorite, isPending: isCourseFavoritePending } =
    useMutation({
      mutationFn: addCourseFavorite,
      onSuccess: (response) => {
        toast.success(response?.data?.message);
        queryClient.invalidateQueries({
          queryKey: ["courseDetails", CourseId],
        });
      },
      onError: (error) => toast.error(error?.response?.data?.message),
    });

  const {
    mutate: removeCourseFavorite,
    isPending: isRemoveCourseFavoritePending,
  } = useMutation({
    mutationFn: deleteCourseFavorite,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: ["courseDetails", CourseId],
      });
    },
    onError: (error) => toast.error(error?.response?.data?.message),
  });

  const { mutate: likeCourse, isPending: isLikePending } = useMutation({
    mutationFn: addCourseLike,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetails", CourseId],
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  const { mutate: dislikeCourse, isPending: isDislikePending } = useMutation({
    mutationFn: addCourseDislike,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetails", CourseId],
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });

  console.log(course);

  const [isLiked, setIsLiked] = useState(course?.userIsLiked ?? false);
  const [likeCount, setLikeCount] = useState(course?.likeCount ?? 0);

  const [isDisliked, setIsDisliked] = useState(course?.userIsDissLike ?? false);
  const [dislikeCount, setDislikeCount] = useState(course?.disslikeCount ?? 0);

  const courseInfoTableDetails = [
    [
      { label: "وضعیت", text: course?.courseStatusName, badge: "red" },
      { label: "نوع آموزش", text: course?.courseLevelName, badge: "blue" },
      { label: "ظرفیت دوره", text: `${course?.capacity} نفر`, badge: "pink" },
      { label: "استاد دوره", text: course?.teacherName },
    ],
    [
      {
        label: "تاریخ برگزاری",
        text: dateConversion(course?.startTime, "long"),
      },
      { label: "تاریخ اتمام", text: dateConversion(course?.endTime, "long") },
      { label: "تعداد لایک", text: `${course?.likeCount} نفر` },
      {
        label: "تعداد دیسلایک",
        text: `${course?.dissLikeCount} نفر`,
      },
    ],
  ];

  return (
    <main className="p-5 lg:p-10">
      {!isPending && !isError && (
        <UserReactionContext.Provider
          values={{
            isLiked,
            setIsLiked,
            likeCount,
            setLikeCount,
            isDisliked,
            setIsDisliked,
            dislikeCount,
            setDislikeCount,
          }}
        >
          <DetailsHero
            courseDetails={course}
            infoTableDetails={courseInfoTableDetails}
            heroActions={{
              courseReserve,
              removeCourseReserve,
              courseFavorite,
              removeCourseFavorite,
              likeCourse,
              dislikeCourse,
              isDislikePending,
              isLikePending,
              isCourseReservePending,
              isRemoveCourseReservePending,
              isRemoveCourseFavoritePending,
              isCourseFavoritePending,
              CourseId,
            }}
          />
          <DetailsDescription description={course.describe} />
          <CommentsSection courseTitle={course.title} CourseId={CourseId} />
        </UserReactionContext.Provider>
      )}
    </main>
  );
};

export default CourseDetailsPage;
