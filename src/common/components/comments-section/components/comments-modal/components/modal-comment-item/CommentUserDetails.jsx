import { useState } from "react";
import { dateConversion } from "../../../../../../../utils/dateConversion";
import Peppe from "../../../../../../svg/peppe.svg?react";
import { useTranslation } from "react-i18next";

const CommentUserDetails = ({ userInfo }) => {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === "fa" ? "fa-IR" : "en-US";

  const [imageStatus, setImageStatus] = useState("loading");
  const commentUserName = userInfo.author ?? userInfo.userFullName;
  const commentPublishDate = userInfo.insertDate ?? userInfo.inserDate;

  return (
    <div className="flex items-center gap-3">
      {!userInfo.pictureAddress || imageStatus === "error" ? (
        <Peppe className="overflow-hidden rounded-full size-12" />
      ) : (
        imageStatus === "loading" && (
          <div className="size-12 rounded-full animate-pulse bg-(--skeleton-bg)"></div>
        )
      )}
      {userInfo.pictureAddress && (
        <img
          src={userInfo.pictureAddress}
          onError={() => setImageStatus("error")}
          onLoad={() => setImageStatus("success")}
          alt={t("comments.userImage")}
          className={`size-12 rounded-full object-cover ${imageStatus !== "success" ? "hidden" : ""}`}
        />
      )}
      <div>
        <p className="bold text-base lg:text-sm">
          {!commentUserName ||
          commentUserName === "null null" ||
          commentUserName === "<string> <string>"
            ? t("comments.academyUser")
            : commentUserName}
        </p>
        <p className="text-sm lg:text-xs text-(--text-secondary)">
          {dateConversion(commentPublishDate, "long", locale)}
        </p>
      </div>
    </div>
  );
};
export default CommentUserDetails;
