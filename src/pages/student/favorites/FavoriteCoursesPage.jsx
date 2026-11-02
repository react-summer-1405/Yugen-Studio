import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ViewIcon from "../svg/viewIcon.svg?react";
import FavoriteToolBar from "./components/FavoriteToolBar";
import ActionBtn from "../../../common/components/ActionBtn";
import { useFilterParams } from "../../../hook/useFilterParams";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteCourseFavorite,
  getMyFavoriteCourses,
} from "../../../core/services/courses/course.service";
import { getListViewState } from "../../../utils/getListViewState";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import { dateConversion } from "../../../utils/dateConversion";
import { toast } from "@/components/ui/toast";
import { filterByQueryAndDate } from "../../../utils/filterByQueryAndDate";
import { getPageItems } from "../../../utils/getPageItems";
import { useTranslation } from "react-i18next";
import DangerAlert from "@/common/components/DangerAlert";
import TrashIcon from "./svg/trashIcon.svg?react";

const FavoriteCoursesPage = () => {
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
  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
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
    queryKey: ["myFavoriteCourses", "table", "favorite", "course"],
    queryFn: getMyFavoriteCourses,
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: deleteCourseFavorite,

    onSuccess: (response) => {
      toast.success(
        response?.data?.message || t("dashboard.favorites.success"),
      );

      return queryClient.invalidateQueries({
        queryKey: ["myFavoriteCourses", "table", "favorite", "course"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("dashboard.favorites.error"),
      );
    },
  });

  const coursesList = courses?.favoriteCourseDto;

  const filteredList = coursesList?.filter((el) =>
    filterByQueryAndDate({
      queryUrl: filter.query,
      queryObject: el.courseTitle,
      startDateUrl: filter.startDate,
      endDateUrl: filter.endDate,
      startObject: el.course.startTime,
      endObject: el.course.endTime,
    }),
  );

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
      accessorKey: "imageAddress",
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
      accessorKey: "courseTitle",
      header: t("dashboard.courses.table.courseName"),
      cell: (title) => <div className="max-w-70 truncate">{title.getValue()}</div>
    },
    {
      accessorKey: "teacheName",
      header: t("dashboard.courses.table.teacher"),
    },
    {
      accessorKey: "course.startTime",
      header: t("dashboard.courses.table.date"),
      cell: (date) => formatDate(date.getValue()),
    },
    {
      accessorKey: "course.endTime",
      header: t("dashboard.courses.table.endDate"),
      cell: (date) => formatDate(date.getValue()),
    },
    {
      accessorKey: "level",
      header: t("dashboard.courses.table.level"),
      cell: (info) => (
        <span className="px-3 py-1 rounded-full bg-(--table-level-tb) text-xs text-(--white)">
          {t("dashboard.favorites.unknown")}
        </span>
      ),
    },
    {
      id: "actions",
      accessorKey: "courseId",
      header: "",
      cell: (data) => (
        <Link
          to={`/courses/details/${data.getValue()}`}
          className="text-(--main-blue) hover:opacity-70"
        >
          <ViewIcon className="size-5" />
        </Link>
      ),
    },
    {
      id: "close",
      accessorKey: "favoriteId",
      header: "",
      cell: (data) => (
        <DangerAlert
          onConfirm={() => mutate(data.getValue())}
          title="آیا از حذف دوره مطمئن هستید؟"
          desc="در صورت تایید این دوره از لیست علاقه‌مندی دوره شما حذف خواهد شد"
          confirmText="حذف دوره"
          icon={<TrashIcon />}
        >
          <ActionBtn
            addClass={"cursor-pointer text-center text-(--logout-red)"}
            onClick={()=> console.log(data.getValue())}
          >
            ✖
          </ActionBtn>
        </DangerAlert>
      ),
    },
  ];

  return (
    <StudentListLayout
      title={t("sidebar.favoriteCourses")}
      toolbar={<FavoriteToolBar />}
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
      {showSkeleton && (
        <StudentTable columns={columns} skeletonRows={6} isLoading />
      )}

      {showList && (
        <StudentTable
          data={paginationItemsList}
          columns={columns}
          isPlaceholderData={isPending}
        />
      )}
      {showEmpty && !filteredList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default FavoriteCoursesPage;
