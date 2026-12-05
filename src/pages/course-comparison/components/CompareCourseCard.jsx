import { Link } from "react-router-dom";
import { setCardImageUrl } from "@/utils/setCardImageUrl";

const CompareCourseCard = ({ course }) => {
  return (
    <div className="flex flex-col gap-4 p-4 rounded-3xl bg-(--surface-secondary) border border-(--gray-400)">
      <img
        src={setCardImageUrl(course?.tumbImageAddress || course?.imageAddress)}
        alt={course?.title}
        className="w-full aspect-video object-cover rounded-2xl"
      />

      <h2 className="text-xl bold text-(--text-primary)">{course?.title}</h2>

      <span className="text-sm text-(--text-secondary)">
        {course?.teacherName}
      </span>

      <Link
        to={`/courses/details/${course?.courseId}`}
        className="mt-auto bg-(--main-blue) text-(--white) rounded-full py-3 text-center transition hover:opacity-80"
      >
        مشاهده دوره
      </Link>
    </div>
  );
};

export default CompareCourseCard;
