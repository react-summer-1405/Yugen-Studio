import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  getMyCoursesComments,
  getMyNewsComments,
} from "@/core/services/user/user.service";
import ModalCommentItem from "@/common/components/comments-section/components/comments-modal/components/modal-comment-item/ModalCommentItem";
import CommentCardSkeleton from "@/common/components/comments-section/components/CommentCardSkeleton";
import NoCommentsFoundCard from "@/common/components/comments-section/components/NoCommentsFoundCard";
import { CommentsContext } from "@/common/components/comments-section/context/CommentsContext";
import CommentsModal from "@/common/components/comments-section/components/comments-modal/CommentsModal";
import { useUserDetails } from "@/hook/useUserDetails";

const MyComments = () => {
  const { t } = useTranslation("student");
  const { t: tCommon } = useTranslation("common");
  const userId = useSelector((state) => state.auth.userId);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: user } = useUserDetails();

  const {
    data: courseComments = [],
    isPending: isCoursesPending,
    isError: isCoursesError,
    refetch: refetchCourses,
  } = useQuery({
    queryKey: ["user", "comments", "courses", userId],
    queryFn: getMyCoursesComments,
    select: (response) => response.data.myCommentsDtos,
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const {
    data: blogComments = [],
    isPending: isBlogsPending,
    isError: isBlogsError,
    refetch: refetchBlogs,
  } = useQuery({
    queryKey: ["user", "comments", "blogs", userId],
    queryFn: getMyNewsComments,
    select: (response) =>
      response.data.myNewsCommetDtos.map((comment) => ({
        ...comment,
        insertDate: comment.inserDate,
      })),
    enabled: !!userId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const comments = [...courseComments, ...blogComments]
    .map((comment) => ({
      ...comment,
      author: tCommon("comments.you"),
      pictureAddress: user?.currentPictureAddress,
      contentLink: comment.courseId
        ? `/courses/details/${comment.course.courseId}`
        : `/blogs/details/${comment.newsId}`,
    }))
    .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate));

  const isCommentsPending = isCoursesPending || isBlogsPending;
  const isCommentsError = isCoursesError || isBlogsError;

  return (
    <section className="flex flex-col gap-4 h-full min-w-0">
      <div className="flex items-center justify-between">
        <h2 className="bold text-(--text-primary)">
          {t("dashboard.comments.title")}
        </h2>
        <CommentsContext.Provider
          value={{
            comments,
            isModalOpen,
            setIsModalOpen,
            contentTitle: t("dashboard.comments.contentTitle"),
          }}
        >
          <CommentsModal
            readOnly
            buttonClassName="flex items-center gap-1 text-sm bold text-(--main-blue) cursor-pointer transition-opacity hover:opacity-80"
          />
        </CommentsContext.Provider>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-(--student-border)" />
        <span className="text-sm text-(--text-secondary) shrink-0">
          {t("dashboard.comments.contentTitle")}
        </span>
        <div className="flex-1 h-px bg-(--student-border)" />
      </div>
      <div className="flex flex-col gap-4 max-h-112 overflow-y-auto min-h-0">
        {isCommentsPending ? (
          [...Array(2)].map((_, index) => (
            <CommentCardSkeleton
              key={index}
              addClass="lg:w-full! bg-transparent! p-0!"
            />
          ))
        ) : isCommentsError ? (
          <button
            type="button"
            onClick={() => {
              refetchCourses();
              refetchBlogs();
            }}
            className="self-center text-sm rounded-full border border-(--main-red) px-4 py-2 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
          >
            {t("dashboard.comments.fetchError")} -{" "}
            {tCommon("refetch.retryButton")}
          </button>
        ) : comments.length > 0 ? (
          comments.map(
            (comment, index) =>
              index < 2 && (
                <ModalCommentItem
                  key={comment.id}
                  comment={comment}
                  contentLink={comment.contentLink}
                  isReply={!!comment.parentId}
                  readOnly
                />
              ),
          )
        ) : (
          <NoCommentsFoundCard
            addClass="lg:w-full bg-transparent"
            description={t("dashboard.comments.emptyDescription")}
          />
        )}
      </div>
    </section>
  );
};

export default MyComments;
