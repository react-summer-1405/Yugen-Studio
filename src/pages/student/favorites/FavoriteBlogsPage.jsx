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
  deleteBlogFavorite,
  getMyFavoriteNews,
} from "../../../core/services/blogs/blogs.service";
import { getListViewState } from "../../../utils/getListViewState";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import { useTranslation } from "react-i18next";
import { toast } from "@/components/ui/toast";
import DangerAlert from "@/common/components/DangerAlert";
import TrashIcon from "./svg/trashIcon.svg?react";
import { dateConversion } from "@/utils/dateConversion";

const FavoriteBlogsPage = () => {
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

  const queryClient = useQueryClient();
  const { mutate, isPending } = useMutation({
    mutationFn: deleteBlogFavorite,

    onSuccess: (response) => {
      toast.success(
        response?.data?.message || t("dashboard.favorites.success"),
      );

      return queryClient.invalidateQueries({
        queryKey: ["myFavoriteNews", "table", "favorite", "news"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("dashboard.favorites.error"),
      );
    },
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
      accessorKey: "currentImageAddressTumb",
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
      accessorKey: "title",
      header: t("dashboard.favorites.blogs.blogName"),
      cell: (title) => <div className="max-w-70 truncate">{title.getValue()}</div>
    },
    {
      accessorKey: "auther",
      header: t("dashboard.favorites.blogs.author"),
    },
    {
      accessorKey: "news.insertDate",
      header: "تاریخ انتشار",
      cell: (date) => formatDate(date.getValue()),
    },
    {
      accessorKey: "news.keyword",
      header: "راهنما",
      cell: (value) => (
        <div
          title={value.getValue()}
          className="max-w-70 px-3 py-1 text-sm truncate h-6"
        >
          {value.getValue()}
        </div>
      ),
    },
    {
      accessorKey: "news.id",
      header: "",
      cell: (id) => {
        console.log(id.getValue());
        return (
          <Link
            to={`/blogs/details/${id.getValue()}`}
            className="text-(--main-blue) hover:opacity-70"
          >
            <ViewIcon className="size-5" />
          </Link>
        );
      },
    },
    {
      id: "close",
      accessorKey: "favoriteId",
      header: "",
      cell: (data) => (
        <DangerAlert
          onConfirm={() => mutate(data.getValue())}
          title="آیا از حذف بلاگ مطمئن هستید؟"
          desc="در صورت تایید این بلاگ از لیست علاقه‌مندی بلاگ شما حذف خواهد شد"
          confirmText="حذف بلاگ"
          icon={<TrashIcon />}
        >
          <ActionBtn
            addClass={"cursor-pointer text-center text-(--logout-red)"}
          >
            ✖
          </ActionBtn>
        </DangerAlert>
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
      {showList && (
        <StudentTable
          data={newsList}
          columns={columns}
          isPlaceholderData={isPending}
        />
      )}
      {showEmpty && !newsList?.length && <StudentTable columns={columns} />}
    </StudentListLayout>
  );
};
export default FavoriteBlogsPage;
