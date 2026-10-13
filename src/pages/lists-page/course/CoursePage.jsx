import { useQuery } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getCoursesWithPagination } from "../../../core/services/courses/course.service";
import CourseCard from "../../../common/components/content-card/cards/CourseCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import CourseFilterSection from "./components/CourseFilterSection";
import { useFilterParams } from "../../../hook/useFilterParams";

const CoursePage = () => {
  const { get } = useFilterParams();

  const filter = {
    rowsOfPage: 9,
    pageNumber: Number(get("PageNumber") || 1),
    courseLevelId: get("courseLevelId") || null,
    teacherId: get("TeacherId") || null,
    query: get("Query") || null,
    costDown: get("CostDown") || null,
    costUp: get("CostUp") || null,
    startDate: get("StartDate") || null,
    endDate: get("endDate") || null,
  };

  const {
    data: courses = [],
    // isError,
    // error,
    isLoading,
    // refetch,
  } = useQuery({
    queryKey: ["courses", "list", "pagination", filter],
    queryFn: () => getCoursesWithPagination(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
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
      <ListingLayout filters={<CourseFilterSection />}>
        {isLoading &&
          [...Array(9)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}
        
        {!isLoading && (courseFilterDtos.length == 0) && <span>داده ای یافت نشد!</span>}

        {!isLoading && courseFilterDtos.length == 0 && (
          <span>داده ای یافت نشد!</span>
        )}

        {!isLoading &&
          courseFilterDtos.length >= 1 &&
          courseFilterDtos.map((item) => (
            <CourseCard key={item.courseId} {...item} />
          ))}
      </ListingLayout>
    </>
  );
};
export default CoursePage;
