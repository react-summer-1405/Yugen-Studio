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
import { useFilterParams } from "../../../hook/useFilterParams";
import { filterByQueryAndDate } from "../../../utils/filterByQueryAndDate";
import { getPageItems } from "../../../utils/getPageItems";
import { useTranslation } from "react-i18next";

const MyReservationsPage = () => {
  const { t, i18n } = useTranslation("student");
  const formatDate = (value) => {
    if (!value) return "";

    return i18n.language === "fa"
      ? dateConversion(value, "long")
      : new Intl.DateTimeFormat("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(value));
  };

  const { data } = useUserDetails();

  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
    courseStatus: get("CourseStatus") || null,
    startDate: get("StartDate") || null,
    endDate: get("EndDate") || null,
    query: get("Query") || null,
  };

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
    enabled: data?.profileCompletionPercentage >= 90,
  });

  const filteredList = courses?.filter((el) =>
    filterByQueryAndDate({
      queryUrl: filter.query,
      queryObject: el.courseName,
      startDateUrl: filter.startDate,
      endDateUrl: filter.endDate,
      startObject: el.startDate,
      endObject: el.endDate,
    })
  );

  if (filter.courseStatus == "true") {
    filteredList?.sort((a, b) => Number(b.accept) - Number(a.accept));
  } else if (filter.courseStatus == "false") {
    filteredList?.sort((a, b) => Number(a.accept) - Number(b.accept));
  }

  const paginationItemsList = getPageItems({
    list: filteredList,
    pageNumber: filter.pageNumber,
    rowsOfPage: filter.rowsOfPage,
  });

  const hasData = filteredList?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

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
      accessorKey: "courseName",
      header: t("dashboard.reservations.table.courseName"),
    },
    {
      accessorKey: "teacher",
      header: t("dashboard.reservations.table.teacher"),
    },
    {
      accessorKey: "startDate",
      header: t("dashboard.courses.table.date"),
      cell: (date) => formatDate(date.getValue()),
    },
    {
      accessorKey: "endDate",
      header: t("dashboard.courses.table.endDate"),
      cell: (date) => formatDate(date.getValue()),
    },
    {
      accessorKey: "accept",
      header: t("dashboard.reservations.table.status"),
      cell: (status) => (
        <span
          className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap ${
            status.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
          }`}
        >
          {status.getValue()
            ? t("dashboard.reservations.table.approved")
            : t("dashboard.reservations.table.notApproved")}
        </span>
      ),
    },
  ];

  return (
    <StudentListLayout
      title={t("dashboard.reservations.title")}
      toolbar={<ReservationsTollbar />}
      pagination={
        <Pagination
          mt={"mt-7"}
          totalCount={filteredList?.length}
          rowOfPage={6}
        />
      }
    >
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}
      {showSkeleton && <StudentTable columns={columns} isLoading />}
      {showList && (
        <StudentTable data={paginationItemsList} columns={columns} />
      )}
      {showEmpty && !filteredList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default MyReservationsPage;
