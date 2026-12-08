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
import { dateConversion } from "@/utils/dateConversion";
import PaymentBtn from "@/common/components/PaymentBtn";
import { setCardImageUrl } from "@/utils/setCardImageUrl";

const MyCoursesPage = () => {
  const { t, i18n } = useTranslation("student");

  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const columns = [
    {
      accessorKey: "tumbImageAddress",
      header: "#",
      cell: (info) => (
        <div className="size-12 rounded-lg overflow-hidden">
          <img
            src={setCardImageUrl(info.getValue())}
            alt={info.row.original.name}
            className="size-full object-cover"
          />
        </div>
      ),
    },
    {
      accessorKey: "courseTitle",
      header: t("dashboard.courses.table.courseName"),
    },
    {
      accessorKey: "fullName",
      header: t("dashboard.courses.table.teacher"),
    },
    {
      accessorKey: "course.startTime",
      header: t("dashboard.courses.table.date"),
      cell: (date) => dateConversion(date.getValue(), "long", locale),
    },
    {
      accessorKey: "course.endTime",
      header: t("dashboard.courses.table.endDate"),
      cell: (date) => dateConversion(date.getValue(), "long", locale),
    },
    {
      accessorKey: "cost",
      header: t("dashboard.courses.table.price"),
      cell: (cost) => <span>{cost.getValue()?.toLocaleString(locale)}</span>,
    },
    {
      accessorKey: "paymentStatus",
      header: t("dashboard.courses.table.paymentStatus"),
      cell: (info) => {
        const status = info.getValue();
        const isUnpaid = status === "پرداخت نشده";

        return (
          <span
            className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap
        ${isUnpaid ? "bg-(--logout-red)" : "bg-(--main-blue)"}`}
          >
            {status === "پرداخت نشده"
              ? t("dashboard.courses.table.unpaid")
              : status === "پرداخت شده"
                ? t("dashboard.courses.table.paid")
                : t("dashboard.favorites.unknown")}
          </span>
        );
      },
    },
    {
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
      accessorKey: "reserveId",
      header: "",
      cell: (info) =>
        info.row.original.paymentStatus === "پرداخت نشده" ? (
          <PaymentBtn id={info.getValue()} />
        ) : (
          <span
            className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap bg-(--main-blue)`}
          >
            {t("myCourses.watchCourse")}
          </span>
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
