import CompareButton from "../../../CompareButton";
import CardContainer from "../../CardContainer";
import CardImage from "../../CardImage";
import CardTitle from "../../CardTitle";

const CourseGridCard = ({
  title,
  teacherName,
  cost,
  imageAddress,
  courseId,
  addClassArticle,
  statusName,
  levelName,
}) => {
  return (
    <CardContainer
      articleWidth={`w-[clamp(290px,90vw,320px)] sm:w-85 ${addClassArticle}`}
      pathId={courseId}
      path="courses"
    >
      <CardImage image={imageAddress} />
      <div className="mt-3">
        <CardTitle title={title} />

        {statusName && levelName && (
          <div className="absolute top-3 right-0 px-3 flex items-center justify-between gap-1 w-full">
            <div className="flex gap-1 w-fit">
              <span className="rounded-full bg-(--badge-pink) px-3 py-1 text-sm text-white">
                {statusName}
              </span>
              <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
                {levelName}
              </span>
            </div>
            <div className="w-fit">
              <CompareButton courseId={courseId} />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
          <span>{teacherName}</span>

          {cost !== undefined && (
            <div className="whitespace-nowrap flex gap-1 bold text-(--text-primary) mt-1">
              <span>{cost?.toLocaleString()}</span>
              <span className="text-(--text-primary)/80">تومان</span>
            </div>
          )}
        </div>
      </div>
    </CardContainer>
  );
};
export default CourseGridCard;
