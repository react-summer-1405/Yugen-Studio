import ModalCommentItem from "../modal-comment-item/ModalCommentItem";
import ModalAddCommentButton from "./ModalAddCommentButton";
import ModalCommentForm from "./ModalCommentForm";
import AddCommentIcon from "../../../../svg/addCommentIcon.svg?react";
import { useContext, useState } from "react";
import { CommentsContext } from "../../../../context/CommentsContext";
import OptimisticCommentItem from "../modal-comment-item/OptimisticCommentItem";
import { useTranslation } from "react-i18next";

const CommentModalScrollContent = ({
  comments,
  replyQueries,
  readOnly = false,
}) => {
  const { t } = useTranslation();
  const { isNewCommentFormOpen, setIsNewCommentFormOpen, optimisticComments } =
    useContext(CommentsContext);

  const [mobileReplyComment, setMobileReplyComment] = useState(null);

  const handleMobileReply = (comment) => {
    setMobileReplyComment(comment);
    setIsNewCommentFormOpen(false);
  };

  return (
    <div
      className={`mt-3 min-h-0 flex-1 overflow-y-auto ${readOnly ? "" : "pb-37 sm:pb-0"}`}
    >
      {!readOnly && (
        <div className="fixed bottom-0 left-0 z-200 w-full bg-(--page-bg) px-5 py-2 sm:relative sm:z-auto sm:p-0">
          <div className="pointer-events-none absolute bottom-full left-0 h-8 w-full bg-linear-to-b from-transparent to-(--page-bg) sm:hidden" />
          {mobileReplyComment && (
            <div className="sm:hidden pb-5">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-(--text-secondary)">
                  {t("comments.replyingTo")} {mobileReplyComment.title}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileReplyComment(null)}
                  className="shrink-0 cursor-pointer text-(--main-blue)"
                >
                  {t("comments.cancelReply")}
                </button>
              </div>
              <ModalCommentForm
                key={mobileReplyComment.id}
                isReply={true}
                replyToId={mobileReplyComment.id}
                onOpenChange={(open) => {
                  if (!open) setMobileReplyComment(null);
                }}
              />
            </div>
          )}

          <div className={mobileReplyComment ? "hidden sm:block" : ""}>
            <ModalAddCommentButton
              isOpen={isNewCommentFormOpen}
              onOpenChange={setIsNewCommentFormOpen}
              buttonStyle="bg-(--main-blue) text-white mb-5 py-5 sm:py-2 hover:opacity-85"
              buttonText={t("comments.yourComment")}
            >
              <AddCommentIcon className="size-6.5" />
            </ModalAddCommentButton>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-6">
        {!readOnly &&
          optimisticComments.map((comment) => (
            <OptimisticCommentItem key={comment.id} comment={comment} />
          ))}

        {comments?.map((comment, index) => (
          <ModalCommentItem
            key={comment.id}
            comment={comment}
            replyQuery={replyQueries[index]}
            onMobileReply={handleMobileReply}
            isReply={readOnly && !!comment.parentId}
            contentLink={comment.contentLink}
            readOnly={readOnly}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentModalScrollContent;
