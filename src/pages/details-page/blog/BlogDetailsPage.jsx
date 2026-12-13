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
import { useTranslation } from "react-i18next";

const BlogsDetailsPage = () => {
  const { t, i18n } = useTranslation(["blogs", "common", "student"]);
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";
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
      {
        label: t("common:filters.category.label"),
        text: blog?.newsCatregoryName,
        badge: "blue",
      },
      {
        label: t("details.publisher"),
        text:
          blog?.addUserFullName === "null null"
            ? t("common:comments.academyUser")
            : blog?.addUserFullName,
      },
      {
        label: t("details.publishDate"),
        text: dateConversion(blog?.insertDate, "long", locale),
      },
      {
        label: t("details.visitors"),
        text: t("common:counts.peopleCount", {
          count: blog?.currentView ?? 0,
        }),
      },
    ],
    [
      {
        label: t("common:details.likes"),
        text: t("common:counts.peopleCount", {
          count: blog?.currentLikeCount ?? 0,
        }),
      },
      {
        label: t("common:details.dislikes"),
        text: t("common:counts.peopleCount", {
          count: blog?.currentDissLikeCount ?? 0,
        }),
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
          {t("common:refetch.errorMessage")}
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
