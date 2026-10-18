import { useParams } from "react-router-dom";
import DetailsHero from "../components/hero-section/DetailsHero";
import { useQuery } from "@tanstack/react-query";
import { getCourseDetails } from "../../../core/services/courses/course.service";
import { dateConversion } from "../../../utils/dateConversion";
import DetailsDescription from "../components/description-section/DetailsDescription";
import CommentsSection from "../../../common/components/comments-section/CommentsSection";
import { useEffect } from "react";
import { resetPageScroll } from "../../../utils/resetPageScroll";

const CourseDetailsPage = () => {
  const { CourseId } = useParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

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
        <>
          <DetailsHero
            title={course.title}
            courseInfoTableDetails={courseInfoTableDetails}
            currentRate={course.currentRate}
            cost={course.cost}
            ratingCount={course.studentCount}
            userIsLiked={course.userIsLiked}
            userIsDissLike={course.userIsDissLike}
            imageAddress={course.imageAddress}
          />
          <DetailsDescription description={course.describe} />
          <CommentsSection courseTitle={course.title} CourseId={CourseId} />
        </>
      )}
    </main>
  );
};

export default CourseDetailsPage;
