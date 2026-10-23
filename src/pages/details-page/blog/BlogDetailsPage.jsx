import { useParams } from "react-router-dom";
import DetailsHero from "../components/hero-section/DetailsHero";
import { useQuery } from "@tanstack/react-query";
import { dateConversion } from "../../../utils/dateConversion";
import DetailsDescription from "../components/description-section/DetailsDescription";
import CommentsSection from "../../../common/components/comments-section/CommentsSection";
import { useEffect } from "react";
import { resetPageScroll } from "../../../utils/resetPageScroll";
import { useHeroAction } from "../../../hook/useHeroAction";
import {
  addBlogDislike,
  addBlogFavorite,
  addBlogLike,
  deleteBlogFavorite,
  deleteBlogLike,
  getBlogDetails,
} from "../../../core/services/blogs/blogs.service";
import ContentImage from "../components/hero-section/ContentImage";
import AddToFavIcon from "../svg/addToFavIcon.svg?react";

const BlogsDetailsPage = () => {
  const { BlogId } = useParams();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const blogQueryKey = ["blogDetails", BlogId];

  const { data, isPending, isError } = useQuery({
    queryKey: blogQueryKey,
    queryFn: () => getBlogDetails(BlogId),
    enabled: !!BlogId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const blog = data?.detailsNewsDto;
  console.log(blog);

  const { mutate: blogFavorite, isPending: isBlogFavoritePending } =
    useHeroAction(addBlogFavorite, blogQueryKey);

  const { mutate: removeBlogFavorite, isPending: isRemoveBlogFavoritePending } =
    useHeroAction(deleteBlogFavorite, blogQueryKey);

  const { mutate: likeBlog, isPending: isLikePending } = useHeroAction(
    addBlogLike,
    blogQueryKey,
  );

  const { mutate: removeLikeBlog, isPending: isRemoveLikePending } =
    useHeroAction(deleteBlogLike, blogQueryKey);

  const { mutate: dislikeBlog, isPending: isDislikePending } = useHeroAction(
    addBlogDislike,
    blogQueryKey,
  );

  const blogInfoTableDetails = [
    [
      { label: "دسته‌بندی", text: blog?.newsCatregoryName, badge: "blue" },
      { label: "منتشرکننده", text: blog?.addUserFullName },
      { label: "تاریخ انتشار", text: dateConversion(blog?.insertDate, "long") },
      { label: "بازدیدکنندگان", text: `${blog?.currentView} نفر` },
    ],
    [
      { label: "تعداد لایک", text: `${blog?.currentLikeCount ?? 0} نفر` },
      {
        label: "تعداد دیسلایک",
        text: `${blog?.currentDissLikeCount ?? 0} نفر`,
      },
    ],
  ];

  return (
    <main className="p-5 lg:p-10">
      {!isPending && !isError && (
        <>
          <DetailsHero
            contentDetails={blog}
            contentDetailsRate={blog.newsRate.count}
            infoTableDetails={blogInfoTableDetails}
            image={<ContentImage imageAddress={blog.currentImageAddressTumb} />}
            heroActions={{
              favorite: {
                isFavorite: blog.currentUserFavoriteId,
                isPending: isBlogFavoritePending || isRemoveBlogFavoritePending,
                pendingText: isBlogFavoritePending
                  ? "در حال اضافه کردن..."
                  : "در حال حذف...",
                icon: <AddToFavIcon />,
                onClick: () =>
                  blog.isCurrentUserFavorite
                    ? removeBlogFavorite(blog.currentUserFavoriteId)
                    : blogFavorite(BlogId),
              },
              reactions: {
                isLiked: blog.currentUserIsLike,
                isDisliked: blog.currentUserIsDissLike,
                isPending:
                  isLikePending || isRemoveLikePending || isDislikePending,
                addLike: (options) => likeBlog(BlogId, options),
                removeLike: (options) =>
                  removeLikeBlog(blog.likeId, options),
                addDislike: (options) => dislikeBlog(BlogId, options),
              },
            }}
          />
          <DetailsDescription description={blog.describe} contentType="blog" />
          {/* <CommentsSection
            contentId={CourseId}
            contentTitle={blog.title}
            commentsQueryKey={["courseComments", CourseId]}
            getCommentsFn={() => getCourseComments({ CourseId })}
            getRepliesFn={(commentId) =>
              getCourseCommentReplies({
                CourseId,
                CommentId: commentId,
              })
            }
            addCommentFn={({ title, describe }) =>
              addCourseComment({
                CourseId,
                commentTitle: title,
                commentDesc: describe,
              })
            }
            addCommentReplyFn={({ replyToId, title, describe }) =>
              addCourseCommentReply({
                CourseId,
                CommentId: replyToId,
                commentTitle: title,
                commentDesc: describe,
              })
            }
            addCommentLikeFn={addCourseCommentLike}
            removeCommentLikeFn={removeCourseCommentLike}
          /> */}
        </>
      )}
    </main>
  );
};

export default BlogsDetailsPage;
