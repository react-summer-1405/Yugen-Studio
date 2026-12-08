import { useState } from "react";
import { dateConversion } from "../../../../utils/dateConversion";
import Peppe from "../../../svg/peppe.svg?react";
import CommentReactions from "./CommentReactions";
import { useTranslation } from "react-i18next";

const CommentCard = ({ comment, addClass }) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";
  const commentUserName = comment.author ?? comment.userFullName;
  const [imageStatus, setImageStatus] = useState("loading");

  return (
    <article
      key={comment.id}
      className={`flex flex-col justify-between gap-5 w-full lg:w-81 h-56 rounded-3xl bg-(--comment-card-bg) p-4 text-(--text-primary) ${addClass}`}
    >
      <div className="flex flex-col items-start gap-3">
        <h3 className="text-lg bold">{comment.title}</h3>
        <p className="text-base text-(--text-secondary) line-clamp-4">
          {comment.describe}
        </p>
      </div>
      <div className="flex justify-between">
        <div className="flex items-center gap-2 w-3/4">
          {!comment.pictureAddress || imageStatus === "error" ? (
            <Peppe className="overflow-hidden rounded-full size-10 shrink-0" />
          ) : (
            imageStatus === "loading" && (
              <div className="size-10 rounded-full animate-pulse bg-(--skeleton-bg)"></div>
            )
          )}
          {comment.pictureAddress && (
            <img
              src={comment.pictureAddress}
              onError={() => setImageStatus("error")}
              onLoad={() => setImageStatus("success")}
              alt={t("comments.userImage")}
              className={`size-10 rounded-full object-cover ${imageStatus !== "success" ? "hidden" : ""}`}
            />
          )}
          <div className="flex flex-col gap-1">
            <span className="text-sm bold truncate">
              {!commentUserName ||
              commentUserName === "null null" ||
              commentUserName === "<string> <string>"
                ? t("comments.academyUser")
                : commentUserName}
            </span>
            <span className="text-xs text-(--text-secondary)">
              {dateConversion(
                comment.insertDate ?? comment.inserDate,
                "long",
                locale,
              )}
            </span>
          </div>
        </div>
        <CommentReactions commentInfo={comment} />
      </div>
    </article>
  );
};
export default CommentCard;
