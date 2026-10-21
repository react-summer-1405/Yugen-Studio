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

const courses = [
  // {
  //   id: 1,
  //   name: "دوره فیگما",
  //   teacher: "محمدحسین خلیل‌پور",
  //   image: "https://placehold.net/building.svg",
  //   status: false,
  // },
  // {
  //   id: 2,
  //   name: "دوره جاوااسکریپت",
  //   teacher: "محمدحسین جلال‌لوهی",
  //   image: "https://placehold.net/building.svg",
  //   status: true,
  // },
];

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
  {
    accessorKey: "status",
    header: "وضعیت",
    cell: (info) => (
      <span
        className={`px-3 py-1 rounded-full text-xs text-(--white) whitespace-nowrap ${
          info.getValue() ? "bg-(--main-blue)" : "bg-(--logout-red)"
        }`}
      >
        {info.getValue() ? "تایید شده" : "تایید نشده"}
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

const DashboardReservations = () => {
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
  });

  const hasData = courses?.length > 0;
  const {
    showSkeleton,
    showError,
    showEmpty,
    showList,
    showFetching,
  } = getListViewState({
    isLoading,
    isError,
    isFetching,
    hasData,
  });

  return (
    <section className="h-full p-4 flex flex-col gap-4 rounded-2xl bg-(--student-card-bg)">
      <TitleSections title={"رزرو من"} path={"/student/reservations"} />
      {showFetching && <FetchLoading size="size-2" py="py-0" />}
      {showError && <RefetchButton onClick={refetch} />}

      <div className="flex-1">
        {showSkeleton && <StudentTable columns={columns} isLoading />}
        {showList &&
          courses.map((_, index) => (
            <StudentTable key={index} data={courses} columns={columns} />
          ))}
        {showEmpty && !courses?.length && <StudentTable columns={columns} />}
      </div>
    </section>
  );
};
export default DashboardReservations;
