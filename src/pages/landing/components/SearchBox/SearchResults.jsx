import { useQuery } from "@tanstack/react-query";
import { getCourseOrBlogInLandingSearch } from "../../../../core/services/courses/course.service";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SearchResultItem from "./SearchResultItem";
import { dateConversion } from "../../../../utils/dateConversion";
import { getListViewState } from "../../../../utils/getListViewState";
import SearchResultSkeleton from "./SearchResultSkeleton";
import RefetchButton from "../../../../common/components/RefetchButton";
import FetchLoading from "../../../../common/components/FetchLoading";
import { Link, createSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SearchResults = () => {
  const { t, i18n } = useTranslation("landing");
  const { get } = useFilterParams();
  const variant = get("Variant") || "course";
  const filter = {
    variant: variant,
    query: get("Query") || null,
  };

  const path = variant === "course" ? "/courses" : "/blogs";
  const params = createSearchParams({
    Query: filter.query,
  });
  const linkToUrl = `${path}?${params}`;

  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ["landing", "search", filter],
    queryFn: () => getCourseOrBlogInLandingSearch(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const dataList =
    variant === "course"
      ? data?.courseFilterDtos?.slice(0, 4) || []
      : data?.news?.slice(0, 4) || [];

  const hasData = dataList?.length > 0;
  const { showSkeleton, showError, showEmpty, showList, showFetching } =
    getListViewState({
      isLoading,
      isError,
      isFetching,
      hasData,
    });

  return (
    <>
      <div className="flex flex-col gap-2">
        {showFetching && <FetchLoading size="size-2" py="py-1" />}

        {showSkeleton &&
          [...Array(4)].map((_, index) => <SearchResultSkeleton key={index} />)}

        {showEmpty && (
          <div className="mt-5 text-(--text-secondary) text-center">
            {t("search.empty")}
          </div>
        )}
        {showError && <RefetchButton onClick={refetch} />}

        {showList &&
          variant === "course" &&
          dataList.map(
            ({ courseId, title, miniDescribe, cost, tumbImageAddress }) => (
              <SearchResultItem
                key={courseId}
                title={title}
                describe={miniDescribe}
                cost={cost}
                id={courseId}
                Image={tumbImageAddress}
              />
            ),
          )}
        {showList &&
          variant === "blog" &&
          dataList.map(
            ({
              id,
              title,
              miniDescribe,
              currentImageAddressTumb,
              insertDate,
            }) => (
              <SearchResultItem
                key={id}
                title={title}
                describe={miniDescribe}
                cost={dateConversion(
                  insertDate,
                  "numeric",
                  i18n.language === "fa" ? "fa-IR" : "en-US",
                )}
                id={id}
                Image={currentImageAddressTumb}
              />
            ),
          )}

        {showList && (
          <Link
            to={linkToUrl}
            className="group mt-3 flex w-full items-center justify-between gap-3 rounded-2xl bg-(--main-blue)/10 px-4 py-4 text-(--main-blue) transition-colors hover:bg-(--main-blue)/20"
          >
            <div className="flex items-center gap-3">
              <span className="bold text-sm sm:text-base">
                {t("search.viewAll", {
                  query: filter.query,
                })}
              </span>

              <span className="rounded-lg bg-(--main-blue)/20 px-2 py-1 text-xs">
                {data.totalCount}
              </span>
            </div>

            <span className="text-3xl transition-transform rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1">
              {i18n.dir() === "rtl" ? "←" : "→"}
            </span>
          </Link>
        )}
      </div>
    </>
  );
};
export default SearchResults;
