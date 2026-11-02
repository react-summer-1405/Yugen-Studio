import { Link } from "react-router-dom";
import StudentTable from "../../components/table/StudentTable";
import TitleSections from "./TitleSections";
import ViewIcon from "../../svg/viewIcon.svg?react";
import ActionBtn from "../../../../common/components/ActionBtn";
import { useQuery } from "@tanstack/react-query";
import { getMyCoursesReserve } from "../../../../core/services/courses/course.service";
import { getListViewState } from "../../../../utils/getListViewState";
import FetchLoading from "../../../../common/components/FetchLoading";
import RefetchButton from "../../../../common/components/RefetchButton";
import { useTranslation } from "react-i18next";

const DashboardReservations = ({ percentage }) => {
  const { t } = useTranslation("student");

  const columns = [
    {
      accessorKey: "image",
      header: "#",
      cell: (info) => (
        <div className="size-12 rounded-lg overflow-hidden">
          <img
            // src={info.getValue()}
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5vGFU8ixjTgI56u9iTWw6BGlVje8rnj15_Nj4DML7Sg&s=10"
            alt={info.row.original.name}
            className="size-full object-cover"
          />
        </div>
      ),
    },
    {
      accessorKey: "courseName",
      header: t("dashboard.reservations.table.courseName"),
      cell: (title) => <div className="max-w-70 truncate">{title.getValue()}</div>
    },
    {
      accessorKey: "teacher",
      header: t("dashboard.reservations.table.teacher"),
    },
    {
      accessorKey: "status",
      header: t("dashboard.reservations.table.status"),
      cell: (info) => (
        <span
          className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap ${
            info.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
          }`}
        >
          {info.getValue()
            ? t("dashboard.reservations.table.approved")
            : t("dashboard.reservations.table.notApproved")}
        </span>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: (id) => (
        <Link
          to={`/courses/details/${id}`}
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
    enabled: percentage > 90,
  });

  const courseList = courses?.slice(0, 3);
  const hasData = courseList?.length > 0;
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
        title={t("dashboard.reservations.title")}
        path={"/student/reservations"}
      />
      {showFetching && <FetchLoading size="size-2" py="py-0" />}
      {showError && <RefetchButton onClick={refetch} />}

      <div className="flex-1">
        {showSkeleton && <StudentTable columns={columns} isLoading />}
        {showList && <StudentTable data={courseList} columns={columns} />}
        {showEmpty && !courseList?.length && <StudentTable columns={columns} />}
      </div>
    </section>
  );
};
export default DashboardReservations;
