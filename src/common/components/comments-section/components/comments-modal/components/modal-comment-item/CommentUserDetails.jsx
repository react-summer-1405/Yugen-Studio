import { useState } from "react";
import { dateConversion } from "../../../../../../../utils/dateConversion";
import Peppe from "../../../../../../svg/peppe.svg?react";

const CommentUserDetails = ({ userInfo }) => {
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
          alt="تصویر کاربر"
          className={`size-12 rounded-full object-cover ${imageStatus !== "success" ? "hidden" : ""}`}
        />
      )}
      <div>
        <p className="bold text-base lg:text-sm">
          {!commentUserName || commentUserName === "null null"
            ? "کاربر آکادمی"
            : commentUserName}
        </p>
        <p className="text-sm lg:text-xs text-(--text-secondary)">
          {dateConversion(commentPublishDate, "long")}
        </p>
      </div>
    </div>
  );
};
export default CommentUserDetails;
