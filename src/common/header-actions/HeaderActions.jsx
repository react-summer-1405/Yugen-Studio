import React from 'react'
import ActionBtn from './components/ActionBtn'

const HeaderActions = () => {
  return (
    <div className='flex items-center gap-2'>
      <ActionBtn addClass={'border border-(--gary-400)'}/>
      <ActionBtn addClass={'bg-(--main-black)'}/>
    </div>
  )
}

export default HeaderActions