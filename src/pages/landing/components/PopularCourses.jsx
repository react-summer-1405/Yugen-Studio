import Container from "../../../components/Container";
import SectionsTitle from "./SectionsTitle";
import { getCoursesTop } from "../../../core/services/courses/course.service";
import { useQuery } from "@tanstack/react-query";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import LinkToListPageBtn from "./LinkToListPageBtn";
import CourseCard from "../../../common/components/content-card/cards/CourseCard";
import RefetchButton from "../../../common/components/RefetchButton";
import { useTranslation } from "react-i18next";
import { landingReveal } from "@/utils/scrollReveal";

const PopularCourses = () => {
  const { t } = useTranslation("landing");

  const {
    data: courses = [],
    isError,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["courses", "top", 4],
    queryFn: () => getCoursesTop(4),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  return (
    <Container as="section" addClass="mt-20" reveal={landingReveal}>
      <SectionsTitle text={t("popularCourses.sectionTitle")} />
      <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center lg:justify-between min-h-50">
        {isLoading &&
          [...Array(4)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}

        {isError && !courses.length && <RefetchButton onClick={refetch} />}

        {!isLoading &&
          !isError &&
          courses.length >= 1 &&
          courses.map((item) => <CourseCard key={item.courseId} {...item} />)}
      </div>

      <LinkToListPageBtn link={"/courses"} />
    </Container>
  );
};

export default PopularCourses;
