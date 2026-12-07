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
import { getPageItems } from "../../../utils/getPageItems";

const CoursePage = () => {
  const { t } = useTranslation("courses");
  const { get } = useFilterParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const view = get("view");
  const rowsOfPage = view === "list" ? 4 : 9;
  const pageNumber = Number(get("PageNumber") || 1);
  const searchQuery = get("Query") || "";
  const selectedTech = get("ListTech") || "";
  const sortingCol = get("SortingCol") || null;
  const sortType = get("SortType") || null;

  const filter = {
    rowsOfPage: 1000,
    pageNumber: 1,
    query: null,
    courseLevelId: get("courseLevelId") || null,
    teacherId: get("TeacherId") || null,
    costDown: get("CostDown") || null,
    costUp: get("CostUp") || null,
    startDate: get("StartDate") || null,
    endDate: get("EndDate") || null,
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

  const filteredCourses = (courses?.courseFilterDtos ?? []).filter((item) => {
    const matchSearch = (item.title ?? "")
      .toLowerCase()
      .includes(searchQuery?.trim().toLowerCase());

    const matchTech = (item.technologyList ?? "")
      .toLowerCase()
      .includes(selectedTech?.toLowerCase());

    return matchSearch && matchTech;
  });

  const sortedCourses = [...filteredCourses]?.sort((a, b) => {
    if (sortingCol === "startTime") {
      return new Date(b.startTime) - new Date(a.startTime);
    } else if (sortingCol === "likeCount") {
      return b.likeCount - a.likeCount;
    } else if (sortingCol === "cost") {
      return sortType === "asc" ? a.cost - b.cost : b.cost - a.cost;
    } else return 0;
  });

  const courseFilterDtos = getPageItems({
    list: sortedCourses,
    pageNumber,
    rowsOfPage,
  });
  const hasData = courseFilterDtos?.length > 0;

  console.log(courses?.courseFilterDtos?.[0]);
  console.log(selectedTech);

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
          <Pagination
            totalCount={filteredCourses?.length}
            rowOfPage={rowsOfPage}
          />
        }
        fetchLoading={(showFetching || showFiltering) && <FetchLoading />}
      >
        {showSkeleton &&
          [...Array(rowsOfPage)].map((_, index) => (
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
