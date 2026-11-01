import { useQuery, keepPreviousData } from "@tanstack/react-query";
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
import Pagination from "../../../common/components/pagination/Pagination";
import { resetPageScroll } from "../../../utils/resetPageScroll";
import { useEffect } from "react";
import { getListViewState } from "../../../utils/getListViewState";
import { useTranslation } from "react-i18next";

const CoursePage = () => {
  const { t } = useTranslation("courses");
  const { get } = useFilterParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const view = get('view')
  const rowsOfPage = (view=='list') ? 4 : 9

  const filter = {
    rowsOfPage: rowsOfPage,
    pageNumber: Number(get("PageNumber") || 1),
    courseLevelId: get("courseLevelId") || null,
    listTech: get("ListTech") || null,
    teacherId: get("TeacherId") || null,
    query: get("Query") || null,
    costDown: get("CostDown") || null,
    costUp: get("CostUp") || null,
    startDate: get("StartDate") || null,
    endDate: get("EndDate") || null,
    sortingCol: get("SortingCol") || null,
    SortType: get("SortType") || null,
  };

  const {
    data: courses = [],
    isError,
    isFetching,
    isLoading,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["courses", "list", "pagination", filter],
    queryFn: () => getCoursesWithPagination(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
    placeholderData: keepPreviousData,
  });

  const courseFilterDtos = courses?.courseFilterDtos ?? [];
  const hasData = courseFilterDtos?.length > 0;

  const {
    showSkeleton,
    showError,
    showEmpty,
    showList,
    showFetching,
    showFiltering,
  } = getListViewState({
    isLoading,
    isError,
    isFetching,
    isPlaceholderData,
    hasData,
  });

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne={t("page.title")}
        textLineOne={t("page.descriptionLineOne")}
        textLineTwo={t("page.descriptionLineTwo")}
      />
      <ListingLayout
        filters={<CourseFilterSection />}
        sort={<CourseSortSection />}
        paginationContainer={
          <Pagination totalCount={courses?.totalCount} rowOfPage={rowsOfPage} />
        }
        fetchLoading={(showFetching || showFiltering) && <FetchLoading />}
      >
        {showSkeleton &&
          [...Array(9)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}

        {showError && <RefetchButton onClick={refetch} />}

        {showEmpty && <span className="mt-5">{t("page.emptyMessage")}</span>}

        {showList &&
          courseFilterDtos.map((item) => (
            <CourseCard
              key={item.courseId}
              {...item}
              addClassArticle={
                isPlaceholderData ? "opacity-70 scale-[0.97]" : ""
              }
            />
          ))}
      </ListingLayout>
    </>
  );
};
export default CoursePage;
