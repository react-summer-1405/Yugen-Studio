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
  setBlogRating,
} from "../../../core/services/blogs/blogs.service";
import ContentImage from "../components/hero-section/ContentImage";
import AddToFavIcon from "../svg/addToFavIcon.svg?react";
import CopyPageLinkAction from "../components/description-section/components/CopyPageLinkAction";
import {
  addBlogComment,
  addBlogCommentLike,
  addBlogCommentReply,
  getBlogComments,
  getBlogCommentsReplies,
  removeBlogCommentLike,
} from "../../../core/services/comments/blogsComments.service";
import DetailsPageSkeleton from "../components/details-skeleton/DetailsHeroSkeleton";
import DetailsDescriptionSkeleton from "../components/details-skeleton/DetailsDescriptionSkeleton";
import CommentsSectionSkeleton from "../components/details-skeleton/CommentsSectionSkeleton";
import { useUserDetails } from "@/hook/useUserDetails";
import { Heart, HeartOff, Star } from "lucide-react";

const BlogsDetailsPage = () => {
  const { BlogId } = useParams();
  const { data: user } = useUserDetails();

  useEffect(() => {
    resetPageScroll();
  }, []);

  const blogQueryKey = ["contentDetails", "blogDetails", BlogId];

  const {
    data: blogData,
    isPending,
    isError,
  } = useQuery({
    queryKey: blogQueryKey,
    queryFn: () => getBlogDetails(BlogId),
    enabled: !!BlogId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const blog = blogData?.detailsNewsDto;

  const { mutate: blogFavorite, isPending: isBlogFavoritePending } =
    useHeroAction(addBlogFavorite, blogQueryKey, false, Heart);

  const { mutate: removeBlogFavorite, isPending: isRemoveBlogFavoritePending } =
    useHeroAction(deleteBlogFavorite, blogQueryKey, false, HeartOff);

  const { mutate: likeBlog, isPending: isLikePending } = useHeroAction(
    addBlogLike,
    blogQueryKey,
    true,
  );

  const { mutate: removeLikeBlog, isPending: isRemoveLikePending } =
    useHeroAction(deleteBlogLike, blogQueryKey, true);

  const { mutate: dislikeBlog, isPending: isDislikePending } = useHeroAction(
    addBlogDislike,
    blogQueryKey,
    true,
  );

  const rateMutation = useHeroAction(
    ({ id, rating }) => setBlogRating({ ContentId: id, RateNumber: rating }),
    blogQueryKey,
    false,
    Star,
  );

  const blogInfoTableDetails = [
    [
      { label: "دسته‌بندی", text: blog?.newsCatregoryName, badge: "blue" },
      {
        label: "منتشرکننده",
        text:
          blog?.addUserFullName === "null null"
            ? "کاربر آکادمی"
            : blog?.addUserFullName,
      },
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
      {isPending ? (
        <>
          <DetailsPageSkeleton />
          <DetailsDescriptionSkeleton />
          <CommentsSectionSkeleton />
        </>
      ) : isError ? (
        <p className="py-20 text-center text-(--main-red)">
          مشکلی در دریافت اطلاعات پیش آمده!
        </p>
      ) : (
        <>
          <DetailsHero
            contentDetails={blog}
            contentDetailsRateCount={blog.newsRate.count}
            contentDetailsRate={blog.newsRate.count}
            infoTableDetails={blogInfoTableDetails}
            image={<ContentImage imageAddress={blog.currentImageAddressTumb} />}
            heroActions={{
              copyPageLink: (
                <CopyPageLinkAction
                  addClass="hidden md:flex md:flex-1"
                  addClassIcon="size-6"
                />
              ),
              favorite: {
                isFavorite: blog.currentUserFavoriteId,
                isPending: isBlogFavoritePending || isRemoveBlogFavoritePending,
                pendingText: isBlogFavoritePending
                  ? "در حال اضافه کردن..."
                  : "در حال حذف...",
                icon: <AddToFavIcon />,
                onClick: () =>
                  blog.currentUserFavoriteId
                    ? removeBlogFavorite(blog.currentUserFavoriteId)
                    : blogFavorite(BlogId),
              },
              reactions: {
                isLiked: blog.currentUserIsLike,
                isDisliked: blog.currentUserIsDissLike,
                isPending:
                  isLikePending || isRemoveLikePending || isDislikePending,
                addLike: (options) => likeBlog(BlogId, options),
                removeLike: (options) => removeLikeBlog(blog.likeId, options),
                addDislike: (options) => dislikeBlog(BlogId, options),
              },
            }}
          />
          <DetailsDescription
            description={blog.describe}
            userRateNumber={blog.currentUserRateNumber}
            contentId={BlogId}
            rateMutation={rateMutation}
          />
          <CommentsSection
            getRemoveLikeId={(comment) => comment.currentUserLikeId}
            contentData={blog}
            contentId={BlogId}
            contentTitle={blog.title}
            commentsQueryKey={["blogsComments", BlogId]}
            getCommentsFn={() => getBlogComments(BlogId)}
            getRepliesFn={getBlogCommentsReplies}
            addCommentFn={({ title, describe }) =>
              addBlogComment({
                newsId: BlogId,
                userId: user?.id,
                title: title,
                describe: describe,
              })
            }
            addCommentReplyFn={({ replyToId, title, describe }) =>
              addBlogCommentReply({
                newsId: BlogId,
                parentId: replyToId,
                title: title,
                describe: describe,
              })
            }
            addCommentLikeFn={addBlogCommentLike}
            removeCommentLikeFn={removeBlogCommentLike}
          />
        </>
      )}
    </main>
  );
};

export default BlogsDetailsPage;
