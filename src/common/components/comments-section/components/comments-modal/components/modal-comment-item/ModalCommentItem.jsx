import { useState } from "react";
import ArrowDown from "../../../../../../svg/arrowDown.svg?react";
import RetryIcon from "../../../../../../svg/retry.svg?react";
import CommentUserDetails from "./CommentUserDetails";
import CommentReactions from "../../../CommentReactions";
import ModalAddCommentButton from "../comment-modal-content/ModalAddCommentButton";

const ModalCommentItem = ({ comment, isReply = false, replyQuery }) => {
  const [replyOpen, setReplyOpen] = useState(false);
  const [showReplies, setShowReplies] = useState(false);

  const isRepliesPending = replyQuery?.isPending;
  const isRepliesError = replyQuery?.isError;

  const commentReplies = replyQuery?.data?.data ?? [];
  const replyCount = commentReplies.length;

  return (
    <article
      className={`${isReply ? "mt-6 border-r-5 border-(--main-blue) pr-4" : "first-of-type:mt-5 not-last-of-type:border-b border-(--student-border) pb-6"}`}
    >
      <CommentUserDetails userInfo={comment} />
      <h3 className="mt-4 text-lg font-bold ">{comment.title}</h3>
      <p className="mt-2 leading-7 text-(--text-primary)">{comment.describe}</p>
      <div className="flex items-start gap-3 mt-2">
        <CommentReactions commentInfo={comment} />
        {!isReply && (
          <ModalAddCommentButton
            isOpen={replyOpen}
            onOpenChange={setReplyOpen}
            isReply={true}
            buttonStyle="border border-(--main-blue) text-(--main-blue) transition-all hover:bg-(--main-blue)/10 cursor-pointer"
            buttonText="جواب دادن"
          />
        )}
      </div>
      {!isReply &&
        (isRepliesPending ? (
          <div className="mt-3 h-10 w-36 animate-pulse rounded-full bg-(--skeleton-bg)" />
        ) : isRepliesError ? (
          <button
            type="button"
            onClick={() => replyQuery.refetch()}
            className="mt-3 flex items-center gap-2 rounded-full border border-(--main-red) px-4 py-2 text-(--main-red) transition-colors hover:bg-(--main-red)/10 cursor-pointer"
          >
            <RetryIcon className="size-3" />
            تلاش مجدد
          </button>
        ) : replyCount > 0 ? (
          <button
            type="button"
            onClick={() => setShowReplies((prev) => !prev)}
            className="mt-3 flex w-fit items-center gap-2 rounded-full border border-(--main-blue) px-4 py-2 text-(--main-blue) transition-colors hover:bg-(--main-blue)/10 cursor-pointer"
          >
            {showReplies ? "مخفی کردن پاسخ‌ها" : `مشاهده ${replyCount} پاسخ`}
            <ArrowDown className={showReplies ? "-scale-y-100" : ""} />
          </button>
        ) : null)}
      {showReplies &&
        commentReplies.map((reply) => (
          <ModalCommentItem key={reply.id} comment={reply} isReply={true} />
        ))}
    </article>
  );
};

export default ModalCommentItem;
