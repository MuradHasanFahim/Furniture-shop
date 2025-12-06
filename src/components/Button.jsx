import React from 'react'
import btnicon from '../assets/button-icon.png'

 const Button = ({text}) => {
  return (
    <button className='flex flex-row items-center justify-center text-sm gap-2 text-amber-500'>
        {text}
        <img src={btnicon} alt="" />
    
    </button>
    
  )
}

export default Button


