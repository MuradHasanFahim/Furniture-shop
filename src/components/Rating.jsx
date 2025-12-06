import React from 'react'
import { AiFillStar } from "react-icons/ai";
import { AiOutlineStar } from "react-icons/ai";

const Rating = ({rating}) => {
    const totalStar=5;
  return (
    <div className='flex space-x-1'>
        {
            Array.from({length:totalStar},(_,index)=>
            {
                const starIndex=index+1;
                return starIndex<=rating?(<AiFillStar key={index} className='text-yellow-500'/>):(<AiOutlineStar key={index} className='text-gray-400'/>)
            })
        }
    </div>
  )
}

export default Rating