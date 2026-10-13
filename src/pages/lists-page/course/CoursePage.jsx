import { useQuery } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getCoursesWithPagination } from "../../../core/services/courses/course.service";
import CourseCard from "../../../common/components/content-card/cards/CourseCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import CourseFilterSection from "./components/CourseFilterSection";
import { useFilterParams } from "../../../hook/useFilterParams";
import CourseSortSection from "./components/CourseSortSection";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";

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
    isError,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["courses", "list", "pagination", filter],
    queryFn: () => getCoursesWithPagination(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const courseFilterDtos = courses?.courseFilterDtos ?? [];
  console.log(isError)

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne="شروع ماجراجویی جدید"
        textLineOne={"یک شروع قوی برای یادگیری یک مسئله"}
        textLineTwo={" جدید میتونه تو پیشرفت کمکت کنه"}
      />
      <ListingLayout filters={<CourseFilterSection />} sort={<CourseSortSection/>}>
        {isLoading &&
          [...Array(9)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}
        
        {isFetching && !isLoading && <FetchLoading />}
        
        {isError && !courseFilterDtos.length && <RefetchButton onClick={refetch}/>}
        
        {!isLoading &&  !isError && (courseFilterDtos.length == 0) && <span className="mt-5">داده ای یافت نشد!</span>}
        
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
