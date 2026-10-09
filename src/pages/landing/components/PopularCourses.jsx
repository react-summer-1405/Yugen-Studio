import React, { useEffect, useState } from "react";
import Container from "../../../components/Container";
import SectionsTitle from "./SectionsTitle";
import ContentCard from "../../../common/components/content-card/ContentCard";
import { getCoursesTop } from "../../../core/services/courses/course.service";
import { useQuery } from "@tanstack/react-query";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";

const PopularCourses = () => {
  const {
    data: courses = [],
    isError,
    error,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["courses", "top", 4],
    queryFn: () => getCoursesTop(4),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  console.log(courses);

  return (
    <Container as="section" addClass="mt-20">
      <SectionsTitle text="دوره های برتر هفته" />
      <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center lg:justify-between min-h-50">
        {isLoading &&
        [...Array(4)].map((_,index) => <ContentSkeleton key={index} variant={'course'}/>)
        }

        {isError && !courses.length && <p>مشکلی در دریافت اطلاعات پیش آمده !</p>}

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
