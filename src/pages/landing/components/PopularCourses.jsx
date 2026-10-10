import React, { useEffect, useState } from "react";
import Container from "../../../components/Container";
import SectionsTitle from "./SectionsTitle";
import ContentCard from "../../../common/components/content-card/ContentCard";
import { getCoursesTop } from "../../../core/services/courses/course.service";
import { useQuery } from "@tanstack/react-query";
import ContentSkeleton from "../../../common/components/content-card/ContentSkeleton";
import ActionBtn from '../../../common/components/ActionBtn'
import { Link } from "react-router-dom";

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

  return (
    <Container as="section" addClass="mt-20">
      <SectionsTitle text="دوره های برتر هفته" />
      <div className="flex flex-wrap lg:flex-nowrap gap-8 justify-center lg:justify-between min-h-50">
        {isLoading &&
          [...Array(4)].map((_, index) => (
            <ContentSkeleton key={index} variant={"course"} />
          ))}

        {isError && !courses.length && (
          <p className="">مشکلی در دریافت اطلاعات پیش آمده !</p>
        )}

        {!isLoading &&
          !isError &&
          courses.length && 
          courses.map((item) => (
            <ContentCard key={item.courseId} variant={"course"} {...item} />
          ))}
      </div>

      <Link to={'/courses'} className={"w-fit px-5 py-2 bg-(--action-bg) text-(--white) block rounded-full mx-auto mt-5 transition-all hover:bg-(--action-bg)/95 active:scale-[0.9]"}>مشاهده بیشتر</Link>
    </Container>
  );
};

export default PopularCourses;
