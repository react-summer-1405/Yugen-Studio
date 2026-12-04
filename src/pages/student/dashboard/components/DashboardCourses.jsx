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
import { useTranslation } from "react-i18next";
import { dateConversion } from "@/utils/dateConversion";
import PaymentBtn from "@/common/components/PaymentBtn";
import { useUserDetails } from "@/hook/useUserDetails";

const DashboardCourses = ({ percentage }) => {
  const { t } = useTranslation("student");

  const columns = [
    {
      accessorKey: "tumbImageAddress",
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
      accessorKey: "courseTitle",
      header: t("dashboard.courses.table.courseName"),
    },
    {
      accessorKey: "course.startTime",
      header: t("dashboard.courses.table.date"),
      cell: (date) => dateConversion(date.getValue(), "long"),
    },
    {
      accessorKey: "cost",
      header: "قیمت",
      cell: (cost) => <span>{cost.getValue()?.toLocaleString()}</span>,
    },
    {
      accessorKey: "paymentStatus",
      header: "وضعیت",
      cell: (info) => (
        <span
          className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap 
          ${info.getValue() == "پرداخت نشده" ? "bg-(--logout-red)" : "bg-(--main-blue)"}`}
        >
          {info.getValue()}
        </span>
      ),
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
  ];

  // const { get } = useFilterParams();

  const filter = {
    pageNumber: 1,
    rowsOfPage: 2,
    sortingCol: null,
    sortType: null,
    query: null,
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

  const coursesList = courses?.listOfMyCourses?.slice(0, 3);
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
      <TitleSections
        title={t("dashboard.courses.title")}
        path={"/student/my-courses"}
      />
      {showFetching && <FetchLoading size="size-2" py="py-0" />}
      {showError && <RefetchButton onClick={refetch} />}
      <div className="flex-1">
        {showSkeleton && <StudentTable columns={columns} isLoading />}
        {showList && <StudentTable data={coursesList} columns={columns} />}
        {showEmpty && !coursesList?.length && (
          <StudentTable columns={columns} />
        )}
      </div>
    </section>
  );
};

export default DashboardCourses;
