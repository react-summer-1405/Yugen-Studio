import Container from "../../../components/Container";
import SectionsTitle from "./SectionsTitle";
import { useQuery } from "@tanstack/react-query";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import LinkToListPageBtn from "./LinkToListPageBtn";
import BlogCard from "../../../common/components/content-card/cards/BlogCard";
import { getNewsWithPagination } from "../../../core/services/blogs/blogs.service";
import RefetchButton from "../../../common/components/RefetchButton";
import { useTranslation } from "react-i18next";
import { landingReveal } from "@/utils/scrollReveal";

const PopularBlogs = () => {
  const { t } = useTranslation("landing");

  const {
    data: blogs = [],
    isError,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["blogs", "top", 3],
    queryFn: () => getNewsWithPagination({ rowsOfPage: "3", pageNumber: "1" }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const news = blogs?.news ?? [];

  return (
    <Container as="section" addClass="mt-30" reveal={landingReveal}>
      <SectionsTitle text={t("popularBlogs.sectionTitle")} />
      <div className="flex gap-8 flex-wrap xl:flex-nowrap justify-center xl:justify-between min-h-50">
        {isLoading &&
          [...Array(3)].map((_, index) => (
            <ContentSkeleton key={index} variant={"blog"} />
          ))}

        {isError && !blogs.length && <RefetchButton onClick={refetch} />}

        {!isLoading &&
          !isError &&
          news.length >= 1 &&
          news.map((item) => <BlogCard key={item.id} {...item} />)}
      </div>

      <LinkToListPageBtn link={"/blogs"} />
    </Container>
  );
};

export default PopularBlogs;
