import { dateConversion } from "../../../../../utils/dateConversion";
import Calendar from "../../../..//svg/calendar.svg?react";
import View from "../../../../svg/view.svg?react";
import CardContainer from "../../CardContainer";
import CardImage from "../../CardImage";
import CardTitle from "../../CardTitle";

const BlogGridCard = ({
  title,
  addUserFullName,
  insertDate,
  currentView,
  currentImageAddressTumb,
  addClassArticle,
  id: blogId,
}) => {
  return (
    <CardContainer
      articleWidth={`w-[clamp(290px,90vw,380px)] sm:w-110 lg:w-115 xl:w-120 ${addClassArticle}`}
      pathId={blogId}
      path="blogs"
    >
      <CardImage image={currentImageAddressTumb} />

      <div className="mt-3">
        <CardTitle title={title} />

        <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
          <span>{addUserFullName ?? ""}</span>

          <div className="whitespace-nowrap flex gap-3 bold mt-1">
            <span className="flex items-center gap-1">
              <span>{dateConversion(insertDate)}</span>
              <Calendar />
            </span>

            <span className="flex items-center gap-1">
              <span>{currentView}</span>
              <View />
            </span>
          </div>
        </div>
      </div>
    </CardContainer>
  );
};
export default BlogGridCard;
