import React from 'react'
import { Link } from 'react-router-dom'

const HeaderNavItems = ({link , text}) => {
  return (
    <Link to={link} className='whitespace-nowrap text-[13px] font-medium text-(--white) py-2 px-4 rounded-[40px] transition-all hover:bg-(--main-blue)'>
        {text}
    </Link>
  )
}

export default HeaderNavItems