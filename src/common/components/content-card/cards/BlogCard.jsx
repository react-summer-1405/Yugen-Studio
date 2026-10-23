import Calendar from "../../..//svg/calendar.svg?react";
import View from "../../../svg/view.svg?react";
import { dateConversion } from "../../../../utils/dateConversion";
import CardContainer from "../CardContainer";

const BlogCard = ({
  title,
  addUserFullName,
  updateDate,
  currentView,
  currentImageAddressTumb,
  addClassArticle,
  id: blogId,
}) => {
  return (
    <CardContainer
      image={currentImageAddressTumb}
      articleWidth={`w-[clamp(290px,90vw,380px)] sm:w-110 lg:w-115 xl:w-120 ${addClassArticle}`}
      title={title}
      pathId={blogId}
      path="blogs"
    >
      <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
        <span>{addUserFullName ?? ""}</span>

        <div className="whitespace-nowrap flex gap-3 bold mt-1">
          <span className="flex items-center gap-1">
            <span>{dateConversion(updateDate)}</span>
            <Calendar />
          </span>

          <span className="flex items-center gap-1">
            <span>{currentView}</span>
            <View />
          </span>
        </div>
      </div>
    </CardContainer>
  );
};
export default BlogCard;
