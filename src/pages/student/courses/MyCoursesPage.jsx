import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import CoursesToolbar from "./components/CoursesToolbar";
import ViewIcon from "../svg/viewIcon.svg?react";
import { useFilterParams } from "../../../hook/useFilterParams";
import { getMyCourses } from "../../../core/services/courses/course.service";
import { useQuery } from "@tanstack/react-query";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import { getListViewState } from "../../../utils/getListViewState";
import { useUserDetails } from "../../../hook/useUserDetails";
import { useTranslation } from "react-i18next";

const MyCoursesPage = () => {
  const { t } = useTranslation("student");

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
    {
      accessorKey: "name",
      header: t("dashboard.courses.table.courseName"),
    },
    {
      accessorKey: "teacher",
      header: t("dashboard.courses.table.teacher"),
    },
    {
      accessorKey: "startDate",
      header: t("dashboard.courses.table.date"),
    },
    {
      accessorKey: "endDate",
      header: t("dashboard.courses.table.endDate"),
    },
    {
      accessorKey: "level",
      header: t("dashboard.courses.table.level"),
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
          to={`/courses/details/${row.original.id}`}
          className="text-(--main-blue) hover:opacity-70"
        >
          <ViewIcon className="size-5" />
        </Link>
      ),
    },
  ];

  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
    sortingCol: get("SortingCol"),
    sortType: get("SortType"),
    query: get("Query"),
  };

  const { data } = useUserDetails();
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
    enabled: data?.profileCompletionPercentage > 90,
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
    <StudentListLayout
      title={t("dashboard.courses.title")}
      toolbar={<CoursesToolbar />}
      pagination={
        <Pagination mt={"mt-7"} totalCount={courses.totalCount} rowOfPage={6} />
      }
    >
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}
      {showSkeleton && (
        <StudentTable columns={columns} skeletonRows={6} isLoading />
      )}
      {showList && <StudentTable data={coursesList} columns={columns} />}
      {showEmpty && !coursesList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default MyCoursesPage;
