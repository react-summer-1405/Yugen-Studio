import CardContainer from "../../CardContainer";
import CardImage from "../../CardImage";
import CardTitle from "../../CardTitle";
import { useTranslation } from "react-i18next";
import LikeIcon from "../../../../../common/svg/thumbsUp.svg?react";
import StarIcon from "../../../../../pages/details-page/svg/star.svg?react";

const CourseListCard = ({
  title,
  teacherName,
  cost,
  imageAddress,
  courseId,
  addClassArticle = "",
  statusName,
  levelName,
  miniDescribe,
  currentRegistrants,
  startTime,
  likeCount,
  disLikeCount,
  courseRate,
}) => {
  const { i18n } = useTranslation();
  const lang = i18n.language === "fa" ? "fa-IR" : "en-US";

  return (
    <CardContainer
      articleWidth={`w-full ${addClassArticle}`}
      pathId={courseId}
      path="courses"
    >
      <div className="flex flex-row gap-5 p-3 rounded-3xl bg-(--service-bg)">
        <div className="relative w-[40%] shrink-0">
          <CardImage image={imageAddress} className="w-full h-60 md:h-full" />

          <div className="absolute top-3 right-3 flex items-center gap-1">
            <span className="rounded-full bg-(--badge-pink) px-3 py-1 text-sm text-white">
              {statusName}
            </span>
            <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
              {levelName}
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-3 px-2 py-2">
          <div className="flex items-center justify-between gap-3">
            <CardTitle title={title} />

            <span
              className={`shrink-0 text-sm flex gap-2 ${i18n.language == "fa" ? "" : "items-center"}`}
            >
              <StarIcon className="size-4 text-yellow-500" />{" "}
              {courseRate.avg.toFixed(1)}
            </span>
          </div>

          <p className="text-sm text-(--text-secondary) h-12 line-clamp-2 leading-6">
            {miniDescribe}
          </p>

          <div className="flex flex-col gap-2 text-sm text-(--text-secondary)">
            <div>
              <span className="bold text-(--text-primary)">مدرس: </span>
              {teacherName}
            </div>

            <div>
              <span className="bold text-(--text-primary)">تعداد دانشجو: </span>
              {currentRegistrants ?? 0}
            </div>

            <div>
              <span className="bold text-(--text-primary)"> تاریخ شروع: </span>
              {new Date(startTime).toLocaleDateString(lang)}
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 text-sm bold">
              <span className="flex items-center gap-1">
                <LikeIcon className="size-4" /> {likeCount ?? 0}
              </span>

              <span className="flex items-center gap-1">
                <LikeIcon className="size-4 rotate-180" /> {disLikeCount ?? 0}
              </span>
            </div>

            <div className="flex items-center gap-1 whitespace-nowrap bold text-(--text-primary)">
              <span>{cost?.toLocaleString()}</span>
              <span className="text-sm">تومان</span>
            </div>
          </div>
        </div>
      </div>
    </CardContainer>
  );
};

export default CourseListCard;
