import { useQuery } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getCoursesWithPagination } from "../../../core/services/courses/course.service";
import CourseCard from "../../../common/components/content-card/cards/CourseCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import CourseFilterSection from "./components/CourseFilterSection";

const CoursePage = () => {
  const {
    data: courses = [],
    // isError,
    // error,
    isLoading,
    // refetch,
  } = useQuery({
    queryKey: ["courses", "list", "pagination"],
    queryFn: () =>
      getCoursesWithPagination({ rowsOfPage: "9", pageNumber: "1" }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const courseFilterDtos = courses?.courseFilterDtos ?? [];

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne="شروع ماجراجویی جدید"
        textLineOne={"یک شروع قوی برای یادگیری یک مسئله"}
        textLineTwo={" جدید میتونه تو پیشرفت کمکت کنه"}
      />
      <ListingLayout
        filters={<CourseFilterSection courses={courseFilterDtos} />}
      >
        {isLoading &&
          [...Array(9)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}

        {!isLoading &&
          courseFilterDtos.length &&
          courseFilterDtos.map((item) => (
            <CourseCard key={item.courseId} {...item} />
          ))}
      </ListingLayout>
    </>
  );
};
export default CoursePage;
