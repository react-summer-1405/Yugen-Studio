import { getAllTeachers } from "@/core/services/teachers/reachers.service";
import { useQuery } from "@tanstack/react-query";
import TeacherCard from "./components/TeacherCard";
import SearchInputFilter from "@/common/components/filter/SearchInputFilter";
import SearchIcon from "../../common/svg/searchIcon.svg?react";
import { getListViewState } from "@/utils/getListViewState";
import TeacherCardSkeleton from "./components/TeacherCardSkeleton";
import RefetchButton from "@/common/components/RefetchButton";
import FetchLoading from "@/common/components/FetchLoading";
import { useFilterParams } from "@/hook/useFilterParams";

const TeachersPage = () => {
  const {
    data: teachers = [],
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["teachers", "all"],
    queryFn: () => getAllTeachers(),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const { get } = useFilterParams();

  const filter = get("Query") || "";
  const filteredTeacher = teachers.filter((teacher) =>
    teacher?.fullName?.toLowerCase().trim().includes(filter.toLowerCase().trim()),
  );

  const hasData = filteredTeacher?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <main className="min-h-[calc(100vh-15rem)] px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <header className="flex flex-col md:flex-row justify-center items-center md:justify-between md:items-center gap-6">
        <div>
          <h1 className="text-2xl md:text-3xl bold text-center md:text-start">
            با اساتید ما آشنا شوید
          </h1>
          <p className="text-sm text-(--text-secondary) mt-3">
            با تیمی مجرب، قدمی بزرگ برای یادگیری و ساخت آینده بردارید.
          </p>
        </div>

        <div className="w-full md:w-100">
          <SearchInputFilter
            placeholder="جستجو در اساتید..."
            Icon={SearchIcon}
          />
        </div>
      </header>

      <div className="mt-8">{showFetching && <FetchLoading />}</div>
      <section className="flex flex-wrap gap-7 justify-center mt-3">
        {showEmpty && (
          <p className="text-sm text-(--text-secondary)">
            هیچ استادی برای نمایش وجود ندارد.
          </p>
        )}
        {showError && <RefetchButton onClick={refetch} />}
        {showSkeleton && (
          <>
            {[...Array(4)].map((_, index) => (
              <TeacherCardSkeleton key={index} />
            ))}
          </>
        )}
        {showList &&
          filteredTeacher.map((data) => (
            <TeacherCard key={data.teacherId} {...data} />
          ))}
      </section>
    </main>
  );
};

export default TeachersPage;
