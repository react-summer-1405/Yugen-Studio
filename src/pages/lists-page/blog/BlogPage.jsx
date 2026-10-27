import { useQuery, keepPreviousData } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getNewsWithPagination } from "../../../core/services/blogs/blogs.service";
import BlogCard from "../../../common/components/content-card/cards/BlogCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import BlogFilterSection from "./components/BlogFilterSection";
import { useFilterParams } from "../../../hook/useFilterParams";
import BlogSortSection from "./components/BlogSortSection";
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";
import Pagination from "../../../common/components/pagination/Pagination";
import { useEffect } from "react";
import { resetPageScroll } from "../../../utils/resetPageScroll";
import { getListViewState } from "../../../utils/getListViewState";
import { useTranslation } from "react-i18next";

const BlogPage = () => {
  const { t } = useTranslation("blogs");
  const { get } = useFilterParams();
  useEffect(() => {
    resetPageScroll();
  }, []);

  const filter = {
    rowsOfPage: 8,
    pageNumber: Number(get("PageNumber") || 1),
    newsCategoryId: get("NewsCategoryId") || null,
    startDate: get("StartDate") || null,
    endDate: get("endDate") || null,
    query: get("Query") || null,
    sortingCol: get("SortingCol") || null,
    SortType: get("SortType") || null,
  };
  const {
    data: blogs = [],
    isError,
    isFetching,
    isLoading,
    isPlaceholderData,
    refetch,
  } = useQuery({
    queryKey: ["blog", "list", "pagination", filter],
    queryFn: () => getNewsWithPagination(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    placeholderData: keepPreviousData,
  });


  const news = blogs?.news ?? [];
  console.table(
    news?.map((blog) => ({
      title: blog.title,
      insertDate: blog.insertDate,
    }))
  );
  const hasData = news?.length > 0;
  const {
    showSkeleton,
    showError,
    showEmpty,
    showList,
    showFetching,
    showFiltering,
  } = getListViewState({
    isLoading,
    isError,
    isFetching,
    isPlaceholderData,
    hasData,
  });

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne={t("page.title")}
        textLineOne={t("page.descriptionLineOne")}
        textLineTwo={t("page.descriptionLineTwo")}
      />
      <ListingLayout
        filters={<BlogFilterSection />}
        sort={<BlogSortSection />}
        paginationContainer={
          <Pagination totalCount={blogs?.totalCount} rowOfPage={8} />
        }
        fetchLoading={(showFetching || showFiltering) && <FetchLoading />}
      >
        {showSkeleton &&
          [...Array(8)].map((_, index) => (
            <ContentSkeleton key={index} variant={"blog"} />
          ))}

        {showError && <RefetchButton onClick={refetch} />}

        {showEmpty && <span className="mt-5">{t("page.emptyMessage")}</span>}

        {showList &&
          news.map((item) => (
            <BlogCard
              key={item.id}
              {...item}
              addClassArticle={
                isPlaceholderData ? "opacity-70 scale-[0.97]" : ""
              }
            />
          ))}
      </ListingLayout>
    </>
  );
};
export default BlogPage;
