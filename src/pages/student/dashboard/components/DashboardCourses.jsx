import StudentTable from "../../components/table/StudentTable";
import { Link } from "react-router-dom";
import ViewIcon from "../../svg/viewIcon.svg?react";
import TitleSections from "./TitleSections";
import { useQuery } from "@tanstack/react-query";
import { getMyCourses } from "../../../../core/services/courses/course.service";
import { useFilterParams } from "../../../../hook/useFilterParams";
import { getListViewState } from "../../../../utils/getListViewState";
import FetchLoading from "../../../../common/components/FetchLoading";
import RefetchButton from "../../../../common/components/RefetchButton";
// const courses = [
//   {
//     id: 1,
//     name: "دوره فیگما",
//     teacher: "محمدحسین خلیل‌پور",
//     level: "پیشرفته",
//     image: "https://placehold.net/building.svg",
//     date: "29 اردیبهشت 1403",
//   },
//   {
//     id: 2,
//     name: "دوره جاوااسکریپت",
//     teacher: "محمدحسین جلال‌لوهی",
//     level: "مقدماتی",
//     image: "https://placehold.net/building.svg",
//     date: "29 اردیبهشت 1403",
//   },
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
  { accessorKey: "date", header: "تاریخ برگزاری" },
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
];

const DashboardCourses = () => {
  const { get } = useFilterParams();
  const filter = {
    pageNumber: 1,
    rowsOfPage: 2,
    sortingCol: null,
    sortType: null,
    query: null,
  };

  const {
    data: courses = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myCourses", "table", filter],
    queryFn: () => getMyCourses(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  const coursesList = courses?.listOfMyCourses;
  const hasData = coursesList?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <section className="h-full p-4 flex flex-col gap-4 rounded-2xl bg-(--student-card-bg)">
      <TitleSections title={"دوره من"} path={"/student/my-courses"} />
      {showFetching && <FetchLoading size="size-2" py="py-0" />}
      {showError && <RefetchButton onClick={refetch} />}
      <div className="flex-1">
        {showSkeleton && <StudentTable columns={columns} isLoading />}
        {showList &&
          coursesList.map((_, index) => (
            <StudentTable key={index} data={courses} columns={columns} />
          ))}
        {showEmpty && !coursesList?.length && (
          <StudentTable columns={columns} />
        )}
      </div>
    </section>
  );
};

export default DashboardCourses;
