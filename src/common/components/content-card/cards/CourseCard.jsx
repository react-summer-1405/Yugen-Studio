import { useFilterParams } from "../../../../hook/useFilterParams";
import CourseGridCard from "./course-view/CourseGridCard";
import CourseListCard from "./course-view/CourseListCard";

const CourseCard = (data) => {
  const { get } = useFilterParams()
  const view = get('view') || 'grid'
  return (
    <>
      {view == "list" && <CourseListCard {...data} />}
      {view == "grid" && <CourseGridCard {...data} />}
    </>
  );
};
export default CourseCard;
