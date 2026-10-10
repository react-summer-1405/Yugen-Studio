import { useQuery } from "@tanstack/react-query";
import HeroSectionsMainText from "../../../common/components/HeroSectionsMainText";
import ListingLayout from "../../../layout/listing/ListingLayout";
import { getNewsWithPagination } from "../../../core/services/blogs/blogs.service";
import BlogCard from "../../../common/components/content-card/cards/BlogCard";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";

const BlogPage = () => {
  const {
    data: blogs = [],
    // isError,
    // error,
    isLoading,
    // refetch,
  } = useQuery({
    queryKey: ["blog", "list", "pagination"],
    queryFn: () => getNewsWithPagination({ rowsOfPage: "9", pageNumber: "1" }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const news = blogs?.news ?? [];

  return (
    <>
      <HeroSectionsMainText
        addClass="mt-20"
        titleTextLineOne="شروع ماجراجویی جدید"
        textLineOne={"یک شروع قوی برای یادگیری یک مسئله"}
        textLineTwo={" جدید میتونه تو پیشرفت کمکت کنه"}
      />
      <ListingLayout>

        {isLoading && [...Array(9)].map((_,index)=> <ContentSkeleton key={index} variant={'blog'}/>)}
        {!isLoading &&
          news.length &&
          news.map((item) => <BlogCard key={item.courseId} {...item} />)}
      </ListingLayout>
    </>
  );
};
export default BlogPage;
