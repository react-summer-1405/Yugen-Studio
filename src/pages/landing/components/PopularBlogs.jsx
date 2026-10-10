import React from 'react'
import Container from '../../../components/Container'
import SectionsTitle from './SectionsTitle'
import ContentCard from '../../../common/components/content-card/ContentCard'
import { useQuery } from '@tanstack/react-query'
import { getCoursesTop } from '../../../core/services/courses/course.service'
import ContentSkeleton from '../../../common/components/content-card/ContentSkeleton'

const PopularBlogs = () => {

  const {
    data : blogs = [],
    isError,
    error,
    isLoading,
    refetch,
  } = useQuery({
    queryKey : ['blogs' , 'top' , 3],
    queryFn: ()=> getCoursesTop(3),
    select:(response)=> response.data ,
    staleTime: 1000*60 * 5,
    gcTime: 1000*60 * 10,
  })

  return (
    <Container as='section' addClass='mt-30'>
        <SectionsTitle text='بلاگ های برتر هفته'/>
        <div className='flex gap-8 flex-wrap xl:flex-nowrap justify-center xl:justify-between min-h-50'>
        {isLoading &&
        [...Array(3)].map((_,index) => <ContentSkeleton key={index} variant={'blog'}/>)
        }

        {isError && !blogs.length && <p>مشکلی در دریافت اطلاعات پیش آمده !</p>}

        {!isLoading &&
          !isError &&
          blogs.length &&
          blogs.map((item) => (
            <ContentCard key={item.courseId} variant={"blog"} {...item} />
          ))}
        </div>
    </Container>
  )
}

export default PopularBlogs