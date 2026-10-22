import { Link, data } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ReservationsTollbar from "./components/ReservationsTollbar";
import ActionBtn from "../../../common/components/ActionBtn";
import ViewIcon from "../svg/viewIcon.svg?react";
import { useQuery } from "@tanstack/react-query";
import { getMyCoursesReserve } from "../../../core/services/courses/course.service";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import { getListViewState } from "../../../utils/getListViewState";
import { useUserDetails } from "../../../hook/useUserDetails";
import { dateConversion } from "../../../utils/dateConversion";

const MyReservationsPage = () => {
  const { data } = useUserDetails();

  const {
    data: courses = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myCoursesReserve", "table", "reservations"],
    queryFn: getMyCoursesReserve,
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
    enabled: data?.profileCompletionPercentage > 90,
  });

  const hasData = courses?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  console.log(courses);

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
    { accessorKey: "courseName", header: "نام دوره" },
    { accessorKey: "teacher", header: "مدرس" },
    {
      accessorKey: "startDate",
      header: "تاریخ برگزاری",
      cell: (date) => dateConversion(date.getValue(), "long"),
    },
    {
      accessorKey: "endDate",
      header: "تاریخ اتمام",
      cell: (date) => dateConversion(date.getValue(), "long"),
    },
    {
      accessorKey: "accept",
      header: "وضعیت",
      cell: (status) => (
        <span
          className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap ${
            status.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
          }`}
        >
          {status.getValue() ? "تایید شده" : "تایید نشده"}
        </span>
      ),
    },
    {
      id: "actions",
      accessorKey: "courseId",
      header: "",
      cell: (id) => (
        <Link
          to={`/courses/details/${id.getValue()}`}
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

  return (
    <StudentListLayout
      title="رزرو من"
      toolbar={<ReservationsTollbar />}
      pagination={
        <Pagination mt={"mt-7"} totalCount={courses?.length} rowOfPage={6} />
      }
    >
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}
      {showSkeleton && <StudentTable columns={columns} isLoading />}
      {showList && <StudentTable data={courses} columns={columns} />}
      {showEmpty && !courses?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default MyReservationsPage;
