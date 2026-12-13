import { useTranslation } from "react-i18next";
import CommentUserDetails from "./CommentUserDetails";
import LoaderSpinner from "@/common/svg/loadingSpinner.svg?react";

const OptimisticCommentItem = ({ comment }) => {
  const { t } = useTranslation();
  const isPending = comment.status === "pending";

  return (
    <article className="first-of-type:mt-5 not-last-of-type:border-b border-(--student-border) pb-6">
      <CommentUserDetails
        userInfo={{
          ...comment,
          author: t("comments.you"),
        }}
      />

      <h3 className="mt-4 text-lg font-bold text-(--text-primary)">
        {comment.title}
      </h3>

      <p className="mt-2 text-(--text-primary)">{comment.describe}</p>

      <div className="mt-3 mx-1 flex items-center gap-2 text-sm text-(--text-secondary)">
        {isPending ? (
          <>
            <LoaderSpinner className="size-4 text-(--main-blue)" />
            <span>{t("comments.submitting")}</span>
          </>
        ) : (
          <span className="text-(--main-blue)">
            {t("comments.pendingApproval")}
          </span>
        )}
      </div>
    </article>
  );
};

export default OptimisticCommentItem;
