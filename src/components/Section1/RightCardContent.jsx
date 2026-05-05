import React from 'react'
import { MoveRight } from "lucide-react";
function RightCardContent(props) {
  return (
    <div className="absolute top-0 left-0 h-full w-full px-7 py-5 flex flex-col justify-between ">
        <h2 className=" text-xl font-semibold bg-white h-12 w-12 rounded-full flex justify-center items-center">
          {props.id+1}
        </h2>
        <div>
          <p className=' text-shadow-2xs text-xl leading-relaxed text-white mb-14'>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Assumenda
            quo delectus dolore necessitatibus repudiandae voluptas.
          </p>

          <div className='flex justify-between' >
            <button style={{backgroundColor:props.color}}className= ' text-white font-medium px-8 py-2 rounded-full'>{props.tag}</button>
            <button  style={{backgroundColor:props.color}} className= ' text-white font-medium px-4 py-3 rounded-full' >
              <MoveRight size={10} color="#ffffff" strokeWidth={3} />
            </button> 
          </div>
        </div>
      </div>
  )
}
export default RightCardContent

