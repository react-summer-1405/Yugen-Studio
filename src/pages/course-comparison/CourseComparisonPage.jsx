import { useQuery } from "@tanstack/react-query";
import { useFilterParams } from "../../hook/useFilterParams";
import { getCourseDetails } from "../../core/services/courses/course.service";
import { dateConversion } from "../../utils/dateConversion";
import CompareRow from "./components/CompareRow";
import CompareCourseCard from "./components/CompareCourseCard";
import AICourseComparison from "@/common/components/ai-components/ai-result/components/AICourseComparison";

const CourseComparisonPage = () => {
  const { get } = useFilterParams();

  const firstId = get("firstId");
  const secondId = get("secondId");

  const { data: firstCourse } = useQuery({
    queryKey: ["courseDetails", firstId],
    queryFn: () => getCourseDetails({ CourseId: firstId }),
    select: (response) => response.data,
    enabled: !!firstId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const { data: secondCourse } = useQuery({
    queryKey: ["courseDetails", secondId],
    queryFn: () => getCourseDetails({ CourseId: secondId }),
    select: (response) => response.data,
    enabled: !!secondId,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6 px-4 py-10">
      <h1 className="text-3xl font-bold text-center">مقایسه دوره‌ها</h1>

      <div className="grid grid-cols-2 gap-4">
        <CompareCourseCard course={firstCourse} />
        <CompareCourseCard course={secondCourse} />
      </div>

      <AICourseComparison
        firstCourse={firstCourse}
        secondCourse={secondCourse}
      />

      <div className="flex flex-col gap-3">
        <CompareRow
          title="قیمت دوره"
          firstValue={firstCourse?.cost?.toLocaleString()}
          secondValue={secondCourse?.cost?.toLocaleString()}
        />

        <CompareRow
          title="سطح دوره"
          firstValue={firstCourse?.courseLevelName}
          secondValue={secondCourse?.courseLevelName}
        />

        <CompareRow
          title="امتیاز دوره"
          firstValue={firstCourse?.courseRate?.toFixed(1)}
          secondValue={secondCourse?.courseRate?.toFixed(1)}
        />

        <CompareRow
          title="ظرفیت دوره"
          firstValue={firstCourse?.capacity}
          secondValue={secondCourse?.capacity}
        />

        <CompareRow
          title="تاریخ شروع"
          firstValue={dateConversion(firstCourse?.startTime, "long")}
          secondValue={dateConversion(secondCourse?.startTime, "long")}
        />
      </div>
    </div>
  );
};
export default CourseComparisonPage;
