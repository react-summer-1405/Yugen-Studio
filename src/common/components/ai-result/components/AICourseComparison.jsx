import { useState } from "react";
import AIResult from "../AIResult";
import { useQuery } from "@tanstack/react-query";
import { compareCourses } from "../../../../core/services/ai/ai.service";

const AICourseComparison = ({ firstCourse, secondCourse }) => {
  const [isOpen, setIsOpen] = useState(false);

  const coursesList = [firstCourse, secondCourse]
    .filter(Boolean)
    .map((course) => ({
      title: course.title,
      description: course.miniDescribe,
      level: course.courseLevelName,
      cost: course.cost,
      rate: course.courseRate,
      studentCount: course.studentCount,
    }));

  const {
    data: comparison,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["ai", "courseComparison", coursesList],
    queryFn: () => compareCourses({ courses: coursesList }),
    enabled: isOpen && coursesList.length === 2,
    staleTime: Infinity,
    gcTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
  });

  return (
    <AIResult
      buttonText="مقایسه هوشمند دوره‌ها"
      panelTitle="تحلیل هوشمند دوره‌ها"
      loadingText="در حال مقایسه دوره‌ها..."
      result={comparison}
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      isLoading={isLoading}
      isError={isError}
      onRetry={refetch}
      disabled={coursesList.length !== 2}
    />
  );
};

export default AICourseComparison;
