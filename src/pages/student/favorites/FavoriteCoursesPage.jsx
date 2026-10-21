import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ViewIcon from "../svg/viewIcon.svg?react";
import FavoriteToolBar from "./components/FavoriteToolBar";
import ActionBtn from "../../../common/components/ActionBtn";
import { useFilterParams } from "../../../hook/useFilterParams";
import { useQuery } from "@tanstack/react-query";
import { getMyFavoriteCourses } from "../../../core/services/courses/course.service";
import { getListViewState } from "../../../utils/getListViewState";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";

// const courses = [
//   // {
//   //   id: 1,
//   //   name: "دوره فیگما",
//   //   teacher: "محمدحسین خلیل‌پور",
//   //   level: "پیشرفته",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
//   // {
//   //   id: 2,
//   //   name: "دوره جاوااسکریپت",
//   //   teacher: "محمدحسین جلال‌لوهی",
//   //   level: "مقدماتی",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
//   // {
//   //   id: 1,
//   //   name: "دوره فیگما",
//   //   teacher: "محمدحسین خلیل‌پور",
//   //   level: "پیشرفته",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
//   // {
//   //   id: 2,
//   //   name: "دوره جاوااسکریپت",
//   //   teacher: "محمدحسین جلال‌لوهی",
//   //   level: "مقدماتی",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
//   // {
//   //   id: 2,
//   //   name: "دوره جاوااسکریپت",
//   //   teacher: "محمدحسین جلال‌لوهی",
//   //   level: "مقدماتی",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
//   // {
//   //   id: 2,
//   //   name: "دوره جاوااسکریپت",
//   //   teacher: "محمدحسین جلال‌لوهی",
//   //   level: "مقدماتی",
//   //   image: "https://placehold.net/building.svg",
//   //   startDate: "29 اردیبهشت 1403",
//   //   endDate: "29 اردیبهشت 1403",
//   // },
// ];

const columns = [
  {
    accessorKey: "image",
    header: "#",
    cell: (info) => (
      <div className="size-12 rounded-lg overflow-hidden">
        <img
          src={info.getValue()}
          alt={info.row.original.name}
          className="size-full object-cover"
        />
      </div>
    ),
  },
  { accessorKey: "name", header: "نام دوره" },
  { accessorKey: "teacher", header: "مدرس" },
  { accessorKey: "startDate", header: "تاریخ برگزاری" },
  { accessorKey: "endDate", header: "تاریخ اتمام" },
  {
    accessorKey: "level",
    header: "سطح",
    cell: (info) => (
      <span className="px-3 py-1 rounded-full bg-(--table-level-tb) text-xs text-(--white)">
        {info.getValue()}
      </span>
    ),
  },
  {
    id: "actions",
    header: "",
    cell: ({ row }) => (
      <Link
        to={`/courses/${row.original.id}`}
        className="text-(--main-blue) hover:opacity-70"
      >
        <ViewIcon className="size-5" />
      </Link>
    ),
  },
  {
    id: "close",
    header: "",
    cell: () => (
      <ActionBtn addClass={"cursor-pointer text-center text-(--logout-red)"}>
        ✖
      </ActionBtn>
    ),
  },
];

const FavoriteCoursesPage = () => {
  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
    sortingCol: get("SortingCol"),
    sortType: get("SortType"),
    query: get("Query"),
  };

  const {
    data: courses = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myFavoriteCourses", "table" , 'favorite' , 'course' , filter],
    queryFn: getMyFavoriteCourses,
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  const coursesList = courses?.favoriteCourseDto;
  const hasData = coursesList?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <StudentListLayout
      title="دوره های موردعلاقه"
      toolbar={<FavoriteToolBar />}
      pagination={<Pagination mt={"mt-7"} totalCount={coursesList?.length} rowOfPage={6} />}
    >
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}
      {showSkeleton && (
        <StudentTable columns={columns} skeletonRows={6} isLoading />
      )}
      {showList &&
        coursesList.map((_, index) => (
          <StudentTable key={index} data={coursesList} columns={columns} />
        ))}
      {showEmpty && !coursesList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default FavoriteCoursesPage;
