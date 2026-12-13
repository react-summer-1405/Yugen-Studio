import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import AddCommentBtn from "./components/AddCommentBtn";
import CommentCard from "./components/CommentCard";
import NoCommentsFoundCard from "./components/NoCommentsFoundCard";
import CommentsModal from "./components/comments-modal/CommentsModal";
import { CommentsContext } from "./context/CommentsContext";
import CommentCardSkeleton from "./components/CommentCardSkeleton";
import { MessageSquareOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";
import AIReviewSummary from "../ai-components/ai-result/components/AIReviewSummary";

const CommentsSection = ({
  isCourse,
  contentTitle,
  contentId,
  addCommentFn,
  addCommentReplyFn,
  getCommentsFn,
  getRepliesFn,
  commentsQueryKey,
  addCommentLikeFn,
  removeCommentLikeFn,
  getRemoveLikeId,
  addCommentDislikeFn,
}) => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewCommentFormOpen, setIsNewCommentFormOpen] = useState(false);
  const [optimisticComments, setOptimisticComments] = useState([]);

  const {
    data: comments = [],
    isPending: isCommentsPending,
    isError: isCommentsError,
    refetch,
  } = useQuery({
    queryKey: commentsQueryKey,
    queryFn: getCommentsFn,
    enabled: !!contentId,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const { mutateAsync: submitComment, isPending: isSubmittingComment } =
    useMutation({
      mutationFn: addCommentFn,
      onMutate: ({ title, describe }) => {
        const id = crypto.randomUUID();

        setOptimisticComments((prev) => [
          {
            id,
            title,
            describe,
            status: "pending",
            insertDate: new Date().toISOString(),
          },
          ...prev,
        ]);

        return { id };
      },
      onSuccess: (_, __, { id }) => {
        setOptimisticComments((prev) =>
          prev.map((comment) =>
            comment.id === id ? { ...comment, status: "submitted" } : comment,
          ),
        );
      },
      onError: (error, _, context) => {
        setOptimisticComments((prev) =>
          prev.filter((comment) => comment.id !== context?.id),
        );

        toast.error(
          error?.response?.data?.message || t("comments.commentError"),
          {
            icon: toastIcon(MessageSquareOff),
          },
        );
      },
    });

  const {
    mutateAsync: submitCommentReply,
    isPending: isSubmittingCommentReply,
  } = useMutation({
    mutationFn: addCommentReplyFn,
    onError: (error) => {
      toast.error(error?.response?.data?.message || t("comments.replyError"), {
        icon: toastIcon(MessageSquareOff),
      });
    },
  });

  return (
    <section className="flex flex-col gap-6 mt-10">
      <h2 className="text-lg font-bold text-(--text-secondary)">
        {t("comments.sectionTitle")}
      </h2>

      <AIReviewSummary comments={comments} contentId={contentId} />

      <CommentsContext.Provider
        value={{
          isCourse,
          isModalOpen,
          setIsModalOpen,
          isNewCommentFormOpen,
          setIsNewCommentFormOpen,
          comments,
          contentTitle,
          contentId,
          commentsQueryKey,
          getRepliesFn,
          submitComment,
          submitCommentReply,
          isSubmittingComment,
          isSubmittingCommentReply,
          addCommentLikeFn,
          removeCommentLikeFn,
          getRemoveLikeId,
          addCommentDislikeFn,
          optimisticComments,
        }}
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <AddCommentBtn />

          <div className="flex flex-col md:flex-row items-center gap-5">
            {isCommentsPending ? (
              [...Array(4)].map((_, index) => (
                <CommentCardSkeleton
                  key={index}
                  addClass={index === 3 && "hidden 2xl:flex"}
                />
              ))
            ) : isCommentsError ? (
              <button
                type="button"
                onClick={() => refetch()}
                className="self-center text-xl rounded-full border border-(--main-red) px-4 py-2 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
              >
                {t("comments.fetchError")}
              </button>
            ) : comments.length > 0 ? (
              comments
                .slice(0, 4)
                .map((comment, index) => (
                  <CommentCard
                    key={comment.id}
                    comment={comment}
                    addClass={index === 3 && "hidden 2xl:flex"}
                  />
                ))
            ) : (
              <NoCommentsFoundCard
                description={t(
                  isCourse
                    ? "comments.firstComment"
                    : "comments.firstBlogComment",
                )}
              />
            )}
          </div>
        </div>

        {isCommentsPending ? (
          <div className="mx-auto h-10 w-32 animate-pulse rounded-full bg-(--skeleton-bg)" />
        ) : (
          !isCommentsError && <CommentsModal />
        )}
      </CommentsContext.Provider>
    </section>
  );
};

export default CommentsSection;