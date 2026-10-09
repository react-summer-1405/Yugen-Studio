import React, { useEffect, useState } from "react";
import Container from "../../../components/Container";
import SectionsTitle from "./SectionsTitle";
import ContentCard from "../../../common/components/ContentCard";
import { getCoursesTop } from "../../../core/services/courses/course.service";

const PopularCourses = () => {
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchTopCourses = async () => {
    try {
      const response = await getCoursesTop(4);
      console.log(response.data);
      setCourses(response.data);
      setIsLoading(false);
    } catch (error) {
      console.log(error.response?.data?.message || "مشکلی پیش اومده :", error);
      setIsError(true);
    }
  };

  useEffect(() => {
    fetchTopCourses();
  }, []);

  return (
    <Container as="section" addClass="mt-20">
      <SectionsTitle text="دوره های برتر هفته" />
      <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center lg:justify-between min-h-50">
        {!isLoading &&
          !isError &&
          courses.map((item) => (
            <ContentCard key={item.courseId} variant={"course"} {...item} />
          ))}
      </div>
    </Container>
  );
};

export default PopularCourses;
