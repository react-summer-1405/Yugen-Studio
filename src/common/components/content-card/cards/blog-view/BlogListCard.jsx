import { dateConversion } from "../../../../../utils/dateConversion";
import CardContainer from "../../CardContainer";
import CardImage from "../../CardImage";
import CardTitle from "../../CardTitle";
import { useTranslation } from "react-i18next";
import LikeIcon from "../../../../../common/svg/thumbsUp.svg?react";
const StarIcon = () => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M7.22303 0.665992C7.32551 0.419604 7.67454 0.419604 7.77702 0.665992L9.41343 4.60039C9.45663 4.70426 9.55432 4.77523 9.66645 4.78422L13.914 5.12475C14.18 5.14607 14.2878 5.47802 14.0852 5.65162L10.849 8.42374C10.7636 8.49692 10.7263 8.61176 10.7524 8.72118L11.7411 12.866C11.803 13.1256 11.5206 13.3308 11.2929 13.1917L7.6564 10.9705C7.5604 10.9119 7.43965 10.9119 7.34365 10.9705L3.70718 13.1917C3.47945 13.3308 3.19708 13.1256 3.25899 12.866L4.24769 8.72118C4.2738 8.61176 4.23648 8.49692 4.15105 8.42374L0.914889 5.65162C0.712228 5.47802 0.820086 5.14607 1.08608 5.12475L5.3336 4.78422C5.44573 4.77523 5.54342 4.70426 5.58662 4.60039L7.22303 0.665992Z"
        fill="currentColor"
      ></path>
    </svg>
  );
};

const BlogListCard = ({
  title,
  addUserFullName,
  insertDate,
  currentView,
  currentImageAddressThumb,
  addClassArticle = "",
  id: blogId,
  miniDescribe,
  newsCatregoryName,
  newsRate,
  currentLikeCount,
  currentDissLikeCount,
  addUserProfileImage,
  updateDate,
  keyword,
}) => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fa" ? "fa-IR" : "en-US";
  const tags = keyword ? keyword.split(",").slice(0, 3) : [];

  return (
    <CardContainer
      articleWidth={`w-full ${addClassArticle}`}
      pathId={blogId}
      path="blogs"
    >
      <div className="flex flex-row gap-5 p-3 rounded-3xl bg-(--service-bg)">
        <div className="relative w-[40%] shrink-0">
          <CardImage
            image={currentImageAddressThumb}
            className="w-full h-60 md:h-full"
          />

          <div className="absolute top-3 right-3 flex items-center gap-1">
            <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
              {newsCatregoryName}
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-3 px-2 py-2">
          <div className="flex items-center justify-between gap-3">
            <CardTitle title={title} />

            <span className="shrink-0 text-sm flex items-center gap-2">
              <StarIcon />
              {newsRate?.avg?.toFixed(1) ?? "0.0"}
              <span className="text-(--text-secondary)">
                ({newsRate?.count ?? 0})
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <p className="text-sm text-(--text-secondary) line-clamp-3 leading-6">
              {miniDescribe}
            </p>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-lg bg-(--main-blue) px-3 py-1 text-xs text-(--white)"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 text-sm text-(--text-secondary)">
            <div className="flex items-center gap-2">
              <span>
                <span className="bold text-(--text-primary)">نویسنده: </span>
                {addUserFullName}
              </span>
            </div>

            <div>
              <span className="bold text-(--text-primary)">تاریخ انتشار: </span>
              {insertDate && dateConversion(insertDate, "numeric", lang)}
            </div>

            <div>
              <span className="bold text-(--text-primary)">تعداد بازدید: </span>
              {currentView ?? 0}
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-sm bold">
              <span className="flex items-center gap-1">
                <LikeIcon className="size-4" /> {currentLikeCount ?? 0}
              </span>

              <span className="flex items-center gap-1">
                <LikeIcon className="size-4 rotate-180" />{" "}
                {currentDissLikeCount ?? 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </CardContainer>
  );
};

export default BlogListCard;
