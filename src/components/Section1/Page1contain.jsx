import React from 'react'
import Leftcontain from './Leftcontain'
import Rightcontain from './rightcontain'
function page1contain(props) {
  return (
    <div className='pb-16 pt-6 flex gap-10 items-center h-[90vh] px-18 '>
        <Leftcontain/>
        <Rightcontain users={props.users}/>
    </div>
  )
}

export default page1contain