import CourseGridCard from "@/common/components/content-card/cards/course-view/CourseGridCard";
import ContentSkeleton from "@/common/components/content-card/ContentSkeleton";
import FetchLoading from "@/common/components/FetchLoading";
import SearchInputFilter from "@/common/components/filter/SearchInputFilter";
import RefetchButton from "@/common/components/RefetchButton";
import SearchIcon from "@/common/svg/searchIcon.svg?react";
import { useFilterParams } from "@/hook/useFilterParams";
import { getListViewState } from "@/utils/getListViewState";
import { useTranslation } from "react-i18next";

const TeacherCourses = ({
  courses = [],
  isLoading,
  isError,
  isFetching,
  refetch,
}) => {
  const { t } = useTranslation();
  const { get } = useFilterParams();

  const filter = get("Query") || "";
  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().trim().includes(filter.toLowerCase().trim()),
  );

  const hasData = filteredCourses?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <section id="teacher-courses" className="mt-12">
      <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
        <h2 className="text-2xl bold">{t("teachers.courses.title")}</h2>

        <div className="w-full md:w-100">
          <SearchInputFilter
            placeholder={t("teachers.courses.searchPlaceholder")}
            Icon={SearchIcon}
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-(--gray-400) mt-4 pt-4">
        <span className="text-sm text-(--text-secondary)">
          {t("teachers.courses.showingCount", {
            count: filteredCourses.length,
          })}
        </span>

        <span className="text-sm text-(--text-muted)">
          {t("teachers.courses.courses")}
        </span>
      </div>

      <div className="flex flex-wrap gap-7 justify-center mt-6">
        {showFetching && <FetchLoading />}
        {showEmpty && (
          <div className="text-(--text-muted) text-sm">
            {t("teachers.courses.empty")}
          </div>
        )}
        {showError && <RefetchButton onClick={refetch} />}
        {showSkeleton && (
          <>
            {[...Array(4)].map((_, index) => (
              <ContentSkeleton key={index} />
            ))}
          </>
        )}
        {showList &&
          filteredCourses.map((course) => (
            <CourseGridCard key={course.courseId} {...course} />
          ))}
      </div>
    </section>
  );
};

export default TeacherCourses;
