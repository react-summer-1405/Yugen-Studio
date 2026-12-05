import { useState } from "react";
import ArrowDown from "../../../../../../svg/arrowDown.svg?react";
import RetryIcon from "../../../../../../svg/retry.svg?react";
import CommentUserDetails from "./CommentUserDetails";
import CommentReactions from "../../../CommentReactions";
import ModalAddCommentButton from "../comment-modal-content/ModalAddCommentButton";
import { Link } from "react-router-dom";

const ModalCommentItem = ({
  comment,
  isReply = false,
  replyQuery,
  onMobileReply,
  readOnly = false,
  contentLink,
}) => {
  const [replyOpen, setReplyOpen] = useState(false);
  const [showReplies, setShowReplies] = useState(false);

  const isRepliesPending = replyQuery?.isPending;
  const isRepliesError = replyQuery?.isError;

  const commentReplies = replyQuery?.data?.data ?? [];
  const replyCount = commentReplies.length;

  return (
    <article
      className={`
    ${isReply && !readOnly ? "mt-6" : "first-of-type:mt-5"}
    ${
      !isReply || readOnly
        ? "not-last-of-type:border-b border-b-(--student-border) pb-6"
        : ""
    }
  `}
    >
      <div className={isReply ? "border-r-5 border-(--main-blue) pr-4" : ""}>
        <CommentUserDetails userInfo={comment} />
        <h3 className="mt-4 text-lg font-bold ">{comment.title}</h3>
        <p className="mt-2 leading text-(--text-primary)">{comment.describe}</p>
        <div className="flex flex-wrap items-start gap-2 mt-2 mx-1">
          <CommentReactions commentInfo={comment} readOnly={readOnly} />
          {contentLink && (
            <Link
              to={contentLink}
              className="flex items-center gap-2 rounded-full border border-(--main-blue) px-3.5 py-2 text-sm text-(--main-blue) transition-all hover:bg-(--main-blue)/10 ms-auto"
            >
              {comment.courseId ? "مشاهده دوره" : "مشاهده بلاگ"}
              <ArrowDown className="size-3 rotate-90" />
            </Link>
          )}
          {!isReply && !readOnly && (
            <>
              <button
                type="button"
                onClick={() => onMobileReply(comment)}
                className="sm:hidden flex items-center justify-center rounded-full border border-(--main-blue) px-3.5 py-2 text-(--main-blue) transition-all hover:bg-(--main-blue)/10 cursor-pointer"
              >
                جواب دادن
              </button>
              <div
                className={
                  replyOpen
                    ? "hidden sm:block sm:w-[calc(100%-200px)]"
                    : "hidden sm:block"
                }
              >
                <ModalAddCommentButton
                  isOpen={replyOpen}
                  onOpenChange={setReplyOpen}
                  isReply={true}
                  replyToId={comment.id}
                  buttonStyle="border border-(--main-blue) text-(--main-blue) transition-all hover:bg-(--main-blue)/10 cursor-pointer"
                  buttonText="جواب دادن"
                />
              </div>
            </>
          )}
          {!isReply &&
            (isRepliesPending ? (
              <div className="mx-3 h-6 w-40 animate-pulse rounded-3xl self-center bg-(--skeleton-bg)" />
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
                className="flex w-fit items-center gap-2 underline underline-offset-6 px-3 truncate py-2 text-(--text-primary) hover:text-(--main-blue) transition-colors cursor-pointer"
              >
                {showReplies
                  ? "مخفی کردن جواب‌ها"
                  : `مشاهده جواب‌ها (${replyCount})`}
                <ArrowDown className={showReplies ? "-scale-y-100" : ""} />
              </button>
            ) : null)}
        </div>
        {showReplies &&
          commentReplies.map((reply) => (
            <ModalCommentItem key={reply.id} comment={reply} isReply={true} />
          ))}
      </div>
    </article>
  );
};

export default ModalCommentItem;
