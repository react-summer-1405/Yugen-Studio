import React from 'react'
import Container from '../../../components/Container'
import SectionsTitle from './SectionsTitle'
import ContentCard from '../../../common/components/ContentCard'

const PopularCourses = () => {
  return (
    <Container addClass='mt-20'>
        <SectionsTitle text='دوره های برتر هفته'/>
        <section className='flex flex-wrap lg:flex-nowrap gap-8 justify-center lg:justify-between min-h-50'>
            <ContentCard variant={'course'}/>
            <ContentCard variant={'course'}/>
            <ContentCard variant={'course'}/>
            <ContentCard variant={'course'}/>
        </section>
    </Container>
  )
}

export default PopularCourses