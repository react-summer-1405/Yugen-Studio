import { useQuery } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getNewsWithPagination } from "../../../core/services/blogs/blogs.service";
import BlogCard from "../../../common/components/content-card/cards/BlogCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import BlogFilterSection from "./components/BlogFilterSection";
import { useFilterParams } from "../../../hook/useFilterParams";
import BlogSortSection from './components/BlogSortSection'
import FetchLoading from "../../../common/components/FetchLoading";
import RefetchButton from "../../../common/components/RefetchButton";

const BlogPage = () => {
  const { get } = useFilterParams();
  const filter = {
    rowsOfPage: 9,
    pageNumber: Number(get("PageNumber") || 1),
    newsCategoryId: get("NewsCategoryId") || null,
    startDate: get("StartDate") || null,
    endDate: get("endDate") || null,
    query: get("Query") || null,
  };
  const {
    data: blogs = [],
    isError,
    isFetching,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["blog", "list", "pagination" , filter],
    queryFn: () => getNewsWithPagination(filter),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const news = blogs?.news ?? [];

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne="اطلاعات بیشتر ، درک بهتر"
        textLineOne={"ما در بلاگ ها اطلاعات شما رو نسبت به"}
        textLineTwo={"تکنولوژی ای که یاد میگیرید بیشتر میکنیم"}
      />
      <ListingLayout filters={<BlogFilterSection />} sort={<BlogSortSection/>}>
        {isLoading &&
          [...Array(9)].map((_, index) => (
            <ContentSkeleton key={index} variant={"blog"} />
          ))}
        
        {isFetching && !isLoading && <FetchLoading />}
        
        {isError && !news.length && <RefetchButton onClick={refetch}/>}
        
        {!isLoading && !isError && (news.length == 0) && <span className="mt-5">داده ای یافت نشد!</span>}

        {!isLoading &&
          (news.length >= 1) &&
          news.map((item) => <BlogCard key={item.courseId} {...item} />)}
      </ListingLayout>
    </>
  );
};
export default BlogPage;
