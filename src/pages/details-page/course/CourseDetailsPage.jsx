import { useParams } from "react-router-dom";
import DetailsHero from "../components/DetailsHero";
import { useQuery } from "@tanstack/react-query";
import { getCourseDetails } from "../../../core/services/courses/course.service";
import { dateConversion } from "../../../utils/dateConversion";
import DetailsDescription from "../components/DetailsDescription";

const CourseDetailsPage = () => {
  const { CourseId } = useParams();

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

  console.log(course);

  const courseInfoRows = [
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
            courseInfoRows={courseInfoRows}
            rating={course.currentRate}
            commentsCount={course.studentCount}
            price={course.cost}
            liked={true}
          />
          <DetailsDescription />
        </>
      )}
    </main>
  );
};

export default CourseDetailsPage;
