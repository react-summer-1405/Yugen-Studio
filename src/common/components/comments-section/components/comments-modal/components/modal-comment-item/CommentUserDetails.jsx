import { dateConversion } from "../../../../../../../utils/dateConversion";
import Peppe from "../../../../../../svg/peppe.svg?react";

const CommentUserDetails = ({ userInfo }) => {
  return (
    <div className="flex items-center gap-3">
      {
        // (<img
        //   src={userInfo.pictureAddress}
        //   className="size-12 rounded-full object-cover"
        // />) ||
        <Peppe className="overflow-hidden rounded-full size-12" />
      }
      <div>
        <p className="bold text-base lg:text-sm">
          {userInfo.author === "null null" ? "کاربر آکادمی" : userInfo.author}
        </p>
        <p className="text-sm lg:text-xs text-(--text-secondary)">
          {dateConversion(userInfo.insertDate ?? userInfo.inserDate, "long")}
        </p>
      </div>
    </div>
  );
};
export default CommentUserDetails;
