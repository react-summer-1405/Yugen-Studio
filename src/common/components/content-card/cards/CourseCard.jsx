import CardContainer from "../CardContainer";

const CourseCard = ({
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
      image={imageAddress}
      articleWidth={`w-[clamp(290px,90vw,320px)] sm:w-85 ${addClassArticle}`}
      title={title}
      pathId={courseId}
      path='courses'
    >
      <div className="absolute top-3 right-3 flex items-center gap-1">
        <span className="rounded-full bg-(--badge-pink) px-3 py-1 text-sm text-white">
          {statusName}
        </span>
        <span className="rounded-full bg-(--badge-blue) px-3 py-1 text-sm text-white">
          {levelName}
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 text-sm text-(--text-primary)/60 mt-1 ">
        <span>{teacherName}</span>

        <div className="whitespace-nowrap flex gap-1 bold text-(--text-primary) mt-1">
          <span>{cost?.toLocaleString()}</span>
          <span className="text-(--text-primary)/80">تومان</span>
        </div>
      </div>
    </CardContainer>
  );
};
export default CourseCard;
