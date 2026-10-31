
import { useFilterParams } from "../../../../hook/useFilterParams";
import BlogGridCard from "./blog-view/BlogGridCard";
import BlogListCard from "./blog-view/BlogListCard";

const BlogCard = (data) => {
  const { get } = useFilterParams();
  const view = get("view") || "grid";
  return (
    <>
      {view == "list" && <BlogListCard {...data} />}
      {view == "grid" && <BlogGridCard {...data} />}
    </>
  );
};
export default BlogCard;
