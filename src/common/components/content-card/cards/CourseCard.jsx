import CardContainer from "../CardContainer";

const CourseCard = ({
  title,
  teacherName,
  cost,
  imageAddress,
  courseId,
  addClassArticle,
}) => {
  return (
    <CardContainer
      image={imageAddress}
      articleWidth={`w-80 sm:w-85 ${addClassArticle}`}
      title={title}
      courseId={courseId}
    >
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
