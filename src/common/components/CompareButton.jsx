import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ArrowLeftRight } from "lucide-react";
// import { selectCourse, clearCompare } from "@/redux/compareSlice";
import {
  clearCompare,
  selectCourse,
} from "../../core/store/slices/compareSlice";
import { toast } from "../../components/ui/toast";

const CompareButton = ({ courseId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedCourseId = useSelector(
    (state) => state.compare.selectedCourseId,
  );

  const isSelected = selectedCourseId === courseId;

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isSelected) {
      dispatch(clearCompare());
    } else if (!selectedCourseId) {
      dispatch(selectCourse(courseId));
      toast.info("دوره دوم را برای مقایسه انتخاب کنید");
    } else {
      navigate(
        `/courses/compare?firstId=${selectedCourseId}&secondId=${courseId}`,
      );

      dispatch(clearCompare());
    }
  };
  return (
    <button
      onClick={handleCompare}
      disabled={!courseId}
      title={isSelected ? "لغو مقایسه" : "مقایسه دوره"}
      className={`size-10 shrink-0 flex items-center justify-center rounded-full cursor-pointer transition-all active:scale-95 ${
        isSelected
          ? "bg-(--main-blue) text-white"
          : "bg-(--action-bg) hover:text-(--main-blue)"
      }`}
    >
      <ArrowLeftRight className="size-5 text-white" />
    </button>
  );
};

export default CompareButton;
