import { Link } from "react-router-dom";
import Pagination from "../../../common/components/pagination/Pagination";
import StudentListLayout from "../components/StudentListLayout";
import StudentTable from "../components/table/StudentTable";
import ViewIcon from "../svg/viewIcon.svg?react";
import FavoriteToolBar from "./components/FavoriteToolBar";
import ActionBtn from "../../../common/components/ActionBtn";
import { useFilterParams } from "../../../hook/useFilterParams";
import { useQuery } from "@tanstack/react-query";
import { getMyFavoriteNews } from "../../../core/services/blogs/blogs.service";
import { getListViewState } from "../../../utils/getListViewState";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import { useTranslation } from "react-i18next";

const FavoriteBlogsPage = () => {
  const { t } = useTranslation("student");
  const { get } = useFilterParams();
  const filter = {
    pageNumber: Number(get("PageNumber")) || 1,
    rowsOfPage: 6,
    startDate: get("StartDate") || null,
    endDate: get("EndDate") || null,
    query: get("Query") || null,
  };

  const {
    data: news = [],
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["myFavoriteNews", "table", "favorite", "news", filter],
    queryFn: getMyFavoriteNews,
    select: (response) => response.data,
    staleTime: 1000 * 60,
    gcTime: 1000 * 60 * 10,
  });

  const newsList = news?.myFavoriteNews;
  const hasData = newsList?.length > 0;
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
      accessorKey: "name",
      header: t("dashboard.favorites.blogs.blogName"),
    },
    {
      accessorKey: "teacher",
      header: t("dashboard.favorites.blogs.author"),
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
          to={`/blogs/details/${row.original.id}`}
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
      title={t("sidebar.favoriteBlogs")}
      toolbar={<FavoriteToolBar />}
      pagination={
        <Pagination mt={"mt-7"} totalCount={newsList?.length} rowOfPage={6} />
      }
    >
      <div>یادآوری بخش فیلتر</div>
      {showFetching && <FetchLoading size="size-2" />}
      {showError && <RefetchButton onClick={refetch} />}
      {showSkeleton && (
        <StudentTable columns={columns} skeletonRows={6} isLoading />
      )}
      {showList && <StudentTable data={newsList} columns={columns} />}
      {showEmpty && !newsList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default FavoriteBlogsPage;
