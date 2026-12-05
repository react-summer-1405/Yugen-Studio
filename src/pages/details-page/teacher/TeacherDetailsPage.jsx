import { useQuery } from "@tanstack/react-query";
import DetailHeader from "./components/DetailHeader";
import { useParams } from "react-router-dom";
import { getTeacherDetails } from "@/core/services/teachers/reachers.service";
import TeacherCourses from "./components/TeacherCourses";

const TeacherDetailsPage = () => {
  const { TeacherId } = useParams();
  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ["details", "teacher", TeacherId],
    queryFn: () => getTeacherDetails(TeacherId),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
  return (
    <main className="min-h-[calc(100vh-15rem)] px-4 sm:px-6 lg:px-8 py-8">
      <DetailHeader {...data} />
      <TeacherCourses
        {...data}
        isLoading={isLoading}
        isError={isError}
        isFetching={isFetching}
        refetch={refetch}
      />
    </main>
  );
};

export default TeacherDetailsPage;
