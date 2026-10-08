import React from 'react'
import Container from '../../../components/Container'
import SectionsTitle from './SectionsTitle'
import ContentCard from '../../../common/components/ContentCard'

const PopularBlogs = () => {
  return (
    <Container as='section' addClass='mt-20'>
        <SectionsTitle text='بلاگ های برتر هفته'/>
        <div className='flex gap-8 flex-wrap xl:flex-nowrap justify-center xl:justify-between min-h-50'>
            <ContentCard variant={'blog'}/>
            <ContentCard variant={'blog'}/>
            <ContentCard variant={'blog'}/>
        </div>
    </Container>
  )
}

export default PopularBlogs