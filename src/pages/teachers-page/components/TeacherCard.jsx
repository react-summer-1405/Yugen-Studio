import { Link } from "react-router-dom";

const TeacherCard = ({teacherId , fullName, courseCounts }) => {
  return (
    <article className="min-w-100 flex-1 max-w-120 flex flex-col gap-4 shadow-sm p-3 rounded-2xl">
      <div className="h-55 rounded-2xl bg-(--service-bg) overflow-hidden">
        <img
            src="https://t3.ftcdn.net/jpg/08/12/63/16/360_F_812631683_ek5GhlY2zdlSILJMT7pHFujzi37i4Os4.jpg"
            alt={fullName}
            className="size-full object-cover"
          />
      </div>

      <div className="flex items-start justify-between gap-3">
        <h3 className="bold text-base">{fullName}</h3>

        <span className="text-xs text-(--text-muted) whitespace-nowrap">
          {courseCounts} دوره
        </span>
      </div>

      <Link to={`details/${teacherId}`} className="rounded-full bg-(--action-bg) hover:bg-(--action-bg)/90 bold text-(--white) text-xs px-4 py-2 cursor-pointer flex justify-center items-center gap-1 hover:gap-2 transition-all">
        <span> مشاهده پروفایل </span>
        <span>←</span>
      </Link>
    </article>
  );
};

export default TeacherCard;
